"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/create-link", label: "Testimonials" },
  { href: "/admin/photos", label: "Photos" },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/admin" className="text-sm font-semibold tracking-tight text-neutral-950">
          Admin
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="admin-menu"
          onClick={() => setOpen((current) => !current)}
          className="grid size-11 place-items-center rounded-full bg-white text-neutral-950 ring-1 ring-black/5"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1" aria-hidden>
            <span className={`h-0.5 w-full rounded-full bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-full rounded-full bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full rounded-full bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </header>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-30 bg-neutral-950/20"
            onClick={() => setOpen(false)}
          />
          <nav
            id="admin-menu"
            className="fixed top-20 right-6 z-40 w-64 rounded-[28px] bg-white p-3 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)] ring-1 ring-black/5 sm:right-10"
          >
            <ul className="grid gap-1">
              {LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-2xl px-4 py-3 text-sm font-medium ${
                        active ? "bg-neutral-950 text-white" : "text-neutral-800 hover:bg-neutral-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/" className="mt-1 block rounded-2xl px-4 py-3 text-sm text-neutral-500 hover:bg-neutral-100">
              View site
            </Link>
          </nav>
        </>
      ) : null}

      {children}
    </div>
  );
}
