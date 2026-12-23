import { processSteps } from "@/data/content";

const colours = ["cobalt", "marigold", "vermilion", "leaf"];
const timing = ["Day 1", "Within a few days", "Weekly previews", "Launch day and after"];

// Four steps as four coloured cards that rise into a staircase on scroll.
export default function LpProcess() {
  return (
    <section className="section lp-process">
      <div className="container">
        <div className="lp-head" data-reveal>
          <h2>From first call to launch, without the guesswork</h2>
          <p>You always know what is happening, what comes next and what it costs.</p>
        </div>
        <ol className="px-steps" data-scene="read">
          {processSteps.map((s, i) => (
            <li key={s.title} className={`tx tx--${colours[i]}`} style={{ "--i": i }}>
              <b>{i + 1}</b>
              <small>{timing[i]}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
