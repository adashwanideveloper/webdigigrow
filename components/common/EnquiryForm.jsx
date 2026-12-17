"use client";

import { useEffect, useState, useTransition } from "react";
import { submitEnquiry } from "@/app/actions/enquiry";
import { business, whatsappLink } from "@/data/business";
import { attributionFields } from "@/lib/attribution";
import { track } from "@/lib/track";
import Icon from "@/components/ui/Icon";

// Wraps a form's fields (passed as children) and sends them to the
// submitEnquiry Server Action. The submit is handled here rather than through
// <form action>, so the visitor's typing is kept if validation fails.
export default function EnquiryForm({ source, className = "", children, onSent }) {
  const [result, setResult] = useState(null);
  const [pending, startTransition] = useTransition();
  // When the form appeared in the browser; the server ignores submits faster
  // than a person can type. Set after mount so server and browser HTML match.
  const [started, setStarted] = useState(0);
  useEffect(() => setStarted(Date.now()), []);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("page", window.location.pathname);
    for (const [key, value] of Object.entries(attributionFields())) if (value) formData.set(key, value);
    const summary = [formData.get("name"), formData.getAll("service").join(", "), formData.get("message")]
      .filter(Boolean)
      .join(" | ");

    startTransition(async () => {
      try {
        const res = await submitEnquiry(formData);
        setResult({ ...res, summary });
        if (res.ok) {
          track("generate_lead", { form: source });
          onSent?.();
        }
      } catch {
        setResult({ ok: false, error: "Something went wrong. Please WhatsApp or call us instead.", summary });
      }
    });
  }

  const waText = `Hello WebDigiGrow, ${result?.summary || "I want to discuss a project."}`;

  if (result?.ok) {
    return (
      <div className="enquiry-result enquiry-result--ok" role="status">
        <h4>Thank you{result.name ? `, ${result.name}` : ""}! Your enquiry has been sent.</h4>
        <p>We will get back to you shortly, usually the same working day. For a faster reply, message us on WhatsApp.</p>
        <div className="enquiry-result__actions">
          <a className="btn btn--wa btn--sm enquiry-result__btn--wa" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={16} /> Continue on WhatsApp
          </a>
          <a className="btn btn--dark btn--sm" href={`tel:${business.phone}`}>
            <Icon name="phone" size={16} /> {business.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className={`enquiry-form ${className}`.trim()} onSubmit={handleSubmit} aria-busy={pending}>
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="started" value={started} />
      <div className="enquiry-form__trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <fieldset className="enquiry-form__fields" disabled={pending}>
        {children}
      </fieldset>
      {pending ? <p className="enquiry-form__status" role="status">Sending your enquiry…</p> : null}
      {result && !result.ok ? (
        <p className="enquiry-form__status enquiry-form__status--error" role="alert">
          {result.error}{" "}
          <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          {" or call "}
          <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>.
        </p>
      ) : null}
    </form>
  );
}
