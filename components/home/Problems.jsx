import Link from "next/link";
import "@/styles/problems.css";
import BeforeAfter from "@/components/home/BeforeAfter";
import Icon from "@/components/ui/Icon";
import { challenges } from "@/data/home";

// Six common problems, each next to its fix. Words: challenges in
// data/home.js. Styles: styles/problems.css (pb-).
export default function Problems() {
  const items = challenges.map((c) => ({
    key: c.key,
    name: c.problem,
    tones: c.tones,
    problem: (
      <>
        <p className="pb-chip">
          <Icon name="close" size={15} /> The problem
        </p>
        <h3>{c.problem}</h3>
        <p>{c.pain}</p>
      </>
    ),
    fix: (
      <>
        <p className="pb-chip">
          <Icon name="check" size={15} /> How we fix it
        </p>
        <p className="pb-fix">{c.fix}</p>
        <Link className="hx-btn" href={c.href}>
          {c.cta} <Icon name="arrowRight" size={18} />
        </Link>
      </>
    )
  }));

  return (
    <section className="pb" id="problems">
      <div className="pb-head">
        <h2>Problems we hear every week, and how we fix them</h2>
        <p>If two of these sound familiar, your website or software is costing you customers. All six can be fixed.</p>
      </div>
      <BeforeAfter items={items} />
    </section>
  );
}
