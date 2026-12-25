"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";

const PIC = "/assets/img/home/contact";
const STAMPS = "/assets/img/home/services/panel-";
// The picture on the stamp follows the service in the form (SERVICE_OPTIONS in
// components/site/EnquiryFields.jsx).
const stamps = {
  "Website Development": "web",
  "E-commerce Website": "store",
  "Mobile App": "app",
  "Website + Mobile App": "app",
  "CRM / Custom Software": "crm",
  "SEO & Digital Marketing": "seo",
  "Something else": "brand"
};

// The letter, the post box and the envelopes on their way into it. When an
// enquiry has really been sent (`onSent`), the letter itself flies in.
export default function Letter({ children }) {
  const box = useRef(null);
  const [stamp, setStamp] = useState("web");
  const [sent, setSent] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { rootMargin: "-15% 0px" });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className={`lt-box${seen ? " is-seen" : ""}${sent ? " is-sent" : ""}`}>
      <div className="lt-words">{children}</div>
      <div className="lt-post" aria-hidden="true">
        <Image className="lt-pillar" src={`${PIC}/post-box.webp`} alt="" width={540} height={1031} sizes="(max-width: 1000px) 170px, 250px" />
        <p className="lt-plate">
          <b>Mon to Sat</b>
          <span>10 am – 7 pm</span>
        </p>
        <Image className="lt-envelope" src={`${PIC}/envelope.webp`} alt="" width={480} height={306} sizes="190px" />
      </div>
      <div className="lt-paper">
        <div className="lt-top">
          <h3>Get your free quote</h3>
          <span className="lt-stamp" aria-hidden="true">
            <Image key={stamp} src={`${STAMPS}${stamp}.webp`} alt="" width={960} height={1152} sizes="96px" />
            <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="2.4">
              <circle cx="30" cy="30" r="25" />
              <circle cx="30" cy="30" r="16" />
              <path d="M58 14q8-6 15 0t15 0 15 0 15 0M58 25q8-6 15 0t15 0 15 0 15 0M58 36q8-6 15 0t15 0 15 0 15 0M58 47q8-6 15 0t15 0 15 0 15 0" />
            </svg>
          </span>
        </div>
        <div
          onChange={(event) => {
            if (event.target.name === "service") setStamp(stamps[event.target.value] ?? "web");
          }}
        >
          <EnquiryForm source="contact-section" onSent={() => setSent(true)}>
            <EnquiryFields idPrefix="contact" />
          </EnquiryForm>
        </div>
      </div>
    </div>
  );
}
