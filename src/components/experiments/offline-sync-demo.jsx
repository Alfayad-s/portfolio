"use client";

import { useEffect, useReducer, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, RotateCcw, Wifi, WifiOff } from "lucide-react";
import { Flutter, NestJS, PostgreSQL } from "developer-icons";
import { Iphone } from "@/components/ui/iphone";
import { initialState, syncReducer } from "./offline-sync-state";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const stageTimes = { sending: 520, checking: 420, writing: 760, databaseReply: 440, serverReply: 480 };

const control = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-neutral-700 aria-disabled:cursor-default aria-disabled:opacity-45";

function Expense({ expense, status, reducedMotion }) {
  return (
    <motion.li
      initial={reducedMotion ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.35 }}
      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-neutral-100 bg-white p-3"
    >
      <span className="max-w-full break-words text-sm font-semibold">{expense.label} · {money.format(expense.cents / 100)}</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-xs font-medium text-neutral-950">
        {status === "Synced" && <Check aria-hidden size={13} />}
        {status}
      </span>
    </motion.li>
  );
}

function StackHeader({ Icon, title, stack }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg border border-neutral-200 bg-white">
        <Icon size={18} />
      </span>
      <div>
        <h3 className="font-semibold leading-tight">{title}</h3>
        <p className="text-xs text-neutral-600">{stack}</p>
      </div>
    </div>
  );
}

function FlowConnector({ direction, duration, reducedMotion }) {
  const returning = direction === "back";
  return (
    <div aria-hidden className="relative mx-auto grid h-11 w-11 rotate-90 place-items-center xl:rotate-0">
      <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-neutral-400" />
      <span className="relative grid size-6 place-items-center rounded-full bg-neutral-100 text-neutral-700">
        <ArrowRight size={16} />
      </span>
      {direction && !reducedMotion && (
        <motion.span
          key={direction}
          className={`absolute left-0 grid size-4 place-items-center rounded shadow-sm ring-2 ring-white ${returning ? "bg-white text-neutral-950 ring-neutral-400" : "bg-neutral-950 text-white"}`}
          initial={{ x: returning ? 28 : 0, opacity: 0 }}
          animate={{ x: returning ? 0 : 28, opacity: [0, 1, 1, 0] }}
          transition={{ duration, ease: "easeInOut" }}
        >
          {returning ? <Check size={10} /> : <span className="h-px w-2 bg-white" />}
        </motion.span>
      )}
    </div>
  );
}

function ServerRack({ processing, reducedMotion }) {
  return (
    <div aria-hidden="true" className="my-4 rounded-xl border border-neutral-900 bg-neutral-900 p-2 shadow-md">
      {[0, 1, 2].map((bay) => (
        <div key={bay} className="mb-1.5 flex h-7 items-center justify-between gap-3 rounded-md border border-neutral-600 bg-gradient-to-b from-neutral-600 to-neutral-800 px-2.5 last:mb-0">
          <div className="flex gap-[3px]">
            {[0, 1, 2, 3, 4, 5].map((slot) => (
              <span key={slot} className="h-2.5 w-0.5 rounded-full bg-neutral-950/70" />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-neutral-500" />
            <motion.span
              className="size-1.5 rounded-full bg-white"
              animate={{ opacity: processing ? 1 : 0.25 }}
              transition={{ duration: reducedMotion ? 0 : 0.15, delay: processing && !reducedMotion ? bay * 0.08 : 0 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function DatabaseDrive({ writing, reducedMotion }) {
  return (
    <div aria-hidden="true" className="relative mx-auto my-4 h-[76px] w-[112px]">
      <div className="absolute inset-x-0 top-3 bottom-0 rounded-b-[50%_17px] border border-neutral-400 bg-gradient-to-r from-neutral-300 via-neutral-50 to-neutral-300 shadow-md" />
      <div className="absolute inset-x-0 top-7 h-[18px] rounded-[50%] border-b border-neutral-400" />
      <motion.div
        className="absolute inset-x-0 top-12 h-[18px] rounded-[50%] border-b-2 border-neutral-800"
        animate={{ opacity: writing ? 1 : 0.28 }}
        transition={{ duration: reducedMotion ? 0 : 0.14, delay: writing && !reducedMotion ? 0.38 : 0 }}
      />
      <div className="absolute inset-x-0 top-0 h-6 rounded-[50%] border border-neutral-400 bg-gradient-to-b from-white to-neutral-200" />
      <motion.span
        className="absolute right-4 bottom-3 size-1.5 rounded-full bg-neutral-900 ring-2 ring-white"
        animate={{ opacity: writing ? 1 : 0.35 }}
        transition={{ duration: reducedMotion ? 0 : 0.14, delay: writing && !reducedMotion ? 0.38 : 0 }}
      />
    </div>
  );
}

export default function OfflineSyncDemo() {
  const [state, dispatch] = useReducer(syncReducer, initialState);
  const expenseForm = useRef(null);
  const reducedMotion = useReducedMotion();
  const { connection, pending, saved, stage } = state;
  const request = state.replay ? state.lastRequest : pending[0];
  const syncing = connection === "syncing";
  const offline = connection === "offline";
  const StatusIcon = offline ? WifiOff : Wifi;
  const awaitingConfirmation = stage === "databaseReply" || stage === "serverReply";
  const apiStatus = stage === "checking"
    ? `Checking request key expense-${request.id}.`
    : stage === "serverReply"
      ? state.replay ? "200 OK · Returning the existing expense." : "201 Created · Confirming the save."
      : offline ? "Waiting for the phone to reconnect." : "Validates requests before writing.";
  const confirmed = saved.filter(({ id }) => !pending.some((expense) => expense.id === id));
  const total = saved.reduce((sum, { cents }) => sum + cents, 0);

  useEffect(() => {
    if (!stage) return;
    const timer = window.setTimeout(() => dispatch("advance"), reducedMotion ? 0 : stageTimes[stage]);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  function addExpense(event) {
    event.preventDefault();
    if (syncing) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const label = fields.get("label").trim();
    if (!label) {
      form.elements.label.setCustomValidity("Enter an expense name.");
      form.elements.label.reportValidity();
      return;
    }

    dispatch({ type: "add", label, cents: Math.round(form.elements.amount.valueAsNumber * 100) });
    form.reset();
  }

  return (
    <section aria-labelledby="try-offline-sync" className="rounded-[28px] border border-neutral-200 bg-white p-4 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="try-offline-sync" className="text-2xl font-semibold tracking-tight">Try it</h2>
          <p className="mt-1 text-sm text-neutral-600">Turn off the connection on the phone, enter an expense, then reconnect to watch it sync.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1.5 text-sm font-semibold text-neutral-950">
          <StatusIcon aria-hidden size={16} />
          {offline ? "Offline" : syncing ? "Syncing" : "Online"}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {state.lastRequest && (
          <button type="button" className={`${control} border border-neutral-200 text-neutral-900 hover:bg-neutral-50`} aria-disabled={connection !== "online"} onClick={() => dispatch("retry")}>
            Retry last request
          </button>
        )}
        <button type="button" className={`${control} text-neutral-700 hover:bg-neutral-100`} onClick={() => { expenseForm.current?.reset(); expenseForm.current?.elements.label.setCustomValidity(""); dispatch("reset"); }}>
          <RotateCcw aria-hidden size={14} /> Reset demo
        </button>
      </div>
      <p role="status" className="mt-4 min-h-10 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium text-neutral-800">
        {state.message}
      </p>

      <div className="mt-6 grid items-center gap-2 rounded-2xl bg-neutral-100 p-3 xl:grid-cols-[minmax(0,1fr)_44px_minmax(0,0.85fr)_44px_minmax(0,1fr)] lg:p-5">
        <div className="mx-auto w-full max-w-[320px] drop-shadow-md">
          <Iphone>
            <div className="flex h-full flex-col bg-neutral-50">
              <div className="flex h-[8%] shrink-0 items-center justify-between px-[9%] text-[10px] font-semibold">
                <span>9:41</span>
                <StatusIcon size={13} aria-hidden />
              </div>
              <div className="grow overflow-y-auto px-[8%] pt-2 pb-4">
                <StackHeader Icon={Flutter} title="Expenses" stack="Mobile app" />
                <div className="mt-3 flex items-center justify-between gap-2 border-y border-neutral-200 py-2">
                  <span className="text-xs font-medium">Network · {offline ? "Offline" : "Online"}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="Phone network"
                    aria-checked={!offline}
                    disabled={syncing}
                    onClick={() => dispatch(offline ? "reconnect" : "disconnect")}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${offline ? "bg-neutral-300" : "bg-neutral-900"}`}
                  >
                    <span className={`absolute top-1 left-1 size-5 rounded-full bg-white motion-safe:transition-transform ${offline ? "" : "translate-x-5"}`} />
                  </button>
                </div>
                <form ref={expenseForm} onSubmit={addExpense} className="mt-3 space-y-2">
                  <label className="block text-xs font-medium">
                    Expense name
                    <input name="label" required maxLength={48} placeholder="e.g. Train ticket" onInput={(event) => event.currentTarget.setCustomValidity("")} className="mt-1 block w-full rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-base focus-visible:outline-2" />
                  </label>
                  <label className="block text-xs font-medium">
                    Amount (₹)
                    <input name="amount" type="number" inputMode="decimal" required min="0.01" max="9999999.99" step="0.01" placeholder="0.00" className="mt-1 block w-full rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-base focus-visible:outline-2" />
                  </label>
                  <button type="submit" disabled={syncing} className="min-h-9 w-full rounded-lg bg-neutral-900 px-2 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50">
                    Save expense
                  </button>
                </form>
                <p className="mt-3 text-xs font-semibold">{pending.length} in device queue</p>
                {pending.length > 0 && (
                  <ul className="mt-2 space-y-2">
                    {pending.map((expense, index) => (
                      <Expense key={expense.id} expense={expense} status={syncing && index === 0 ? (awaitingConfirmation ? "Awaiting reply" : "Syncing") : "Pending"} reducedMotion={reducedMotion} />
                    ))}
                  </ul>
                )}
                {confirmed.length > 0 && (
                  <>
                    <p className="mt-3 text-xs font-semibold">Synced expenses</p>
                    <ul className="mt-2 space-y-2">
                      {confirmed.slice().reverse().map((expense) => (
                        <Expense key={expense.id} expense={expense} status="Synced" reducedMotion={reducedMotion} />
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div aria-hidden className="mx-auto mb-2 h-1 w-1/3 shrink-0 rounded-full bg-neutral-900" />
            </div>
          </Iphone>
        </div>

        <FlowConnector
          direction={stage === "sending" ? "forward" : stage === "serverReply" ? "back" : null}
          duration={stageTimes[stage] / 1000}
          reducedMotion={reducedMotion}
        />
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <StackHeader Icon={NestJS} title="API server" stack="NestJS" />
          <ServerRack processing={stage === "checking" || stage === "serverReply"} reducedMotion={reducedMotion} />
          <p className="mt-3 break-words rounded-lg bg-neutral-100 px-2.5 py-2 font-mono text-xs font-medium">POST /expenses</p>
          <p className="mt-2 text-sm text-neutral-600">
            {apiStatus}
          </p>
        </div>

        <FlowConnector
          direction={stage === "writing" ? "forward" : stage === "databaseReply" ? "back" : null}
          duration={stage === "writing" ? 0.38 : stageTimes.databaseReply / 1000}
          reducedMotion={reducedMotion}
        />
        <div className="min-h-40 rounded-2xl border border-neutral-200 bg-white p-4">
          <StackHeader Icon={PostgreSQL} title="Database" stack="PostgreSQL" />
          <DatabaseDrive writing={stage === "writing"} reducedMotion={reducedMotion} />
          <p className="rounded-lg bg-neutral-100 px-2.5 py-2 font-mono text-xs">{stage === "writing" ? (state.replay ? "Checking for the existing row…" : "Writing to expenses…") : stage === "databaseReply" ? "Returning saved row…" : "Table: expenses"}</p>
          <p className="mt-3 border-t border-neutral-200 pt-3 text-sm font-medium">{saved.length} saved · {money.format(total / 100)} total</p>
          {saved.length ? (
            <ul className="mt-3 space-y-2">
              {saved.map((expense) => (
                <Expense key={expense.id} expense={expense} status={awaitingConfirmation && request.id === expense.id ? "Saved" : "Synced"} reducedMotion={reducedMotion} />
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-neutral-600">No expenses saved yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
