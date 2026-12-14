"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const CARDS = [
  {
    href: "/admin/create-link",
    title: "Testimonials",
    body: "Create a one-time link and send it to someone who should leave a note.",
  },
  {
    href: "/admin/photos",
    title: "Profile photos",
    body: "Upload portraits. The homepage shows them one after another.",
  },
];

export default function AdminDashboard({ authed, services }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  const healthy = services.every((service) => service.ok);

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
      <section className="rounded-[28px] bg-white p-6 ring-1 ring-black/5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-950">Services</h2>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
              healthy ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
            }`}
          >
            <span className={`size-1.5 rounded-full ${healthy ? "bg-emerald-500" : "bg-red-500"}`} />
            {healthy ? "All healthy" : "Needs attention"}
          </span>
        </div>
        <ul className="mt-4 divide-y divide-neutral-100">
          {services.map((service) => (
            <li key={service.name} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-950">{service.name}</p>
                <p className="truncate text-xs text-neutral-500">{service.detail}</p>
              </div>
              <span className={`shrink-0 text-xs font-medium ${service.ok ? "text-emerald-700" : "text-red-600"}`}>
                {service.ok ? "Healthy" : service.detail === "Not configured" ? "Not set" : "Down"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-[28px] bg-white p-6 ring-1 ring-black/5 transition hover:ring-black/15"
          >
            <p className="text-xl font-semibold tracking-tight text-neutral-950">{card.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">{card.body}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
