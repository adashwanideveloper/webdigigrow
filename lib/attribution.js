// Where a visitor came from, kept for this browser tab only (sessionStorage,
// no cookies) and sent only with an enquiry the visitor chooses to submit.
// It tells us which pages and channels bring leads, even without analytics.

const KEY = "wdg-visit";

// Turn a referrer and campaign tags into a short, readable label.
function describe({ ref, utmSource, utmMedium, gclid }) {
  if (gclid) return "Google Ads";
  if (utmSource) return [utmSource, utmMedium].filter(Boolean).join(" / ");
  if (!ref) return "Direct (typed, bookmark or app)";
  const host = ref.replace(/^www\./, "");
  if (/(^|\.)google\./.test(host)) return "Google search";
  if (/(^|\.)bing\.com$/.test(host)) return "Bing search";
  if (/duckduckgo\.com$|yahoo\.com$|yandex\./.test(host)) return `Search (${host})`;
  if (/chatgpt\.com$|openai\.com$|perplexity\.ai$|claude\.ai$|gemini\.google\.com$|copilot\.microsoft\.com$/.test(host)) return `AI assistant (${host})`;
  if (/facebook\.com$|instagram\.com$|linkedin\.com$|lnkd\.in$|t\.co$|twitter\.com$|x\.com$|youtube\.com$/.test(host)) return `Social (${host})`;
  return `Website (${host})`;
}

// Call once on every page load; only the first page of the visit is kept.
export function captureVisit() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    let ref = "";
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) ref = r.hostname;
    } catch {}
    const visit = {
      landing: window.location.pathname,
      ref,
      utmSource: params.get("utm_source") || "",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || "",
      gclid: params.has("gclid") || params.has("gbraid") || params.has("wbraid")
    };
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {}
}

// Fields to add to an enquiry: first page, channel and campaign.
export function attributionFields() {
  try {
    const visit = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (!visit) return {};
    return {
      landing: visit.landing,
      came_from: describe(visit),
      campaign: visit.utmCampaign || ""
    };
  } catch {
    return {};
  }
}
