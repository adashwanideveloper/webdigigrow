"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryForm from "@/components/common/EnquiryForm";
import { BUDGET_GROUPS } from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { track } from "@/lib/track";

// A short, guided quote form: what to build, details, timing, contact.
// All steps live in one form (hidden until reached), so the answers are sent
// together through the normal enquiry action, with its spam checks and log.

const TYPES = [
  { key: "website", value: "Website", icon: "globe", note: "Company, service or landing site" },
  { key: "store", value: "Online store", icon: "cart", note: "Shopify, WooCommerce or custom" },
  { key: "app", value: "Mobile app", icon: "smartphone", note: "Android and iPhone" },
  { key: "webapp", value: "Web app or portal", icon: "layout", note: "Logins, portals and SaaS" },
  { key: "software", value: "CRM or business software", icon: "layers", note: "Leads, ERP, stock, billing" },
  { key: "dashboard", value: "Dashboard or reports", icon: "barChart", note: "Your numbers in one view" },
  { key: "automation", value: "WhatsApp or AI automation", icon: "whatsapp", note: "Replies, chatbots, workflows" },
  { key: "seo", value: "SEO & marketing", icon: "trendingUp", note: "Rank and win enquiries" },
  { key: "unsure", value: "Not sure yet", icon: "lightbulb", note: "We will help you decide" }
];

const STAGES = ["A new idea or first version", "Redesign or replace what we have", "Add to an existing system"];

const FEATURES = [
  "Online payments (UPI, cards)",
  "Bookings or appointments",
  "Customer logins",
  "Admin panel",
  "WhatsApp integration",
  "Hindi or other languages",
  "Connect to Tally, ERP or CRM",
  "Play Store and App Store launch",
  "Content writing",
  "SEO setup"
];

const TIMELINES = ["As soon as possible", "Within 1–2 months", "In 3 months or later", "Just exploring"];

const STEPS = ["Project", "Details", "Timing", "Contact"];

function Chips({ name, options, type = "checkbox" }) {
  return (
    <div className="pp-chips">
      {options.map((o) => (
        <label key={o} className="pp-chip">
          <input type={type} name={name} value={o} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

function Steps() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(0);
  const [hint, setHint] = useState(false);
  const heads = useRef([]);
  const typeBox = useRef(null);
  const moved = useRef(false);

  // A link such as /get-a-quote?type=dashboard ticks that option.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("type");
    const input = key && typeBox.current?.querySelector(`input[data-key="${CSS.escape(key)}"]`);
    if (input) {
      input.checked = true;
      setPicked(1);
    }
  }, []);

  // Move focus to the new step's heading, for keyboard and screen readers.
  useEffect(() => {
    if (moved.current) heads.current[step]?.focus();
  }, [step]);

  function go(to) {
    if (to > step && step === 0 && picked === 0) {
      setHint(true);
      return;
    }
    setHint(false);
    moved.current = true;
    setStep(to);
    track("planner_step", { step: to + 1 });
  }

  const head = (i, title, sub) => (
    <div className="pp-step__head">
      <h2 tabIndex={-1} ref={(el) => (heads.current[i] = el)}>
        {title}
      </h2>
      {sub ? <p>{sub}</p> : null}
    </div>
  );

  return (
    <>
      <ol className="pp-progress" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className={i === step ? "is-current" : i < step ? "is-done" : ""} aria-current={i === step ? "step" : undefined}>
            <span className="pp-progress__num">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
            <span className="pp-progress__label">{label}</span>
          </li>
        ))}
      </ol>

      <div className="pp-step" hidden={step !== 0}>
        {head(0, "What would you like to build?", "Choose one or more.")}
        <div
          className="pp-types"
          ref={typeBox}
          onChange={() => setPicked(typeBox.current.querySelectorAll("input:checked").length)}
        >
          {TYPES.map((t) => (
            <label key={t.key} className="pp-type">
              <input type="checkbox" name="service" value={t.value} data-key={t.key} />
              <span className="pp-type__icon">
                <Icon name={t.icon} size={20} />
              </span>
              <span>
                <strong>{t.value}</strong>
                <small>{t.note}</small>
              </span>
            </label>
          ))}
        </div>
        {hint ? (
          <p className="pp-hint" role="alert">
            Please choose at least one option, or pick &ldquo;Not sure yet&rdquo;.
          </p>
        ) : null}
        <div className="pp-nav">
          <span />
          <button type="button" className="btn btn--grad" onClick={() => go(1)}>
            Next <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      <div className="pp-step" hidden={step !== 1}>
        {head(1, "Tell us a little more", "Skip anything you are not sure about.")}
        <fieldset className="pp-group">
          <legend>Where are you starting from?</legend>
          <Chips name="stage" options={STAGES} type="radio" />
        </fieldset>
        <fieldset className="pp-group">
          <legend>Must-haves</legend>
          <Chips name="features" options={FEATURES} />
        </fieldset>
        <div className="pp-nav">
          <button type="button" className="btn btn--ghost" onClick={() => go(0)}>
            Back
          </button>
          <button type="button" className="btn btn--grad" onClick={() => go(2)}>
            Next <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      <div className="pp-step" hidden={step !== 2}>
        {head(2, "Timing and budget", "A rough idea helps us suggest the right approach.")}
        <fieldset className="pp-group">
          <legend>When do you want to start?</legend>
          <Chips name="timeline" options={TIMELINES} type="radio" />
        </fieldset>
        <div className="field pp-group">
          <label htmlFor="pp-budget">Budget range</label>
          <select id="pp-budget" name="budget" defaultValue="">
            <option value="">Select a range</option>
            <option>Not sure yet</option>
            {BUDGET_GROUPS.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="pp-nav">
          <button type="button" className="btn btn--ghost" onClick={() => go(1)}>
            Back
          </button>
          <button type="button" className="btn btn--grad" onClick={() => go(3)}>
            Next <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      <div className="pp-step" hidden={step !== 3}>
        {head(3, "Where should we send your quote?", "A phone number or an email is enough.")}
        <div className="form-grid">
          <div className="field">
            <label htmlFor="pp-name">Your name *</label>
            <input id="pp-name" type="text" name="name" autoComplete="name" required minLength={2} placeholder="Full name" />
          </div>
          <div className="field">
            <label htmlFor="pp-phone">Phone / WhatsApp</label>
            <input id="pp-phone" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="With country code if outside India" />
          </div>
          <div className="field">
            <label htmlFor="pp-email">Email</label>
            <input id="pp-email" type="email" name="email" autoComplete="email" placeholder="you@company.com" />
          </div>
          <div className="field">
            <label htmlFor="pp-company">Business name</label>
            <input id="pp-company" type="text" name="company" autoComplete="organization" placeholder="Optional" />
          </div>
          <div className="field field--full">
            <label htmlFor="pp-location">City and country</label>
            <input id="pp-location" type="text" name="location" autoComplete="address-level2" placeholder="e.g. Pune, India" />
          </div>
          <div className="field field--full">
            <label htmlFor="pp-message">Anything else we should know?</label>
            <textarea id="pp-message" name="message" placeholder="Your goals, reference websites or apps, deadlines" />
          </div>
        </div>
        <div className="pp-nav">
          <button type="button" className="btn btn--ghost" onClick={() => go(2)}>
            Back
          </button>
          <button type="submit" className="btn btn--grad">
            Send my project brief <Icon name="arrowRight" size={16} />
          </button>
        </div>
        <p className="form-note">
          <Icon name="shield" size={16} /> We reply the same working day (India time) with questions or a fixed quote. No spam.
        </p>
      </div>
    </>
  );
}

export default function ProjectPlanner() {
  return (
    <div className="pp-card">
      <EnquiryForm source="project-planner" className="pp-form">
        <Steps />
      </EnquiryForm>
    </div>
  );
}
