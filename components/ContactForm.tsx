"use client";

import { FormEvent, useRef, useState } from "react";
import { uiCopy } from "@/content/conversation";
import { track } from "@/lib/tracking";

export function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");
  const startedRef = useRef(false);
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    track("form_start");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    track("form_submit");
    if (!endpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${endpoint}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("success");
      track("form_success");
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  }

  if (!endpoint) {
    return (
      <div className="lime-form" aria-label="Direct contact options">
        <div className="lime-form-callout">
          <div>
            <p className="lime-form-eyebrow">{uiCopy.form.skipForm}</p>
            <p className="lime-form-callout-text">{uiCopy.form.bookDirect}</p>
          </div>
          <a className="lime-btn lime-btn-outline" href={uiCopy.calendly} target="_blank" rel="noopener noreferrer">
            {uiCopy.form.bookCall} ↗
          </a>
        </div>
        <p className="lime-form-status">{uiCopy.form.directFallback}</p>
        <a className="lime-btn lime-btn-primary" href={`mailto:${uiCopy.email}?subject=Project%20inquiry`}>
          Email {uiCopy.email}
        </a>
        <p className="lime-form-hint">{uiCopy.form.cleanBriefs}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onFocus={markStarted} className="lime-form" aria-label="Message Marco">
      <div className="lime-form-callout">
        <div>
          <p className="lime-form-eyebrow">{uiCopy.form.skipForm}</p>
          <p className="lime-form-callout-text">{uiCopy.form.bookDirect}</p>
        </div>
        <a className="lime-btn lime-btn-outline" href={uiCopy.calendly} target="_blank" rel="noopener noreferrer">
          {uiCopy.form.bookCall} ↗
        </a>
      </div>

      <label className="lime-field">
        <span>{uiCopy.form.name}</span>
        <input required name="name" autoComplete="name" placeholder={uiCopy.form.namePlaceholder} />
      </label>
      <label className="lime-field">
        <span>{uiCopy.form.email}</span>
        <input required type="email" name="email" autoComplete="email" placeholder={uiCopy.form.emailPlaceholder} />
      </label>
      <label className="lime-field">
        <span>{uiCopy.form.message}</span>
        <textarea required name="message" rows={5} placeholder={uiCopy.form.messagePlaceholder} />
      </label>
      <label className="hidden" aria-hidden="true">
        Company
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </label>

      <p className="lime-form-hint">{uiCopy.form.cleanBriefs}</p>
      <button type="submit" disabled={status === "sending"} className="lime-btn lime-btn-primary">
        {status === "sending" ? uiCopy.form.sending : uiCopy.form.send}
      </button>

      {status === "error" && (
        <p role="alert" className="lime-form-status">
          {uiCopy.form.error}{" "}
          <a className="underline" href={`mailto:${uiCopy.email}`}>
            {uiCopy.form.fallback}
          </a>
        </p>
      )}
      {status === "success" && (
        <p role="status" className="lime-form-status">
          {uiCopy.form.success}{" "}
          <a className="underline" href={uiCopy.calendly} target="_blank" rel="noopener noreferrer">
            {uiCopy.form.bookCall}
          </a>
        </p>
      )}
    </form>
  );
}
