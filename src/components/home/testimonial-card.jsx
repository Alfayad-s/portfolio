"use client";

import TestimonialsOverlay from "@/components/home/testimonials-overlay";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

function MaskLine({ className, orientation }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute bg-neutral-950/25",
        orientation === "vertical" &&
          "top-1/2 h-[170%] w-px -translate-y-1/2 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]",
        orientation === "horizontal" &&
          "left-0 h-px w-full [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]",
        className,
      )}
    />
  );
}

function Portrait({ item }) {
  const initials = item.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative size-16 shrink-0 overflow-hidden xl:size-20">
      <MaskLine className="left-0" orientation="vertical" />
      <MaskLine className="right-0" orientation="vertical" />
      <MaskLine className="top-0" orientation="horizontal" />
      <MaskLine className="bottom-0" orientation="horizontal" />
      <div className="relative size-full [mask-image:radial-gradient(circle,black_58%,transparent_78%)]">
        {item.image ? (
          <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />
        ) : (
          <span className="grid size-full place-items-center bg-neutral-300/70 text-lg font-semibold text-neutral-800">
            {initials || item.name.slice(0, 1)}
          </span>
        )}
      </div>
    </div>
  );
}

const ROTATE_MS = 5000;

export default function TestimonialCard({ testimonials }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [open, setOpen] = useState(false);
  const count = testimonials.length;
  const closeList = useCallback(() => setOpen(false), []);
  const item = testimonials[index] ?? testimonials[0];

  function step(direction) {
    if (count < 2) return;
    setIndex((current) => (current + direction + count) % count);
    setCycle((current) => current + 1);
  }

  useEffect(() => {
    if (count < 2 || paused || open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [count, paused, cycle, open]);

  if (!item) {
    return (
      <figure className="px-0 text-sm text-neutral-500">No testimonials yet.</figure>
    );
  }

  return (
    <>
      <figure
        className="w-full min-w-0 overflow-hidden border-t border-neutral-200/80 pt-4 text-left"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full min-w-0 items-start gap-3 text-left"
        >
          <Portrait item={item} />
          <span className="min-w-0 flex-1 space-y-2 pt-1">
            <span className="line-clamp-4 text-[13px] leading-snug tracking-tight break-words text-neutral-600 xl:text-sm">
              “{item.message}”
            </span>
            <span className="block min-w-0">
              <span className="block truncate text-xs font-medium text-neutral-950">{item.name}</span>
              {item.role ? <span className="mt-0.5 block truncate text-[11px] text-neutral-500">{item.role}</span> : null}
            </span>
          </span>
        </button>
        {count > 1 ? (
          <div className="mt-1.5 flex items-center gap-1 pl-[4.75rem] text-neutral-500 xl:pl-[5.75rem]">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => step(-1)}
              className="grid size-6 place-items-center rounded-full hover:bg-black/5"
            >
              <ChevronLeft className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => step(1)}
              className="grid size-6 place-items-center rounded-full hover:bg-black/5"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        ) : null}
      </figure>
      {open ? <TestimonialsOverlay testimonials={testimonials} onClose={closeList} /> : null}
    </>
  );
}
