"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";

type Status = { kind: "idle" | "loading" | "success" | "error"; message: string };

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const email = new FormData(form).get("email");
    if (typeof email !== "string") return;
    setStatus({ kind: "loading", message: "Checking the connection…" });
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Signup could not be completed.");
      setStatus({ kind: "success", message: result.message || "You are subscribed." });
      form.reset();
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <div className="newsletter-form__row">
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
          aria-describedby="newsletter-note newsletter-status"
        />
        <button className="button button--primary newsletter-submit" type="submit" disabled={status.kind === "loading"}>
          {status.kind === "loading" ? <LoaderCircle className="spin" size={16} aria-hidden="true" /> : status.kind === "success" ? <Check size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          <span>{status.kind === "loading" ? "Sending" : status.kind === "success" ? "Joined" : "Subscribe"}</span>
        </button>
      </div>
      <p id="newsletter-note" className="newsletter-note">No noise. Just considered notes on engineering and what comes next.</p>
      <p id="newsletter-status" className={`form-status form-status--${status.kind}`} role="status" aria-live="polite">{status.message}</p>
    </form>
  );
}
