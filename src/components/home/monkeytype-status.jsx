"use client";

import { SiMonkeytype } from "react-icons/si";
import { useEffect, useState } from "react";

function formatWpm(value) {
  return value == null ? "—" : String(value);
}

export default function MonkeytypeStatus({ className }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch("/api/monkeytype")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!ignore && data && !data.error) setStatus(data);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  const bars = status?.recentWpm?.length ? status.recentWpm : Array.from({ length: 8 }, () => 0);
  const peak = Math.max(...bars, 1);
  const href = status?.profileUrl || "https://monkeytype.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Open Monkeytype profile"
      className={`spotlight-card flex flex-col justify-between gap-3 overflow-hidden rounded-[24px] bg-white p-3.5 ring-1 ring-black/5 xl:rounded-[28px] xl:p-4 2xl:gap-4 2xl:rounded-[32px] 2xl:p-5 ${className || "min-h-[168px] lg:h-full xl:min-h-[180px]"}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2 2xl:gap-2.5">
          <SiMonkeytype className="card-icon size-6 shrink-0 text-[#e2b714] xl:size-7 2xl:size-8" aria-hidden />
          <span className="card-label truncate text-[15px] font-semibold tracking-[-0.03em] text-neutral-950 xl:text-base 2xl:text-lg">
            Monkeytype
          </span>
        </span>
        <span className="card-meta shrink-0 text-[11px] text-neutral-400 2xl:text-sm">
          {status?.streak ? `${status.streak}d streak` : "Typing"}
        </span>
      </div>

      <div className="flex min-w-0 items-end justify-between gap-3 2xl:gap-4">
        <div className="min-w-0 shrink-0">
          <p className="card-stat text-2xl leading-none font-semibold tracking-[-0.04em] text-neutral-950 xl:text-3xl 2xl:text-5xl">
            {formatWpm(status?.lastWpm ?? status?.pb15)}
          </p>
          <p className="card-meta mt-1 text-[11px] text-neutral-400 xl:mt-1.5 2xl:text-sm">
            {status?.lastAcc != null ? `${status.lastAcc}% acc` : "WPM"}
            {status?.pb15 != null ? ` · PB ${status.pb15}` : ""}
          </p>
        </div>
        <div className="gh-chart flex h-10 min-w-0 flex-1 items-end gap-0.5 overflow-hidden xl:h-12 2xl:h-16 2xl:gap-1" aria-hidden>
          {bars.map((count, index) => (
            <span
              key={index}
              className="min-w-0 flex-1 rounded-full bg-[#e2b714]/80"
              style={{
                height: count === 0 ? 4 : Math.max(8, Math.round((count / peak) * 56)),
              }}
            />
          ))}
        </div>
      </div>
    </a>
  );
}
