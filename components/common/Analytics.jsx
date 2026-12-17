"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { DEFAULT_WA_TEXT } from "@/data/business";
import { captureVisit } from "@/lib/attribution";
import { track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "wdg-cookie-consent";

// Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is set AND the visitor
// has accepted analytics cookies (needed for visitors from the UK and EU under
// GDPR, and good practice everywhere). Until then no analytics cookie is set.
// Also records a conversion event for every call, WhatsApp and email click,
// notes how the visitor arrived (sent only with an enquiry they submit), and
// adds the page topic to general WhatsApp messages.
// A general WhatsApp button gets the heading of the page the visitor is on,
// e.g. "...about your Business Dashboard Development page", so the chat
// shows which page it came from. Buttons with their own message are left as
// they are.
function withPageTopic(link) {
  try {
    const url = new URL(link.href);
    if (url.searchParams.get("text") !== DEFAULT_WA_TEXT) return;
    const topic = (document.querySelector("h1")?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 90);
    if (!topic || window.location.pathname === "/") return;
    // encodeURIComponent writes spaces as %20; WhatsApp can show "+" literally.
    const text = `Hello WebDigiGrow, I was reading your "${topic}" page and want to discuss a project.`;
    link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(text)}`;
  } catch {}
}

export default function Analytics() {
  const [consent, setConsent] = useState(null); // null = not loaded yet
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    setConsent(saved || "unset");
    setOpen(!saved);

    // "Cookie settings" in the footer reopens the banner.
    const reopen = () => setOpen(true);
    window.addEventListener("wdg:cookie-settings", reopen);
    return () => window.removeEventListener("wdg:cookie-settings", reopen);
  }, []);

  useEffect(() => {
    captureVisit();

    function onClick(event) {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("click_call", { link_url: href });
      else if (href.includes("wa.me/")) {
        withPageTopic(link);
        track("click_whatsapp", { link_url: href.split("?")[0], page: window.location.pathname });
      }
      else if (href.startsWith("mailto:")) track("click_email", { link_url: href });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  function choose(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    // Turning analytics off after it was on needs a reload to unload it.
    if (consent === "granted" && value === "denied") window.location.reload();
    setConsent(value);
    setOpen(false);
  }

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga-init" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {open ? (
        <div className="consent" role="dialog" aria-live="polite" aria-label="Cookie preferences">
          <p>
            We use analytics cookies to see which pages help visitors, only if you agree. No advertising cookies.{" "}
            <Link href="/privacy-policy#cookies">Privacy policy</Link>
          </p>
          <div className="consent__actions">
            <button type="button" className="btn btn--sm btn--light consent__no" onClick={() => choose("denied")}>
              Decline
            </button>
            <button type="button" className="btn btn--sm btn--grad" onClick={() => choose("granted")}>
              Accept
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

// Footer link that reopens the cookie banner (shown only when analytics is set up).
export function CookieSettingsButton() {
  if (!GA_ID) return null;
  return (
    <button type="button" className="footer-cookie" onClick={() => window.dispatchEvent(new Event("wdg:cookie-settings"))}>
      Cookie settings
    </button>
  );
}
