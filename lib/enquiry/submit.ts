import { parseEnquiry, type EnquiryState } from "./schema";

/**
 * Sends the enquiry form to the PHP handler that ships with the static site
 * (public/enquiry.php). The same checks run here first, so a visitor sees
 * mistakes at once; the handler repeats every check on the server, adds the
 * spam traps and the rate limit, and sends the email.
 */
/** Also the form's own action, used when JavaScript is off. */
export const ENQUIRY_ENDPOINT = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/enquiry.php`;
const UNREACHABLE = "We could not send your enquiry just now. Nothing was lost on your side. Please try again in a moment.";

type HandlerReply =
  | { status: "sent" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "error"; message: string };

export async function submitEnquiry(form: FormData): Promise<EnquiryState> {
  const { values, errors } = parseEnquiry(form);
  const consent = form.get("consent") === "yes";
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values, consent };

  let reply: HandlerReply;
  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      body: form,
      headers: { Accept: "application/json" },
      credentials: "same-origin",
      cache: "no-store",
    });
    reply = (await response.json()) as HandlerReply;
  } catch {
    return { status: "error", values, consent, message: UNREACHABLE };
  }

  if (reply.status === "sent") return { status: "sent" };
  if (reply.status === "invalid") return { status: "invalid", errors: reply.errors, values, consent };
  return { status: "error", values, consent, message: reply.status === "error" && reply.message ? reply.message : UNREACHABLE };
}
