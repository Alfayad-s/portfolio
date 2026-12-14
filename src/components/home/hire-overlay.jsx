"use client";

import { identity } from "@/data/identity";
import { ArrowRight, CornerDownRight, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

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
  "w-full border-0 border-b border-neutral-400 bg-transparent py-4 text-2xl font-medium tracking-tight text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-neutral-950";

export default function HireMe() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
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
    reset();
  }

  function choose(index) {
    setPicks((current) => current.map((value, pickIndex) => (pickIndex === step ? index : value)));
  }

  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canContinue = step < 3 ? picks[step] != null : name.trim().length > 1 && emailReady;

  function next() {
    if (!canContinue) return;
    if (step < STEPS.length - 1) {
      setStep((current) => current + 1);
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

  const overlay = (
    <div className="fixed inset-0 z-[80]">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-neutral-950/10" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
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

      <div className="grid min-h-0 flex-1 content-center gap-10 overflow-y-auto px-6 pt-20 pb-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:px-16 lg:pt-16">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">{current.kicker}</p>
          <h2 id={titleId} className="mt-4 max-w-md text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
            {sent ? "Your note is ready to send." : current.title}
          </h2>
          {sent ? (
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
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
                    className="flex w-full min-w-0 items-center gap-4 py-5 text-left text-2xl font-medium tracking-tight sm:py-6 sm:text-[1.7rem]"
                  >
                    {selected ? (
                      <CornerDownRight className="size-6 shrink-0 sm:size-7" strokeWidth={1.75} />
                    ) : (
                      <span className="size-6 shrink-0 rounded-full border border-neutral-500 sm:size-7" />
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
      </div>

      <div className="flex items-end justify-between gap-4 px-6 pb-7 sm:px-10 lg:px-16 lg:pb-10">
        <p className="text-6xl leading-none font-medium tracking-[-0.06em] sm:text-8xl" aria-hidden>
          {sent ? STEPS.length : step + 1}
          <span className="text-neutral-400">/{STEPS.length}</span>
        </p>
        {sent ? (
          <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white">
            Close
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => setStep((currentStep) => currentStep - 1)} className="px-3 py-2.5 text-sm font-medium text-neutral-600">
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
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => {
          reset();
          setOpen(true);
        }}
        className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-950"
      >
        Hire me
      </button>
      {open && mounted ? createPortal(overlay, document.body) : null}
    </>
  );
}
