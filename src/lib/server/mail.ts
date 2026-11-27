import 'server-only';

import nodemailer from 'nodemailer';
import type { ContactInput } from '@/lib/schemas/contact';
import { getPrivateSMTPConfig } from '@/lib/server/env';

export async function sendContactMessage(
  input: ContactInput,
): Promise<boolean> {
  const config = getPrivateSMTPConfig();
  if (!config) return false;

  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure,
    auth: { user: config.user, pass: config.password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    tls: { rejectUnauthorized: true, minVersion: 'TLSv1.2' },
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  });

  try {
    const result = await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: input.email,
      subject: `Bulmar Tech website · ${input.product}`,
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Product / topic: ${input.product}`,
        '',
        input.message,
      ].join('\n'),
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    // SMTP acceptance is not a guarantee of delivery to the recipient's inbox.
    return result.accepted.some((recipient: string | { address: string }) => {
      const address =
        typeof recipient === 'string' ? recipient : recipient.address;
      return address.toLowerCase() === config.to.toLowerCase();
    });
  } finally {
    transport.close();
  }
}
