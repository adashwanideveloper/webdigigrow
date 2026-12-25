import Image from "next/image";
import Icon from "@/components/ui/Icon";

// The software on the devices in the photographs of the services section.
// Drawn in HTML so it stays sharp and can move; decorative (the parent is
// aria-hidden) and with placeholder names only. Base styles hs- and hp- are in
// styles/hero.css, these screens (ss-) in styles/services.css.

export function KitchenSite() {
  return (
    <div className="hs ss-kitchen">
      <div className="hs-bar">
        <b>XYZ Kitchen</b>
        <span>Menu</span>
        <span>Order</span>
        <em>Book a table</em>
      </div>
      <div>
        <span>
          <strong>Fresh bowls, made today</strong>
          <p>Order online or walk in.</p>
          <em>See the menu</em>
        </span>
        <Image src="/assets/img/home/hero/app-food.webp" alt="" width={768} height={768} sizes="200px" />
      </div>
    </div>
  );
}

export function FitApp() {
  return (
    <div className="hp ss-fit">
      <small>Good morning</small>
      <strong>Today</strong>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="47" />
        <circle className="is-done" cx="60" cy="60" r="47" pathLength="1" transform="rotate(-90 60 60)" />
        <text x="60" y="69" textAnchor="middle">
          72%
        </text>
      </svg>
      {[
        ["Steps", "7,240"],
        ["Water", "5 of 8"]
      ].map(([a, b]) => (
        <span key={a}>
          {a} <b>{b}</b>
        </span>
      ))}
      <em>Start workout</em>
    </div>
  );
}

export function FollowUps() {
  return (
    <div className="hs ss-list">
      <div className="hs-bar">
        <b>Follow-ups today</b>
        <em>Add lead</em>
      </div>
      <div>
        {[
          ["ABC Traders", "Send the quotation", "10:30"],
          ["XYZ Clinic", "Call about the website", "12:00"],
          ["PQR Foods", "Share the demo link", "3:15"],
          ["LMN School", "Confirm the visit", "5:00"]
        ].map(([a, b, t], i) => (
          <span key={a} style={{ "--i": i }}>
            <i>
              <Icon name="check" size="1.3em" />
            </i>
            <b>{a}</b>
            <small>{b}</small>
            <small>{t}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StockTable() {
  return (
    <div className="hs ss-stock">
      <div className="hs-bar">
        <b>Stock and orders</b>
        <em>New order</em>
      </div>
      <div>
        {[
          ["Steel pipe, 2 inch", 82, "In stock"],
          ["Sheet, 1.2 mm", 24, "Reorder"],
          ["Flange, 4 inch", 61, "In stock"],
          ["Weld rod, 2.5 mm", 38, "On the way"],
          ["Square tube, 40 mm", 90, "In stock"]
        ].map(([a, v, state], i) => (
          <span key={a} style={{ "--v": v / 100, "--i": i }}>
            <b>{a}</b>
            <i />
            <small>{state}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

export function SalesBoard() {
  return (
    <div className="hs ss-board">
      <div className="hs-bar">
        <b>This week</b>
        <em>Share</em>
      </div>
      <div>
        <section>
          {[
            ["Sales", "Rs 4.8 lakh"],
            ["Orders", "126"],
            ["Leads", "58"]
          ].map(([a, b]) => (
            <span key={a}>
              <small>{a}</small>
              <b>{b}</b>
            </span>
          ))}
        </section>
        <div>
          {[46, 62, 54, 78, 70, 96].map((v, i) => (
            <i key={i} style={{ "--v": `${v}%`, "--i": i }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function BotChat() {
  return (
    <div className="hp hp-chat">
      <p>
        <i>
          <Icon name="message" size="1.1em" />
        </i>{" "}
        <b>XYZ Clinic</b>
      </p>
      {["Is the doctor in today?", "Yes, until 7 pm. Shall I book 5:15?", "Yes please", "Done. Reminder set."].map((t, i) => (
        <span key={t} className={i % 2 ? "is-us" : undefined} style={{ "--i": i }}>
          {t}
        </span>
      ))}
    </div>
  );
}
