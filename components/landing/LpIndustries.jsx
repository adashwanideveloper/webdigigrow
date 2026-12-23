import Icon from "@/components/ui/Icon";
import { industries } from "@/data/content";

// The kinds of businesses we build for, with what we typically build for them.
export default function LpIndustries() {
  return (
    <section className="section tx tx--marigold lp-ind">
      <div className="container">
        <div className="lp-head" data-reveal>
          <h2>Websites and apps for every kind of business</h2>
          <p>We know what your customers expect to find, and what makes them pick up the phone.</p>
        </div>
        <ul className="lp-ind__grid">
          {industries.map((item, i) => (
            <li key={item.name} data-reveal style={{ "--delay": `${(i % 3) * 70}ms` }}>
              <Icon name={item.icon} size={26} />
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
