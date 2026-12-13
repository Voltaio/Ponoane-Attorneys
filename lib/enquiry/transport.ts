import { AREAS, type Enquiry } from "./schema";

/**
 * Enquiry delivery sits behind this one interface, so the sending service can
 * be chosen with the hosting, later, without touching the form.
 *
 * Transports:
 * - "resend": production. Sends a plain-text email through Resend's HTTPS API
 *   (no SDK). Needs RESEND_API_KEY, ENQUIRY_FROM (an address on a domain
 *   verified in Resend) and ENQUIRY_TO (the firm's inbox). Replies go to the
 *   enquirer.
 * - "console": development only. Writes the enquiry to the server log.
 * With no transport configured, sending fails honestly and the visitor is told so.
 */
export interface EnquiryTransport {
  send(enquiry: Enquiry): Promise<void>;
}

const consoleTransport: EnquiryTransport = {
  async send(enquiry) {
    console.info("[enquiry] received (development transport, not delivered anywhere):", {
      ...enquiry,
      message: `${enquiry.message.slice(0, 80)}${enquiry.message.length > 80 ? "..." : ""}`,
    });
  },
};

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const SEND_TIMEOUT_MS = 10_000;

/** One line, no control characters, so header fields stay single-line. */
const oneLine = (value: string, max: number) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not set.`);
  return value;
}

export function composeEnquiryEmail(enquiry: Enquiry) {
  const area = AREAS.find((a) => a.value === enquiry.area)?.label ?? enquiry.area;
  const subject = oneLine(`Website enquiry: ${area}, from ${enquiry.name}`, 200);
  const text = [
    "A new enquiry arrived through the website contact form.",
    "",
    `Name: ${oneLine(enquiry.name, 100)}`,
    `Email: ${oneLine(enquiry.email, 254)}`,
    `Telephone: ${enquiry.telephone ? oneLine(enquiry.telephone, 24) : "not given"}`,
    `Area: ${area}`,
    "",
    "Message:",
    enquiry.message,
    "",
    "Reply to this email to answer the sender directly. The sender confirmed the privacy notice before sending.",
  ].join("\n");
  return { subject, text };
}

const resendTransport: EnquiryTransport = {
  async send(enquiry) {
    const apiKey = required("RESEND_API_KEY");
    const from = required("ENQUIRY_FROM");
    const to = required("ENQUIRY_TO")
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
    const { subject, text } = composeEnquiryEmail(enquiry);

    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, reply_to: oneLine(enquiry.email, 254) }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      // The body names the problem (for example an unverified domain); never the enquiry itself.
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      throw new Error(`Resend answered ${response.status}: ${detail}`);
    }
  },
};

export function getTransport(): EnquiryTransport {
  const kind = process.env.ENQUIRY_TRANSPORT;
  if (kind === "resend") return resendTransport;
  if (kind === "console") return consoleTransport;
  throw new Error("No enquiry transport is configured. Set ENQUIRY_TRANSPORT.");
}
