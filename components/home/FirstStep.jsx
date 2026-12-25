import "@/styles/signpost.css";
import Signpost from "@/components/home/Signpost";
import Icon from "@/components/ui/Icon";

// "Not sure what to build first?": the visitor writes the problem, a signpost
// points the way. Words: firstSteps in data/home.js. Styles:
// styles/signpost.css (fs-).
export default function FirstStep() {
  return (
    <section className="fs" id="first-step">
      <Signpost>
        <h2>Not sure what to build first? Tell us the problem.</h2>
        <p className="fs-lead">
          Describe what slows you down or where customers drop off. We reply with the simplest thing that fixes it, what it costs and how
          long it takes.
        </p>
      </Signpost>
      <ul className="fs-points">
        {["Free first call", "Plan in writing", "No obligation"].map((t) => (
          <li key={t}>
            <Icon name="check" size={16} /> {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
