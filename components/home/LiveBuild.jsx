import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { buildSteps } from "@/data/home";

// One browser window that goes from a first message to enquiries while the
// visitor scrolls. ScrollScenes writes data-step and --p on the section; the
// CSS does the rest. Without motion the finished site stands beside the full
// list of steps. The business in it is made up.

const code = [
  [["k", "<Hero"], ["a", " title"], ["p", "="], ["s", "\"Steel pipes, cut"]],
  [["s", "  and sent the same week\""]],
  [["a", "  cta"], ["p", "="], ["s", "\"Request a rate\""]],
  [["a", "  whatsapp"], ["k", " />"]],
  [["k", "<Products"], ["a", " from"], ["p", "="], ["s", "{catalogue}"], ["k", " />"]],
  [["k", "<QuoteForm"], ["a", " sendTo"], ["p", "="], ["s", "\"your phone\""], ["k", " />"]],
  [["k", "<Seo"], ["a", " city"], ["p", "="], ["s", "\"Delhi\""], ["a", " sitemap"], ["k", " />"]]
];

function Site() {
  return (
    <div className="st">
      <div className="st-nav">
        <b className="t">Kapoor Steel</b>
        <span className="t">Pipes</span>
        <span className="t">Sheets</span>
        <span className="t">Quality</span>
        <em className="st-btn">Request a rate</em>
      </div>
      <div className="st-hero">
        <div>
          <strong>
            <span className="t">Steel pipes, cut and sent the same week</span>
          </strong>
          <p>
            <span className="t">SS 202, 304 and 316 pipes, sheets and coils for fabricators across India.</span>
          </p>
          <span className="st-row">
            <em className="st-btn is-main">Request a rate</em>
            <em className="st-btn">WhatsApp</em>
          </span>
        </div>
        <span className="st-photo">
          <Image src="/assets/img/home/tech/steel-yard.webp" alt="" width={1024} height={768} sizes="(max-width: 900px) 50vw, 420px" />
        </span>
      </div>
      <div className="st-cards">
        {[
          ["SS pipes", "Round, square, 6 m"],
          ["Sheets", "0.5 to 6 mm"],
          ["Coils", "Slit to your width"]
        ].map(([a, b]) => (
          <span key={a}>
            <i>
              <Icon name="layers" size="1.5em" />
            </i>
            <b className="t">{a}</b>
            <small className="t">{b}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LiveBuild() {
  return (
    <section className="wd-build" id="process" data-scene="pin" data-steps={buildSteps.length} data-step="5">
      <div className="wd-build__pin">
        <div className="container">
          <div className="wd-build__copy">
            <h2>
              Watch your idea turn into <em>a live website</em>
            </h2>
            <ol>
              {buildSteps.map((s, i) => (
                <li key={s.name} style={{ "--i": i }}>
                  <span className="wd-build__icon">
                    <Icon name={s.icon} size={19} />
                  </span>
                  <p className="wd-build__name">
                    <b>{s.name}</b> <small>{s.when}</small>
                  </p>
                  <div>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="wd-build__stage" aria-hidden="true">
            <div className="wd-build__win">
              <div className="wd-build__bar">
                <i />
                <i />
                <i />
                <span className="wd-build__url">
                  <Icon name="lock" size={12} />
                  <span>
                    <b>a call about your business</b>
                    <b>wireframe</b>
                    <b>design</b>
                    <b>private preview link</b>
                    <b>kapoorsteel.example</b>
                    <b>kapoorsteel.example</b>
                  </span>
                </span>
              </div>
              <div className="wd-build__view">
                <Site />
                <div className="wd-build__chat">
                  <span>We sell steel pipes. Buyers call for rates all day.</span>
                  <span className="is-out">What do they ask first?</span>
                  <span>Grade, size and price per kilo.</span>
                  <span className="is-out">Then that goes on the first screen.</span>
                </div>
                <pre className="wd-build__code">
                  {code.map((row, i) => (
                    <span key={i} style={{ "--i": i }}>
                      {row.map(([c, t], j) => (
                        <b key={j} className={`c-${c}`}>
                          {t}
                        </b>
                      ))}
                    </span>
                  ))}
                </pre>
                <span className="wd-build__cursor">
                  <svg viewBox="0 0 24 24" width="22">
                    <path d="M5 3v16l4.5-4.2 3 6.6 3.2-1.4-3-6.4 6.3-.2z" />
                  </svg>
                  <em>You: make this button amber</em>
                </span>
              </div>
              <div className="wd-build__log">
                {buildSteps.map((s, i) => (
                  <span key={s.name} style={{ "--i": i }}>
                    <Icon name="check" size={15} /> {s.log}
                  </span>
                ))}
              </div>
            </div>
            <ul className="wd-build__checks">
              {["HTTPS on", "Sitemap sent to Google", "Search Console in your name"].map((t, i) => (
                <li key={t} style={{ "--i": i }}>
                  <Icon name="check" size={15} /> {t}
                </li>
              ))}
            </ul>
            <ul className="wd-build__pings">
              {[
                ["fileText", "Quote form", "SS 304 pipe, 2 tonnes", "blue"],
                ["phone", "Phone call", "From the Sheets page", "amber"],
                ["whatsapp", "WhatsApp", "Can you cut to 300 mm?", "green"]
              ].map(([icon, a, b, tone], i) => (
                <li key={a} className={`is-${tone}`} style={{ "--i": i }}>
                  <i>
                    <Icon name={icon} size={18} />
                  </i>
                  <span>
                    <b>{a}</b>
                    <small>{b}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
