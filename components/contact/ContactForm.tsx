"use client";

import { useState, type FormEvent } from "react";
import {
  validateContactForm,
  type ContactField,
  type ContactFormValues,
  type FieldErrors,
} from "@/lib/validation";

const INITIAL: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors<ContactField>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: ContactField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues(INITIAL);
  };

  const errorProps = (field: ContactField) => ({
    "aria-invalid": errors[field] ? ("true" as const) : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-err` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <p className="text-xs text-[var(--lk-grey-500)]">
        Fields marked <span aria-hidden="true">*</span> are required.
      </p>

      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
        >
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => updateField("name", e.target.value)}
          {...errorProps("name")}
          className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
        />
        {errors.name && (
          <p
            id="contact-name-err"
            role="alert"
            className="mt-1 text-xs text-[var(--lk-maroon)]"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
        >
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={values.email}
          onChange={(e) => updateField("email", e.target.value)}
          {...errorProps("email")}
          className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
        />
        {errors.email && (
          <p
            id="contact-email-err"
            role="alert"
            className="mt-1 text-xs text-[var(--lk-maroon)]"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
        >
          Subject <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          {...errorProps("subject")}
          className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
        />
        {errors.subject && (
          <p
            id="contact-subject-err"
            role="alert"
            className="mt-1 text-xs text-[var(--lk-maroon)]"
          >
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          {...errorProps("message")}
          className="mt-2 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] p-4 text-base"
        />
        {errors.message && (
          <p
            id="contact-message-err"
            role="alert"
            className="mt-1 text-xs text-[var(--lk-maroon)]"
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="min-h-12 bg-[var(--lk-maroon)] px-8 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
      >
        Send Inquiry
      </button>

      {submitted && (
        <p
          role="status"
          aria-live="polite"
          className="border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-4 text-sm text-[var(--lk-black)]"
        >
          Thank you. Your inquiry has been noted for our client concierge team.
        </p>
      )}
    </form>
  );
}
