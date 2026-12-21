import type { Inquiry } from "@workspace/db";

type InquiryNotification = Pick<
  Inquiry,
  | "firstName"
  | "lastName"
  | "company"
  | "phone"
  | "email"
  | "propertyType"
  | "location"
  | "areaSqm"
  | "frequency"
  | "services"
  | "message"
>;

export type EmailDeliveryResult = "sent" | "not_configured";

export async function sendInquiryNotification(
  inquiry: InquiryNotification,
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.INQUIRY_NOTIFICATION_EMAIL ?? process.env.ADMIN_EMAIL;

  if (!apiKey || !from || !to) {
    return "not_configured";
  }

  const safeName = `${inquiry.firstName} ${inquiry.lastName}`.replace(
    /[\r\n]+/g,
    " ",
  );
  const lines = [
    `Neue Reinigungsanfrage von ${safeName}`,
    "",
    `Unternehmen: ${inquiry.company || "Nicht angegeben"}`,
    `E-Mail: ${inquiry.email}`,
    `Telefon: ${inquiry.phone || "Nicht angegeben"}`,
    `Objektart: ${inquiry.propertyType}`,
    `Standort: ${inquiry.location}`,
    `Fläche: ${inquiry.areaSqm ? `${inquiry.areaSqm} m²` : "Nicht angegeben"}`,
    `Häufigkeit: ${inquiry.frequency}`,
    `Zusatzleistungen: ${inquiry.services.join(", ") || "Keine angegeben"}`,
    "",
    "Nachricht:",
    inquiry.message || "Keine Nachricht angegeben.",
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Neue Anfrage: ${safeName}`,
      text: lines.join("\n"),
      reply_to: inquiry.email,
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend returned HTTP ${response.status}`);
  }

  return "sent";
}
