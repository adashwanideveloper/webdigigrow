import Icon from "@/components/ui/Icon";

const customers = [
  { icon: "smartphone", title: "Android & iPhone app", text: "Fast screens, offline-friendly", tone: "green" },
  { icon: "globe", title: "Website & web app", text: "Mobile-first, SEO-ready", tone: "blue" },
  { icon: "whatsapp", title: "WhatsApp & calls", text: "One tap from every page", tone: "teal" }
];

const core = [
  {
    icon: "layout",
    title: "Front end",
    text: "The screens your customers use",
    chips: ["Next.js", "React", "React Native", "Flutter"],
    tone: "blue"
  },
  {
    icon: "cpu",
    title: "API & business logic",
    text: "Logins, roles, orders, bookings",
    chips: ["Node.js", "Python", "REST APIs"],
    tone: "violet"
  },
  {
    icon: "grid",
    title: "Admin panel",
    text: "Your team manages everything here",
    chips: ["Dashboards", "Reports", "Roles"],
    tone: "orange"
  }
];

const services = [
  { icon: "layers", title: "Database", text: "PostgreSQL, MySQL, Firebase", tone: "teal" },
  { icon: "shield", title: "Secure cloud hosting", text: "SSL, backups and updates", tone: "green" }
];

const plugs = [
  { icon: "whatsapp", label: "WhatsApp API" },
  { icon: "key", label: "UPI payments" },
  { icon: "home", label: "Google Maps" },
  { icon: "message", label: "SMS & OTP" },
  { icon: "mail", label: "Email" },
  { icon: "activity", label: "Analytics" }
];

const standards = [
  { icon: "lock", title: "Secure by default", text: "HTTPS everywhere, hashed passwords and role-based access.", tone: "blue" },
  { icon: "zap", title: "Fast on real phones", text: "Optimised images, caching and server rendering for 4G.", tone: "amber" },
  { icon: "shield", title: "Backed up", text: "Regular backups and updates, so nothing is lost.", tone: "green" },
  { icon: "key", title: "You own the code", text: "Source code, accounts and documentation handed over.", tone: "violet" }
];

function Packets() {
  return (
    <span className="lp-arch__link" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

// "Under the hood": how a typical build is wired together, from the customer's
// phone through the product to the database, hosting and integrations.
export default function LpStack() {
  return (
    <section className="section tx tx--cobalt lp-stack" aria-labelledby="lp-stack-title">
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <h2 id="lp-stack-title">
            How we build it, <span className="grad-text">layer by layer</span>
          </h2>
          <p>
            Every website, app and CRM we deliver follows the same proven structure, so it stays fast, secure and easy
            to grow.
          </p>
        </div>

        <div className="lp-arch" data-reveal="scale">
          <div className="lp-arch__col">
            <span className="lp-arch__tag">Your customers</span>
            <ul className="lp-arch__list">
              {customers.map((c, i) => (
                <li key={c.title} className={`lp-arch__node lp-icon--${c.tone}`} style={{ "--i": i }}>
                  <span className="lp-arch__icon">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span>
                    <strong>{c.title}</strong>
                    <small>{c.text}</small>
                  </span>
                  <span className="lp-arch__live" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>

          <Packets />

          <div className="lp-arch__col lp-arch__col--core">
            <span className="lp-arch__tag">Your product</span>
            <ul className="lp-arch__list">
              {core.map((c, i) => (
                <li key={c.title} className={`lp-arch__layer lp-icon--${c.tone}`} style={{ "--i": i }}>
                  <div className="lp-arch__layer-head">
                    <span className="lp-arch__icon">
                      <Icon name={c.icon} size={18} />
                    </span>
                    <span>
                      <strong>{c.title}</strong>
                      <small>{c.text}</small>
                    </span>
                  </div>
                  <ul className="lp-arch__chips">
                    {c.chips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <Packets />

          <div className="lp-arch__col">
            <span className="lp-arch__tag">Data & services</span>
            <ul className="lp-arch__list">
              {services.map((c, i) => (
                <li key={c.title} className={`lp-arch__node lp-icon--${c.tone}`} style={{ "--i": i }}>
                  <span className="lp-arch__icon">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span>
                    <strong>{c.title}</strong>
                    <small>{c.text}</small>
                  </span>
                </li>
              ))}
              <li className="lp-arch__plugs">
                <strong>Integrations</strong>
                <ul>
                  {plugs.map((p, i) => (
                    <li key={p.label} style={{ "--i": i }}>
                      <Icon name={p.icon} size={15} />
                      {p.label}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <ul className="lp-std">
          {standards.map((s, i) => (
            <li
              key={s.title}
              className={`lp-std__card lp-icon--${s.tone}`}
              data-reveal
              style={{ "--delay": `${i * 90}ms` }}
            >
              <span className="lp-std__icon">
                <Icon name={s.icon} size={20} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
