import {
  escapeHtml,
  formatDateNl,
  formatHtmlLines,
} from "@/lib/email/helpers";

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  location: string;
  birthType: string;
  dueDate: string;
  midwife: string;
  insurer: string;
  message: string;
  referral: string;
};

const colors = {
  green: "#385B50",
  gold: "#B79A62",
  ivory: "#F7F5EF",
  charcoal: "#343B38",
  muted: "#737C77",
  border: "#E8E6DF",
};

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:13px 15px;border-bottom:1px solid ${colors.border};width:38%;vertical-align:top;color:${colors.muted};font-size:13px;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:13px 15px;border-bottom:1px solid ${colors.border};vertical-align:top;color:${colors.charcoal};font-size:14px;font-weight:600;overflow-wrap:anywhere;">
        ${value ? formatHtmlLines(value) : "Niet ingevuld"}
      </td>
    </tr>
  `;
}

export function createInternalNotification(data: ContactFormData) {
  const html = `
    <!doctype html>
    <html lang="nl">
      <body style="margin:0;padding:30px 12px;background:${colors.ivory};font-family:Arial,Helvetica,sans-serif;color:${colors.charcoal};">
        <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid ${colors.border};">
          <div style="padding:30px 32px;background:${colors.green};">
            <p style="margin:0 0 9px;color:#E8DCC2;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
              Nieuwe websiteaanvraag
            </p>
            <h1 style="margin:0;color:#ffffff;font-family:Georgia,serif;font-size:27px;font-weight:normal;">
              Kraamzorg ’t Gouden Wiegje
            </h1>
          </div>

          <div style="padding:30px 32px;">
            <p style="margin:0 0 22px;color:${colors.charcoal};font-size:15px;line-height:1.7;">
              Er is een nieuwe aanvraag via het contactformulier ontvangen.
            </p>

            <h2 style="margin:0 0 12px;color:${colors.green};font-family:Georgia,serif;font-size:20px;font-weight:normal;">
              Contactgegevens
            </h2>

            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid ${colors.border};">
              ${row("Naam", data.name)}
              ${row("E-mailadres", data.email)}
              ${row("Telefoonnummer", data.phone)}
              ${row("Postcode en woonplaats", data.location)}
            </table>

            <h2 style="margin:28px 0 12px;color:${colors.green};font-family:Georgia,serif;font-size:20px;font-weight:normal;">
              Aanvraag kraamzorg
            </h2>

            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid ${colors.border};">
              ${row("Bevalling", data.birthType)}
              ${row("Verwachte datum", formatDateNl(data.dueDate))}
              ${row("Verloskundige", data.midwife)}
              ${row("Zorgverzekeraar", data.insurer)}
              ${row("Aanvullende informatie", data.message)}
              ${row("Gevonden via", data.referral)}
            </table>

            <div style="margin-top:25px;padding:17px 19px;background:${colors.ivory};border-left:3px solid ${colors.gold};">
              <p style="margin:0;color:${colors.charcoal};font-size:13px;line-height:1.7;">
                Je kunt rechtstreeks reageren op deze e-mail om contact op te nemen met de aanvrager.
              </p>
            </div>
          </div>

          <div style="padding:19px 32px;background:#FAFAF8;border-top:1px solid ${colors.border};">
            <p style="margin:0;color:${colors.muted};font-size:11px;line-height:1.6;">
              Kraamzorg ’t Gouden Wiegje · ${escapeHtml("info@kraamzorgtgoudenwiegje.nl")}
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = [
    "Nieuwe aanvraag via Kraamzorg ’t Gouden Wiegje",
    "",
    "CONTACTGEGEVENS",
    `Naam: ${data.name}`,
    `E-mail: ${data.email}`,
    `Telefoon: ${data.phone}`,
    `Postcode en woonplaats: ${data.location}`,
    "",
    "AANVRAAG",
    `Bevalling: ${data.birthType}`,
    `Verwachte datum: ${formatDateNl(data.dueDate)}`,
    `Verloskundige: ${data.midwife || "Niet ingevuld"}`,
    `Zorgverzekeraar: ${data.insurer || "Niet ingevuld"}`,
    `Aanvullende informatie: ${data.message || "Niet ingevuld"}`,
    `Gevonden via: ${data.referral}`,
  ].join("\n");

  return { html, text };
}