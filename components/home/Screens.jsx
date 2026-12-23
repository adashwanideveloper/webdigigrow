import Image from "next/image";
import Icon from "@/components/ui/Icon";

// Sample screens for the home page, drawn in HTML so text stays sharp. They
// are decorative (every use sits in an aria-hidden parent) and show made-up
// businesses. Photos are AI-generated: public/assets/img/pastel/.

export const IMG = "/assets/img/pastel";

export function Browser({ url, children, className = "" }) {
  return (
    <div className={`sc-win ${className}`}>
      <div className="sc-win__bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className="sc-win__body">{children}</div>
    </div>
  );
}

export function SteelSite() {
  return (
    <div className="sc-site">
      <div className="sc-site__nav">
        <b>Kapoor Steel</b>
        <span>
          <i>Pipes</i>
          <i>Sheets</i>
          <i>Coils</i>
          <i>Contact</i>
        </span>
      </div>
      <div className="sc-site__hero">
        <div>
          <strong>Steel pipes, cut and sent the same week</strong>
          <p>Wholesale from Wazirpur to fabricators across India.</p>
          <em>Request a rate</em>
          <em className="is-wa">WhatsApp</em>
        </div>
        <span className="sc-site__photo">
          <Image src={`${IMG}/owner-phone.webp`} alt="" width={900} height={900} sizes="(max-width: 700px) 45vw, 380px" />
        </span>
      </div>
      <div className="sc-site__row">
        <span>
          <b>SS 304 pipe</b>
          <small>1/2 to 8 inch</small>
        </span>
        <span>
          <b>SS 316 sheet</b>
          <small>0.5 to 12 mm</small>
        </span>
        <span>
          <b>Coils</b>
          <small>Cut to width</small>
        </span>
      </div>
    </div>
  );
}

function Phone({ children, className = "" }) {
  return (
    <div className={`sc-phone ${className}`}>
      <div>{children}</div>
    </div>
  );
}

const Photo = ({ id }) => <Image className="sc-photo" src={`${IMG}/${id}.webp`} alt="" width={1024} height={768} sizes="(max-width: 900px) 90vw, 640px" />;

const Web = () => (
  <Browser url="kapoorsteel.example" className="sc-tilt">
    <SteelSite />
  </Browser>
);

const App = () => (
  <>
    <Photo id="rider" />
    <Phone className="is-over">
      <b className="sc-h">Out for delivery</b>
      <small>Reaching you by 6:40 pm</small>
      <span className="sc-track">
        <i />
        <i />
        <i />
        <i />
      </span>
      {[
        ["Order placed", "10:12 am"],
        ["Packed", "1:30 pm"],
        ["With driver", "4:55 pm"]
      ].map(([a, b]) => (
        <span key={a} className="sc-row">
          <b>{a}</b>
          <small>{b}</small>
        </span>
      ))}
      <em>Track on map</em>
    </Phone>
  </>
);

const Crm = () => (
  <>
  <Photo id="sales" />
  <div className="sc-board">
    {[
      ["New", [["Sharma Clinic", "Website, from Google"], ["Verma & Co", "CRM, referral"], ["Royal Sweets", "App, Instagram"]]],
      ["Quoted", [["Gupta Stores", "Follow up today"], ["Bansal Tubes", "Sent on Monday"]]],
      ["Won", [["Mehta Agencies", "Advance received"]]]
    ].map(([t, cards], c) => (
      <div key={t}>
        <b>
          {t} <small>{cards.length}</small>
        </b>
        {cards.map(([a, b], i) => (
          <span key={a} className={`sc-card is-${c}`} style={{ "--k": c * 3 + i }}>
            <b>{a}</b>
            <small>{b}</small>
          </span>
        ))}
      </div>
    ))}
  </div>
  </>
);

const Store = () => (
  <>
    <Photo id="kurtas" />
    <Phone className="is-over">
      <b className="sc-h">Pay</b>
      {[
        ["UPI", "GPay, PhonePe, Paytm"],
        ["Card", "Credit or debit"],
        ["Cash on delivery", "Available"]
      ].map(([a, b], i) => (
        <span key={a} className={`sc-row is-pay${i ? "" : " is-on"}`}>
          <i />
          <span>
            <b>{a}</b>
            <small>{b}</small>
          </span>
        </span>
      ))}
      <em>Pay now</em>
    </Phone>
  </>
);

const Chat = () => (
  <>
  <Photo id="reception" />
  <div className="sc-chat">
    <b>Arora Dental</b>
    <span>Hi, any slot tomorrow evening?</span>
    <span className="is-out">Yes. 5:30 and 6:45 pm are free. Which suits you?</span>
    <span>6:45 please</span>
    <span className="is-out">Booked. I will remind you at 5 pm.</span>
    <small>
      <Icon name="check" size={15} /> Saved to CRM, assigned to reception
    </small>
  </div>
  </>
);

const Seo = () => (
  <>
  <Photo id="map-pin" />
  <div className="sc-serp">
    <span className="sc-serp__q">
      <Icon name="search" size={18} /> dentist near rohini sector 9
    </span>
    <span className="sc-serp__you">
      <b>Arora Dental</b>
      <small>Dentist, Rohini. Open until 8 pm</small>
      <span>
        <i>Call</i>
        <i>Directions</i>
        <i>Book</i>
      </span>
    </span>
  </div>
  </>
);

const arts = { web: Web, app: App, crm: Crm, store: Store, chat: Chat, seo: Seo };

export function StoryArt({ kind }) {
  const Art = arts[kind];
  return <Art />;
}
