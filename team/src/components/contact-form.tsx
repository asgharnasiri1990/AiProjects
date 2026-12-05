"use client";

import { useState, type FormEvent } from "react";
import type { CtaFormCopy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { focusRing, latinLabel } from "@/lib/styles";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const fieldClass =
  "w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/40 focus:border-accent";

export function ContactForm({
  locale,
  text,
  email,
}: {
  locale: Locale;
  text: CtaFormCopy;
  email: string;
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "sent">("idle");

  function setField(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "company") {
      setErrors((current) => ({ ...current, [field]: undefined }));
      setStatus("idle");
    }
  }

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = text.invalidName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = text.invalidEmail;
    }
    if (values.message.trim().length < 10) next.message = text.invalidMessage;
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Honeypot: a real visitor never fills this hidden field.
    if (values.company) {
      setStatus("sent");
      return;
    }

    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("invalid");
      const first = (["name", "email", "message"] as const).find(
        (field) => next[field],
      );
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("sent");
    const subject = `ARTA CODE — ${values.name.trim()}`;
    const body = [
      `${text.name}: ${values.name.trim()}`,
      `${text.email}: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div id="contact-form" className="relative scroll-mt-24">
      <form
        aria-labelledby="contact-form-title"
        noValidate
        onSubmit={handleSubmit}
        className="relative overflow-hidden rounded-2xl border border-line/70 bg-[rgba(18,16,13,0.72)] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-md md:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(240,162,76,0.16),transparent_70%)]"
        />

        <div className="relative">
          <div className="flex items-start justify-between gap-4 border-b border-line/60 pb-5">
            <div>
              <p
                className={`font-mono text-[9px] text-accent ${latinLabel(locale, "tracking-[0.16em]")}`}
              >
                {text.tag}
              </p>
              <h3
                id="contact-form-title"
                className="mt-1 font-display text-lg font-semibold"
              >
                {text.title}
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="font-display text-2xl font-light leading-none text-accent/70"
            >
              ↗
            </span>
          </div>

          <div className="mt-6 grid gap-5">
            <label htmlFor="contact-name" className="block">
              <span
                className={`mb-1.5 block font-mono text-[9px] text-muted ${latinLabel(locale, "tracking-[0.14em]")}`}
              >
                {text.name}
              </span>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={values.name}
                onChange={(event) => setField("name", event.target.value)}
                placeholder={text.namePlaceholder}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={`${fieldClass} ${errors.name ? "border-[#ff9d8a]" : "border-line/70"}`}
              />
              {errors.name ? (
                <span
                  id="contact-name-error"
                  className="mt-1.5 block text-[10px] leading-5 text-[#ffb4a2]"
                >
                  {errors.name}
                </span>
              ) : null}
            </label>

            <label htmlFor="contact-email" className="block">
              <span
                className={`mb-1.5 block font-mono text-[9px] text-muted ${latinLabel(locale, "tracking-[0.14em]")}`}
              >
                {text.email}
              </span>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                dir="ltr"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder={text.emailPlaceholder}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                className={`${fieldClass} text-left ${errors.email ? "border-[#ff9d8a]" : "border-line/70"}`}
              />
              {errors.email ? (
                <span
                  id="contact-email-error"
                  className="mt-1.5 block text-[10px] leading-5 text-[#ffb4a2]"
                >
                  {errors.email}
                </span>
              ) : null}
            </label>

            <label htmlFor="contact-message" className="block">
              <span
                className={`mb-1.5 block font-mono text-[9px] text-muted ${latinLabel(locale, "tracking-[0.14em]")}`}
              >
                {text.message}
              </span>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={values.message}
                onChange={(event) => setField("message", event.target.value)}
                placeholder={text.messagePlaceholder}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${fieldClass} min-h-[112px] resize-y ${errors.message ? "border-[#ff9d8a]" : "border-line/70"}`}
              />
              {errors.message ? (
                <span
                  id="contact-message-error"
                  className="mt-1.5 block text-[10px] leading-5 text-[#ffb4a2]"
                >
                  {errors.message}
                </span>
              ) : null}
            </label>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={(event) => setField("company", event.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className={`btn-amber mt-6 inline-flex h-12 w-full items-center justify-center gap-3 rounded-full px-6 text-[13px] font-bold sm:w-auto ${focusRing}`}
          >
            {text.submit}
            <span aria-hidden="true">↗</span>
          </button>

          <p className="mt-4 text-[10px] leading-6 text-muted">{text.privacy}</p>
          <p className="mt-1 text-[10px] leading-6 text-muted">
            {text.direct}{" "}
            <a
              href={`mailto:${email}`}
              dir="ltr"
              className={`font-mono text-accent underline-offset-4 hover:underline ${focusRing}`}
            >
              {email}
            </a>
          </p>

          {status !== "idle" ? (
            <p
              role="status"
              aria-live="polite"
              className={`mt-4 rounded-lg border px-3 py-2 text-[10px] leading-6 ${
                status === "sent"
                  ? "border-accent/30 bg-accent/10 text-accent"
                  : "border-[#ff9d8a]/40 bg-[#ff9d8a]/10 text-[#ffb4a2]"
              }`}
            >
              {status === "sent" ? text.sent : text.error}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
