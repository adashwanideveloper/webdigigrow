import Image from "next/image";
import Icon from "@/components/ui/Icon";

// The software on the screens in the hero photographs. Drawn in HTML so it
// stays sharp and can move; decorative (the parent is aria-hidden) and only
// uses placeholder names such as XYZ Company. Sizes are in em on a base that
// follows the width of the screen. Styles: styles/hero.css (hs-, hp-).

const Pic = ({ name, w = 768, h = 768, sizes = "240px", loading }) => (
  <Image src={`/assets/img/home/hero/${name}.webp`} alt="" width={w} height={h} sizes={sizes} loading={loading} />
);

function Bar({ name, items, action }) {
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

/* ---------- Monitor and laptop ---------- */

// The page scrolls down and back up, as a visitor would.
export function Website() {
  return (
    <div className="hs hs-web">
      <Bar name="XYZ Interiors" items={["Homes", "Kitchens", "Offices", "Projects"]} action="Book a visit" />
      <div className="hs-web__page">
        <div>
          <div className="hs-web__top">
            <Pic name="site-lounge" w={1536} h={864} sizes="(max-width: 1000px) 60vw, 640px" loading="eager" />
            <div>
              <strong>Homes planned around you</strong>
              <p>Design, joinery and site work from one team.</p>
              <span>
                <em>Plan my home</em> <u>See projects</u>
              </span>
            </div>
          </div>
          <div className="hs-web__cards">
            {[
              ["site-cook", "Kitchens", "Measured, made, fitted"],
              ["site-sleep", "Bedrooms", "Calm, bright and yours"]
            ].map(([img, a, b]) => (
              <span key={a}>
                <Pic name={img} h={576} sizes="380px" />
                <b>{a}</b>
                <small>{b}</small>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Store() {
  return (
    <div className="hs hs-store">
      <Bar name="XYZ Store" items={["New", "Shoes", "Bags", "Sale"]} action="Cart 2" />
      <div>
        <div className="hs-store__main">
          <Pic name="shop-shoe" sizes="360px" />
          <strong>Runner</strong>
          <b>Rs 3,490</b>
          <em>Add to cart</em>
        </div>
        {[
          ["shop-headphones", "Rs 5,298"],
          ["shop-bag", "Rs 2,890"],
          ["shop-camera", "Rs 6,450"]
        ].map(([img, price], i) => (
          <div key={img} style={{ "--i": i + 1 }}>
            <Pic name={img} />
            <b>{price}</b>
          </div>
        ))}
        <p style={{ "--i": 4 }}>
          <strong>New colours are here</strong>
          <u>Shop now</u>
        </p>
      </div>
    </div>
  );
}

// A lead moves from "New" to "Quoted".
export function Crm() {
  return (
    <div className="hs hs-crm">
      <Bar name="XYZ Company" items={["Leads", "Quotes", "Orders", "Reports"]} action="Add lead" />
      <div>
        {[
          ["New", 12, [["XYZ Clinic", "Website enquiry", "is-moving"], ["PQR Foods", "From WhatsApp"], ["ABC Traders", "From a call"]]],
          ["Quoted", 5, [["", "", "is-gap"], ["LMN School", "Rs 95,000"], ["PQR Tours", "Rs 1.2 lakh"]]],
          ["Won", 8, [["ABC Motors", "Rs 2.4 lakh"], ["PQR Stores", "Rs 60,000"], ["XYZ Foods", "Rs 1.6 lakh"]]]
        ].map(([stage, n, cards]) => (
          <section key={stage}>
            <p>
              <b>{stage}</b> <small>{n}</small>
            </p>
            {cards.map(([a, b, state]) => (
              <span key={a || state} className={state}>
                <b>{a}</b>
                <small>{b}</small>
              </span>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function Christmas() {
  return (
    <div className="hs hs-wish is-christmas">
      <Bar name="XYZ Gifts" items={["Toys", "Home", "Sweets", "Cards"]} action="Gift finder" />
      <div>
        <Pic name="site-gifts" w={458} h={760} sizes="320px" loading="eager" />
        <span>
          <strong>Merry Christmas</strong>
          <p>Gifts wrapped and on their way</p>
          <em>Send a gift</em>
        </span>
      </div>
    </div>
  );
}

// Fireworks: rays on a circle, opening one burst after the other.
const bursts = [
  [70, 62, "#ffc800"],
  [330, 52, "#ff4d97"],
  [210, 40, "#14dbe4"],
  [120, 170, "#ff4d97"],
  [300, 165, "#ffc800"]
];

export function NewYear({ year }) {
  return (
    <div className="hs hs-wish is-new-year">
      <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice">
        {bursts.map(([x, y, color], b) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g style={{ "--i": b }} stroke={color} strokeWidth="3.5" strokeLinecap="round">
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} d="M0 -14V-34" transform={`rotate(${i * 30})`} />
              ))}
            </g>
          </g>
        ))}
      </svg>
      <span>
        <b>Happy New Year</b>
        <strong>{year}</strong>
        <em>Now live</em>
      </span>
    </div>
  );
}

/* ---------- Phones ---------- */

export function ChatApp() {
  return (
    <div className="hp hp-chat">
      <p>
        <i>X</i> <b>XYZ Interiors</b>
      </p>
      {["Can I visit on Saturday?", "Yes. 11 am or 4 pm?", "4 pm please", "Booked. See you!"].map((t, i) => (
        <span key={t} className={i % 2 ? "is-us" : undefined} style={{ "--i": i }}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function PaidApp() {
  return (
    <div className="hp hp-paid">
      <i>
        <Icon name="check" size="2.6em" />
      </i>
      <strong>Order placed</strong>
      <b>Rs 3,490</b>
      <small>Paid by UPI</small>
      <em>Track order</em>
    </div>
  );
}

export function FoodApp() {
  return (
    <div className="hp hp-food">
      <Pic name="app-food" />
      <div>
        <strong>Garden bowl</strong>
        <small>25 min, freshly made</small>
        <b>Rs 340</b>
        <em>Add to order</em>
      </div>
    </div>
  );
}

export function RiderApp() {
  return (
    <div className="hp hp-rider">
      <svg viewBox="0 64 240 250" preserveAspectRatio="xMidYMid slice">
        <path className="is-park" d="M116 212h76v54h-76zM-20 64h104v116h-104z" />
        <path className="is-road" d="M-20 196H260M-20 282H260M100 -20V360M208 -20V360M100 90L260 160" />
        <path className="is-way" d="M34 282H100V196H208V122" pathLength="1" />
        <circle className="is-from" cx="34" cy="282" r="10" />
        <circle className="is-to" cx="208" cy="122" r="13" />
        <circle className="is-rider" r="11" />
      </svg>
      <div>
        <strong>8 min away</strong>
        <small>On the road now</small>
        <em>Call rider</em>
      </div>
    </div>
  );
}
