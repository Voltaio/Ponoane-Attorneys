import { services } from "@/content/services";

export const AREAS = [...services.map((s) => ({ value: s.slug, label: s.name })), { value: "other", label: "Something else, or not sure" }] as const;

export type Enquiry = {
  name: string;
  email: string;
  telephone: string;
  area: string;
  message: string;
};

export type FieldName = keyof Enquiry | "consent";
export type FieldErrors = Partial<Record<FieldName, string>>;

/** What the form shows after a submission. Shared by the server action and the preview stand-in. */
export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Enquiry; consent: boolean }
  | { status: "error"; message: string; values: Enquiry; consent: boolean }
  | { status: "sent" };

export const LIMITS = { name: 100, email: 254, telephone: 24, message: 2000, messageMin: 20 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEPHONE = /^[0-9+()\-\s.]{7,24}$/;

const text = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" ? v.replace(/\r\n/g, "\n").trim() : "";
};

/** Server-side validation. The browser's own checks are a convenience only. */
export function parseEnquiry(form: FormData): { values: Enquiry; errors: FieldErrors } {
  const values: Enquiry = {
    name: text(form, "name"),
    email: text(form, "email"),
    telephone: text(form, "telephone"),
    area: text(form, "area"),
    message: text(form, "message"),
  };
  const errors: FieldErrors = {};

  if (values.name.length < 2) errors.name = "Please tell us your name.";
  else if (values.name.length > LIMITS.name) errors.name = "Please shorten your name.";

  if (!values.email) errors.email = "Please give an email address so that we can reply.";
  else if (values.email.length > LIMITS.email || !EMAIL.test(values.email))
    errors.email = "That email address does not look complete. Please check it.";

  if (values.telephone && !TELEPHONE.test(values.telephone))
    errors.telephone = "Please use digits only, with spaces or a plus sign if needed.";

  if (!AREAS.some((a) => a.value === values.area)) errors.area = "Please choose the closest option.";

  if (values.message.length < LIMITS.messageMin)
    errors.message = "Please tell us a little more, in a sentence or two.";
  else if (values.message.length > LIMITS.message)
    errors.message = `Please keep your message under ${LIMITS.message} characters.`;

  if (form.get("consent") !== "yes") errors.consent = "Please confirm that you have read the notice.";

  return { values, errors };
}
