import { NextResponse } from "next/server";
import { Resend } from "resend";

import { siteConfig } from "@/lib/siteConfig";
import { checkContactRateLimit } from "@/lib/rate-limit";
import type { ContactFormData } from "@/lib/email/templates/internal-notification";
import { createInternalNotification } from "@/lib/email/templates/internal-notification";
import { createCustomerConfirmation } from "@/lib/email/templates/customer-confirmation";

export const runtime = "nodejs";

const MAX_REQUEST_SIZE = 16 * 1024;

const allowedBirthTypes = [
  "Ziekenhuis (medische indicatie)",
  "Ziekenhuis (poliklinisch)",
  "Thuisbevalling",
] as const;

const allowedReferralSources = [
  "Google",
  "Instagram",
  "Kennissen / familie",
  "Anders",
] as const;

const fieldLimits = {
  Naam: 120,
  "E-mail": 254,
  Telefoon: 40,
  "Postcode en woonplaats": 120,
  Bevalling: 100,
  "Baby verwacht op": 10,
  "Verloskundige (naam)": 120,
  Zorgverzekeraar: 120,
  "Aanvullende informatie": 3000,
  "Hoe heeft u mij gevonden": 100,
  _gotcha: 200,
} as const;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

async function readLimitedBody(request: Request): Promise<Buffer> {
  const contentLength = request.headers.get("content-length");

  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) {
      throw new Error("INVALID_CONTENT_LENGTH");
    }

    if (Number(contentLength) > MAX_REQUEST_SIZE) {
      throw new Error("REQUEST_TOO_LARGE");
    }
  }

  if (!request.body) {
    throw new Error("EMPTY_REQUEST_BODY");
  }

  const reader = request.body.getReader();
  const chunks: Buffer[] = [];
  let totalSize = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      totalSize += value.byteLength;

      if (totalSize > MAX_REQUEST_SIZE) {
        await reader.cancel();
        throw new Error("REQUEST_TOO_LARGE");
      }

      chunks.push(Buffer.from(value));
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks);
}

function getField(
  formData: FormData,
  name: keyof typeof fieldLimits,
): string | null {
  const value = formData.get(name);

  if (value === null) {
    return "";
  }

  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim();

  if (normalized.length > fieldLimits[name]) {
    return null;
  }

  return normalized;
}

function isValidEmail(value: string): boolean {
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
    value.length <= 254
  );
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return (
    forwardedFor?.split(",")[0]?.trim() ||
    realIp?.trim() ||
    "unknown"
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  if (!contentType.toLowerCase().startsWith("multipart/form-data;")) {
    return errorResponse(
      "Het formulier bevat een ongeldig verzoek.",
      415,
    );
  }

  let body: Buffer;

  try {
    body = await readLimitedBody(request);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "REQUEST_TOO_LARGE"
    ) {
      return errorResponse(
        "Het formulier is te groot. Probeer het opnieuw.",
        413,
      );
    }

    return errorResponse(
      "Het formulier kon niet worden gelezen.",
      400,
    );
  }

  let formData: FormData;

  try {
    const requestBody = new Uint8Array(body);

    const formRequest = new Request(request.url, {
      method: "POST",
      headers: request.headers,
      body: requestBody,
    });

    formData = await formRequest.formData();
  } catch {
    return errorResponse(
      "Het formulier kon niet worden gelezen.",
      400,
    );
  }

  const honeypot = getField(formData, "_gotcha");

  if (honeypot === null) {
    return errorResponse(
      "Het formulier bevat ongeldige gegevens.",
      400,
    );
  }

  if (honeypot.length > 0) {
    return NextResponse.json({
      message: "Bedankt voor je aanvraag.",
    });
  }

  let rateLimitResult;

  try {
    rateLimitResult = await checkContactRateLimit(
      getClientIp(request),
    );
  } catch {
    return errorResponse(
      "Het formulier is tijdelijk niet beschikbaar. Probeer het later opnieuw.",
      503,
    );
  }

  if (!rateLimitResult.success) {
    const retryAfter = Math.max(
      1,
      Math.ceil((rateLimitResult.reset - Date.now()) / 1000),
    );

    return NextResponse.json(
      {
        message:
          "Je hebt kort achter elkaar meerdere aanvragen verstuurd. Probeer het over enkele minuten opnieuw.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
        },
      },
    );
  }

  const fields = Object.keys(fieldLimits).filter(
    (name) => name !== "_gotcha",
  ) as Array<keyof typeof fieldLimits>;

  const values = new Map<string, string>();

  for (const field of fields) {
    const value = getField(formData, field);

    if (value === null) {
      return errorResponse(
        "Een of meer ingevulde velden bevatten te veel tekens of ongeldige gegevens.",
        400,
      );
    }

    values.set(field, value);
  }

  const data: ContactFormData = {
    name: values.get("Naam") || "",
    email: (values.get("E-mail") || "").toLowerCase(),
    phone: values.get("Telefoon") || "",
    location: values.get("Postcode en woonplaats") || "",
    birthType: values.get("Bevalling") || "",
    dueDate: values.get("Baby verwacht op") || "",
    midwife: values.get("Verloskundige (naam)") || "",
    insurer: values.get("Zorgverzekeraar") || "",
    message: values.get("Aanvullende informatie") || "",
    referral: values.get("Hoe heeft u mij gevonden") || "",
  };

  if (
    !data.name ||
    !data.email ||
    !data.phone ||
    !data.location ||
    !data.birthType ||
    !data.dueDate ||
    !data.referral
  ) {
    return errorResponse(
      "Vul alle verplichte velden correct in.",
      400,
    );
  }

  if (!isValidEmail(data.email)) {
    return errorResponse(
      "Vul een geldig e-mailadres in.",
      400,
    );
  }

  if (data.phone.length < 7) {
    return errorResponse(
      "Vul een geldig telefoonnummer in.",
      400,
    );
  }

  if (!isValidDate(data.dueDate)) {
    return errorResponse(
      "Vul een geldige uitgerekende datum in.",
      400,
    );
  }

  if (
    !allowedBirthTypes.includes(
      data.birthType as (typeof allowedBirthTypes)[number],
    )
  ) {
    return errorResponse(
      "Selecteer een geldige bevallingsoptie.",
      400,
    );
  }

  if (
    !allowedReferralSources.includes(
      data.referral as (typeof allowedReferralSources)[number],
    )
  ) {
    return errorResponse(
      "Selecteer een geldige herkomstoptie.",
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || !apiKey.startsWith("re_")) {
    return errorResponse(
      "Het formulier is tijdelijk niet beschikbaar. Probeer het later opnieuw.",
      503,
    );
  }

  const resend = new Resend(apiKey);

  const sender =
    `Kraamzorg ’t Gouden Wiegje <${siteConfig.email}>`;

  const internalEmail = createInternalNotification(data);

  try {
    const internalResult = await resend.emails.send({
      from: sender,
      to: [siteConfig.email],
      replyTo: data.email,
      subject: "Nieuwe kraamzorgaanvraag via de website",
      html: internalEmail.html,
      text: internalEmail.text,
    });

    if (internalResult.error) {
      return errorResponse(
        "Je aanvraag kon niet worden verzonden. Probeer het later opnieuw.",
        502,
      );
    }
  } catch {
    return errorResponse(
      "Je aanvraag kon niet worden verzonden. Probeer het later opnieuw.",
      502,
    );
  }

  try {
    const confirmation = createCustomerConfirmation(data.name);

    await resend.emails.send({
      from: sender,
      to: [data.email],
      subject: "Bedankt voor je aanvraag | Kraamzorg ’t Gouden Wiegje",
      html: confirmation.html,
      text: confirmation.text,
    });
  } catch {
    // Geen persoonsgegevens of formulierinhoud loggen.
  }

  return NextResponse.json({
    message:
      "Bedankt voor je aanvraag. Je bericht is verzonden. Vania neemt persoonlijk contact met je op.",
  });
}
