import type { Enquiry } from "./schema";

/**
 * Enquiry delivery sits behind this one interface, so the sending service can
 * be chosen with the hosting, later, without touching the form.
 *
 * No email provider has been chosen. Until one is, the only transport is
 * "console", which writes the enquiry to the server log and is for
 * development only. With no transport configured, sending fails honestly and
 * the visitor is told so.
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

export function getTransport(): EnquiryTransport {
  const kind = process.env.ENQUIRY_TRANSPORT;
  if (kind === "console") return consoleTransport;
  // When a provider is chosen: add its transport here, read its key from an
  // environment variable and name that variable in .env.example.
  throw new Error("No enquiry transport is configured. Set ENQUIRY_TRANSPORT.");
}
