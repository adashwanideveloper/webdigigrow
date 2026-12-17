import Link from "next/link";
import Icon from "@/components/ui/Icon";

// Big picture tiles under the hero, one per thing we build. Every picture is
// drawn here in HTML and CSS (no images), so it stays sharp at any size.
// Styles: styles/homepage.css (hp-bento classes).

function Phones() {
  const screens = [
    { head: "Orders", rows: [["#1042", "Dispatched", "green"], ["#1043", "Packed", "blue"], ["#1044", "New", "amber"]] },
    { head: "Book a visit", rows: [["Mon 10:00", "Free", "green"], ["Mon 11:30", "Booked", "blue"], ["Tue 09:00", "Free", "green"]] },
    { head: "Field team", rows: [["Gupta Stores", "Checked in", "green"], ["Mehta Agencies", "Order", "blue"], ["Arora Traders", "Next", "amber"]] }
  ];
  return (
    <div className="hp-bento__art hp-phones" aria-hidden="true">
      {screens.map((s, i) => (
        <div key={s.head} className={`hp-mini-phone hp-mini-phone--${i}`}>
          <span className="hp-mini-phone__notch" />
          <strong>{s.head}</strong>
          {s.rows.map(([a, b, tone]) => (
            <span key={a} className="hp-mini-phone__row">
              <i>{a}</i>
              <em className={`is-${tone}`}>{b}</em>
            </span>
          ))}
          <span className="hp-mini-phone__btn">{i === 1 ? "Confirm booking" : "Open"}</span>
        </div>
      ))}
    </div>
  );
}

function Laptop() {
  return (
    <div className="hp-bento__art hp-laptop" aria-hidden="true">
      <div className="hp-laptop__screen">
        <span className="hp-laptop__bar">
          <i />
          <i />
          <i />
        </span>
        <span className="hp-laptop__hero">
          <b />
          <b className="short" />
          <span>
            <em className="is-blue" />
            <em className="is-green" />
          </span>
        </span>
        <span className="hp-laptop__cards">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="hp-laptop__base" />
      <span className="hp-laptop__badge">
        <Icon name="trendingUp" size={14} /> More enquiries
      </span>
    </div>
  );
}

function Board() {
  const cols = [
    ["New", ["Sharma Clinic", "Kapoor Steel"]],
    ["Follow-up", ["Gupta Stores", "Verma & Co"]],
    ["Won", ["Mehta Agencies"]]
  ];
  return (
    <div className="hp-bento__art hp-board" aria-hidden="true">
      {cols.map(([title, cards], i) => (
        <div key={title} className="hp-board__col">
          <small>{title}</small>
          {cards.map((c) => (
            <span key={c} className={`hp-board__card is-${i}`}>
              <b>{c}</b>
              <i />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Store() {
  return (
    <div className="hp-bento__art hp-store" aria-hidden="true">
      {["#fbbc04", "#8430ce", "#188038", "#0b57d0"].map((c, i) => (
        <span key={c} className="hp-store__item">
          <i style={{ background: c }} />
          <b />
          <em />
        </span>
      ))}
      <span className="hp-store__cart">
        <Icon name="cart" size={16} /> 2 in cart
      </span>
    </div>
  );
}

function Chat() {
  return (
    <div className="hp-bento__art hp-chat" aria-hidden="true">
      <span className="hp-chat__msg is-in">Is my order shipped?</span>
      <span className="hp-chat__msg is-out">Yes! Order #1042 left today. Track it here →</span>
      <span className="hp-chat__msg is-in">Thanks 🙏</span>
      <span className="hp-chat__bot">
        <Icon name="cpu" size={14} /> Auto-reply in 2 sec
      </span>
    </div>
  );
}

const tiles = [
  {
    key: "apps",
    tone: "blue",
    label: "Mobile apps",
    title: "Android & iOS apps your customers keep",
    href: "/app-development",
    Art: Phones
  },
  {
    key: "web",
    tone: "green",
    label: "Websites",
    title: "Websites that bring enquiries",
    href: "/website-development",
    Art: Laptop
  },
  {
    key: "crm",
    tone: "amber",
    label: "CRM & software",
    title: "Every lead, in one place",
    href: "/crm-development",
    Art: Board
  },
  {
    key: "store",
    tone: "violet",
    label: "Online stores",
    title: "Stores that sell around the clock",
    href: "/ecommerce-website-development",
    Art: Store
  },
  {
    key: "auto",
    tone: "teal",
    label: "WhatsApp & AI",
    title: "Replies that never sleep",
    href: "/whatsapp-business-api-automation",
    Art: Chat
  }
];

export default function Showcase() {
  return (
    <section className="hp-section hp-bento-wrap" id="showcase">
      <div className="container">
        <div className="hp-head hp-head--center" data-reveal>
          <span className="hp-label">What we make</span>
          <h2>Built for phones, browsers and your team</h2>
          <p>From the app in your customer&apos;s pocket to the dashboard your manager opens every morning.</p>
        </div>
        <div className="hp-bento">
          {tiles.map(({ key, tone, label, title, href, Art }, i) => (
            <Link
              key={key}
              href={href}
              className={`hp-bento__tile hp-bento__tile--${key} is-${tone}`}
              data-reveal
              style={{ "--delay": `${(i % 3) * 80}ms` }}
            >
              <span className="hp-bento__text">
                <small>{label}</small>
                <strong>{title}</strong>
                <span className="hp-bento__go">
                  Explore <Icon name="arrowRight" size={16} />
                </span>
              </span>
              <Art />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
