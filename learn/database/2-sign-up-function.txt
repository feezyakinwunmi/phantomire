/**
 * SIGN-UP
 * ---------------------------------------------------------------
 * Creates a student account and saves the student's details together.
 * It is open to the public on purpose: people signing up have no
 * account yet. It checks every field and limits how many accounts
 * one network can create in an hour.
 *
 * In Supabase: name it "sign-up" and turn OFF "Verify JWT".
 */
import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const db = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

/** A campus shares one network, so this is generous. */
const MOST_PER_HOUR = 60;

/** Everyone together. Stops one person pretending to be many networks. */
const MOST_PER_HOUR_IN_ALL = 500;

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, apikey, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers });

/** Turn 0803 000 0000 or +234 803 000 0000 into 2348030000000. */
function cleanNumber(value: string) {
  const digits = value.replace(/\D/g, "");
  if (/^0[789]\d{9}$/.test(digits)) return "234" + digits.slice(1);
  return digits.replace(/^00/, "");
}

async function hash(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("learn:" + value));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

/** Ask Cloudflare whether a person filled in the form. Skipped until TURNSTILE_SECRET is set. */
async function isPerson(answer: string) {
  const secret = Deno.env.get("TURNSTILE_SECRET");
  if (!secret) return true;

  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: answer }),
  });
  return (await check.json()).success === true;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { headers });
  if (request.method !== "POST") return reply(405, { message: "Not allowed." });

  let form: Record<string, unknown>;
  try { form = await request.json(); } catch { return reply(400, { message: "Please fill in the form." }); }
  if (!form || typeof form !== "object") return reply(400, { message: "Please fill in the form." });

  const text = (name: string, most: number) => String(form[name] ?? "").trim().slice(0, most);

  const full_name = text("full_name", 80);
  const email = text("email", 120).toLowerCase();
  const whatsapp = cleanNumber(text("whatsapp", 30));
  const password = String(form.password ?? "");

  // Someone who is already logged in but has no student details yet, such as an admin
  if (form.complete === true) {
    const pass = (request.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
    const { data: login } = await db.auth.getUser(pass);
    if (!login?.user) return reply(401, { message: "Please log in again." });
    if (full_name.length < 2) return reply(400, { message: "Please enter your name." });
    if (!/^[1-9]\d{9,14}$/.test(whatsapp)) return reply(400, { message: "Please check your WhatsApp number." });
    if (form.agreed !== true) return reply(400, { message: "Please tick the box to agree first." });

    const { error } = await db.from("learn_students").insert({
      id: login.user.id,
      email: login.user.email,
      full_name,
      whatsapp,
      campus: text("campus", 80) || null,
    });
    if (error?.code === "23505") return reply(409, { message: "That WhatsApp number is already used by another account." });
    if (error) {
      console.error("complete", error.code, error.message);
      return reply(500, { message: "We could not save your details. Please try again." });
    }
    return reply(200, { ok: true });
  }

  if (full_name.length < 2) return reply(400, { message: "Please enter your name." });
  if (!/^[1-9]\d{9,14}$/.test(whatsapp)) return reply(400, { message: "Please check your WhatsApp number." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { message: "Please check your email address." });
  if (password.length < 8 || password.length > 72) return reply(400, { message: "Your password needs at least 8 characters." });
  if (form.agreed !== true) return reply(400, { message: "Please tick the box to agree first." });

  if (!(await isPerson(text("robot_check", 3000)))) {
    return reply(400, { message: "Please complete the robot check, then try again." });
  }

  // Slow down robots
  const ip_hash = await hash(request.headers.get("cf-connecting-ip") ?? (request.headers.get("x-forwarded-for") ?? "").split(",")[0]);
  const hourAgo = new Date(Date.now() - 3600_000).toISOString();

  const { count } = await db
    .from("learn_signup_attempts")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ip_hash)
    .gte("created_at", hourAgo);

  const { count: everyone } = await db
    .from("learn_signup_attempts")
    .select("id", { count: "exact", head: true })
    .gte("created_at", hourAgo);

  if ((count ?? 0) >= MOST_PER_HOUR || (everyone ?? 0) >= MOST_PER_HOUR_IN_ALL) {
    return reply(429, { message: "Too many sign-ups right now. Try again in an hour." });
  }
  await db.from("learn_signup_attempts").insert({ ip_hash });

  const { data: taken } = await db.from("learn_students").select("id").eq("whatsapp", whatsapp).maybeSingle();
  if (taken) return reply(409, { message: "That WhatsApp number already has an account. Log in instead." });

  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error || !data.user) {
    if (error?.code === "email_exists") return reply(409, { message: "That email already has an account. Log in instead." });
    if (error?.code === "weak_password") return reply(400, { message: "Please choose a stronger password." });
    console.error("createUser", error?.code, error?.message);
    return reply(500, { message: "We could not create your account. Please try again." });
  }

  const { error: failed } = await db.from("learn_students").insert({
    id: data.user.id,
    full_name,
    whatsapp,
    email,
    campus: text("campus", 80) || null,
    interested_in: text("interested_in", 40) || null,
    wants_live_class: form.wants_live_class === true,
    ambassador_code: text("ambassador_code", 30).toUpperCase() || null,
  });

  if (failed) {
    // Never leave an account without its details
    await db.auth.admin.deleteUser(data.user.id);
    console.error("learn_students", failed.code, failed.message);
    if (failed.code === "23505") return reply(409, { message: "That WhatsApp number already has an account. Log in instead." });
    return reply(500, { message: "We could not create your account. Please try again." });
  }

  return reply(200, { ok: true });
});
