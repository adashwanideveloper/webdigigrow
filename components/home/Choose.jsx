import "@/styles/choose.css";
import Magnifier from "@/components/home/Magnifier";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink } from "@/data/business";

// Six questions to ask any company, under a magnifying glass. Words:
// chooseItems in data/home.js. Styles: styles/choose.css (ch-).
export default function Choose() {
  return (
    <section className="ch" id="how-to-choose">
      <Magnifier
        reviews={
          <a className="hx-btn ch-google" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={20} /> {business.googleRating.toFixed(1)}
            <span className="hx-stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={16} />
              ))}
            </span>
            Read our Google reviews
          </a>
        }
      >
        <h2>How to choose the best website and application development company in Delhi</h2>
        <p className="ch-lead">Every agency says it is the best. Ask any of them these six questions, us included. Here are our answers.</p>
      </Magnifier>
    </section>
  );
}
