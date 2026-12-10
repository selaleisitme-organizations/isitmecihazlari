import express from "express";
import nodemailer from "nodemailer";
import { createHash, randomBytes } from "node:crypto";
import { getSupabase } from "../lib/supabase.js";

const router = express.Router();

const TABLE = "appointment_requests";
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const SLOT_TAKEN_MESSAGE = "Bu saat az önce doldu. Lütfen başka bir saat seçin.";
const UNIQUE_VIOLATION = "23505"; // PostgreSQL error code for a unique index conflict
const REFERRAL_CODE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const VISIT_TOKEN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CANCELLATION_TOKEN = /^[A-Za-z0-9_-]{43}$/;
const cancellationHash = token => createHash("sha256").update(token).digest("hex");

router.post("/manage/:action", async (req, res) => {
  res.set("Cache-Control", "no-store");
  const { token, date, time, note } = req.body ?? {};
  const { action } = req.params;
  if (!["view", "change", "cancel", "times"].includes(action) || typeof token !== "string" || !CANCELLATION_TOKEN.test(token)) {
    return res.sendStatus(404);
  }
  const db = getSupabase();
  const p_token_hash = cancellationHash(token);
  const args = { p_token_hash };
  try {
    if (action === "times") {
      const day = typeof date === "string" && DAY_PATTERN.test(date) ? new Date(`${date}T12:00:00+03:00`) : null;
      if (!day || Number.isNaN(day.getTime()) || turkeyDayKey(day) !== date) {
        return res.status(400).json({ code: "appointment_change_invalid" });
      }
      const { data, error } = await db.rpc("website_appointment_change_times", { ...args, p_day: date });
      if (error) throw error;
      return data === null ? res.sendStatus(404) : res.json(data);
    }
    if (action === "change") {
      if (typeof date !== "string" || !DAY_PATTERN.test(date) || typeof time !== "string" || !TIME_PATTERN.test(time)
          || typeof note !== "string" || note.length > 500) return res.status(400).json({ code: "appointment_change_invalid" });
      const start = new Date(`${date}T${time}:00+03:00`);
      if (Number.isNaN(start.getTime()) || turkeyDayKey(start) !== date) {
        return res.status(400).json({ code: "appointment_change_invalid" });
      }
      const { error } = await db.rpc("submit_website_appointment_change", { ...args, p_starts_at: start.toISOString(), p_note: note });
      if (error?.message === "appointment_management_unavailable") return res.sendStatus(404);
      if (error?.message === "appointment_change_invalid") return res.status(400).json({ code: error.message });
      if (["appointment_change_pending", "appointment_change_slot_taken"].includes(error?.message)) {
        return res.status(409).json({ code: error.message });
      }
      if (error) throw error;
    }
    if (action === "cancel") {
      const { data, error } = await db.rpc("cancel_managed_website_appointment", args);
      if (error) throw error;
      if (!data) return res.status(409).json({ code: "appointment_cancel_unavailable" });
      return res.sendStatus(204);
    }
    const { data, error } = await db.rpc("get_managed_website_appointment", args);
    if (error) throw error;
    return data ? res.json(data) : res.sendStatus(404);
  } catch (error) {
    console.error("Randevu yönetimi işlemi başarısız:", error.code);
    return res.sendStatus(503);
  }
});

async function findReferralSource(code) {
  const db = getSupabase();
  if (typeof code === "string" && code.length <= 80 && REFERRAL_CODE.test(code)) {
    const { data, error } = await db.from("appointment_referral_links")
      .select("referral_source_id, referral_sources!inner(name)").eq("code", code).maybeSingle();
    if (error) throw error;
    const name = data?.referral_sources?.name.trim().toLocaleLowerCase("tr-TR");
    if (name && !["uygulama", "google arama", "google"].includes(name)) return data.referral_source_id;
  }
  const { data, error } = await db.from("appointment_referral_links")
    .select("referral_source_id, referral_sources!inner(name)")
    .ilike("referral_sources.name", "Web sitesi").maybeSingle();
  if (error) throw error;
  return data?.referral_source_id ?? null;
}

router.post("/referral-visit", async (req, res) => {
  const { referral, visitId, visitorId } = req.body ?? {};
  if (typeof visitId !== "string" || typeof visitorId !== "string"
      || !VISIT_TOKEN.test(visitId) || !VISIT_TOKEN.test(visitorId)) return res.sendStatus(400);
  try {
    const sourceId = await findReferralSource(referral);
    if (sourceId === null) return res.sendStatus(204);
    const { error } = await getSupabase().from("appointment_referral_visits").upsert({
      visit_id: visitId,
      visitor_id: visitorId,
      referral_source_id: sourceId,
    }, { onConflict: "visit_id", ignoreDuplicates: true });
    if (error) throw error;
    return res.sendStatus(204);
  } catch (error) {
    console.error("Randevu linki ziyareti kaydedilemedi:", error);
    return res.sendStatus(503);
  }
});

// Calendar day in Turkey ("2026-11-24") regardless of the server's own time zone.
function turkeyDayKey(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(date);
}

// GET - taken times for one day; returns only times, never personal data
router.get("/booked", async (req, res) => {
  const day = String(req.query.date || "");
  if (!DAY_PATTERN.test(day)) {
    return res.status(400).json({ error: "Tarih YYYY-AA-GG biçiminde olmalı." });
  }
  try {
    const { data, error } = await getSupabase()
      .from(TABLE)
      .select("appointment_time")
      .eq("appointment_date", day)
      .neq("status", "rejected")
      .is("customer_cancelled_at", null);
    if (error) throw error;
    res.json({ times: data.map(row => row.appointment_time).sort() });
  } catch (error) {
    console.error("Dolu saatler okunamadı:", error);
    res.status(500).json({ error: "Dolu saatler okunamadı" });
  }
});

router.post("/cancel", async (req, res) => {
  const { token } = req.body ?? {};
  res.set("Cache-Control", "no-store");
  if (typeof token !== "string" || !CANCELLATION_TOKEN.test(token)) return res.sendStatus(409);
  try {
    const { data, error } = await getSupabase().rpc("cancel_website_appointment", { p_token_hash: cancellationHash(token) });
    if (error) throw error;
    return res.sendStatus(data === true ? 204 : 409);
  } catch (error) {
    console.error("Randevu iptali kaydedilemedi:", error.code ?? error.message);
    return res.sendStatus(503);
  }
});

// POST - create appointment
router.post("/", async (req, res) => {
  // Honeypot: the form hides a "website" field from people. Bots fill every field, so a
  // value here means a bot. Reply with the normal success so it does not adapt.
  if (String(req.body.website || "").trim() !== "") {
    return res.status(201).json({ message: "Randevu başarıyla kaydedildi" });
  }

  const requested = new Date(req.body.date);
  const time = String(req.body.time || "");
  if (Number.isNaN(requested.getTime()) || !TIME_PATTERN.test(time)) {
    return res.status(400).json({ error: "Geçerli bir tarih ve saat seçin." });
  }

  const name = String(req.body.name || "").trim();
  const phone = String(req.body.phone || "").trim();
  const email = String(req.body.email || "").trim();
  if (!name || !phone || !email) {
    return res.status(400).json({ error: "Ad soyad, telefon ve e-posta zorunludur." });
  }

  // The form sends local midnight; store only the Turkey calendar day (a DATE column),
  // so the day can never shift with the server's time zone.
  const day = turkeyDayKey(requested);
  if (new Date(`${day}T${time}:00+03:00`) <= new Date()) {
    return res.status(400).json({ error: "Geçmiş bir saate randevu alınamaz." });
  }

  const age = Number.parseInt(req.body.age, 10);
  const cancellationToken = randomBytes(32).toString("base64url");
  const managementToken = randomBytes(32).toString("base64url");
  const appointment = {
    full_name: name,
    phone,
    email,
    age: Number.isNaN(age) ? null : age,
    issue: String(req.body.issue || "").trim() || null,
    appointment_date: day,
    appointment_time: time,
    cancellation_token_hash: cancellationHash(cancellationToken),
  };

  try {
    const sourceId = await findReferralSource(req.body.referral).catch((error) => {
      console.error("Randevu kaynağı okunamadı:", error.code ?? error.message);
      return null;
    });
    if (sourceId !== null) appointment.referral_source_id = sourceId;
    // The unique index on (appointment_date, appointment_time) rejects a taken slot,
    // even when two requests arrive at the same moment.
    const { error } = await getSupabase().rpc("create_managed_website_appointment", {
      p_request: appointment,
      p_token_hash: cancellationHash(managementToken),
    });
    if (error?.code === UNIQUE_VIOLATION && error.message === "appointment_person_day_conflict") {
      return res.set("Cache-Control", "no-store").status(409).json({
        code: "appointment_person_day_conflict",
        error: "Bu tarih için yeni randevu oluşturulamıyor. Mevcut randevunuzu size gönderilen bağlantıdan kontrol edebilirsiniz.",
      });
    }
    if (error?.code === UNIQUE_VIOLATION) {
      return res.status(409).json({ error: SLOT_TAKEN_MESSAGE });
    }
    if (error) throw error;

    await sendEmailToCompany(appointment).catch(error => {
      console.error("Randevu e-postası gönderilemedi:", error.code ?? error.message);
    });

    res.set("Cache-Control", "no-store").status(201).json({ message: "Randevu talebi kaydedildi", cancellationToken, managementToken });
  } catch (error) {
    console.error("Randevu oluşturma hatası:", error.code);
    res.status(500).json({ error: "Randevu kaydedilemedi" });
  }
});

// Form fields come from anyone on the internet. Without escaping, a visitor could
// type HTML (e.g. a fake "click here" link) and it would render inside the clinic's
// own notification email.
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// function to send email
async function sendEmailToCompany(appointment) {
  // Replace with your company email credentials
  const transporter = nodemailer.createTransport(process.env.APPOINTMENT_SMTP_URL || {
    service: "gmail",
    auth: {
      user: process.env.COMPANY_EMAIL, // e.g. selaleisitme@gmail.com
      pass: process.env.EMAIL_PASSWORD, // App password
    },
  });

  const mailOptions = {
    from: `"Randevu Sistemi" <${process.env.COMPANY_EMAIL}>`,
    to: process.env.COMPANY_EMAIL,
    subject: "Yeni Randevu Talebi",
    html: `
      <h3>Yeni Randevu Talebi</h3>
      <p><strong>Ad Soyad:</strong> ${escapeHtml(appointment.full_name)}</p>
      <p><strong>Telefon:</strong> ${escapeHtml(appointment.phone)}</p>
      <p><strong>E-posta:</strong> ${escapeHtml(appointment.email)}</p>
      <p><strong>Tarih:</strong> ${appointment.appointment_date.split("-").reverse().join(".")}</p>
      <p><strong>Saat:</strong> ${escapeHtml(appointment.appointment_time)}</p>
      ${appointment.issue ? `<p><strong>İşitme Problemi:</strong> ${escapeHtml(appointment.issue)}</p>` : ""}
    `,
  };

  await transporter.sendMail(mailOptions);
  console.log(" E-posta gönderildi:", appointment.email);
}

export default router;
