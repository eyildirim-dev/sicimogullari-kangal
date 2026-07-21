import { Router, type IRouter } from "express";
import { Resend } from "resend";
import { SendContactMessageBody } from "@workspace/api-zod";

const router: IRouter = Router();

const BREEDER_EMAIL =
  process.env["CONTACT_TO_EMAIL"] ?? "info@sicimogullari-kangal.de";
// Default to Resend's shared sandbox sender. Once the breeder has verified
// `sicimogullari-kangal.de` in Resend, set CONTACT_FROM_EMAIL to e.g.
// "Sicimogullari Kangal <noreply@sicimogullari-kangal.de>".
const FROM_ADDRESS =
  process.env["CONTACT_FROM_EMAIL"] ??
  "Sicimogullari Kangal <onboarding@resend.dev>";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPlainText(label: string, value: string): string {
  return `${label}:\n${value}\n\n`;
}

router.post("/contact", async (req, res) => {
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn(
      { issues: parsed.error.issues },
      "Contact form validation failed",
    );
    return res.status(400).json({
      error:
        "Bitte überprüfen Sie Ihre Eingaben (Name, gültige E-Mail und Nachricht erforderlich).",
    });
  }

  const data = parsed.data;

  // Honeypot: real users never fill the hidden `website` field.
  if (data.website && data.website.trim().length > 0) {
    req.log.warn("Contact form honeypot triggered, dropping silently");
    return res.json({ ok: true });
  }

  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    req.log.error("RESEND_API_KEY is not configured");
    return res
      .status(500)
      .json({ error: "Mailversand ist derzeit nicht konfiguriert." });
  }

  const resend = new Resend(apiKey);

  const phoneLine = data.phone?.trim()
    ? formatPlainText("Telefon", data.phone.trim())
    : "";
  const phoneRowHtml = data.phone?.trim()
    ? `<tr><td style="padding:6px 12px;color:#888;">Telefon</td><td style="padding:6px 12px;color:#fff;">${escapeHtml(data.phone.trim())}</td></tr>`
    : "";

  const breederSubject = `Neue Anfrage über sicimogullari-kangal.de – ${data.name}`;
  const breederText =
    `Neue Kontaktanfrage über das Webformular.\n\n` +
    formatPlainText("Name", data.name) +
    formatPlainText("E-Mail", data.email) +
    phoneLine +
    formatPlainText("Nachricht", data.message);

  const breederHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#0a0a0a;padding:24px;color:#e5e5e5;">
      <h2 style="color:#c9a96e;font-family:Georgia,serif;margin:0 0 16px;">Neue Kontaktanfrage</h2>
      <p style="margin:0 0 16px;color:#aaa;">Eingegangen über sicimogullari-kangal.de</p>
      <table style="width:100%;border-collapse:collapse;background:#141414;border:1px solid #1f1f1f;">
        <tr><td style="padding:6px 12px;color:#888;width:120px;">Name</td><td style="padding:6px 12px;color:#fff;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding:6px 12px;color:#888;">E-Mail</td><td style="padding:6px 12px;color:#fff;"><a href="mailto:${escapeHtml(data.email)}" style="color:#c9a96e;">${escapeHtml(data.email)}</a></td></tr>
        ${phoneRowHtml}
      </table>
      <h3 style="color:#c9a96e;margin:24px 0 8px;">Nachricht</h3>
      <div style="white-space:pre-wrap;background:#141414;border:1px solid #1f1f1f;padding:16px;color:#e5e5e5;">${escapeHtml(data.message)}</div>
      <p style="margin-top:24px;color:#777;font-size:12px;">Antworten Sie direkt auf diese E-Mail – sie ist auf <strong>${escapeHtml(data.email)}</strong> eingestellt.</p>
    </div>
  `;

  const customerSubject = "Ihre Anfrage bei Sicimogullari Kangal";
  const customerText =
    `Sehr geehrte/r ${data.name},\n\n` +
    `vielen Dank für Ihre Nachricht. Ich habe Ihre Anfrage erhalten und melde mich persönlich, sobald es mir möglich ist.\n\n` +
    `Zur Übersicht hier nochmals Ihre Angaben:\n\n` +
    formatPlainText("Nachricht", data.message) +
    `Mit freundlichen Grüßen\n` +
    `Ergün Yildirim\n` +
    `Sicimogullari Kangal (VDH/FCI)\n` +
    `Waghäusel-Kirrlach\n${BREEDER_EMAIL}\n`;

  const customerHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#0a0a0a;padding:24px;color:#e5e5e5;">
      <h2 style="color:#c9a96e;font-family:Georgia,serif;margin:0 0 16px;">Vielen Dank für Ihre Nachricht</h2>
      <p>Sehr geehrte/r ${escapeHtml(data.name)},</p>
      <p>ich habe Ihre Anfrage erhalten und melde mich persönlich, sobald es mir möglich ist. Bitte beachten Sie, dass eine Antwort einige Tage in Anspruch nehmen kann.</p>
      <h3 style="color:#c9a96e;margin:24px 0 8px;">Ihre Nachricht</h3>
      <div style="white-space:pre-wrap;background:#141414;border:1px solid #1f1f1f;padding:16px;color:#e5e5e5;">${escapeHtml(data.message)}</div>
      <p style="margin-top:24px;">Mit freundlichen Grüßen<br/>
        <strong style="color:#c9a96e;">Ergün Yildirim</strong><br/>
        Sicimogullari Kangal (VDH/FCI)<br/>
        Waghäusel-Kirrlach<br/>
        <a href="mailto:${BREEDER_EMAIL}" style="color:#c9a96e;">${BREEDER_EMAIL}</a>
      </p>
    </div>
  `;

  try {
    const breederResult = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [BREEDER_EMAIL],
      replyTo: data.email,
      subject: breederSubject,
      text: breederText,
      html: breederHtml,
    });

    if (breederResult.error) {
      req.log.error(
        { err: breederResult.error },
        "Resend rejected breeder e-mail",
      );
      const isDev = process.env["NODE_ENV"] !== "production";
      return res.status(500).json({
        error: isDev
          ? `Mailversand fehlgeschlagen: ${breederResult.error.message}`
          : "Nachricht konnte nicht versendet werden.",
      });
    }

    const customerResult = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [data.email],
      replyTo: BREEDER_EMAIL,
      subject: customerSubject,
      text: customerText,
      html: customerHtml,
    });

    if (customerResult.error) {
      req.log.warn(
        { err: customerResult.error },
        "Resend rejected confirmation e-mail (breeder mail succeeded)",
      );
    }

    req.log.info(
      { breederId: breederResult.data?.id },
      "Contact form delivered",
    );

    return res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Failed to send contact e-mail");
    return res
      .status(500)
      .json({ error: "Nachricht konnte nicht versendet werden." });
  }
});

export default router;
