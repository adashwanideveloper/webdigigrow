import Link from "next/link";
import "@/styles/automation.css";
import BusyworkMachine from "@/components/home/BusyworkMachine";
import Icon from "@/components/ui/Icon";
import { aiJobs } from "@/data/home";

// AI and WhatsApp automation on the home page: a photographed machine with a
// conveyor belt that does one piece of busywork after the other. Words:
// aiJobs in data/home.js. Styles: styles/automation.css (am-).
export default function Automation() {
  return (
    <section className="am" id="ai-automation">
      <BusyworkMachine jobs={aiJobs}>
        <div className="am-head">
          <h2>AI and WhatsApp automation that does the busywork</h2>
          <p>
            Messages, forms and documents go in. Replies, reminders and clean data come out, on the official WhatsApp Business API, with a
            person one tap away.
          </p>
        </div>
      </BusyworkMachine>
      <div className="am-links">
        <Link className="hx-btn" href="/whatsapp-business-api-automation">
          WhatsApp automation <Icon name="arrowRight" size={18} />
        </Link>
        <Link className="sv-more" href="/ai-ml-automation">
          AI and machine learning
        </Link>
        <Link className="sv-more" href="/blog/custom-crm-development-cost">
          What a CRM costs
        </Link>
      </div>
    </section>
  );
}
