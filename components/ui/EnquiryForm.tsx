"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { ENQUIRY_ENDPOINT, submitEnquiry } from "@/lib/enquiry/submit";
import { AREAS, LIMITS, type EnquiryState, type FieldName } from "@/lib/enquiry/schema";
import { Button } from "./Button";

const initial: EnquiryState = { status: "idle" };

/**
 * The enquiry form. It collects only what is needed to reply, validates in
 * the browser and again on the server (public/enquiry.php), and still works
 * without JavaScript, when the browser posts it to the handler directly. It
 * never asks for documents.
 */
export function EnquiryForm() {
  const [state, setState] = useState<EnquiryState>(initial);
  const [sending, startSending] = useTransition();
  const [started, setStarted] = useState("");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set on the client after mount, so the server can tell a person from a script.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStarted(String(Date.now()));
  }, []);

  useEffect(() => {
    if (state.status === "invalid" || state.status === "error") summary.current?.focus();
    if (state.status === "sent") done.current?.focus();
  }, [state]);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    startSending(async () => {
      const next = await submitEnquiry(form);
      startSending(() => setState(next));
    });
  };

  if (state.status === "sent") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="outline-none">
        <p className="eyebrow">Enquiry sent</p>
        <h2 className="display display-lg mt-6 max-w-[14ch]">Thank you. We have your message.</h2>
        <p className="mt-6 max-w-[48ch]">
          We will reply to the email address you gave. Sending an enquiry does not create an attorney and client
          relationship; that begins only once we have agreed to act for you.
        </p>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "error" ? state.values : undefined;
  const describe = (name: FieldName, hint?: string) =>
    [errors[name] ? `${name}-error` : null, hint ? `${name}-hint` : null].filter(Boolean).join(" ") || undefined;
  const errorFor = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      action={ENQUIRY_ENDPOINT || undefined}
      method="post"
      onSubmit={send}
      noValidate
      className="grid gap-7"
    >
      {state.status !== "idle" ? (
        <div ref={summary} tabIndex={-1} role="alert" className="border border-navy p-5 outline-none">
          {state.status === "error" ? (
            <p className="font-medium">{state.message}</p>
          ) : (
            <>
              <p className="font-medium">Please check the following before sending.</p>
              <ul className="mt-3 list-disc pl-5">
                {Object.entries(errors).map(([name, message]) => (
                  <li key={name}>
                    <a href={`#${name}`} className="underline underline-offset-4">
                      {message}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : null}

      <div className="grid gap-7 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="field-input"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            defaultValue={values?.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describe("name")}
          />
          {errorFor("name")}
        </div>
        <div className="field">
          <label htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            className="field-input"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            maxLength={LIMITS.email}
            defaultValue={values?.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describe("email")}
          />
          {errorFor("email")}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="telephone">
            Telephone <span className="font-normal text-quiet">(optional)</span>
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            inputMode="tel"
            className="field-input"
            autoComplete="tel"
            maxLength={LIMITS.telephone}
            defaultValue={values?.telephone}
            aria-invalid={errors.telephone ? true : undefined}
            aria-describedby={describe("telephone")}
          />
          {errorFor("telephone")}
        </div>
        <div className="field">
          <label htmlFor="area">
            What is it about?
          </label>
          {/* Keyed so the chosen option survives the reset React applies after a submission. */}
          <select
            key={values?.area ?? "unset"}
            id="area"
            name="area"
            className="field-input"
            required
            defaultValue={values?.area ?? ""}
            aria-invalid={errors.area ? true : undefined}
            aria-describedby={describe("area")}
          >
            <option value="" disabled>
              Choose one
            </option>
            {AREAS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
          {errorFor("area")}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          className="field-input"
          rows={6}
          required
          maxLength={LIMITS.message}
          defaultValue={values?.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describe("message", "hint")}
        />
        <p id="message-hint" className="text-sm">
          A few sentences are enough. Please do not include confidential details or attach documents. We will ask for
          those securely if we act for you.
        </p>
        {errorFor("message")}
      </div>

      {/* Not for people. Hidden from sight, from the tab order and from assistive technology. */}
      <div className="trap" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="started" value={started} />

      <div className="field">
        <label htmlFor="consent" className="flex min-h-11 items-start gap-4">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            value="yes"
            required
            defaultChecked={state.status === "invalid" || state.status === "error" ? state.consent : false}
            className="mt-1 size-5 shrink-0 accent-navy"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describe("consent")}
          />
          <span className="text-sm">
            I understand that sending this enquiry does not create an attorney and client relationship, and I have read
            how my information is used in the{" "}
            <Link href="/privacy-policy" className="underline underline-offset-4">
              privacy policy and POPIA notice
            </Link>
            .
          </span>
        </label>
        {errorFor("consent")}
      </div>

      <div>
        <Button type="submit" disabled={sending} aria-disabled={sending}>
          {sending ? "Sending" : "Send the enquiry"}
        </Button>
      </div>
    </form>
  );
}
