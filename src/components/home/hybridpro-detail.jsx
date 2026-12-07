"use client";

import { ArrowLeft, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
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
import { getProjectBySlug } from "@/data/projectsData";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SiApple } from "react-icons/si";

const APP_SCREENSHOTS = getProjectBySlug("hybridpro")?.screenshots || [];

const ACCENT = "#B6F23A";
const INK = "#0F1010";
const MUTED = "#4A4D44";
const LINE = "#BFC1B8";
const CREAM = "#F4F5F1";

const TECH = {
  "Next.js": { Icon: NextJs },
  "Nest.js": { Icon: NestJS },
  Supabase: { Icon: Supabase },
  Redis: { Icon: Redis },
  PostgreSQL: { Icon: PostgreSQL },
  Flutter: { Icon: Flutter },
  Android: { Icon: Android },
  iOS: { Icon: SiApple, color: "#111111" },
};

function TechIcon({ name, onDark = false }) {
  const entry = TECH[name];
  const Icon = entry?.Icon;

  return (
    <li className="inline-flex list-none items-center gap-2.5">
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_1px_0_rgba(15,16,16,0.06)]">
        {Icon ? (
          <Icon
            size={24}
            color={entry.color}
            className="size-6"
            style={{ width: 24, height: 24 }}
            aria-hidden
          />
        ) : null}
      </span>
      <span
        className="text-[17px] font-semibold"
        style={{ color: onDark ? CREAM : INK }}
      >
        {name}
      </span>
    </li>
  );
}

const FEATURES = [
  "Marketing site for personal coaching online and in Bengaluru",
  "Training styles: strength, bodybuilding, conditioning, mobility, fat loss",
  "Personalised macros, meal frameworks and weekly check-ins",
  "Flutter workout tracker for Android and iOS",
  "Workouts, meals, progress, meal photos and coach chat",
  "Subscriptions for coaching clients",
];

const FAQ = [
  {
    question: "What did you build for HybridPro?",
    answer:
      "The Next.js marketing website and the Flutter gym workout tracker for Android and iOS, plus the Nest.js, Supabase, Redis and PostgreSQL backend that powers coaching data.",
  },
  {
    question: "Is HybridPro only a website?",
    answer:
      "No. The website covers coaching plans, nutrition messaging, training styles and booking. The tracker is a separate Flutter app that clients use on Android and iOS.",
  },
  {
    question: "What can clients do in the app?",
    answer:
      "Log workouts, track meals and progress, add meal photos, chat with their coach and manage their subscription.",
  },
  {
    question: "Where do steps and heart rate data go?",
    answer:
      "Health Connect steps and heart rate stay on the device. They are not sent to the backend.",
  },
  {
    question: "Which training styles does the coaching cover?",
    answer:
      "Strength, bodybuilding, conditioning, mobility and fat loss, with personalised macros, meal frameworks and weekly check-ins.",
  },
  {
    question: "Where can I see it live?",
    answer:
      "The marketing site is at hybridpro.in. The tracker app is for Hybrid Pro clients.",
  },
];

function Display({ children, className = "", style }) {
  return (
    <span
      className={`font-black uppercase ${className}`}
      style={{
        fontFamily: '"Big Shoulders", "Arial Narrow", sans-serif',
        ...style,
      }}
    >
      {children}
    </span>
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
        <ChevronDown
          className={`size-5 shrink-0 transition ${open ? "rotate-180" : ""}`}
          strokeWidth={2.2}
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
            <p className="mb-6 max-w-[62ch]" style={{ color: "#3B3E36" }}>
              {item.answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default function HybridproDetail() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const n = APP_SCREENSHOTS.length || 1;
  const current = APP_SCREENSHOTS[slide] || APP_SCREENSHOTS[0];

  const prev = () => setSlide((cur) => (cur + n - 1) % n);
  const next = () => setSlide((cur) => (cur + 1) % n);

  useEffect(() => {
    if (n <= 1) return undefined;
    const id = window.setInterval(() => {
      setSlide((cur) => (cur + 1) % n);
    }, 4500);
    return () => window.clearInterval(id);
  }, [n]);

  return (
    <div
      className="min-h-full w-full text-[17px] leading-[1.55]"
      style={{
        background: "#E7E8E3",
        color: INK,
        fontFamily: '"Instrument Sans", system-ui, sans-serif',
      }}
    >
      <div className="box-border w-full px-6 pt-16 pb-24 sm:px-10 lg:px-12 lg:pt-14 xl:px-16 2xl:px-20">
        {/* top bar */}
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-[#0F1010] px-5 text-base font-semibold no-underline"
          >
            <ArrowLeft className="size-4" strokeWidth={2.2} />
            Back
          </Link>
          <div className="flex items-center gap-2.5 font-medium" style={{ color: MUTED }}>
            <span className="inline-block size-2.5 rounded-full bg-[#2F8F3A]" />
            <span className="font-semibold" style={{ color: INK }}>
              Live
            </span>
            <span>Gym workout tracker and coaching</span>
          </div>
        </div>

        {/* title — full bleed width */}
        <h1 className="mt-10 w-full">
          <Display className="block w-full text-[clamp(64px,14vw,220px)] leading-[0.84] tracking-[-0.01em]">
            HybridPro
          </Display>
        </h1>

        {/* hero */}
        <div className="mt-10 grid w-full items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.6fr)] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <p className="m-0 max-w-[44ch] text-xl leading-[1.5]">
              A coaching product for Hybrid Pro. I built the Next.js website where
              clients find plans and book, and the Flutter app where they log
              workouts, meals and progress on Android and iOS.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://hybridpro.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-7 font-semibold no-underline"
                style={{ background: INK, color: CREAM }}
              >
                Visit live site
                <ArrowUpRight className="size-4" strokeWidth={2.2} style={{ color: ACCENT }} />
              </a>
              <Link
                href="/#projects"
                className="inline-flex min-h-[52px] items-center px-3 font-semibold underline underline-offset-[5px]"
              >
                All projects
              </Link>
            </div>

            <dl className="mt-10 mb-0 w-full border-t-[1.5px] border-[#0F1010]">
              {[
                ["Role", "Full-stack and mobile developer"],
                ["Year", "2025"],
                ["Duration", "Ongoing"],
                ["Status", "Live"],
              ].map(([label, value], i, arr) => (
                <div
                  key={label}
                  className={`flex justify-between gap-4 py-3.5 ${
                    i === arr.length - 1
                      ? "border-b-[1.5px] border-[#0F1010]"
                      : "border-b"
                  }`}
                  style={i === arr.length - 1 ? undefined : { borderColor: LINE }}
                >
                  <dt style={{ color: MUTED }}>{label}</dt>
                  <dd className="m-0 text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <section aria-label="App screens carousel" className="min-w-0 w-full">
            <div className="relative flex w-full flex-col items-center">
              <AnimatePresence mode="wait" initial={false}>
                {current ? (
                  <motion.div
                    key={current.src}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-[240px] shrink-0 sm:w-[268px] lg:w-[286px]"
                  >
                    {/* Phone mockup — fixed width so mobile layout cannot collapse */}
                    <div className="relative w-full">
                      <span
                        aria-hidden
                        className="absolute top-[108px] -left-[4px] h-7 w-[3px] rounded-l-sm bg-[#2B2D2A]"
                      />
                      <span
                        aria-hidden
                        className="absolute top-[156px] -left-[4px] h-12 w-[3px] rounded-l-sm bg-[#2B2D2A]"
                      />
                      <span
                        aria-hidden
                        className="absolute top-[140px] -right-[4px] h-14 w-[3px] rounded-r-sm bg-[#2B2D2A]"
                      />

                      <div className="relative box-border w-full rounded-[38px] border-[7px] border-[#2B2D2A] bg-[#0F1010] p-[3px] shadow-[0_28px_60px_-32px_rgba(15,16,16,0.5)]">
                        <div
                          className="relative w-full overflow-hidden rounded-[30px] bg-black"
                          style={{ aspectRatio: "1080 / 2412" }}
                        >
                          <Image
                            src={current.src}
                            alt={`${current.title} — HybridPro app screen`}
                            fill
                            sizes="(max-width: 640px) 240px, (max-width: 1024px) 268px, 286px"
                            className="object-cover object-top"
                            priority={slide === 0}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mt-6 flex items-center gap-2.5">
                <span className="mr-1 text-sm font-medium" style={{ color: MUTED }}>
                  {slide + 1} / {n}
                </span>
                <button
                  type="button"
                  aria-label="Previous screen"
                  onClick={prev}
                  className="grid size-11 place-items-center rounded-full border-[1.5px] border-[#0F1010] bg-transparent"
                >
                  <ChevronLeft className="size-[18px]" strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  aria-label="Next screen"
                  onClick={next}
                  className="grid size-11 place-items-center rounded-full border-0"
                  style={{ background: ACCENT }}
                >
                  <ChevronRight className="size-[18px] text-[#0F1010]" strokeWidth={2.2} />
                </button>
              </div>
            </div>

            <div className="mt-4 flex w-full flex-wrap gap-2">
              {APP_SCREENSHOTS.map((s, i) => {
                const active = i === slide;
                return (
                  <button
                    key={s.src}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSlide(i)}
                    className="min-h-11 rounded-full border-[1.5px] border-[#0F1010] px-[18px] text-[15px] font-semibold"
                    style={{
                      background: active ? INK : "transparent",
                      color: active ? CREAM : INK,
                    }}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>
            {current ? (
              <p className="mt-3.5 mb-0 max-w-[62ch]" style={{ color: MUTED }}>
                <span className="font-semibold" style={{ color: INK }}>
                  {current.title}.
                </span>{" "}
                {current.text}
              </p>
            ) : null}
          </section>
        </div>

        {/* stack */}
        <section className="mt-24 w-full lg:mt-28">
          <h2 className="m-0 w-full">
            <Display className="block w-full text-[clamp(48px,8vw,112px)] leading-[0.9]">
              Built end to end
            </Display>
          </h2>
          <p className="mt-5 mb-0 max-w-[56ch] text-[19px]" style={{ color: MUTED }}>
            Both clients talk to one Nest.js API. Supabase, Redis and PostgreSQL sit
            behind it and hold the coaching data.
          </p>

          <div className="mt-12 grid w-full border-t-[1.5px] border-[#0F1010] lg:grid-cols-3">
            <div
              className="border-b py-7 pr-0 pb-8 lg:pr-8"
              style={{ borderColor: LINE }}
            >
              <h3 className="m-0 text-[22px] font-semibold">Website</h3>
              <p className="mt-1.5 mb-5" style={{ color: MUTED }}>
                Plans, nutrition messaging, training styles and booking.
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                <TechIcon name="Next.js" />
              </ul>
            </div>
            <div
              className="border-b py-7 pb-8 lg:border-l lg:px-8"
              style={{
                borderColor: LINE,
                background: INK,
                color: CREAM,
              }}
            >
              <h3 className="m-0 text-[22px] font-semibold">Backend</h3>
              <p className="mt-1.5 mb-5 text-[#C9CBC2]">
                One API serving the site and the app.
              </p>
              <ul className="m-0 flex list-none flex-col flex-wrap gap-3 p-0 sm:flex-row">
                {["Nest.js", "Supabase", "Redis", "PostgreSQL"].map((name) => (
                  <TechIcon key={name} name={name} onDark />
                ))}
              </ul>
            </div>
            <div
              className="border-b py-7 pl-0 pb-8 lg:border-l lg:pl-8"
              style={{ borderColor: LINE }}
            >
              <h3 className="m-0 text-[22px] font-semibold">Mobile</h3>
              <p className="mt-1.5 mb-5" style={{ color: MUTED }}>
                One Flutter codebase for clients&apos; phones.
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                {["Flutter", "Android", "iOS"].map((name) => (
                  <TechIcon key={name} name={name} />
                ))}
              </ul>
              <div
                className="mt-4 rounded-xl px-3.5 py-2.5 text-[15px] leading-snug font-medium"
                style={{ background: ACCENT }}
              >
                Health Connect steps and heart rate stay on the device.
              </div>
            </div>
          </div>
        </section>

        {/* features + outcomes */}
        <section className="mt-24 grid w-full gap-12 lg:mt-28 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <h2 className="m-0">
              <Display className="block text-[clamp(40px,6vw,88px)] leading-[0.9]">
                What it does
              </Display>
            </h2>
            <ul className="mt-8 mb-0 list-none border-t-[1.5px] border-[#0F1010] p-0">
              {FEATURES.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3.5 border-b py-4"
                  style={{ borderColor: LINE }}
                >
                  <span className="mt-0.5 grid size-[26px] shrink-0 place-items-center rounded-full bg-[#0F1010]">
                    <Check className="size-3.5" strokeWidth={3} style={{ color: ACCENT }} />
                  </span>
                  <span className="text-lg">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="m-0">
              <Display className="block text-[clamp(40px,6vw,88px)] leading-[0.9]">
                Outcomes
              </Display>
            </h2>
            <div
              className="mt-8 rounded-[28px] p-8 xl:p-10"
              style={{ background: INK, color: CREAM }}
            >
              <a
                href="https://hybridpro.in"
                target="_blank"
                rel="noreferrer"
                className="block no-underline"
              >
                <Display className="block text-5xl leading-none" style={{ color: ACCENT }}>
                  hybridpro.in
                </Display>
              </a>
              <p className="mt-2.5 mb-0 text-[#C9CBC2]">
                Live marketing site for personal coaching.
              </p>
              <div className="my-7 border-t border-[#3A3C38]" />
              <p className="m-0 font-semibold">Android and iOS tracker app</p>
              <p className="mt-1 mb-0 text-[#C9CBC2]">Built for Hybrid Pro clients.</p>
              <div className="my-7 border-t border-[#3A3C38]" />
              <p className="m-0 font-semibold">Role-specific coaching workflows</p>
              <p className="mt-1 mb-0 text-[#C9CBC2]">
                Trainers assign workouts and meals. Members can log their activity and track progress in the app.
              </p>
            </div>
          </div>
        </section>

        {/* q&a */}
        <section className="mt-24 grid w-full gap-12 lg:mt-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <h2 className="m-0">
              <Display className="block text-[clamp(40px,6vw,88px)] leading-[0.9]">
                Questions
              </Display>
            </h2>
            <p className="mt-5 mb-0 max-w-[30ch]" style={{ color: MUTED }}>
              Short answers about what I built and how it fits together.
            </p>
          </div>
          <div className="min-w-0 border-t-[1.5px] border-[#0F1010]">
            {FAQ.map((item, index) => (
              <div
                key={item.question}
                className={
                  index === FAQ.length - 1
                    ? "border-b-[1.5px] border-[#0F1010]"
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
        </section>

        {/* footer cta */}
        <div className="mt-24 flex w-full flex-wrap items-center gap-3">
          <a
            href="https://hybridpro.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-7 font-semibold no-underline"
            style={{ background: INK, color: CREAM }}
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
