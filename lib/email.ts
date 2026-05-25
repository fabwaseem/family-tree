import { logger } from "@/lib/logger";

type SendEmailOptions = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: string;
};

/**
 * Send a transactional email.
 *
 * In development, emails are logged to the console.
 * For production, replace the body with your email provider:
 *
 * ```ts
 * // Resend
 * import { Resend } from "resend";
 * const resend = new Resend(process.env.RESEND_API_KEY);
 * await resend.emails.send({ from, to, subject, html });
 *
 * // Postmark
 * import { ServerClient } from "postmark";
 * const client = new ServerClient(process.env.POSTMARK_API_KEY);
 * await client.sendEmail({ From: from, To: to, Subject: subject, HtmlBody: html });
 * ```
 */
export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const { to, subject, html, text } = options;

  if (process.env.NODE_ENV !== "production") {
    logger.info(`[Email] To: ${to} | Subject: ${subject}`);
    logger.debug(`[Email] Body:\n${text ?? html}`);
    return;
  }

  // TODO: Replace with your email provider.
  // For now, log a warning so it's obvious emails aren't being sent.
  logger.warn("sendEmail called in production but no email provider is configured", {
    to,
    subject,
  });
}
