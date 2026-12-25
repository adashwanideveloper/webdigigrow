import "@/styles/cost.css";
import Receipt from "@/components/home/Receipt";

// Cost and time: a tape measure pulls out the weeks, a printer prints what
// moves the price. Words: costRows in data/home.js. Styles: styles/cost.css
// (ct-).
export default function Cost() {
  return (
    <section className="ct" id="cost">
      <Receipt>
        <h2>What website and app development costs in Delhi, and how long it takes</h2>
        <p className="ct-lead">
          Two companies can quote very different prices for the same line, because the line hides the work. This is what moves the price,
          and the usual time for each project.
        </p>
      </Receipt>
    </section>
  );
}
