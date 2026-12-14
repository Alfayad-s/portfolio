"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePhotosPanel({ authed, photos }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [items, setItems] = useState(photos);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");

  async function signIn(event) {
    event.preventDefault();
    setError("");
    setStatus("saving");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setStatus("idle");
    if (!response.ok) {
      setError("That password is not right.");
      return;
    }
    router.refresh();
  }

  async function upload(event) {
    event.preventDefault();
    const input = event.currentTarget.elements.photos;
    const files = input?.files;
    if (!files?.length) return;

    setError("");
    setStatus("saving");
    const body = new FormData();
    for (const file of files) body.append("photos", file);

    const response = await fetch("/api/admin/profile-photos", { method: "POST", body });
    const data = await response.json().catch(() => ({}));
    setStatus("idle");
    if (!response.ok) {
      setError(data.error || "Could not upload those photos.");
      return;
    }
    setItems(data.photos || []);
    if (data.error) setError(data.error);
    event.currentTarget.reset();
  }

  async function remove(id) {
    setError("");
    setStatus(id);
    const response = await fetch("/api/admin/profile-photos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await response.json().catch(() => ({}));
    setStatus("idle");
    if (!response.ok) {
      setError(data.error || "Could not remove that photo.");
      return;
    }
    setItems(data.photos || []);
  }

  if (!authed) {
    return (
      <form onSubmit={signIn} className="mt-8 grid max-w-md gap-4 rounded-[28px] bg-white p-6 ring-1 ring-black/5">
        <label className="grid gap-1.5 text-sm font-medium text-neutral-800">
          Admin password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-normal outline-none focus:border-neutral-400"
          />
        </label>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={status === "saving"}
          className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          Sign in
        </button>
      </form>
    );
  }

  return (
    <div className="mt-8 grid gap-6">
      <form onSubmit={upload} className="grid gap-4 rounded-[28px] bg-white p-6 ring-1 ring-black/5">
        <label className="grid gap-1.5 text-sm font-medium text-neutral-800">
          Profile photos
          <input
            name="photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            required
            className="text-sm font-normal text-neutral-600 file:mr-3 file:rounded-full file:border-0 file:bg-neutral-950 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
          />
        </label>
        <p className="text-xs leading-relaxed text-neutral-500">JPG, PNG, or WebP. Up to 8 at a time, 4 MB each.</p>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={status === "saving"}
          className="w-fit rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {status === "saving" ? "Uploading…" : "Upload"}
        </button>
      </form>

      {items.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((photo, index) => (
            <li key={photo.id} className="grid justify-items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt={`Alfayad Shameer profile photo ${index + 1}`}
                className="aspect-square w-full rounded-full object-cover object-[center_30%] ring-1 ring-black/10"
              />
              <button
                type="button"
                onClick={() => remove(photo.id)}
                disabled={status === photo.id}
                className="text-xs font-medium text-neutral-600 hover:text-neutral-950 disabled:opacity-60"
              >
                {status === photo.id ? "Removing…" : "Remove"}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-neutral-500">No extra photos yet. The homepage uses the original portrait until you upload one.</p>
      )}
    </div>
  );
}
