import { escapeHtml } from "@/lib/email/helpers";

export function createCustomerConfirmation(name: string) {
  const firstName = name.trim().split(/\s+/)[0] || "daar";

  const html = `
    <!doctype html>
    <html lang="nl">
      <body style="margin:0;padding:30px 12px;background:#F7F5EF;font-family:Arial,Helvetica,sans-serif;color:#343B38;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #E8E6DF;">
          <div style="padding:32px;background:#385B50;">
            <p style="margin:0 0 10px;color:#E8DCC2;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
              Kraamzorg met aandacht
            </p>
            <h1 style="margin:0;color:#ffffff;font-family:Georgia,serif;font-size:28px;font-weight:normal;">
              ’t Gouden Wiegje
            </h1>
          </div>

          <div style="padding:34px 32px;">
            <h2 style="margin:0 0 18px;color:#385B50;font-family:Georgia,serif;font-size:25px;font-weight:normal;">
              Bedankt voor je aanvraag, ${escapeHtml(firstName)}.
            </h2>

            <p style="margin:0 0 16px;font-size:15px;line-height:1.8;">
              Je bericht is goed ontvangen. Bedankt voor je interesse in Kraamzorg ’t Gouden Wiegje.
            </p>

            <p style="margin:0 0 16px;font-size:15px;line-height:1.8;">
              Ik neem persoonlijk contact met je op om je aanvraag te bespreken.
            </p>

            <p style="margin:25px 0 0;font-size:15px;line-height:1.8;">
              Hartelijke groet,<br />
              <strong>Vania</strong><br />
              Kraamzorg ’t Gouden Wiegje
            </p>
          </div>

          <div style="padding:20px 32px;background:#FAFAF8;border-top:1px solid #E8E6DF;">
            <p style="margin:0;font-size:12px;line-height:1.7;color:#737C77;">
              <a href="mailto:info@kraamzorgtgoudenwiegje.nl" style="color:#385B50;text-decoration:none;">
                info@kraamzorgtgoudenwiegje.nl
              </a>
              <br />
              06 28 98 39 82
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = [
    `Bedankt voor je aanvraag, ${firstName}.`,
    "",
    "Je bericht is goed ontvangen.",
    "Ik neem persoonlijk contact met je op om je aanvraag te bespreken.",
    "",
    "Hartelijke groet,",
    "Vania",
    "Kraamzorg ’t Gouden Wiegje",
    "",
    "info@kraamzorgtgoudenwiegje.nl",
    "06 28 98 39 82",
  ].join("\n");

  return { html, text };
}