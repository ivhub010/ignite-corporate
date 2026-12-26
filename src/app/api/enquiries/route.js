import { NextResponse } from "next/server";
import forms from "@/data/forms";
import { site } from "@/data/site";

export const runtime = "nodejs";

const respond = (message, status) => NextResponse.json({ message }, { status });

export async function POST(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 20000) return respond("The enquiry is too large.", 413);
  let payload;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return respond("The enquiry is too large.", 413);
    payload = JSON.parse(raw);
  } catch {
    return respond("Invalid enquiry.", 400);
  }

  const kind = payload?.kind;
  if (!["contact", "screening"].includes(kind))
    return respond("Invalid enquiry type.", 400);
  if (payload.website) return respond("Unable to process your enquiry.", 400);
  const schema = forms[kind];
  const values = {};
  for (const field of schema.fields) {
    const value =
      typeof payload[field.name] === "string" ? payload[field.name].trim() : "";
    if (field.required && !value)
      return respond(`${field.label} is required.`, 400);
    if (
      value.length >
      (field.type === "textarea" ? 4000 : field.type === "email" ? 254 : 200)
    )
      return respond(`${field.label} is too long.`, 400);
    if (field.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
      return respond("Please enter a valid email address.", 400);
    if (field.options && !field.options.includes(value))
      return respond(`Invalid ${field.label.toLowerCase()}.`, 400);
    values[field.name] = value;
  }
  if (
    !Array.isArray(payload.interests) ||
    payload.interests.length > schema.choices.length ||
    payload.interests.some((item) => !schema.choices.includes(item))
  ) {
    return respond("Invalid service or assessment selection.", 400);
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || site.email;
  if (!apiKey || !from)
    return respond("Online enquiries are not configured yet.", 503);

  const subject =
    kind === "screening"
      ? "New biometric screening enquiry"
      : "New corporate wellness enquiry";
  const content = [
    subject,
    "",
    ...schema.fields.map(
      (field) => `${field.label}: ${values[field.name] || "Not provided"}`,
    ),
    `${schema.choiceLabel}: ${payload.interests.join(", ") || "Not specified"}`,
  ].join("\n");

  try {
    const result = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: from, name: site.name },
        reply_to: { email: values.email },
        subject,
        content: [{ type: "text/plain", value: content }],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (result.status !== 202) {
      console.error("Enquiry email provider rejected request:", result.status);
      return respond("We could not send your enquiry at this time.", 502);
    }
    return respond("Enquiry accepted for delivery.", 200);
  } catch {
    console.error("Enquiry email delivery failed.");
    return respond(
      "We could not reach the email service. Please try again.",
      502,
    );
  }
}
