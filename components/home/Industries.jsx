import "@/styles/town.css";
import Town from "@/components/home/Town";
import { industriesHome } from "@/data/home";

// Industries on the home page. Words: industriesHome in data/home.js. Styles:
// styles/town.css (tw-). Buildings: public/assets/img/home/town/.
export default function Industries() {
  return (
    <section className="tw" id="industries">
      <Town stops={industriesHome}>
        <div className="tw-head">
          <h2>Websites, apps and software for your industry</h2>
          <p>
            A steel trader, a dentist and a coaching centre need different things. We start from the questions your customers ask and the
            work your team repeats.
          </p>
        </div>
      </Town>
    </section>
  );
}
