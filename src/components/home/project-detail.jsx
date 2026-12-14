"use client";

import { ArrowLeft, ArrowUpRight, Check, ChevronDown, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Android,
  Flutter,
  NestJS,
  NextJsWordmark,
  PostgreSQL,
  Redis,
  Supabase,
} from "developer-icons";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiApple } from "react-icons/si";

const TECH_ICONS = {
  "Next.js": {
    Icon: NextJsWordmark,
    viewBox: "0 40 100 20.4",
    width: 42,
    height: 9,
  },
  "Nest.js": { Icon: NestJS },
  NestJS: { Icon: NestJS },
  Supabase: { Icon: Supabase },
  Redis: { Icon: Redis },
  PostgreSQL: { Icon: PostgreSQL },
  Flutter: { Icon: Flutter },
  Android: { Icon: Android },
  iOS: { Icon: SiApple, color: "#111111" },
};

function TechChip({ name }) {
  const entry = TECH_ICONS[name];
  const Icon = entry?.Icon;
  const width = entry?.width || 16;
  const height = entry?.height || 16;

  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f3f3] px-2.5 py-1 text-[11px] font-medium text-neutral-800 ring-1 ring-black/5 xl:text-xs">
      {Icon ? (
        <Icon
          size={width}
          color={entry.color}
          {...(entry.viewBox ? { viewBox: entry.viewBox } : {})}
          className="shrink-0"
          style={{ width, height }}
          aria-hidden
        />
      ) : (
        <span className="size-3.5 shrink-0 rounded-full bg-neutral-200" aria-hidden />
      )}
      <span>{name}</span>
    </li>
  );
}

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-black/6 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-3 py-2.5 text-left"
        aria-expanded={open}
      >
        <span className="text-[13px] font-medium text-neutral-900 xl:text-sm">
          {item.question}
        </span>
        <ChevronDown
          className={`mt-0.5 size-3.5 shrink-0 text-neutral-400 transition ${
            open ? "rotate-180" : ""
          }`}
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
            <p className="pb-2.5 text-[13px] leading-relaxed text-neutral-500 xl:text-sm">
              {item.answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Tile({ className = "", children }) {
  return (
    <div
      className={`rounded-[24px] bg-white ring-1 ring-black/5 xl:rounded-[28px] ${className}`}
    >
      {children}
    </div>
  );
}

export default function ProjectDetail({ project }) {
  const gallery = project?.gallery?.length
    ? project.gallery
    : project?.image
      ? [project.image]
      : [];
  const [activeImage, setActiveImage] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  if (!project) return null;

  const meta = [
    ["Role", project.role],
    ["Year", project.year],
    ["Duration", project.duration],
    ["Status", project.status],
  ].filter(([, value]) => value);

  return (
    <div className="project-layout relative flex min-h-dvh w-full flex-col gap-4 px-5 pt-16 pb-6 sm:px-8 lg:h-dvh lg:min-h-0 lg:gap-4 lg:overflow-hidden lg:px-12 lg:pt-14 lg:pb-5 xl:gap-5 xl:px-16 2xl:px-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 right-[-6%] h-[380px] w-[460px] rounded-full bg-white/80 blur-3xl" />
        <div className="absolute top-[42%] -left-20 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[-4%] bottom-10 h-72 w-[55%] rounded-[100%] bg-white/70 blur-2xl" />
      </div>

      {/* Row 1 — hero: intro + gallery */}
      <section className="relative grid shrink-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-5 xl:gap-6">
        <div className="flex min-w-0 flex-col justify-between gap-5">
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800 ring-1 ring-black/5 transition hover:bg-neutral-50"
            >
              <ArrowLeft className="size-4" />
              Back
            </Link>

            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-neutral-800">
              <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.16)]" />
              {project.badge || "Project"}
              <span className="text-neutral-300" aria-hidden>
                ·
              </span>
              <span className="text-neutral-500">{project.subtitle}</span>
            </p>

            <h1 className="mt-2 text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950 sm:text-5xl lg:text-[3.2rem] xl:text-[3.75rem]">
              {project.title}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 xl:text-base">
              {project.overview || project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.link && project.link !== "#" ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 xl:px-6 xl:py-3"
              >
                Visit live site
                <ExternalLink className="size-4" />
              </a>
            ) : null}
            <a
              href="/#projects"
              className="inline-flex items-center gap-2 px-1 py-2.5 text-sm font-medium text-neutral-900 transition hover:text-neutral-600"
            >
              All projects
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        {gallery.length ? (
          <Tile
            className={`relative min-h-[220px] overflow-hidden p-0 lg:min-h-[280px] xl:min-h-[320px] ${
              project.tone === "light" ? "" : "bg-neutral-950 ring-0"
            }`}
          >
            <Image
              src={gallery[activeImage]}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-6 xl:p-8"
              priority
            />
            {gallery.length > 1 ? (
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
                {gallery.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`relative size-11 overflow-hidden rounded-xl ring-2 transition ${
                      activeImage === index
                        ? "ring-neutral-950"
                        : "ring-transparent opacity-70 hover:opacity-100"
                    } ${project.tone === "light" ? "bg-white" : "bg-neutral-900"}`}
                  >
                    <Image
                      src={src}
                      alt={`${project.title} thumbnail ${index + 1}`}
                      fill
                      className="object-contain p-1"
                      sizes="44px"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </Tile>
        ) : null}
      </section>

      {/* Row 2 — meta + tech + features */}
      <section className="relative grid min-h-0 flex-1 gap-3 lg:grid-cols-12 lg:gap-4 xl:gap-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-2 lg:gap-4">
          {meta.map(([label, value]) => (
            <Tile key={label} className="flex flex-col justify-center px-4 py-3.5 xl:px-5 xl:py-4">
              <p className="text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase">
                {label}
              </p>
              <p className="mt-1 text-sm font-semibold capitalize text-neutral-950 xl:text-base">
                {value}
              </p>
            </Tile>
          ))}
        </div>

        {project.technologies?.length ? (
          <Tile className="flex min-h-0 flex-col justify-center p-4 lg:col-span-3 xl:p-5">
            <p className="text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase">
              Tech stack
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <TechChip key={tech} name={tech} />
              ))}
            </ul>
          </Tile>
        ) : null}

        {project.features?.length ? (
          <Tile className="flex min-h-0 flex-col overflow-hidden p-4 lg:col-span-5 xl:p-5">
            <p className="shrink-0 text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase">
              Features
            </p>
            <ul className="mt-3 min-h-0 space-y-2 overflow-y-auto overscroll-contain pr-1">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-[13px] text-neutral-700 xl:text-sm">
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-neutral-950 text-white">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span className="leading-snug">{feature}</span>
                </li>
              ))}
            </ul>
          </Tile>
        ) : null}
      </section>

      {/* Row 3 — outcomes + FAQ */}
      <section className="relative grid min-h-0 flex-1 gap-3 lg:grid-cols-12 lg:gap-4 xl:gap-5">
        {project.results?.length ? (
          <Tile className="flex min-h-0 flex-col overflow-hidden p-4 lg:col-span-5 xl:p-5">
            <p className="shrink-0 text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase">
              Outcomes
            </p>
            <ul className="mt-3 min-h-0 space-y-2 overflow-y-auto overscroll-contain text-[13px] leading-relaxed text-neutral-600 xl:text-sm">
              {project.results.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Tile>
        ) : null}

        {project.faq?.length ? (
          <Tile className="flex min-h-0 flex-col overflow-hidden p-4 lg:col-span-7 xl:p-5">
            <p className="shrink-0 text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase">
              Q & A
            </p>
            <div className="mt-2 min-h-0 overflow-y-auto overscroll-contain">
              {project.faq.map((item, index) => (
                <FaqItem
                  key={item.question}
                  item={item}
                  open={openFaq === index}
                  onToggle={() =>
                    setOpenFaq((current) => (current === index ? -1 : index))
                  }
                />
              ))}
            </div>
          </Tile>
        ) : null}
      </section>
    </div>
  );
}
