import Link from "next/link";
import "@/styles/turntable.css";
import { Crm, PaidApp, Store } from "@/components/home/HeroScreens";
import { BotChat } from "@/components/home/ServiceScreens";
import { ClinicDesk, DashDesk, FieldDesk, FlowDesk, LeadPhone, SummaryPhone, TokenPhone, VisitPhone } from "@/components/home/SystemScreens";
import Turntable from "@/components/home/Turntable";
import Icon from "@/components/ui/Icon";
import { products } from "@/data/home";

// Business software on the home page. Words: products in data/home.js. Styles:
// styles/turntable.css (tt-).
const HERO = "/assets/img/home/hero/float-";
const looks = {
  crm: [Crm, LeadPhone, "/assets/img/home/systems/phone.webp"],
  field: [FieldDesk, VisitPhone, `${HERO}pin.webp`],
  clinic: [ClinicDesk, TokenPhone, "/assets/img/home/systems/cross.webp"],
  dash: [DashDesk, SummaryPhone, `${HERO}bars.webp`],
  store: [Store, PaidApp, `${HERO}cart.webp`],
  flow: [FlowDesk, BotChat, `${HERO}chat.webp`]
};

export default function Systems() {
  const items = products.map((p) => {
    const [Laptop, Phone, thing] = looks[p.key];
    return {
      key: p.key,
      name: p.name,
      icon: p.icon,
      tone: p.tone,
      thing,
      laptop: <Laptop />,
      phone: <Phone />,
      words: (
        <>
          <div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
          <ul>
            {p.points.map((t, i) => (
              <li key={t} style={{ "--i": i }}>
                <Icon name="check" size={16} /> {t}
              </li>
            ))}
          </ul>
          <Link className="hx-btn" href={p.href}>
            {p.cta} <Icon name="arrowRight" size={18} />
          </Link>
        </>
      )
    };
  });

  return (
    <section className="tt" id="software">
      <Turntable items={items}>
        <div className="tt-head">
          <h2>CRM, apps and dashboards your team will open every day</h2>
          <p>
            Six systems businesses ask us for, built around how you work and linked to Tally, WhatsApp and your other tools. Names on
            screen are examples.
          </p>
        </div>
      </Turntable>
    </section>
  );
}
