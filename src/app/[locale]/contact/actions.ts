"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
import { site } from "@/lib/site";

export async function sendContactMessage(input: unknown) {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, error: "invalid" as const };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_TO_EMAIL || site.email;

  if (!apiKey || !from) {
    return { ok: false as const, error: "unavailable" as const };
  }

  const { name, email, company, message } = parsed.data;
  const companyLine = company ? `Company: ${company}\n` : "";
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio — ${name}`,
      text: `${name} <${email}>\n${companyLine}\n${message}`,
    });

    if (error) {
      return { ok: false as const, error: "failed" as const };
    }
  } catch {
    return { ok: false as const, error: "failed" as const };
  }

  return { ok: true as const };
}
