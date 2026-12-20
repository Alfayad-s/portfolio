"use client";

import { getProjectBySlug } from "@/data/projectsData";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiApple, SiNextdotjs, SiSwift } from "react-icons/si";

const project = getProjectBySlug("macflow");

const INK = "#1d1d1f";
const MUTED = "#6e6e73";
const LINE = "#e5e5ea";
const LIME = "#b6f23a";
const PAGE = "#ffffff";

const FEATURES = [
  {
    title: "Dynamic Island",
    text: "Hover the notch to open widgets for time, battery, focus, and now playing. On a display without a notch, the island sits in the menu bar.",
    image: "/projects/macflow/features/dynamic-island.jpg",
    alt: "MacFlow Dynamic Island showing an incoming call",
  },
  {
    title: "Trackpad gestures",
    text: "Slide the left edge for brightness and the right edge for volume. The cursor freezes while you slide, and haptics mark each step.",
    image: "/projects/macflow/features/trackpad.jpg",
    alt: "Hand sliding a Mac trackpad with direction arrows",
  },
  {
    title: "File shelf",
    text: "Drag files toward the notch, switch apps, and drop them later. The shelf keeps references, so the originals stay where they are.",
    image: "/projects/macflow/features/file-shelf.jpg",
    alt: "Mac window holding Documents, Downloads, and Applications folders",
  },
  {
    title: "Clipboard",
    text: "Search past clips for a line of code, a colour, or a note. History is off by default and stays on the Mac when you turn it on.",
    image: "/projects/macflow/features/clipboard.jpg",
    alt: "Clipboard with checked items and a copy icon",
  },
  {
    title: "Focus and notes",
    text: "Keep a countdown in the island, jot a thought in the local scratchpad, and see unfinished tasks the next day.",
    image: "/projects/macflow/features/focus-notes.jpg",
    alt: "Lined notepad and pen for MacFlow notes",
  },
  {
    title: "System tools",
    text: "Change tracks, check CPU and memory, see charging time, and format JSON or a timestamp without leaving the notch.",
    image: "/projects/macflow/features/system-tools.jpg",
    alt: "Gear and terminal icon for MacFlow system tools",
  },
];

const STACK = [
  { name: "Swift", Icon: SiSwift, color: "#F05138" },
  { name: "SwiftUI", Icon: SiApple, color: "#111111" },
  { name: "macOS", Icon: SiApple, color: "#111111" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#111111" },
];

function Mark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      className="size-11 shrink-0"
      role="img"
      aria-label="MacFlow logo"
    >
      <rect width="40" height="40" rx="10" fill="#0B0B0C" />
      <g stroke="#A3E635" strokeWidth="2.6" strokeLinecap="round">
        <path d="M11 17v6" />
        <path d="M15.5 13v14" />
        <path d="M20 9v22" />
        <path d="M24.5 14v12" />
        <path d="M29 17.5v5" />
      </g>
    </svg>
  );
}

function FaqItem({ item, open, onToggle }) {
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold"
      >
        {item.question}
        <ChevronDown
          className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="mb-5 max-w-[62ch]" style={{ color: MUTED }}>
              {item.answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default function MacflowDetail() {
  const [openFaq, setOpenFaq] = useState(0);
  const faq = project?.faq || [];

  return (
    <div
      className="min-h-full w-full text-[17px] leading-[1.55]"
      style={{
        background: PAGE,
        color: INK,
        fontFamily: '"Manrope", system-ui, sans-serif',
      }}
    >
      <div className="box-border w-full px-6 pt-16 pb-24 sm:px-10 lg:px-12 lg:pt-14 xl:px-16 2xl:px-20">
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e5e5ea] bg-white px-5 text-base font-semibold no-underline"
          >
            <ArrowLeft className="size-4" strokeWidth={2.2} />
            Back
          </Link>
          <div className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#f5f5f7] px-[18px] text-[15px] font-semibold">
            <span className="inline-block size-[9px] rounded-full" style={{ background: LIME }} />
            Live · Apple silicon developer preview
          </div>
        </div>

        <div className="mt-12 grid w-full items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <Mark />
              <span className="text-sm font-semibold tracking-[0.08em] text-[#6e6e73] uppercase">MacFlow</span>
            </div>
            <h1 className="mt-6 mb-0 text-[clamp(52px,8vw,108px)] leading-[0.9] font-extrabold tracking-[-0.05em]">
              Your Mac.
              <br />
              In perfect flow.
            </h1>
            <p className="mt-6 mb-0 max-w-[46ch] text-lg" style={{ color: MUTED }}>
              A native macOS utility for Apple silicon. I built the Swift and SwiftUI app and the
              Next.js product site. The notch holds everyday controls, and the trackpad becomes a
              surface for volume and brightness.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://macflow.clawdage.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-black px-[26px] font-semibold text-white no-underline"
              >
                Visit live site
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </a>
              <Link
                href="/#projects"
                className="inline-flex min-h-[52px] items-center px-3 font-semibold underline underline-offset-[5px]"
              >
                All projects
              </Link>
            </div>

            <dl className="mt-10 mb-0 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 border-t pt-6" style={{ borderColor: LINE }}>
              {[
                ["Role", "macOS and product developer"],
                ["Year", "2026"],
                ["Requires", "macOS 13+, Apple silicon"],
                ["Preview", "1.0.0, not notarized"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm font-medium" style={{ color: MUTED }}>
                    {label}
                  </dt>
                  <dd className="mt-1 mb-0 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <section
            aria-label="MacFlow island preview"
            className="min-w-0 overflow-hidden rounded-[32px] bg-[#f5f5f7] p-4 sm:p-6"
          >
            <Image
              src="/projects/macflow/thumbnail.png"
              alt="MacFlow Dynamic Island on a MacBook preview"
              width={2752}
              height={1536}
              className="h-auto w-full rounded-[22px]"
              priority
            />
          </section>
        </div>

        <section className="mt-24">
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-3 py-1.5 text-sm font-semibold text-[#3b6fd8]">
            <SiApple className="size-4" aria-hidden />
            macOS Features
          </p>
          <h2 className="mt-4 mb-0 text-[clamp(36px,5vw,64px)] leading-[0.95] font-extrabold tracking-[-0.045em]">
            One place for the{" "}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">
              everyday
            </span>{" "}
            Mac.
          </h2>
          <p className="mt-4 mb-0 max-w-[54ch] text-lg" style={{ color: MUTED }}>
            MacFlow replaces a handful of small utilities with one lightweight app. The Mac app runs
            without an account, ads, or tracking.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="flex min-w-0 items-stretch gap-4 rounded-[28px] border bg-white p-3 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.45)]"
                style={{ borderColor: LINE }}
              >
                <div className="relative h-[132px] w-[132px] shrink-0 overflow-hidden rounded-[22px] sm:h-[148px] sm:w-[148px]">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    fill
                    sizes="148px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-center py-1 pr-2">
                  <h3 className="m-0 text-lg font-bold tracking-[-0.03em] sm:text-xl">{feature.title}</h3>
                  <p className="mt-2 mb-0 text-sm leading-snug sm:text-[15px]" style={{ color: MUTED }}>
                    {feature.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="m-0 text-[clamp(36px,5vw,56px)] leading-none font-extrabold tracking-[-0.045em]">
              Built native.
            </h2>
            <p className="mt-4 mb-0 max-w-[40ch]" style={{ color: MUTED }}>
              The app is Swift and SwiftUI, event-driven and idle-friendly. The product site is Next.js.
            </p>
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
            {STACK.map(({ name, Icon, color }) => (
              <li key={name} className="flex items-center gap-3 rounded-[20px] bg-[#f5f5f7] px-4 py-4">
                <Icon className="size-6 shrink-0" color={color} aria-hidden />
                <span className="font-semibold">{name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)]">
          <div className="rounded-[32px] bg-black p-8 text-white">
            <h2 className="m-0 text-[44px] leading-none font-extrabold tracking-[-0.04em]">Outcomes</h2>
            <a
              href="https://macflow.clawdage.com"
              target="_blank"
              rel="noreferrer"
              className="mt-7 block break-words text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] no-underline"
              style={{ color: LIME }}
            >
              macflow.clawdage.com
            </a>
            <p className="mt-2 mb-0 text-white/70">Live product site and download.</p>
            <div className="my-6 border-t border-white/15" />
            <p className="m-0 text-[19px] font-semibold">Apple silicon preview</p>
            <p className="mt-1 mb-0 text-white/70">Version 1.0.0 for macOS 13 or later. Intel Macs are not supported.</p>
            <div className="my-6 border-t border-white/15" />
            <p className="m-0 text-[19px] font-semibold">Private by default</p>
            <p className="mt-1 mb-0 text-white/70">Clipboard history and files never leave the Mac.</p>
          </div>

          <div className="min-w-0">
            <h2 className="m-0 text-[clamp(36px,5vw,64px)] leading-none font-extrabold tracking-[-0.045em]">
              Questions
            </h2>
            <div className="mt-8 border-t" style={{ borderColor: INK }}>
              {faq.map((item, index) => (
                <div key={item.question} className="border-b" style={{ borderColor: LINE }}>
                  <FaqItem
                    item={item}
                    open={openFaq === index}
                    onToggle={() => setOpenFaq((current) => (current === index ? -1 : index))}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-24 flex w-full flex-wrap items-center gap-3">
          <a
            href="https://macflow.clawdage.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-full bg-black px-[26px] font-semibold text-white no-underline"
          >
            Visit live site
          </a>
          <Link
            href="/#projects"
            className="inline-flex min-h-[52px] items-center px-3 font-semibold underline underline-offset-[5px]"
          >
            All projects
          </Link>
        </div>
      </div>
    </div>
  );
}
