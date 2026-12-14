import { parseGroqApiKeysFromEnv } from "@/lib/groq-api-keys";
import { getSupabase } from "@/lib/supabase";

const TIMEOUT_MS = 8000;

async function ping(url, init) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, cache: "no-store", signal: controller.signal });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function row(name, ok, detail) {
  return { name, ok, detail };
}

async function checkSupabase() {
  const supabase = getSupabase();
  if (!supabase) return row("Supabase", false, "Not configured");

  const { error } = await supabase.from("testimonials").select("id", { head: true, count: "exact" });
  if (error) return row("Supabase", false, "Could not reach the database");
  return row("Supabase", true, "Testimonials database is reachable");
}

async function checkCloudinary() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) return row("Cloudinary", false, "Not configured");

  const endpoint = new URL(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload`);
  endpoint.searchParams.set("max_results", "1");
  const response = await ping(endpoint, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` },
  });
  if (!response) return row("Cloudinary", false, "Could not reach photo storage");
  if (!response.ok) return row("Cloudinary", false, "Photo storage rejected the request");
  return row("Cloudinary", true, "Photo storage is reachable");
}

async function checkGithub() {
  const response = await ping("https://github.com/users/Alfayad-s/contributions", {
    headers: { "User-Agent": "portfolio" },
  });
  await response?.body?.cancel().catch(() => {});
  if (!response?.ok) return row("GitHub", false, "Could not reach the contribution graph");
  return row("GitHub", true, "Contribution graph is reachable");
}

async function checkMonkeytype() {
  const key = process.env.MONKEYTYPE_APE_KEY?.trim();
  if (!key) return row("Monkeytype", false, "Not configured");

  const response = await ping("https://api.monkeytype.com/users/stats", {
    headers: { Accept: "application/json", Authorization: `ApeKey ${key}` },
  });
  if (!response) return row("Monkeytype", false, "Could not reach Monkeytype");
  if (response.status === 471) return row("Monkeytype", false, "Ape Key is inactive");
  if (!response.ok) return row("Monkeytype", false, "Typing stats were rejected");
  return row("Monkeytype", true, "Typing stats are reachable");
}

async function checkGroq() {
  const key = parseGroqApiKeysFromEnv()[0];
  if (!key) return row("Groq", false, "Not configured");

  const response = await ping("https://api.groq.com/openai/v1/models", {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!response) return row("Groq", false, "Could not reach chat and voice");
  if (!response.ok) return row("Groq", false, "Chat and voice were rejected");
  return row("Groq", true, "Chat and voice are reachable");
}

export async function listServiceStatus() {
  return Promise.all([checkSupabase(), checkCloudinary(), checkGithub(), checkMonkeytype(), checkGroq()]);
}
