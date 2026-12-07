"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Mic,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Android,
  Flutter,
  NestJS,
  NextJs,
  PostgreSQL,
  Redis,
  Supabase,
} from "developer-icons";
import Link from "next/link";
import { useState } from "react";

const ACCENT = "#2F3BF0";
const INK = "#12143A";
const MUTED = "#4B4F73";
const LINE = "#C9CEE3";
const GOLD = "#FFB020";
const PAGE = "#F4F6FB";

const LANGS = [
  { label: "English", spoken: "Chai 20, auto 80, lunch 140" },
  { label: "Malayalam", spoken: "ചായ 20, ഓട്ടോ 80, ഉച്ചഭക്ഷണം 140" },
  { label: "Hinglish", spoken: "chai ke 20, auto ke 80, lunch ke 140" },
];

const LEDGER = [
  {
    name: "Speak or type",
    detail:
      "Say what you spent in English, Malayalam or Hinglish, then confirm the lines before they save.",
  },
  {
    name: "Import",
    detail:
      "Bring in a bill photo or a bank statement PDF, with a confirm step before anything is saved.",
  },
  {
    name: "Catch alerts",
    detail:
      "Bank SMS and GPay, PhonePe, Paytm, BHIM and CRED alerts are read on the device.",
  },
  {
    name: "Plan",
    detail:
      "Budgets, savings goals, plans, reminders and debt tracking in one place.",
  },
  {
    name: "Ask",
    detail:
      "Chat Q&A, charts, a forecast and safe-to-spend estimates for your month.",
  },
  {
    name: "Work offline",
    detail: "Your records stay available even when you have no connection.",
  },
];

const FAQ = [
  {
    question: "Does ZyVault move or hold money?",
    answer:
      "No. It is a personal ledger for cash and bank accounts you add yourself. Paying someone still happens in your bank or UPI app.",
  },
  {
    question: "Which platforms is ZyVault on?",
    answer:
      "The app is on Android, available for direct download from the product website.",
  },
  {
    question: "What stack did you use?",
    answer:
      "Flutter for the Android app, a Nest.js backend with PostgreSQL, Redis and Supabase, and a Next.js product website.",
  },
  {
    question: "How do spends get added?",
    answer:
      "Speak or type in English, Malayalam or Hinglish and confirm the lines before they save. You can also import a bill photo or bank statement PDF, and ZyVault catches bank SMS and UPI alerts on the phone.",
  },
  {
    question: "Does it work offline?",
    answer: "Yes. Your records stay available even when you are offline.",
  },
];

const TECH = {
  Flutter: { Icon: Flutter },
  Android: { Icon: Android },
  "Nest.js": { Icon: NestJS },
  PostgreSQL: { Icon: PostgreSQL },
  Redis: { Icon: Redis },
  Supabase: { Icon: Supabase },
  "Next.js": { Icon: NextJs },
};

function Display({ children, className = "", style }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function TechIcon({ name, onDark = false }) {
  const entry = TECH[name];
  const Icon = entry?.Icon;

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-white shadow-[0_1px_0_rgba(18,20,58,0.06)]">
        {Icon ? (
          <Icon size={22} className="size-[22px]" style={{ width: 22, height: 22 }} aria-hidden />
        ) : null}
      </span>
      <span
        className="text-[15px] font-semibold"
        style={{ color: onDark ? "#EEF0FF" : INK }}
      >
        {name}
      </span>
    </span>
  );
}

function FlowArrow() {
  return (
    <div className="hidden shrink-0 self-center lg:flex" aria-hidden>
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h34M28 4l8 8-8 8" />
      </svg>
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="box-border h-[440px] overflow-hidden rounded-[34px] border-[6px] border-[#12143A] bg-white px-4 py-5 text-[13px]">
      {children}
    </div>
  );
}

function FaqItem({ item, open, onToggle }) {
  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-11 w-full items-center justify-between gap-4 py-[22px] text-left text-xl font-semibold"
      >
        {item.question}
        <Plus
          className={`size-[22px] shrink-0 transition ${open ? "rotate-45" : ""}`}
          strokeWidth={2.4}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="mb-6 max-w-[60ch]" style={{ color: "#2A2D55" }}>
              {item.answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default function ZyvaultDetail() {
  const [lang, setLang] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const spoken = LANGS[lang].spoken;

  return (
    <div
      className="min-h-full w-full text-[17px] leading-[1.55]"
      style={{
        background: PAGE,
        color: INK,
        fontFamily: '"DM Sans", system-ui, sans-serif',
      }}
    >
      <div className="box-border w-full px-6 pt-16 pb-24 sm:px-10 lg:px-12 lg:pt-14 xl:px-16 2xl:px-20">
        {/* top bar */}
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#C9CEE3] bg-white px-5 text-base font-semibold no-underline"
          >
            <ArrowLeft className="size-4" strokeWidth={2.2} />
            Back
          </Link>
          <div className="inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-[#CDF2E0] px-[18px] text-[15px] font-semibold">
            <span className="inline-block size-[9px] rounded-full bg-[#12803F]" />
            Live &nbsp;·&nbsp; Android app for everyday rupees
          </div>
        </div>

        {/* hero */}
        <div className="mt-12 grid w-full items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-14 xl:gap-16">
          <div className="min-w-0">
            <h1 className="m-0">
              <Display className="block text-[clamp(56px,8vw,124px)] leading-[0.92] font-extrabold tracking-[-0.045em]">
                ZyVault
              </Display>
            </h1>
            <p className="mt-6 mb-0 max-w-[18ch]">
              <Display className="block text-[clamp(24px,3vw,36px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                Take control of your money by talking.
              </Display>
            </p>
            <p className="mt-5 mb-0 max-w-[46ch] text-lg" style={{ color: MUTED }}>
              A personal finance app for everyday rupees. Say or type what you spent,
              confirm the lines, and keep your records even when you are offline.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://zyvault.clawdage.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-[14px] px-[26px] font-semibold text-white no-underline"
                style={{ background: ACCENT }}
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

            <div className="mt-8 flex max-w-[46ch] items-start gap-3 rounded-[14px] border-[1.5px] border-dashed border-[#12143A] px-4 py-3.5">
              <ShieldCheck className="mt-0.5 size-[22px] shrink-0" strokeWidth={2} />
              <span className="font-medium">
                ZyVault does not move or hold money. Paying someone still happens in
                your bank or UPI app.
              </span>
            </div>
          </div>

          {/* demo panel */}
          <section
            aria-label="How a spoken line becomes ledger entries"
            className="box-border min-w-0 w-full rounded-[32px] p-6 text-white sm:p-8"
            style={{ background: INK }}
          >
            <Display className="block text-[22px] font-semibold tracking-[-0.01em]">
              Say it in your language
            </Display>
            <div className="mt-4 flex flex-wrap gap-2">
              {LANGS.map((item, i) => {
                const active = i === lang;
                return (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(i)}
                    className="min-h-11 rounded-xl border-[1.5px] border-[#FFB020] px-5 text-base font-semibold"
                    style={{
                      background: active ? GOLD : "transparent",
                      color: active ? INK : "#FFFFFF",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-3.5">
              <span
                className="grid size-[52px] shrink-0 place-items-center rounded-full"
                style={{ background: ACCENT }}
              >
                <Mic className="size-6 text-white" strokeWidth={2} />
              </span>
              <p
                className="m-0 text-[clamp(22px,2.4vw,32px)] leading-[1.25] font-semibold tracking-[-0.01em]"
                style={{
                  fontFamily:
                    '"Bricolage Grotesque", "Noto Sans Malayalam", system-ui, sans-serif',
                }}
              >
                “{spoken}”
              </p>
            </div>

            <div className="my-5 ml-[26px] h-7 w-0.5 bg-[#FFB020]" />

            <div className="rounded-[20px] px-6 pt-2 pb-6" style={{ background: PAGE, color: INK }}>
              <div className="border-b-[1.5px] border-[#12143A] py-4 font-semibold">
                Confirm before saving
              </div>
              {[
                ["Tea", "₹20"],
                ["Auto", "₹80"],
                ["Lunch", "₹140"],
              ].map(([label, amount], i, arr) => (
                <div
                  key={label}
                  className={`flex justify-between gap-4 py-3.5 ${
                    i === arr.length - 1
                      ? "border-b-[1.5px] border-[#12143A]"
                      : "border-b"
                  }`}
                  style={i === arr.length - 1 ? undefined : { borderColor: LINE }}
                >
                  <span className="font-medium">{label}</span>
                  <span className="font-semibold tabular-nums">{amount}</span>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-[18px]">
                <span>
                  <Display className="text-[30px] font-extrabold tracking-[-0.02em]">
                    ₹240{" "}
                  </Display>
                  <span className="text-[15px] font-medium" style={{ color: MUTED }}>
                    today
                  </span>
                </span>
                <span className="inline-flex min-h-11 items-center rounded-xl bg-[#FFB020] px-6 font-semibold">
                  Save 3 lines
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* facts */}
        <dl className="mt-14 grid w-full border-y-[1.5px] border-[#12143A] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {[
            ["Role", "Full-stack and Android developer", true],
            ["Year", "2025", false],
            ["Duration", "Ongoing", false],
            ["Status", "Live", false],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={`px-0 py-5 sm:px-6 lg:py-5 ${
                i === 0 ? "lg:pl-0 lg:pr-6" : ""
              } ${i === 3 ? "lg:pr-0" : ""} ${
                i > 0 ? "sm:border-l" : ""
              }`}
              style={i > 0 ? { borderColor: LINE } : undefined}
            >
              <dt className="text-[15px]" style={{ color: MUTED }}>
                {label}
              </dt>
              <dd className="mt-0.5 mb-0 text-xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        {/* gallery */}
        <section className="mt-24 w-full lg:mt-28">
          <h2 className="m-0">
            <Display className="block text-[clamp(36px,5.2vw,72px)] leading-none font-extrabold tracking-[-0.04em]">
              Inside the app
            </Display>
          </h2>
          <p className="mt-4 mb-0 max-w-[52ch] text-[19px]" style={{ color: MUTED }}>
            Five moments from a normal day: log, confirm, catch, plan, ask.
          </p>

          <div
            tabIndex={0}
            role="region"
            aria-label="App screens, scroll sideways on small screens"
            className="mt-10 flex gap-6 overflow-x-auto scroll-smooth px-1 pt-2 pb-7 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {/* talk */}
            <figure className="m-0 w-[220px] shrink-0" style={{ scrollSnapAlign: "start" }}>
              <PhoneFrame>
                <div className="text-base font-semibold">Add spends</div>
                <div
                  className="mx-auto mt-[34px] mb-[18px] flex size-[92px] items-center justify-center rounded-full"
                  style={{ background: ACCENT }}
                >
                  <Mic className="size-10 text-white" strokeWidth={1.8} />
                </div>
                <div className="text-center font-medium" style={{ color: MUTED }}>
                  Listening…
                </div>
                <div className="mt-4 rounded-[14px] bg-[#EEF0FB] p-3 font-medium leading-snug">
                  chai ke 20, auto ke 80, lunch ke 140
                </div>
                <div className="mt-[22px] flex flex-wrap gap-1.5 text-xs font-semibold">
                  <span className="rounded-lg border border-[#C9CEE3] px-2.5 py-1.5">English</span>
                  <span className="rounded-lg border border-[#C9CEE3] px-2.5 py-1.5">Malayalam</span>
                  <span className="rounded-lg bg-[#12143A] px-2.5 py-1.5 text-white">Hinglish</span>
                </div>
              </PhoneFrame>
              <figcaption className="mt-3.5">
                <span className="font-semibold">Talk or type.</span>{" "}
                <span style={{ color: MUTED }}>English, Malayalam or Hinglish.</span>
              </figcaption>
            </figure>

            {/* confirm */}
            <figure className="m-0 w-[220px] shrink-0" style={{ scrollSnapAlign: "start" }}>
              <PhoneFrame>
                <div className="text-base font-semibold">Confirm 3 lines</div>
                <div className="mt-[18px] border-t-[1.5px] border-[#12143A]">
                  {[
                    ["Tea", "₹20"],
                    ["Auto", "₹80"],
                    ["Lunch", "₹140"],
                  ].map(([label, amount], i, arr) => (
                    <div
                      key={label}
                      className={`flex items-center gap-2.5 py-3 ${
                        i === arr.length - 1
                          ? "border-b-[1.5px] border-[#12143A]"
                          : "border-b"
                      }`}
                      style={i === arr.length - 1 ? undefined : { borderColor: LINE }}
                    >
                      <span
                        className="grid size-[18px] place-items-center rounded-[5px]"
                        style={{ background: ACCENT }}
                      >
                        <Check className="size-3 text-white" strokeWidth={3.2} />
                      </span>
                      <span className="flex-1 font-medium">{label}</span>
                      <span className="font-semibold">{amount}</span>
                    </div>
                  ))}
                </div>
                <Display className="mt-5 block text-[34px] font-extrabold tracking-[-0.03em]">
                  ₹240
                </Display>
                <div className="mt-10 rounded-xl bg-[#FFB020] py-[13px] text-center text-sm font-semibold">
                  Save
                </div>
              </PhoneFrame>
              <figcaption className="mt-3.5">
                <span className="font-semibold">Confirm lines.</span>{" "}
                <span style={{ color: MUTED }}>
                  Nothing saves until you say so. Bills and bank statement PDFs work the
                  same way.
                </span>
              </figcaption>
            </figure>

            {/* alerts */}
            <figure className="m-0 w-[220px] shrink-0" style={{ scrollSnapAlign: "start" }}>
              <PhoneFrame>
                <div className="text-base font-semibold">Caught on this phone</div>
                {[
                  ["UPI payment", "₹250"],
                  ["Bank SMS debit", "₹1,200"],
                ].map(([title, amount]) => (
                  <div key={title} className="mt-2.5 rounded-[14px] bg-[#EEF0FB] p-3 first:mt-[18px]">
                    <div className="font-semibold">{title}</div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-lg font-semibold">{amount}</span>
                      <span
                        className="rounded-lg px-3.5 py-1.5 font-semibold text-white"
                        style={{ background: ACCENT }}
                      >
                        Add
                      </span>
                    </div>
                  </div>
                ))}
                <div className="mt-[22px] leading-snug" style={{ color: MUTED }}>
                  GPay, PhonePe, Paytm, BHIM and CRED alerts are read on the device.
                </div>
              </PhoneFrame>
              <figcaption className="mt-3.5">
                <span className="font-semibold">Catch alerts.</span>{" "}
                <span style={{ color: MUTED }}>
                  Bank SMS and UPI alerts, handled on the phone.
                </span>
              </figcaption>
            </figure>

            {/* budgets */}
            <figure className="m-0 w-[220px] shrink-0" style={{ scrollSnapAlign: "start" }}>
              <PhoneFrame>
                <div className="text-base font-semibold">Budgets and goals</div>
                {[
                  ["Food", "₹4,860 of ₹6,500", "75%", ACCENT],
                  ["Travel", "₹1,100 of ₹3,000", "37%", ACCENT],
                  ["Savings goal", "₹18,000 of ₹30,000", "60%", "#12803F"],
                ].map(([label, meta, width, color]) => (
                  <div key={label} className="mt-5 first:mt-5">
                    <div className="flex justify-between font-semibold">
                      <span>{label}</span>
                      <span className="font-medium" style={{ color: MUTED }}>
                        {meta}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 rounded-[5px] bg-[#E3E6F3]">
                      <div
                        className="h-2.5 rounded-[5px]"
                        style={{ width, background: color }}
                      />
                    </div>
                  </div>
                ))}
                <div className="mt-[26px] rounded-[14px] bg-[#FFF3D6] p-3 font-medium leading-snug">
                  Reminder: debt payment due on the 5th.
                </div>
              </PhoneFrame>
              <figcaption className="mt-3.5">
                <span className="font-semibold">Plan ahead.</span>{" "}
                <span style={{ color: MUTED }}>
                  Budgets, savings goals, reminders and debt tracking.
                </span>
              </figcaption>
            </figure>

            {/* chat */}
            <figure className="m-0 w-[220px] shrink-0" style={{ scrollSnapAlign: "start" }}>
              <PhoneFrame>
                <div className="text-base font-semibold">Ask about your month</div>
                <div className="mt-5 flex flex-col gap-2.5 leading-snug">
                  <div
                    className="max-w-[88%] self-end rounded-[14px] rounded-br-sm px-3 py-2.5 text-white"
                    style={{ background: ACCENT }}
                  >
                    How much did I spend on food this month?
                  </div>
                  <div className="max-w-[88%] self-start rounded-[14px] rounded-bl-sm bg-[#EEF0FB] px-3 py-2.5">
                    ₹4,860 so far. That is 75% of your food budget.
                  </div>
                </div>
                <div className="mt-6 rounded-[14px] bg-[#CDF2E0] p-3.5">
                  <div className="font-medium">Safe to spend today</div>
                  <Display className="block text-[32px] font-extrabold tracking-[-0.03em]">
                    ₹620
                  </Display>
                </div>
              </PhoneFrame>
              <figcaption className="mt-3.5">
                <span className="font-semibold">Ask the chat.</span>{" "}
                <span style={{ color: MUTED }}>
                  Charts, forecast and safe-to-spend estimates.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* features ledger */}
        <section className="mt-20 w-full lg:mt-24">
          <h2 className="m-0">
            <Display className="block text-[clamp(36px,5.2vw,72px)] leading-none font-extrabold tracking-[-0.04em]">
              What it does
            </Display>
          </h2>
          <div className="mt-9 rounded-3xl border-l-[6px] border-[#FFB020] bg-white px-6 py-2 sm:px-8 xl:px-9">
            {LEDGER.map((row, i) => (
              <div
                key={row.name}
                className={`flex flex-wrap gap-x-10 gap-y-1.5 py-5 ${
                  i === LEDGER.length - 1 ? "" : "border-b"
                }`}
                style={i === LEDGER.length - 1 ? undefined : { borderColor: "#DDE1F0" }}
              >
                <Display className="min-w-[220px] flex-[1_1_220px] text-2xl font-semibold tracking-[-0.02em]">
                  {row.name}
                </Display>
                <div className="min-w-[280px] flex-[2_1_320px] text-lg" style={{ color: "#2A2D55" }}>
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* stack flow */}
        <section className="mt-24 w-full lg:mt-28">
          <h2 className="m-0">
            <Display className="block text-[clamp(36px,5.2vw,72px)] leading-none font-extrabold tracking-[-0.04em]">
              How it fits together
            </Display>
          </h2>

          <div className="mt-10 flex w-full flex-wrap items-stretch gap-4">
            <div className="min-w-[240px] flex-[1_1_240px] rounded-[20px] border-[1.5px] border-[#12143A] bg-white p-6">
              <div className="text-[15px] font-semibold" style={{ color: MUTED }}>
                On the phone
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <TechIcon name="Flutter" />
                <TechIcon name="Android" />
              </div>
              <p className="mt-3 mb-0 leading-snug" style={{ color: MUTED }}>
                Reads bank SMS and UPI alerts on the device and keeps records offline.
              </p>
            </div>

            <FlowArrow />

            <div
              className="min-w-[240px] flex-[1_1_240px] rounded-[20px] p-6 text-white"
              style={{ background: ACCENT }}
            >
              <div className="text-[15px] font-semibold text-[#DADDFF]">The API</div>
              <div className="mt-3">
                <TechIcon name="Nest.js" onDark />
              </div>
              <p className="mt-3 mb-0 leading-snug text-[#EEF0FF]">
                The backend the app talks to.
              </p>
            </div>

            <FlowArrow />

            <div className="min-w-[240px] flex-[1_1_240px] rounded-[20px] border-[1.5px] border-[#12143A] bg-white p-6">
              <div className="text-[15px] font-semibold" style={{ color: MUTED }}>
                Data
              </div>
              <div className="mt-3 flex flex-col gap-2.5">
                {["PostgreSQL", "Redis", "Supabase"].map((name) => (
                  <TechIcon key={name} name={name} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex w-full flex-wrap items-center gap-4 rounded-[20px] bg-[#EEF0FB] px-6 py-5">
            <TechIcon name="Next.js" />
            <span className="text-lg" style={{ color: "#2A2D55" }}>
              The product website, where people learn about ZyVault and download the
              Android app directly.
            </span>
          </div>
        </section>

        {/* outcomes + q&a */}
        <section className="mt-24 grid w-full items-start gap-12 lg:mt-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-14 xl:gap-16">
          <div
            className="rounded-[32px] p-8 text-white xl:p-9"
            style={{ background: ACCENT }}
          >
            <h2 className="m-0">
              <Display className="block text-[44px] leading-none font-extrabold tracking-[-0.04em]">
                Outcomes
              </Display>
            </h2>
            <a
              href="https://zyvault.clawdage.com"
              target="_blank"
              rel="noreferrer"
              className="mt-7 block break-words no-underline"
            >
              <Display className="block text-[28px] leading-[1.1] font-extrabold tracking-[-0.02em]" style={{ color: GOLD }}>
                zyvault.clawdage.com
              </Display>
            </a>
            <p className="mt-1.5 mb-0 text-[#EEF0FF]">Live product site.</p>
            <div className="my-6 border-t border-[#6B74F5]" />
            <p className="m-0 text-[19px] font-semibold">Direct Android download</p>
            <p className="mt-1 mb-0 text-[#EEF0FF]">The app is available from the site.</p>
            <div className="my-6 border-t border-[#6B74F5]" />
            <p className="m-0 text-[19px] font-semibold">Independent web and API deployments</p>
            <p className="mt-1 mb-0 text-[#EEF0FF]">
              The Next.js frontend runs on Vercel and the modular NestJS API runs on Railway, with PostgreSQL hosted on Supabase.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="m-0">
              <Display className="block text-[clamp(36px,5.2vw,72px)] leading-none font-extrabold tracking-[-0.04em]">
                Questions
              </Display>
            </h2>
            <div className="mt-8 border-t-[1.5px] border-[#12143A]">
              {FAQ.map((item, index) => (
                <div
                  key={item.question}
                  className={
                    index === FAQ.length - 1
                      ? "border-b-[1.5px] border-[#12143A]"
                      : "border-b"
                  }
                  style={index === FAQ.length - 1 ? undefined : { borderColor: LINE }}
                >
                  <FaqItem
                    item={item}
                    open={openFaq === index}
                    onToggle={() =>
                      setOpenFaq((current) => (current === index ? -1 : index))
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* footer */}
        <div className="mt-24 flex w-full flex-wrap items-center gap-3">
          <a
            href="https://zyvault.clawdage.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-[14px] px-[26px] font-semibold text-white no-underline"
            style={{ background: ACCENT }}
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
