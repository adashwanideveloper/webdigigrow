import { Browser, SteelSite } from "@/components/home/Screens";
import Icon from "@/components/ui/Icon";
import { buildSteps } from "@/data/home";

// One browser window that goes from a first message to enquiries while the
// visitor scrolls. ScrollScenes writes data-step; the CSS does the rest.
// Without motion the finished site is shown above the full list of steps.
export default function LiveBuild() {
  return (
    <section className="op-build" id="process" data-scene="pin" data-steps={buildSteps.length} data-step="5">
      <div className="op-build__pin">
        <div className="container">
          <h2>Watch your idea turn into a live website</h2>
          <div className="op-build__stage" aria-hidden="true">
            <span className="op-build__disc" />
            <Browser
              className="op-build__win"
              url={
                <>
                  <i>your idea</i>
                  <i>preview link</i>
                  <i>kapoorsteel.example</i>
                </>
              }
            >
              <SteelSite />
              <div className="op-brief">
                <span>We sell steel pipes. Buyers call for rates all day.</span>
                <span className="is-out">What do they ask first?</span>
                <span>Grade, size and price per kilo.</span>
                <span className="is-out">Then that goes on the first screen.</span>
              </div>
              <pre className="op-code">{`<Hero
  title="Steel pipes, cut and
         sent the same week"
  cta="Request a rate"
  whatsapp
/>

<Products from={catalogue} />
<QuoteForm sendTo="your phone" />`}</pre>
            </Browser>
            <ul className="op-checks">
              {["HTTPS on", "Sitemap sent to Google", "Search Console in your name"].map((t, i) => (
                <li key={t} style={{ "--i": i }}>
                  <Icon name="check" size={16} /> {t}
                </li>
              ))}
            </ul>
            <ul className="op-pings">
              {[
                ["Quote form", "SS 304 pipe, 2 tonnes"],
                ["Phone call", "From the Sheets page"],
                ["WhatsApp", "Can you cut to 300 mm?"]
              ].map(([a, b], i) => (
                <li key={a} style={{ "--i": i }}>
                  <b>{a}</b>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <ol className="op-build__steps">
            {buildSteps.map((s) => (
              <li key={s.name}>
                <b>{s.name}</b>
                <small>{s.when}</small>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
