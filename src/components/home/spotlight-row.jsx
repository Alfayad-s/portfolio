import GithubActivity from "@/components/home/github-activity";
import TestimonialCard from "@/components/home/testimonial-card";
import UpworkProfile from "@/components/home/upwork-profile";
import { ArrowRight, Database, FlaskConical, Smartphone } from "lucide-react";
import Link from "next/link";
import { experiments } from "@/data/experiments";

const latest = experiments[0];

export default function SpotlightRow({ testimonials }) {
  return (
    <div className="spotlight-row grid w-full gap-3 lg:min-h-[168px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)_minmax(0,0.9fr)_minmax(0,0.85fr)] xl:min-h-[180px] xl:gap-4">
      <article className="spotlight-card flex min-h-[168px] items-stretch gap-3 overflow-hidden rounded-[24px] bg-white p-3 ring-1 ring-black/5 lg:h-full xl:min-h-[180px] xl:gap-4 xl:rounded-[28px] xl:p-4 2xl:gap-5 2xl:rounded-[32px] 2xl:p-5">
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <p className="card-label flex items-center gap-2 text-[13px] font-semibold text-neutral-950 xl:text-sm 2xl:text-base">
            <FlaskConical className="card-icon size-3.5 shrink-0 text-neutral-600 xl:size-4 2xl:size-5" />
            <span className="truncate">Lab / Experiments</span>
          </p>
          <h2 className="card-title mt-1.5 text-[15px] leading-tight font-bold tracking-[-0.03em] text-neutral-950 xl:mt-2 xl:text-lg 2xl:text-2xl">
            {latest.title}
          </h2>
          <p className="card-body mt-1 text-xs leading-snug text-neutral-600 xl:text-sm">
            {latest.summary}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href={`/experiments/${latest.slug}`} className="inline-flex min-h-7 items-center gap-1 rounded text-xs font-semibold text-neutral-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700">
              {latest.slug === "offline-sync" ? "Try Offline Sync" : "Try experiment"} <ArrowRight aria-hidden size={13} />
            </Link>
            <Link href="/experiments" className="inline-flex min-h-7 items-center rounded text-xs font-medium text-neutral-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700">All experiments</Link>
          </div>
        </div>
        {latest.slug === "offline-sync" && (
          <div className="flex w-[36%] max-w-[135px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl bg-neutral-100 p-2 text-center text-[10px] font-semibold text-neutral-800" aria-label="Phone to API to database">
            <span className="inline-flex items-center gap-1"><Smartphone aria-hidden size={14} /> Phone</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-neutral-950">API</span>
            <span className="inline-flex items-center gap-1"><Database aria-hidden size={14} /> Database</span>
          </div>
        )}
      </article>

      <TestimonialCard testimonials={testimonials} />
      <GithubActivity />
      <UpworkProfile />
    </div>
  );
}
