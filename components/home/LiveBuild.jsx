import Image from "next/image";
import "@/styles/build.css";
import Icon from "@/components/ui/Icon";
import { buildSteps } from "@/data/home";

// A website grows on a photographed monitor while the visitor scrolls: first
// talk, wireframe, design, code, launch, first orders. ScrollScenes writes
// data-step and --p on the section; styles/build.css (bd-, the website bs-)
// does the rest. Without motion or JavaScript the finished website stands
// beside the full list of steps. The bakery is made up.

const PIC = "/assets/img/home/build";

// Things that pop up around the monitor: step, picture, left, top, width (per
// cent of the monitor).
const things = [
  [0, "bulb", 82, 24, 27],
  [0, "bubble", -13, 40, 25],
  [1, "sketch", 80, 38, 31],
  [1, "pencil", -13, 44, 25],
  [2, "fan", 80, 40, 32],
  [2, "paint", -14, 47, 31],
  [3, "crane", 80, 26, 32],
  [3, "blocks", -14, 46, 30],
  [5, "call", 84, 38, 25],
  [5, "coins", -14, 45, 30],
  [5, "trophy", 62, 53, 24]
];

const code = [
  [["k", "<Hero"], ["a", " title"], ["p", "="], ["s", "\"Fresh cakes,"]],
  [["s", "  delivered today\""]],
  [["a", "  cta"], ["p", "="], ["s", "\"Order a cake\""]],
  [["a", "  whatsapp"], ["k", " />"]],
  [["k", "<Cakes"], ["a", " from"], ["p", "="], ["s", "{menu}"], ["k", " />"]],
  [["k", "<OrderForm"]],
  [["a", "  sendTo"], ["p", "="], ["s", "\"your phone\""], ["k", " />"]],
  [["k", "<Seo"], ["a", " city"], ["p", "="], ["s", "\"Delhi\""], ["k", " />"]]
];

function Site() {
  return (
    <div className="bs">
      <div className="bs-nav">
        <b className="t">XYZ Cakes</b>
        <span className="t">Birthday</span>
        <span className="t">Wedding</span>
        <span className="t">Cupcakes</span>
        <em className="bs-btn">Order now</em>
      </div>
      <div className="bs-hero">
        <div>
          <strong>
            <span className="t">Fresh cakes, delivered today</span>
          </strong>
          <p>
            <span className="t">Pick a flavour, add a name and choose your time.</span>
          </p>
          <span className="bs-row">
            <em className="bs-btn is-main">Order a cake</em>
            <em className="bs-btn">WhatsApp</em>
          </span>
        </div>
        <span className="bs-photo">
          <Image src={`${PIC}/cake.webp`} alt="" width={896} height={768} sizes="(max-width: 900px) 48vw, 380px" />
        </span>
      </div>
      <div className="bs-cards">
        {[
          ["cup", "Cupcakes"],
          ["choco", "Chocolate"],
          ["donut", "Doughnuts"]
        ].map(([img, a]) => (
          <span key={a}>
            <span className="bs-photo">
              <Image src={`${PIC}/${img}.webp`} alt="" width={640} height={512} sizes="(max-width: 900px) 30vw, 220px" />
            </span>
            <b className="t">{a}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LiveBuild() {
  return (
    <section className="bd" id="process" data-scene="pin" data-steps={buildSteps.length} data-step="5" data-live>
      <div className="bd-pin">
        <div className="bd-walls" aria-hidden="true">
          {buildSteps.map((s, i) => (
            <i key={s.name} className={`s${i}`} style={{ backgroundImage: `url(/assets/img/home/services/wall-${s.tone}.webp)` }} />
          ))}
        </div>

        <div className="bd-grid">
          <div className="bd-copy">
            <h2>Watch your idea turn into a live website</h2>
            <ol>
              {buildSteps.map((s, i) => (
                <li key={s.name} className={`s${i}`}>
                  <i>
                    <Icon name={s.icon} size={19} />
                  </i>
                  <p>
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

          <div className="bd-stage" aria-hidden="true">
            <Image className="bd-monitor" src={`${PIC}/monitor.webp`} alt="" width={1045} height={1026} quality={90} sizes="(max-width: 900px) 100vw, 800px" />
            <div className="bd-screen">
              <div className="bd-bar">
                <i />
                <i />
                <i />
                <span>
                  <Icon name="lock" size="1.1em" />
                  <span>
                    {["a call about your business", "wireframe", "design", "private preview link", "xyzcakes.example", "xyzcakes.example"].map((t, i) => (
                      <b key={i} className={`s${i}`}>
                        {t}
                      </b>
                    ))}
                  </span>
                </span>
                <em>Live</em>
              </div>
              <div className="bd-view">
                <Site />
                <div className="bd-chat">
                  <span>We bake cakes. People call for prices all day.</span>
                  <span className="is-us">What do they ask first?</span>
                  <span>Flavour, weight and delivery time.</span>
                  <span className="is-us">Then that goes on the first screen.</span>
                </div>
                <pre className="bd-code">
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
                <span className="bd-cursor">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 3v16l4.5-4.2 3 6.6 3.2-1.4-3-6.4 6.3-.2z" />
                  </svg>
                  <em>You: make this button red</em>
                </span>
              </div>
            </div>

            {things.map(([step, name, x, y, w], i) => (
              <span key={name} className={`bd-thing s${step}`} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, "--i": i % 3 }}>
                <Image src={`${PIC}/${name}.webp`} alt="" width={480} height={480} sizes="(max-width: 900px) 32vw, 250px" />
              </span>
            ))}

            <span className="bd-rocket">
              <Image src={`${PIC}/rocket.webp`} alt="" width={480} height={480} sizes="(max-width: 900px) 34vw, 270px" />
              <i />
              <span>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <i key={i} style={{ "--i": i }} />
                ))}
              </span>
            </span>

            <ul className="bd-pings">
              {[
                ["fileText", "Order form", "Chocolate cake, 1 kg"],
                ["phone", "Phone call", "From the wedding page"],
                ["whatsapp", "WhatsApp", "Can you add a name?"]
              ].map(([icon, a, b], i) => (
                <li key={a} style={{ "--i": i }}>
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
        <p className="bd-log" aria-hidden="true">
          {buildSteps.map((s, i) => (
            <span key={s.name} className={`s${i}`}>
              <Icon name="check" size={16} /> {s.log}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
