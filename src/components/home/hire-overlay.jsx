"use client";

import { identity } from "@/data/identity";
import { ArrowRight, CornerDownRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

const EASE = [0.22, 1, 0.36, 1];

const STEPS = [
  {
    kicker: "Your request",
    title: "Start a conversation about a new project or a role.",
    options: ["General request", "New project", "A full-time role"],
  },
  {
    kicker: "The work",
    title: "What do you want to build?",
    options: ["A website", "A mobile app", "A product, end to end", "Not sure yet"],
  },
  {
    kicker: "Timing",
    title: "When do you want to start?",
    options: ["As soon as you can", "In the next month", "I am still exploring"],
  },
  {
    kicker: "Contact",
    title: "Where should I reply?",
  },
];

const fieldClass =
  "w-full border-0 border-b border-neutral-400 bg-transparent py-4 text-3xl font-bold tracking-[-0.03em] text-neutral-950 outline-none placeholder:font-semibold placeholder:text-neutral-400 focus:border-neutral-950 sm:text-4xl";

function RollingStep({ value, total }) {
  const reduce = useReducedMotion();

  return (
    <p className="flex items-end text-7xl leading-none font-extrabold tracking-[-0.07em] sm:text-8xl lg:text-9xl" aria-hidden>
      <span className="relative block h-[1em] overflow-hidden">
        <span
          className="block motion-reduce:transition-none"
          style={{
            transform: reduce ? undefined : `translateY(-${value}em)`,
            transition: reduce ? undefined : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {Array.from({ length: total }, (_, index) => (
            <span key={index} className="block h-[1em] leading-none">
              {index + 1}
            </span>
          ))}
        </span>
      </span>
      <span className="text-neutral-400">/{total}</span>
    </p>
  );
}

export default function HireMe({ className, children }) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();
  const [picks, setPicks] = useState([0, 0, 0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function reset() {
    setStep(0);
    setPicks([0, 0, 0]);
    setName("");
    setEmail("");
    setNote("");
    setSent(false);
  }

  function close() {
    setOpen(false);
  }

  function goTo(nextStep) {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  }

  function choose(index) {
    setPicks((current) => current.map((value, pickIndex) => (pickIndex === step ? index : value)));
  }

  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canContinue = step < 3 ? picks[step] != null : name.trim().length > 1 && emailReady;

  function next() {
    if (!canContinue) return;
    if (step < STEPS.length - 1) {
      goTo(step + 1);
      return;
    }

    const subject = `Hire request: ${STEPS[0].options[picks[0]]}`;
    const body = [
      `Request: ${STEPS[0].options[picks[0]]}`,
      `Work: ${STEPS[1].options[picks[1]]}`,
      `Timing: ${STEPS[2].options[picks[2]]}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      note.trim() ? `Note: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const current = STEPS[step];

  const slide = reduce
    ? { duration: 0.2 }
    : { duration: 0.55, ease: EASE };

  const overlay = (
    <motion.div
      className="fixed inset-0 z-[80]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.15 : 0.35 }}
    >
      <button type="button" aria-label="Close" className="absolute inset-0 bg-neutral-950/10" onClick={close} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        transition={slide}
        className="absolute inset-x-3 top-3 bottom-5 flex flex-col overflow-hidden rounded-[2.75rem] bg-[#e6e6e6] text-neutral-950 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.45)] sm:inset-x-5 sm:top-4 sm:bottom-6 sm:rounded-[3.5rem]"
      >
      <button
        type="button"
        onClick={close}
        className="absolute top-5 right-5 z-10 grid size-11 place-items-center rounded-full text-neutral-700 hover:bg-white/70 sm:top-7 sm:right-8"
      >
        <span className="sr-only">Close</span>
        <X className="size-5" />
      </button>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-20 pb-8 sm:px-10 lg:px-16 lg:pt-16">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={sent ? "sent" : step}
            custom={direction}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? 28 : -28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? -28 : 28 }}
            transition={slide}
            className="grid content-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16"
          >
        <div>
          <p className="text-sm font-bold tracking-[0.18em] text-neutral-500 uppercase">{current.kicker}</p>
          <h2 id={titleId} className="mt-4 max-w-xl text-4xl leading-[0.98] font-extrabold tracking-[-0.045em] sm:text-5xl lg:text-6xl xl:text-7xl">
            {sent ? "Your note is ready to send." : current.title}
          </h2>
          {sent ? (
            <p className="mt-4 max-w-sm text-base leading-relaxed font-medium text-neutral-600">
              Your email app should open with this request addressed to {identity.email}.
            </p>
          ) : null}
        </div>

        {sent ? null : current.options ? (
          <ul className="min-w-0 border-t border-neutral-400">
            {current.options.map((option, index) => {
              const selected = picks[step] === index;
              return (
                <li key={option} className="border-b border-neutral-400">
                  <button
                    type="button"
                    onClick={() => choose(index)}
                    aria-pressed={selected}
                    className="flex w-full min-w-0 items-center gap-4 py-5 text-left text-3xl font-bold tracking-[-0.03em] transition-colors duration-300 sm:py-6 sm:text-4xl"
                  >
                    {selected ? (
                      <CornerDownRight className="size-7 shrink-0 sm:size-8" strokeWidth={2.25} />
                    ) : (
                      <span className="size-7 shrink-0 rounded-full border-2 border-neutral-500 sm:size-8" />
                    )}
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <form
            className="grid gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              next();
            }}
          >
            <label className="grid gap-1 text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
              Name
              <input value={name} onChange={(event) => setName(event.target.value)} required className={fieldClass} />
            </label>
            <label className="grid gap-1 text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
              Email
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className={fieldClass} />
            </label>
            <label className="grid gap-1 text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
              Note
              <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} className={`${fieldClass} resize-none`} />
            </label>
          </form>
        )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4 bg-[#e6e6e6] px-6 pt-2 pb-7 sm:px-10 lg:px-16 lg:pb-10">
        <RollingStep value={sent ? STEPS.length - 1 : step} total={STEPS.length} />
        {sent ? (
          <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white">
            Close
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => goTo(step - 1)} className="px-3 py-2.5 text-sm font-semibold text-neutral-600">
                Back
              </button>
            ) : null}
            <button
              type="button"
              onClick={next}
              disabled={!canContinue}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-40"
            >
              {step === STEPS.length - 1 ? "Send" : "Next"}
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => {
          reset();
          setOpen(true);
        }}
        className={
          className ||
          "font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-950"
        }
      >
        {children || "Hire me"}
      </button>
      {mounted
        ? createPortal(
            <AnimatePresence onExitComplete={reset}>{open ? overlay : null}</AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
