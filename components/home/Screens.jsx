import Image from "next/image";
import Icon from "@/components/ui/Icon";

// Software screens for the home page, drawn in HTML and SVG so text stays
// sharp at any size. They are decorative (every use sits in an aria-hidden
// parent) and show made-up businesses and numbers. Sizes are in em, and the
// base size follows the width of the device, so a screen scales as one piece.
// Styles: styles/home-screens.css.

/* ---------- Devices ---------- */

export function Laptop({ children, className = "" }) {
  return (
    <div className={`dv-laptop ${className}`}>
      <div className="dv-laptop__lid">
        <div className="dv-screen">{children}</div>
      </div>
      <div className="dv-laptop__base" />
    </div>
  );
}

export function Phone({ children, className = "" }) {
  return (
    <div className={`dv-phone ${className}`}>
      <div className="dv-screen">
        <div className="ui-ph">
          <span className="ui-ph__status">
            <b>9:41</b>
            <i />
          </span>
          {children}
        </div>
      </div>
    </div>
  );
}

function App({ name, nav, on = 0, title, action, children }) {
  return (
    <div className="ui">
      <aside className="ui-side">
        <b className="ui-brand">
          <i>{name[0]}</i>
          {name}
        </b>
        {nav.map(([icon, label], i) => (
          <span key={label} className={i === on ? "is-on" : undefined}>
            <Icon name={icon} size="1.3em" />
            {label}
          </span>
        ))}
      </aside>
      <div className="ui-main">
        <header className="ui-top">
          <strong>{title}</strong>
          <span className="ui-find">
            <Icon name="search" size="1.1em" /> Search
          </span>
          {action ? <em>{action}</em> : null}
          <i className="ui-ava">AD</i>
        </header>
        {children}
      </div>
    </div>
  );
}

/* ---------- 1. Owner dashboard ---------- */

const orders = [142, 150, 147, 163, 158, 176, 188, 204];
const leads = [34, 38, 36, 44, 41, 47, 52, 58];
const px = (i) => 26 + i * 37;
const py = (v) => Math.round((152 - v * 0.68) * 10) / 10;
const line = (data) => data.map((v, i) => `${i ? "L" : "M"}${px(i)} ${py(v)}`).join("");

function OrdersChart() {
  return (
    <svg viewBox="0 0 330 172" className="ui-line">
      {[0, 100, 200].map((v) => (
        <g key={v}>
          <path className="ui-line__grid" d={`M26 ${py(v)}H285`} />
          <text x="0" y={py(v) + 3}>
            {v}
          </text>
        </g>
      ))}
      <path className="ui-line__a" pathLength="1" d={line(orders)} />
      <path className="ui-line__b" pathLength="1" d={line(leads)} />
      <circle className="ui-line__dot is-a" cx={px(7)} cy={py(204)} r="4" />
      <circle className="ui-line__dot is-b" cx={px(7)} cy={py(58)} r="4" />
      <text className="ui-line__name" x="293" y={py(204) + 3}>
        Orders
      </text>
      <text className="ui-line__name" x="293" y={py(58) + 3}>
        Leads
      </text>
      {["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map((w, i) => (
        <text key={w} x={px(i)} y="169" textAnchor="middle">
          {w}
        </text>
      ))}
    </svg>
  );
}

export function DashScreen() {
  return (
    <App
      name="Overview"
      title="Business overview"
      action="Export"
      nav={[
        ["barChart", "Overview"],
        ["cart", "Orders"],
        ["users", "Leads"],
        ["layers", "Stock"],
        ["fileText", "Billing"],
        ["truck", "Dispatch"]
      ]}
    >
      <div className="ui-kpis">
        {[
          ["Orders", "1,284", "+12%", "blue"],
          ["New leads", "318", "+8%", "amber"],
          ["Sent on time", "96%", "+3%", "green"],
          ["Dues collected", "82%", "+5%", "pink"]
        ].map(([k, v, d, tone]) => (
          <span key={k} className={`is-${tone}`}>
            <small>{k}</small>
            <b>{v}</b>
            <em>{d}</em>
          </span>
        ))}
      </div>
      <div className="ui-cols">
        <section className="ui-card is-wide">
          <strong className="ui-head">Orders and leads, last 8 weeks</strong>
          <OrdersChart />
        </section>
        <section className="ui-card">
          <strong className="ui-head">Where leads come from</strong>
          {[
            ["Google", 46],
            ["WhatsApp", 28],
            ["Ads", 17],
            ["Referral", 9]
          ].map(([k, v], i) => (
            <span key={k} className="ui-hbar" style={{ "--v": `${v}%`, "--i": i }}>
              <small>{k}</small>
              <i>
                <b />
              </i>
              <em>{v}%</em>
            </span>
          ))}
        </section>
      </div>
      <section className="ui-card ui-rows">
        {[
          ["#1042", "Sharma Fabricators", "SS pipe, 2 inch", "Dispatched", "green"],
          ["#1043", "Gupta Stores", "18 cartons", "Packed", "blue"],
          ["#1044", "Verma & Co", "Coil, cut to width", "New", "amber"]
        ].map(([id, who, what, state, tone]) => (
          <span key={id}>
            <b>{id}</b>
            <i>{who}</i>
            <small>{what}</small>
            <em className={`is-${tone}`}>{state}</em>
          </span>
        ))}
      </section>
    </App>
  );
}

export function DashPhone() {
  return (
    <Phone>
      <p className="ui-ph__title">Daily summary</p>
      <div className="ui-ph__sum">
        {[
          ["Orders", "47"],
          ["New leads", "12"],
          ["Sent", "39"],
          ["Low stock", "3"]
        ].map(([k, v]) => (
          <span key={k}>
            <b>{v}</b>
            <small>{k}</small>
          </span>
        ))}
      </div>
      <div className="ui-ph__bars">
        {[
          ["M", 52],
          ["T", 64],
          ["W", 58],
          ["T", 76],
          ["F", 88],
          ["S", 100]
        ].map(([d, v], i) => (
          <span key={i} style={{ "--v": `${v}%`, "--i": i }}>
            <i />
            <small>{d}</small>
          </span>
        ))}
      </div>
      <div className="ui-ph__card is-warn">
        <Icon name="zap" size="1.5em" />
        <span>
          <b>Low stock</b>
          <small>SS 304 sheet, 1.2 mm</small>
        </span>
      </div>
      <span className="ui-ph__btn">Open dashboard</span>
    </Phone>
  );
}

/* ---------- 2. Sales CRM ---------- */

function LeadCard({ d, className = "" }) {
  return (
    <div className={`ui-lead ${className}`}>
      <b>{d[0]}</b>
      <small>{d[1]}</small>
      <span>
        <em className={`is-${d[3]}`}>{d[2]}</em>
        <i>{d[4]}</i>
      </span>
    </div>
  );
}

export function CrmScreen() {
  const cols = [
    ["New", 12, "blue", [["Sharma Clinic", "Website and booking", "Google", "blue", "RK"], ["Royal Sweets", "Ordering app", "Instagram", "pink", "NS"], ["Bluebell School", "Admissions CRM", "Referral", "green", "RK"]]],
    ["Contacted", 8, "amber", [["Verma & Co", "Billing software", "WhatsApp", "green", "AM"], null, ["Metro Movers", "Driver app", "Website", "blue", "NS"]]],
    ["Quoted", 5, "pink", [["Bansal Tubes", "Dealer portal", "IndiaMART", "amber", "RK"], null, ["Green Leaf", "Online store", "Google", "blue", "AM"]]],
    ["Won", 3, "green", [["Mehta Agencies", "CRM, 12 users", "Referral", "green", "NS"], ["Kapoor Steel", "Website", "Google", "blue", "RK"]]]
  ];
  return (
    <App
      name="Pipeline"
      title="Sales pipeline"
      action="+ Add lead"
      on={1}
      nav={[
        ["barChart", "Overview"],
        ["layers", "Pipeline"],
        ["users", "Leads"],
        ["calendar", "Tasks"],
        ["fileText", "Quotes"],
        ["message", "Inbox"]
      ]}
    >
      <div className="ui-kan">
        {cols.map(([name, n, tone, cards]) => (
          <div key={name}>
            <strong className={`ui-head is-${tone}`}>
              {name} <i>{n}</i>
            </strong>
            {cards.map((c, i) => (c ? <LeadCard key={c[0]} d={c} /> : <span key={i} className="ui-lead is-slot" />))}
          </div>
        ))}
        <LeadCard d={["Gupta Stores", "Field sales app", "Call at 4 pm", "amber", "AM"]} className="is-moving" />
        <svg className="ui-cursor" viewBox="0 0 24 24">
          <path d="M5 3v16l4.5-4.2 3 6.6 3.2-1.4-3-6.4 6.3-.2z" />
        </svg>
      </div>
    </App>
  );
}

export function CrmPhone() {
  return (
    <Phone>
      <p className="ui-ph__title">Gupta Stores</p>
      <small className="ui-ph__sub">Field sales app, from WhatsApp</small>
      <div className="ui-ph__acts">
        <span>
          <Icon name="phone" size="1.5em" /> Call
        </span>
        <span className="is-green">
          <Icon name="whatsapp" size="1.5em" /> Chat
        </span>
      </div>
      <ol className="ui-ph__log">
        {[
          ["Enquiry received", "Mon, 10:12 am"],
          ["Call, 6 minutes", "Mon, 11:30 am"],
          ["Quote sent", "Tue, 5:05 pm"],
          ["Follow up", "Today, 4:00 pm"]
        ].map(([a, b], i) => (
          <li key={a} className={i === 3 ? "is-now" : undefined}>
            <b>{a}</b>
            <small>{b}</small>
          </li>
        ))}
      </ol>
    </Phone>
  );
}

/* ---------- 3. Field sales ---------- */

// The map box is a little wider than it is tall (viewBox 320 x 304).
const ROUTE = "M44 262H104V186H172V104H238V160H284V58";
const stops = [
  [44, 262, "done"],
  [104, 186, "done"],
  [172, 104, "now"],
  [238, 160, "next"],
  [284, 58, "next"]
];

export function FieldScreen() {
  return (
    <App
      name="Field"
      title="Team today"
      action="Share map"
      nav={[
        ["mapPin", "Live map"],
        ["users", "Team"],
        ["cart", "Orders"],
        ["calendar", "Beat plans"],
        ["clock", "Attendance"],
        ["fileText", "Expenses"]
      ]}
    >
      <div className="ui-field">
        <div className="ui-team">
          {[
            ["RK", "Rohini", "Visit 5 of 11", "blue", 45],
            ["AM", "Pitampura", "Visit 8 of 10", "green", 80],
            ["NS", "Karol Bagh", "Visit 3 of 9", "amber", 33],
            ["VP", "Laxmi Nagar", "Visit 6 of 12", "pink", 50]
          ].map(([a, area, t, tone, v]) => (
            <span key={a} className={`is-${tone}`}>
              <i>{a}</i>
              <span>
                <b>{area}</b>
                <small>{t}</small>
                <em style={{ "--v": `${v}%` }} />
              </span>
            </span>
          ))}
        </div>
        <div className="ui-map">
          <svg viewBox="0 0 320 304" preserveAspectRatio="xMidYMid slice">
            <rect width="320" height="304" fill="#e6ebf7" />
            <path className="ui-map__park" d="M116 198h44v52h-44zM18 34h74v58H18zM250 172h56v78h-56z" />
            <path className="ui-map__road" d="M0 262H320M0 186H320M0 104H320M0 22H320M44 0V304M104 0V304M172 0V304M238 0V304M284 0V304" />
            <path className="ui-map__main" d="M-6 140C90 122 210 214 326 128" />
            <path className="ui-map__route" pathLength="1" d={ROUTE} />
            {stops.map(([x, y, state], i) => (
              <g key={x} className={`ui-pin is-${state}`} transform={`translate(${x} ${y})`}>
                <circle className="ui-pin__ring" r="13" />
                <circle r="13" />
                <text y="4.6" textAnchor="middle">
                  {i + 1}
                </text>
              </g>
            ))}
            <circle r="8" className="ui-map__van">
              <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} />
            </circle>
          </svg>
          <span className="ui-map__chip">
            <b>42</b> of 60 visits done
          </span>
        </div>
      </div>
    </App>
  );
}

export function FieldPhone() {
  return (
    <Phone>
      <p className="ui-ph__title">Visit 5 of 11</p>
      <div className="ui-ph__card is-good">
        <Icon name="mapPin" size="1.5em" />
        <span>
          <b>Checked in, 2:10 pm</b>
          <small>Gupta Stores, Rohini</small>
        </span>
      </div>
      <small className="ui-ph__sub">Order</small>
      {[
        ["Detergent, 1 kg", "12"],
        ["Dish bar, 200 g", "24"],
        ["Floor cleaner, 1 L", "6"]
      ].map(([a, n]) => (
        <span key={a} className="ui-ph__line">
          <b>{a}</b>
          <i>{n}</i>
        </span>
      ))}
      <span className="ui-ph__line is-sum">
        <b>Total, 42 pieces</b> <b>Rs 4,860</b>
      </span>
      <span className="ui-ph__note">
        <Icon name="check" size="1.2em" /> Saved offline, will sync
      </span>
      <span className="ui-ph__btn">Save order</span>
    </Phone>
  );
}

/* ---------- 4. Clinic ---------- */

export function ClinicScreen() {
  // [day column, start row, length, patient, doctor colour]
  const visits = [
    [1, 1, 2, "Cleaning", "blue"],
    [1, 4, 1, "Check-up", "green"],
    [2, 2, 2, "Root canal", "pink"],
    [3, 1, 1, "Check-up", "green"],
    [3, 3, 2, "Braces", "blue"],
    [4, 2, 1, "X-ray", "amber"],
    [4, 4, 2, "Implant", "pink"],
    [5, 1, 2, "Cleaning", "blue"],
    [5, 4, 1, "Review", "green"]
  ];
  return (
    <App
      name="Clinic"
      title="Appointments"
      action="+ New visit"
      on={0}
      nav={[
        ["calendar", "Appointments"],
        ["users", "Patients"],
        ["fileText", "Prescriptions"],
        ["cart", "Billing"],
        ["message", "Reminders"],
        ["barChart", "Reports"]
      ]}
    >
      <div className="ui-clinic">
        <div className="ui-week">
          <span className="ui-week__corner" />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
            <b key={d} className={i === 2 ? "is-today" : undefined} style={{ gridColumn: i + 2 }}>
              {d}
            </b>
          ))}
          {["9:00", "10:00", "11:00", "12:00", "1:00"].map((t, i) => (
            <small key={t} style={{ gridRow: i + 2 }}>
              {t}
            </small>
          ))}
          {visits.map(([d, r, n, what, tone], i) => (
            <span key={i} className={`is-${tone}`} style={{ gridColumn: d + 1, gridRow: `${r + 1} / span ${n}`, "--i": i }}>
              {what}
            </span>
          ))}
        </div>
        <div className="ui-queue">
          <strong className="ui-head">Queue now</strong>
          {[
            ["12", "In the room", "green"],
            ["13", "Next", "blue"],
            ["14", "Waiting, 10 min", "amber"],
            ["15", "Waiting, 25 min", "amber"]
          ].map(([n, t, tone]) => (
            <span key={n} className={`is-${tone}`}>
              <b>{n}</b> {t}
            </span>
          ))}
          <p>
            <Icon name="whatsapp" size="1.3em" /> 9 reminders sent for tomorrow
          </p>
        </div>
      </div>
    </App>
  );
}

export function ClinicPhone() {
  return (
    <Phone>
      <p className="ui-ph__title">Book a visit</p>
      <div className="ui-ph__days">
        {[
          ["Wed", "12"],
          ["Thu", "13"],
          ["Fri", "14"],
          ["Sat", "15"]
        ].map(([d, n], i) => (
          <span key={d} className={i === 1 ? "is-on" : undefined}>
            <small>{d}</small>
            <b>{n}</b>
          </span>
        ))}
      </div>
      <div className="ui-ph__slots">
        {["9:30", "10:00", "11:30", "12:15", "4:30", "5:15", "6:00", "6:45"].map((t, i) => (
          <span key={t} className={i === 2 ? "is-on" : i === 4 ? "is-off" : undefined}>
            {t}
          </span>
        ))}
      </div>
      <div className="ui-ph__card">
        <Icon name="heartPulse" size="1.5em" />
        <span>
          <b>Cleaning, 30 minutes</b>
          <small>Thu 13, 11:30 am</small>
        </span>
      </div>
      <span className="ui-ph__btn">Confirm on WhatsApp</span>
    </Phone>
  );
}

/* ---------- 5. Online store ---------- */

const goods = [
  ["prod-headphones", "Wireless headphones", "Rs 3,499"],
  ["prod-watch", "Smart watch", "Rs 4,999"],
  ["prod-shoe", "Running shoe", "Rs 2,799"],
  ["prod-bag", "Laptop backpack", "Rs 1,899"]
];

export function StoreScreen() {
  return (
    <div className="ui ui--store">
      <header className="ui-shop">
        <b>
          <i>O</i> Orbit Gear
        </b>
        <span>Audio</span>
        <span>Wearables</span>
        <span>Shoes</span>
        <span>Bags</span>
        <em>
          <Icon name="cart" size="1.3em" /> 2
        </em>
      </header>
      <div className="ui-shop__banner">
        <span>
          <small>New this week</small>
          <strong>Gear that keeps up with your day</strong>
          <em>Shop new arrivals</em>
        </span>
        <Image src="/assets/img/home/tech/prod-headphones.webp" alt="" width={360} height={360} sizes="160px" />
      </div>
      <div className="ui-shop__grid">
        {goods.map(([img, name, price], i) => (
          <span key={img} style={{ "--i": i }}>
            <Image src={`/assets/img/home/tech/${img}.webp`} alt="" width={360} height={360} sizes="140px" />
            <b>{name}</b>
            <small>{price}</small>
            <em>Add to cart</em>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StorePhone() {
  return (
    <Phone>
      <div className="ui-ph__ok">
        <span>
          <svg viewBox="0 0 24 24">
            <path pathLength="1" d="M6 12.5l4 4 8-9" />
          </svg>
        </span>
        <b>Payment received</b>
        <small>Rs 5,298 by UPI</small>
      </div>
      <div className="ui-ph__track">
        {["Paid", "Packed", "Shipped", "Delivered"].map((t, i) => (
          <span key={t} className={i < 2 ? "is-done" : undefined}>
            <i />
            {t}
          </span>
        ))}
      </div>
      <div className="ui-ph__card">
        <Icon name="fileText" size="1.5em" />
        <span>
          <b>GST invoice</b>
          <small>Sent on WhatsApp</small>
        </span>
      </div>
      <span className="ui-ph__btn">Track order</span>
    </Phone>
  );
}

/* ---------- 6. WhatsApp automation ---------- */

export function FlowScreen() {
  const nodes = [
    [2.5, 40, "whatsapp", "New message", "Trigger", "green"],
    [27, 40, "cpu", "Understand it", "AI step", "blue"],
    [52, 9, "message", "Send the answer", "", "green"],
    [52, 40, "calendar", "Offer free slots", "", "amber"],
    [52, 71, "users", "Pass to a person", "", "pink"],
    [76.5, 24.5, "layers", "Save to CRM", "With the chat", "blue"]
  ];
  return (
    <App
      name="Flows"
      title="New enquiry flow"
      action="Live"
      nav={[
        ["zap", "Flows"],
        ["message", "Inbox"],
        ["users", "Contacts"],
        ["fileText", "Templates"],
        ["send", "Broadcasts"],
        ["barChart", "Reports"]
      ]}
    >
      <div className="ui-flow">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {["M23 49H27", "M48 49C51 49 49 18 52 18", "M48 49H52", "M48 49C51 49 49 80 52 80", "M73 18C76 18 74 32 76.5 32", "M73 49C76 49 74 35 76.5 35"].map((d, i) => (
            <path key={d} d={d} style={{ "--i": i }} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {nodes.map(([x, y, icon, a, b, tone], i) => (
          <span key={a} className={`ui-node is-${tone}`} style={{ left: `${x}%`, top: `${y}%`, "--i": i }}>
            <i>
              <Icon name={icon} size="1.5em" />
            </i>
            <span>
              <b>{a}</b>
              {b ? <small>{b}</small> : null}
            </span>
          </span>
        ))}
        <p>
          <b>214</b> chats handled today, <b>31</b> passed to the team
        </p>
      </div>
    </App>
  );
}

export function ChatPhone() {
  return (
    <Phone className="is-chat">
      <p className="ui-ph__chathead">
        <i>AD</i>
        <span>
          <b>Arora Dental</b>
          <small>replies instantly</small>
        </span>
      </p>
      <div className="ui-ph__chat">
        <span style={{ "--i": 0 }}>Hi, any slot tomorrow evening?</span>
        <span className="is-out" style={{ "--i": 1 }}>
          Yes. 5:30 pm and 6:45 pm are free. Which suits you?
        </span>
        <span style={{ "--i": 2 }}>6:45 please</span>
        <span className="is-out" style={{ "--i": 3 }}>
          Booked. I will remind you at 5 pm.
        </span>
        <em style={{ "--i": 4 }}>
          <Icon name="check" size="1.2em" /> Saved to CRM
        </em>
      </div>
      <span className="ui-ph__type">
        Message
        <i>
          <Icon name="send" size="1.25em" />
        </i>
      </span>
    </Phone>
  );
}

/* ---------- Code editor ---------- */

const code = [
  [["k", "export default"], ["p", " function "], ["f", "Enquiry"], ["p", "() {"]],
  [["k", "  return"], ["p", " ("]],
  [["p", "    <"], ["t", "Form"], ["a", " sendTo"], ["p", "="], ["s", "\"your phone\""], ["p", ">"]],
  [["p", "      <"], ["t", "Field"], ["a", " name"], ["p", "="], ["s", "\"product\""], ["p", " />"]],
  [["p", "      <"], ["t", "Field"], ["a", " name"], ["p", "="], ["s", "\"quantity\""], ["p", " />"]],
  [["p", "      <"], ["t", "WhatsApp"], ["a", " instantReply"], ["p", " />"]],
  [["p", "    </"], ["t", "Form"], ["p", ">"]],
  [["p", "  );"]],
  [["p", "}"]]
];

export function CodeCard({ file = "enquiry.jsx", className = "" }) {
  return (
    <div className={`dv-code ${className}`}>
      <div className="dv-code__bar">
        <i />
        <i />
        <i />
        <span>{file}</span>
        <em>
          <Icon name="check" size={12} /> Saved
        </em>
      </div>
      <pre>
        {code.map((row, i) => (
          <span key={i} className="dv-code__row" style={{ "--i": i }}>
            <i>{i + 1}</i>
            <span>
              {row.map(([c, t], j) => (
                <b key={j} className={`c-${c}`}>
                  {t}
                </b>
              ))}
            </span>
          </span>
        ))}
      </pre>
    </div>
  );
}
