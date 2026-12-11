"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { parseEnquiry, type Enquiry, type FieldErrors } from "@/lib/enquiry/schema";
import { allow } from "@/lib/enquiry/rate-limit";
import { getTransport } from "@/lib/enquiry/transport";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Enquiry; consent: boolean }
  | { status: "error"; message: string; values: Enquiry; consent: boolean }
  | { status: "sent" };

const MIN_FILL_MS = 2500;

export async function sendEnquiry(_previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const { values, errors } = parseEnquiry(form);
  const consent = form.get("consent") === "yes";

  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values, consent };

  // Spam traps. A filled trap field, or a complete form sent faster than a
  // person could type it, is answered as if it had been sent and is dropped.
  const trap = form.get("company");
  const started = Number(form.get("started"));
  const tooFast = Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS;
  if ((typeof trap === "string" && trap.length > 0) || tooFast) return { status: "sent" };

  const h = await headers();
  const address = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const sender = createHash("sha256").update(address).digest("hex");
  if (!allow(sender)) {
    return {
      status: "error",
      values,
      consent,
      message: "We have received several enquiries from this connection. Please wait a while before sending another.",
    };
  }

  try {
    await getTransport().send(values);
  } catch (error) {
    console.error("[enquiry] delivery failed:", error instanceof Error ? error.message : error);
    return {
      status: "error",
      values,
      consent,
      message: "We could not send your enquiry just now. Nothing was lost on your side. Please try again in a moment.",
    };
  }
  return { status: "sent" };
}
