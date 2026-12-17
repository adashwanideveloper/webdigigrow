"use server";

import { appendFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { business } from "@/data/business";

// Every enquiry is written to a log file on the server first, then emailed.
// If email is not configured or fails, the enquiry is still kept in the log,
// so a lead is never silently dropped.
//
// Server settings (put them in .env.production next to package.json on the
// server; that file is git-ignored and survives deploys):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   mail account that sends
//   ENQUIRY_TO        where enquiries go (default info@webdigigrow.com)
//   ENQUIRY_LOG_FILE  log path (default ~/webdigigrow-enquiries.jsonl)

// Rate limits: a few enquiries per visitor, and a ceiling for the whole site
// so a bot network cannot flood the inbox even from many addresses.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const SITE_LIMIT = 60;
const recent = new Map();
let siteHits = [];

function tooMany(ip) {
  const now = Date.now();
  siteHits = siteHits.filter((t) => now - t < WINDOW_MS);
  siteHits.push(now);
  if (siteHits.length > SITE_LIMIT) return true;

  // Forget visitors who have gone quiet, so the map cannot grow without end.
  if (recent.size > 5000) {
    for (const [key, times] of recent) if (!times.some((t) => now - t < WINDOW_MS)) recent.delete(key);
  }
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > LIMIT;
}

// The visitor's real address. Nginx sets X-Real-IP to the connecting address;
// the first X-Forwarded-For entry is whatever the client claims, so it is
// only a last resort (the right-most entry is the one nginx added).
async function clientIp() {
  const h = await headers();
  const real = h.get("x-real-ip");
  if (real) return real.trim();
  const chain = (h.get("x-forwarded-for") || "").split(",").map((v) => v.trim()).filter(Boolean);
  return chain.at(-1) || "unknown";
}

// Typical spam: a link in the name, or a message full of links. Such
// enquiries are still saved and emailed (a real client may paste reference
// sites), but the subject is marked so they are easy to skip.
function looksLikeSpam(entry) {
  const links = (entry.message.match(/https?:\/\/|www\./gi) || []).length;
  return links > 3 || /https?:\/\/|www\./i.test(entry.name);
}

function clean(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function saveToLog(entry) {
  const file = process.env.ENQUIRY_LOG_FILE || path.join(os.homedir(), "webdigigrow-enquiries.jsonl");
  await appendFile(file, JSON.stringify(entry) + "\n", "utf8");
}

async function sendEmail(entry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  // Planner answers and lead source appear only when present.
  const optional = [
    ["Company", entry.company],
    ["City / country", entry.location],
    ["Starting point", entry.stage],
    ["Must-haves", entry.features],
    ["Timeline", entry.timeline]
  ].filter(([, v]) => v);
  const rows = [
    ["Name", entry.name],
    ["Phone", entry.phone],
    ["Email", entry.email || "-"],
    ["Service", entry.service || "-"],
    ["Budget", entry.budget || "-"],
    ...optional,
    ["Message", entry.message || "-"],
    ["Form", entry.source],
    ["Sent from page", entry.page || "-"],
    ["First page of visit", entry.landing || "-"],
    ["Came from", entry.came_from || "-"],
    ...(entry.campaign ? [["Campaign", entry.campaign]] : []),
    ["Time", entry.time]
  ];

  await transporter.sendMail({
    from: `"WebDigiGrow Website" <${SMTP_USER}>`,
    to: process.env.ENQUIRY_TO || business.email,
    replyTo: entry.email || undefined,
    subject: `${entry.suspect ? "[Possible spam] " : ""}New enquiry: ${entry.name} (${entry.service || "General"})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(String(v))}</td></tr>`)
      .join("")}</table>`
  });
  return true;
}

export async function submitEnquiry(formData) {
  // Bots fill the hidden "company_website" field; people never see it.
  if (clean(formData.get("company_website"), 200)) return { ok: true };
  // Bots also submit instantly; a person needs a few seconds to type.
  const started = Number(formData.get("started")) || 0;
  if (started && Date.now() - started < 3000) return { ok: true };

  const entry = {
    name: clean(formData.get("name"), 80),
    phone: clean(formData.get("phone"), 24),
    email: clean(formData.get("email"), 120),
    // The project planner allows several choices for these two.
    service: clean(formData.getAll("service").join(", "), 160),
    budget: clean(formData.get("budget"), 60),
    message: clean(formData.get("message"), 2000),
    company: clean(formData.get("company"), 100),
    location: clean(formData.get("location"), 80),
    stage: clean(formData.get("stage"), 80),
    features: clean(formData.getAll("features").join(", "), 400),
    timeline: clean(formData.get("timeline"), 60),
    source: clean(formData.get("source"), 40) || "website",
    page: clean(formData.get("page"), 200),
    landing: clean(formData.get("landing"), 200),
    came_from: clean(formData.get("came_from"), 120),
    campaign: clean(formData.get("campaign"), 120),
    time: new Date().toISOString()
  };

  if (entry.name.length < 2) return { ok: false, error: "Please enter your name." };
  // A phone number or an email is enough; clients abroad often prefer email.
  const digits = entry.phone.replace(/\D/g, "");
  if (!entry.phone && !entry.email) {
    return { ok: false, error: "Please add a phone number or an email so we can reply." };
  }
  if (entry.phone && (digits.length < 7 || digits.length > 15)) {
    return { ok: false, error: "Please check your phone number (include the country code if you are outside India)." };
  }
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
    return { ok: false, error: "Please check your email address." };
  }
  entry.suspect = looksLikeSpam(entry);

  const ip = await clientIp();
  if (tooMany(ip)) {
    return { ok: false, error: "Too many requests. Please call or WhatsApp us instead." };
  }

  let saved = false;
  let emailed = false;
  try {
    await saveToLog(entry);
    saved = true;
  } catch (err) {
    console.error("[enquiry] could not write log:", err.message);
  }
  try {
    emailed = await sendEmail(entry);
  } catch (err) {
    console.error("[enquiry] email failed:", err.message);
  }
  if (!emailed) console.warn("[enquiry] not emailed (SMTP not set or failed):", JSON.stringify(entry));

  if (!saved && !emailed) {
    return { ok: false, error: "We could not send your enquiry. Please WhatsApp or call us instead." };
  }
  return { ok: true, name: entry.name };
}
