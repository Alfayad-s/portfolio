import Link from "next/link";
import { ArrowLeft, ChevronDown, FlaskConical, ListTree } from "lucide-react";
import { experiments, formatExperimentDate, groupExperimentsByMonth } from "@/data/experiments";

const months = groupExperimentsByMonth(experiments);
const topicLink = "block rounded-lg px-3 py-2 text-sm leading-snug hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700";

function TopicTree({ currentSlug }) {
  return (
    <nav aria-label="Experiment topics" className="space-y-3">
      <Link
        href="/experiments"
        aria-current={currentSlug ? undefined : "page"}
        className={`${topicLink} font-semibold aria-[current=page]:bg-neutral-200`}
      >
        All experiments
      </Link>
      <ul className="space-y-4">
        {months.map(([month, entries]) => (
          <li key={month}>
            <p className="px-3 text-xs font-semibold text-neutral-600">{formatExperimentDate(month, true)}</p>
            <ul className="mt-2 ml-3 space-y-1 border-l border-neutral-200 pl-2">
              {entries.map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/experiments/${slug}`}
                    aria-current={currentSlug === slug ? "page" : undefined}
                    className={`${topicLink} text-neutral-700 aria-[current=page]:bg-neutral-200 aria-[current=page]:font-semibold aria-[current=page]:text-neutral-950`}
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function ExperimentLayout({ children, currentSlug }) {
  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] px-5 py-5 text-neutral-950 sm:px-8 lg:pr-10 lg:pl-[calc(224px+2rem)] xl:pl-[calc(256px+2.5rem)]">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-neutral-200 pb-4 lg:mb-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-neutral-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-700">
          <ArrowLeft aria-hidden size={16} />
          Portfolio
        </Link>
        <Link href="/experiments" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-700">
          <FlaskConical aria-hidden size={17} />
          Weekly Experiments
        </Link>
      </header>

      <div className="grid min-w-0 gap-6">
        <aside aria-label="Topics sidebar" className="fixed inset-y-0 left-0 z-20 hidden w-[224px] overflow-y-auto overscroll-contain border-r border-neutral-200 bg-white px-3 py-5 lg:block xl:w-[256px]">
          <p className="mb-3 flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5 text-sm font-semibold">
            <ListTree aria-hidden size={16} /> Topics
          </p>
          <TopicTree currentSlug={currentSlug} />
        </aside>

        <details className="group rounded-2xl border border-neutral-200 bg-white lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2"><ListTree aria-hidden size={16} /> Topics</span>
            <ChevronDown aria-hidden size={16} className="group-open:rotate-180" />
          </summary>
          <div className="border-t border-neutral-200 p-3">
            <TopicTree currentSlug={currentSlug} />
          </div>
        </details>

        <main className="min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
