"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// One quote form for the whole site. Any element with a `data-quote`
// attribute opens it, so buttons elsewhere can stay server-rendered.
// The form itself is only rendered the first time the dialog opens, which
// keeps it out of every page's initial HTML and hydration work.
export default function QuoteDialog() {
  const ref = useRef(null);
  const pathname = usePathname();
  const [formKey, setFormKey] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function onClick(event) {
      const trigger = event.target.closest?.("[data-quote]");
      if (!trigger || !ref.current) return;
      event.preventDefault();
      if (ref.current.open) return;
      flushSync(() => setReady(true));
      ref.current.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (ref.current?.open) ref.current.close();
  }, [pathname]);

  // Clicking the dimmed area outside the box closes it.
  function onDialogClick(event) {
    if (event.target === ref.current) ref.current.close();
  }

  return (
    <dialog
      ref={ref}
      className="quote-dialog"
      aria-labelledby="quote-dialog-title"
      onClick={onDialogClick}
      onClose={() => setFormKey((k) => k + 1)}
    >
      <button
        type="button"
        className="quote-dialog__close"
        aria-label="Close"
        onClick={() => ref.current?.close()}
      >
        <Icon name="close" size={20} />
      </button>
      {ready ? (
      <div className="quote-dialog__body">
        <div className="quote-dialog__head">
          <h2 id="quote-dialog-title">Get a free quote</h2>
          <p>
            Tell us what you want to build. We reply with a plan, a timeline and
            a fixed quote, usually the same working day.
          </p>
          <ul className="quote-dialog__perks">
            {["Free consultation", "Fixed quote", "You own the code"].map(
              (t) => (
                <li key={t}>
                  <Icon name="check" size={16} /> {t}
                </li>
              ),
            )}
          </ul>
        </div>
        <EnquiryForm key={formKey} source="quote-popup">
          <EnquiryFields idPrefix="qd" />
        </EnquiryForm>
        <p className="quote-dialog__planner">
          Not sure what you need?{" "}
          <Link href="/get-a-quote" onClick={() => ref.current?.close()}>
            Plan your project step by step
          </Link>
        </p>
        <div className="quote-dialog__alt">
          <span>Prefer to talk?</span>
          <a href={`tel:${business.phone}`}>
            <Icon name="phone" size={16} /> {business.phoneDisplay}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={16} /> WhatsApp
          </a>
        </div>
      </div>
      ) : null}
    </dialog>
  );
}
