import { createHash } from "crypto";
import { uploadImage } from "@/lib/cloudinary";

const FOLDER = "portfolio/profile";

function credentials() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) return null;
  return { cloud, key, secret };
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname === "res.cloudinary.com") return url.toString();
  } catch {
    return "";
  }
  return "";
}

export async function listProfilePhotos() {
  const auth = credentials();
  if (!auth) return { photos: [], error: "Photo storage is not set up yet." };

  const endpoint = new URL(`https://api.cloudinary.com/v1_1/${auth.cloud}/resources/image/upload`);
  endpoint.searchParams.set("prefix", FOLDER);
  endpoint.searchParams.set("max_results", "30");
  endpoint.searchParams.set("type", "upload");

  const response = await fetch(endpoint, {
    headers: {
      Authorization: `Basic ${Buffer.from(`${auth.key}:${auth.secret}`).toString("base64")}`,
    },
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    return { photos: [], error: "Could not load profile photos." };
  }

  const photos = (data.resources || [])
    .map((item) => ({
      id: item.public_id,
      url: safeUrl(item.secure_url),
      createdAt: item.created_at || "",
    }))
    .filter((item) => item.id?.startsWith(`${FOLDER}/`) && item.url)
    .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));

  return { photos, error: "" };
}

export async function addProfilePhotos(files) {
  const saved = [];
  const errors = [];

  for (const file of files) {
    const uploaded = await uploadImage(file, FOLDER);
    if (uploaded.error) errors.push(uploaded.error);
    else if (uploaded.id?.startsWith(`${FOLDER}/`)) saved.push(uploaded);
  }

  const listed = await listProfilePhotos();
  return {
    photos: listed.photos,
    error: errors[0] || "",
    status: saved.length ? 201 : 400,
  };
}

export async function deleteProfilePhoto(id) {
  if (typeof id !== "string" || !id.startsWith(`${FOLDER}/`)) {
    return { error: "That photo could not be removed.", status: 400 };
  }

  const auth = credentials();
  if (!auth) return { error: "Photo storage is not set up yet.", status: 500 };

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash("sha1")
    .update(`public_id=${id}&timestamp=${timestamp}${auth.secret}`)
    .digest("hex");

  const body = new FormData();
  body.append("public_id", id);
  body.append("timestamp", String(timestamp));
  body.append("api_key", auth.key);
  body.append("signature", signature);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${auth.cloud}/image/destroy`, {
    method: "POST",
    body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.result !== "ok") {
    return { error: "Could not remove that photo.", status: 502 };
  }

  return listProfilePhotos();
}
