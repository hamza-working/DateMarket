"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { subscribeToNewsletter, type NewsletterState } from "@/lib/actions/newsletter-actions";

type Labels = {
  label: string;
  placeholder: string;
  button: string;
  sending: string;
  success: string;
  already: string;
  invalid: string;
  error: string;
};

export function NewsletterForm({ labels }: { labels: Labels }) {
  const [state, action, pending] = React.useActionState<NewsletterState, FormData>(
    subscribeToNewsletter,
    { status: "idle" }
  );
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const message =
    state.status === "success"
      ? labels.success
      : state.status === "already"
      ? labels.already
      : state.status === "invalid"
      ? labels.invalid
      : state.status === "error"
      ? labels.error
      : "";
  const isError = state.status === "invalid" || state.status === "error";

  return (
    <form ref={formRef} action={action} noValidate className="mx-auto mt-7 max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          {labels.label}
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={labels.placeholder}
          aria-invalid={isError}
          aria-describedby="newsletter-status"
          className="h-12 flex-1 rounded-full border border-palm-700 bg-white px-5 text-stone-900 placeholder:text-stone-500"
        />
        {/* Honeypot field: hidden from people, tempting for bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -start-[9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-400 px-8 font-semibold text-brand-950 transition-colors hover:bg-gold-300 disabled:opacity-70"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {pending ? labels.sending : labels.button}
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-6 text-sm ${isError ? "text-red-200" : "text-gold-300"}`}
      >
        {message}
      </p>
    </form>
  );
}
