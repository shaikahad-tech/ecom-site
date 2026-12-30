"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail } from "@/lib/validation";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <label htmlFor="newsletter-email" className="visually-hidden">
        Email address for private dispatch
      </label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder="you@domain.com"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? "newsletter-error" : "newsletter-status"}
          required
          className="min-h-12 flex-1 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base text-[var(--lk-black)] placeholder:text-[var(--lk-grey-500)]"
        />
        <button
          type="submit"
          className="min-h-12 bg-[var(--lk-maroon)] px-7 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
        >
          Subscribe
        </button>
      </div>
      {error && (
        <p
          id="newsletter-error"
          role="alert"
          className="mt-2 text-xs text-[var(--lk-maroon)]"
        >
          {error}
        </p>
      )}
      <p
        id="newsletter-status"
        aria-live="polite"
        className="mt-2 text-xs text-[var(--lk-grey-700)]"
      >
        {submitted
          ? "Thank you. You are registered for seasonal releases."
          : "Seasonal lookbooks and private salon invitations. No noise."}
      </p>
    </form>
  );
}
