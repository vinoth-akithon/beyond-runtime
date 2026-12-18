"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

type Status = { kind: "idle" | "loading" | "success" | "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "loading", message: "Sending your note…" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Message could not be sent.");
      setStatus({ kind: "success", message: result.message || "Message sent." });
      form.reset();
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__two">
        <label className="field-label">Your name<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>
        <label className="field-label">Email address<input name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label className="field-label">What&apos;s on your mind?<textarea name="message" rows={6} maxLength={5000} required placeholder="A project, a question, or an idea worth exploring…" /></label>
      <div className="contact-form__actions">
        <button className="button button--primary" type="submit" disabled={status.kind === "loading"}>
          {status.kind === "loading" ? <LoaderCircle className="spin" size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
          <span>{status.kind === "loading" ? "Sending" : "Send a note"}</span>
        </button>
        <p className={`form-status form-status--${status.kind}`} role="status" aria-live="polite">{status.message}</p>
      </div>
    </form>
  );
}
