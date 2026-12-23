"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

// Phase types: each has its own pastel colour on the chart.
const kinds = { plan: { label: "Plan" }, design: { label: "Design" }, build: { label: "Build" }, test: { label: "Test" }, launch: { label: "Launch" } };

// Sample plans that match what each service page says about timelines.
const plans = [
  {
    id: "website",
    label: "Business website",
    icon: "globe",
    tone: "blue",
    weeks: 6,
    rows: [
      { name: "Discovery & sitemap", kind: "plan", s: 1, d: 1, you: "Share your services and goals" },
      { name: "Wireframes & content plan", kind: "design", s: 2, d: 1 },
      { name: "Desktop & mobile design", kind: "design", s: 2, d: 2, you: "Approve the design" },
      { name: "Development & CMS", kind: "build", s: 3, d: 3 },
      { name: "SEO, speed & testing", kind: "test", s: 5, d: 2 },
      { name: "Launch & Google setup", kind: "launch", s: 6, d: 1, you: "Go live" }
    ],
    gets: [
      "Sitemap and page-by-page plan",
      "Desktop and mobile designs",
      "Fast, SEO-ready website",
      "Search Console and Analytics set up",
      "Training to edit your content"
    ],
    stack: ["Next.js", "React", "WordPress", "Node.js", "Google Analytics 4"]
  },
  {
    id: "app",
    label: "Mobile app",
    icon: "smartphone",
    tone: "green",
    weeks: 10,
    rows: [
      { name: "Discovery & user flows", kind: "plan", s: 1, d: 1, you: "Agree the first-version features" },
      { name: "Clickable prototype", kind: "design", s: 2, d: 2 },
      { name: "App screen design", kind: "design", s: 3, d: 2, you: "Approve the screens" },
      { name: "App & API build", kind: "build", s: 4, d: 5 },
      { name: "Admin panel", kind: "build", s: 5, d: 4 },
      { name: "Testing on real phones", kind: "test", s: 8, d: 2, you: "Try the test build" },
      { name: "Store submission & launch", kind: "launch", s: 10, d: 1 }
    ],
    gets: [
      "Clickable prototype before coding",
      "Android and iOS apps",
      "Admin panel for your team",
      "API, database and push notifications",
      "Play Store and App Store listings"
    ],
    stack: ["React Native", "Flutter", "Node.js", "Firebase", "Google Maps"]
  },
  {
    id: "crm",
    label: "CRM",
    icon: "layers",
    tone: "violet",
    weeks: 8,
    rows: [
      { name: "Sales process mapping", kind: "plan", s: 1, d: 1, you: "Walk us through your process" },
      { name: "Data model & user roles", kind: "plan", s: 2, d: 1 },
      { name: "Pipeline & screen design", kind: "design", s: 2, d: 2, you: "Approve the screens" },
      { name: "Leads, tasks & reminders", kind: "build", s: 4, d: 3 },
      { name: "WhatsApp, email & forms", kind: "build", s: 5, d: 2 },
      { name: "Data import & testing", kind: "test", s: 7, d: 1 },
      { name: "Team training & go-live", kind: "launch", s: 8, d: 1, you: "Train your team" }
    ],
    gets: [
      "Pipeline built around your stages",
      "Roles and permissions",
      "Follow-up reminders and automation",
      "Reports dashboard",
      "Your existing data imported"
    ],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL", "WhatsApp Business API"]
  },
  {
    id: "software",
    label: "Custom software",
    icon: "code",
    tone: "teal",
    weeks: 12,
    rows: [
      { name: "Requirements & scope", kind: "plan", s: 1, d: 2, you: "Review the written scope" },
      { name: "Architecture & data design", kind: "plan", s: 2, d: 2 },
      { name: "UX & interface design", kind: "design", s: 3, d: 2, you: "Approve the design" },
      { name: "Sprint builds & demos", kind: "build", s: 5, d: 6, you: "Review each sprint demo" },
      { name: "Testing & security checks", kind: "test", s: 10, d: 2 },
      { name: "Deployment & training", kind: "launch", s: 12, d: 1 }
    ],
    gets: [
      "Written scope and architecture",
      "Web app with logins and roles",
      "APIs ready for future integrations",
      "Test and security report",
      "Source code and documentation"
    ],
    stack: ["Next.js", "Node.js", "Python", "PostgreSQL", "Docker"]
  }
];

// A sample project plan, drawn as a week-by-week chart, for each main service.
export default function LpPlan() {
  const [active, setActive] = useState(0);
  const plan = plans[active];

  return (
    <section className="section lp-plan" aria-labelledby="lp-plan-title">
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <h2 id="lp-plan-title">
            Your project, planned <span className="grad-text">week by week</span>
          </h2>
          <p>
            Before any work starts, you get a written plan like this one: every phase, when it happens and where we
            need your input. Pick a service to see a sample plan.
          </p>
        </div>

        <div className="lp-plan__tabs" role="tablist" aria-label="Sample plans" data-reveal>
          {plans.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`lp-plan-tab-${p.id}`}
              aria-selected={i === active}
              aria-controls="lp-plan-panel"
              className={`lp-plan__tab lp-icon--${p.tone}${i === active ? " is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="lp-plan__tab-icon">
                <Icon name={p.icon} size={18} />
              </span>
              {p.label}
            </button>
          ))}
        </div>

        <div
          className={`lp-plan__board lp-icon--${plan.tone}`}
          role="tabpanel"
          id="lp-plan-panel"
          aria-labelledby={`lp-plan-tab-${plan.id}`}
          data-reveal="scale"
        >
          <div className="lp-plan__chart" key={plan.id} style={{ "--weeks": plan.weeks }}>
            <div className="lp-plan__top">
              <div>
                <span className="lp-plan__kicker">Sample plan</span>
                <h3>{plan.label}</h3>
              </div>
              <span className="lp-plan__total">
                <Icon name="calendar" size={16} /> About {plan.weeks} weeks
              </span>
            </div>

            <ul className="lp-plan__legend" aria-label="Phase colours">
              {Object.entries(kinds).map(([id, k]) => (
                <li key={id} className={`lp-kind--${id}`}>
                  <i aria-hidden="true" />
                  {k.label}
                </li>
              ))}
            </ul>

            <div className="lp-plan__grid">
              <div className="lp-plan__weeks" aria-hidden="true">
                {Array.from({ length: plan.weeks }, (_, w) => (
                  <span key={w}>
                    <i>W</i>
                    {w + 1}
                  </span>
                ))}
              </div>

              <ol className="lp-plan__rows">
                {plan.rows.map((r, i) => (
                  <li key={r.name} className={`lp-plan__row lp-kind--${r.kind}`} style={{ "--i": i }}>
                    <div className="lp-plan__label">
                      <strong>{r.name}</strong>
                      {r.you ? (
                        <small>
                          <Icon name="users" size={12} /> You: {r.you}
                        </small>
                      ) : null}
                    </div>
                    <div className="lp-plan__track">
                      <span className="lp-plan__bar" style={{ gridColumn: `${r.s} / span ${r.d}` }}>
                        <span className="sr-only">
                          {kinds[r.kind].label}, week {r.s}
                          {r.d > 1 ? ` to ${r.s + r.d - 1}` : ""}
                        </span>
                        <em aria-hidden="true">{r.d > 1 ? `W${r.s}–${r.s + r.d - 1}` : `W${r.s}`}</em>
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

            </div>
          </div>

          <aside className="lp-plan__side" key={`${plan.id}-side`}>
            <h4>What you receive</h4>
            <ul className="lp-plan__gets">
              {plan.gets.map((g, i) => (
                <li key={g} style={{ "--i": i }}>
                  <Icon name="check" size={15} />
                  {g}
                </li>
              ))}
            </ul>
            <h4>Built with</h4>
            <ul className="lp-plan__stack">
              {plan.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="lp-plan__note">
              <Icon name="clock" size={16} />
              Weekly preview link and progress update, start to finish.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
