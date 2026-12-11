import { parseEnquiry, type EnquiryState } from "./schema";

/**
 * Stand-in for the enquiry action in the static preview bundle (see
 * scripts/preview-bundle.mjs). A static copy of the site has no server, so
 * this runs the same validation in the browser and then says plainly that
 * nothing was sent. It is never part of a real build.
 */
export async function sendEnquiry(_previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const { values, errors } = parseEnquiry(form);
  const consent = form.get("consent") === "yes";
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values, consent };
  return {
    status: "error",
    values,
    consent,
    message: "This is a preview copy of the website. Your entries passed every check, but a preview cannot send an enquiry, so nothing has been sent.",
  };
}
