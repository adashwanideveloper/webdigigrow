import Icon from "@/components/ui/Icon";

// The six systems on the turntable (components/home/Turntable.jsx): one screen
// for the laptop, one for the phone. Drawn in HTML, decorative, placeholder
// names only. The CRM, store and WhatsApp screens are shared with the hero and
// the services. Base styles hs- and hp- are in styles/hero.css, these (ts-) in
// styles/turntable.css.

function Bar({ name, items = [], action }) {
  return (
    <div className="hs-bar">
      <b>{name}</b>
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
      <em>{action}</em>
    </div>
  );
}

/* ---------- Sales CRM ---------- */

export function LeadPhone() {
  return (
    <div className="hp ts-lead">
      <small>Lead 2087</small>
      <strong>XYZ Clinic</strong>
      <p>
        <em>
          <Icon name="phone" size="1.2em" /> Call
        </em>
        <em>
          <Icon name="whatsapp" size="1.2em" /> Chat
        </em>
      </p>
      {["Enquiry received", "Called, 6 minutes", "Quote sent", "Follow up at 4 pm"].map((t, i) => (
        <span key={t} style={{ "--i": i }}>
          <i>{i < 3 ? <Icon name="check" size="1em" /> : null}</i>
          {t}
        </span>
      ))}
    </div>
  );
}

/* ---------- Field sales ---------- */

export function FieldDesk() {
  return (
    <div className="hs ts-field">
      <Bar name="Live map" items={["Visits", "Orders", "Expenses"]} action="Plan beats" />
      <div>
        <svg viewBox="0 0 420 240" preserveAspectRatio="xMidYMid slice">
          <path className="is-park" d="M250 130h110v90H250zM-10 -10h90v90h-90z" />
          <path className="is-road" d="M-10 105H430M-10 200H430M110 -10V250M235 -10V250M375 -10V250M-10 20L430 260" />
          <path className="is-a" d="M30 200H110V105H235V50H375" pathLength="1" />
          <path className="is-b" d="M400 200H235V105" pathLength="1" />
          {[[110, 105], [235, 50], [375, 50], [235, 200]].map(([x, y], i) => (
            <g key={i} style={{ "--i": i }}>
              <circle cx={x} cy={y} r="11" />
            </g>
          ))}
        </svg>
        <section>
          {[
            ["North team", "8 of 11"],
            ["East team", "5 of 9"],
            ["South team", "7 of 7"]
          ].map(([a, b], i) => (
            <span key={a} style={{ "--v": [0.72, 0.55, 1][i], "--i": i }}>
              <b>{a}</b>
              <small>{b} visits</small>
              <i />
            </span>
          ))}
        </section>
      </div>
    </div>
  );
}

export function VisitPhone() {
  return (
    <div className="hp ts-visit">
      <small>Visit 5 of 11</small>
      <strong>PQR Stores</strong>
      <p>
        <Icon name="mapPin" size="1.2em" /> Checked in, 2:10 pm
      </p>
      {[
        ["Detergent, 1 kg", "12"],
        ["Dish bar, 200 g", "24"],
        ["Floor cleaner", "6"]
      ].map(([a, b]) => (
        <span key={a}>
          {a} <b>{b}</b>
        </span>
      ))}
      <em>Save order</em>
    </div>
  );
}

/* ---------- Clinic ---------- */

const visits = [
  [1, 1, 1, "Check-up", "a"],
  [1, 3, 2, "Root canal", "b"],
  [2, 2, 1, "Cleaning", "c"],
  [3, 1, 2, "Braces", "a"],
  [3, 4, 1, "Review", "c"],
  [4, 2, 2, "Implant", "b"],
  [5, 1, 1, "X-ray", "c"],
  [5, 3, 2, "Polish", "a"]
];

export function ClinicDesk() {
  return (
    <div className="hs ts-clinic">
      <Bar name="XYZ Clinic" items={["Patients", "Billing", "Reports"]} action="New visit" />
      <div>
        <div>
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
            <b key={d} className={i === 2 ? "is-today" : undefined} style={{ gridColumn: i + 1 }}>
              {d}
            </b>
          ))}
          {visits.map(([d, r, n, what, tone], i) => (
            <span key={what} className={`is-${tone}`} style={{ gridColumn: d, gridRow: `${r + 1} / span ${n}`, "--i": i }}>
              {what}
            </span>
          ))}
        </div>
        <section>
          <small>Now inside</small>
          <strong>14</strong>
          {["15, next", "16, 10 min", "17, 25 min"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </section>
      </div>
    </div>
  );
}

export function TokenPhone() {
  return (
    <div className="hp ts-token">
      <small>XYZ Clinic</small>
      <strong>You are next</strong>
      <i>15</i>
      <p>About 8 minutes</p>
      <em>Get directions</em>
    </div>
  );
}

/* ---------- Owner dashboard ---------- */

const orders = [30, 42, 36, 58, 52, 74, 88];
const leads = [18, 22, 30, 27, 38, 36, 49];
const line = (data) => data.map((v, i) => `${i ? "L" : "M"}${12 + i * 46} ${112 - v}`).join("");

export function DashDesk() {
  return (
    <div className="hs ts-dash">
      <Bar name="Business today" items={["Sales", "Stock", "Dues"]} action="Share" />
      <div>
        {[
          ["Orders", "126"],
          ["New leads", "58"],
          ["Dues collected", "82%"]
        ].map(([a, b]) => (
          <span key={a}>
            <small>{a}</small>
            <b>{b}</b>
          </span>
        ))}
        <svg viewBox="0 0 300 124" preserveAspectRatio="none">
          <path className="is-grid" d="M0 28H300M0 70H300M0 112H300" />
          <path className="is-a" d={line(orders)} pathLength="1" />
          <path className="is-b" d={line(leads)} pathLength="1" />
        </svg>
        <p>
          <i /> Orders <i /> Leads
        </p>
      </div>
    </div>
  );
}

export function SummaryPhone() {
  return (
    <div className="hp ts-sum">
      <small>Daily summary, 8 pm</small>
      <strong>Rs 4.8 lakh</strong>
      <p>Sales today</p>
      {[
        ["Orders", "126"],
        ["Low stock", "3 items"],
        ["Dues", "Rs 62,000"]
      ].map(([a, b]) => (
        <span key={a}>
          {a} <b>{b}</b>
        </span>
      ))}
      <em>Open dashboard</em>
    </div>
  );
}

/* ---------- WhatsApp automation ---------- */

export function FlowDesk() {
  const nodes = [
    ["message", "Message arrives", 4, 40],
    ["cpu", "Understands it", 36, 40],
    ["calendar", "Books a visit", 69, 12],
    ["fileText", "Sends the rate list", 69, 41],
    ["users", "Hands to a person", 69, 70]
  ];
  return (
    <div className="hs ts-flow">
      <Bar name="Enquiry flow" items={["Inbox", "Templates"]} action="Live" />
      <div>
        <svg viewBox="0 0 400 220" preserveAspectRatio="none">
          {["M100 108H150", "M240 108C265 108 255 48 278 48", "M240 108H278", "M240 108C265 108 255 172 278 172"].map((d, i) => (
            <g key={d} style={{ "--i": i }}>
              <path d={d} />
              <path className="is-pulse" d={d} pathLength="1" />
            </g>
          ))}
        </svg>
        {nodes.map(([icon, t, x, y], i) => (
          <span key={t} style={{ left: `${x}%`, top: `${y}%`, "--i": i }}>
            <i>
              <Icon name={icon} size="1.5em" />
            </i>
            <b>{t}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
