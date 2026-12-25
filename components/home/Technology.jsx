import Image from "next/image";
import "@/styles/keyboard.css";
import Keyboard from "@/components/home/Keyboard";

// The technology section: a keyboard on a desk, one key for each tool. Words:
// data/tech.js. Styles: styles/keyboard.css (kb-).
const PIC = "/assets/img/home/keyboard";

export default function Technology() {
  return (
    <section className="kb" id="technology" data-live>
      <div className="kb-things" aria-hidden="true">
        {[
          ["cup", 542, 546],
          ["plant", 352, 351],
          ["phones", 439, 493],
          ["mouse", 230, 420]
        ].map(([name, w, h]) => (
          <Image key={name} className={`is-${name}`} src={`${PIC}/${name}.webp`} alt="" width={w} height={h} sizes="280px" />
        ))}
      </div>
      <div className="kb-head">
        <h2>The technology behind our websites and apps</h2>
        <p>Proven, widely used tools, so any good developer can take your project forward. Pick a group to see what we use where.</p>
      </div>
      <Keyboard />
    </section>
  );
}
