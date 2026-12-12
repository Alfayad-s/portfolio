import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ExperimentLayout from "@/components/experiments/experiment-layout";
import { experiments, formatExperimentDate, groupExperimentsByMonth } from "@/data/experiments";
import { absoluteUrl } from "@/lib/project-seo";

const title = "Weekly Experiments";
const description = "Interactive software experiments by Alfayad Shameer, with lessons for students and working developers.";
const url = absoluteUrl("/experiments");

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

export default function ExperimentsPage() {
  const latest = experiments[0];
  const months = groupExperimentsByMonth(experiments);

  return (
    <ExperimentLayout>
      <header className="mb-6 lg:mb-8">
        <h1 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl xl:text-6xl">Weekly Experiments</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          Try a small software demo each week and see how the idea applies to real projects.
        </p>
      </header>

      <section aria-labelledby="featured-experiment" className="flex flex-col items-start gap-5 rounded-[28px] border border-neutral-200 bg-white p-6 text-neutral-950 sm:p-9 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-600">Latest experiment</p>
          <h2 id="featured-experiment" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{latest.title}</h2>
          <p className="mt-2 max-w-lg text-neutral-600">{latest.summary}</p>
        </div>
        <Link href={`/experiments/${latest.slug}`} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-neutral-900 px-5 font-semibold text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-700">
          Try experiment <ArrowUpRight aria-hidden size={17} />
        </Link>
      </section>

      <section aria-labelledby="all-experiments" className="mt-12">
        <h2 id="all-experiments" className="text-3xl font-semibold tracking-tight">All experiments</h2>
        {months.length > 1 && (
          <nav aria-label="Jump to month" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {months.map(([month]) => (
              <a key={month} href={`#month-${month}`} className="rounded text-sm font-semibold text-neutral-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                {formatExperimentDate(month, true)}
              </a>
            ))}
          </nav>
        )}
        <div className="mt-7 space-y-8 border-l border-neutral-300 pl-5 sm:pl-8">
          {months.map(([month, entries]) => (
            <section key={month} id={`month-${month}`} className="relative scroll-mt-6">
              <span aria-hidden className="absolute top-2 -left-[25px] size-2 rounded-full bg-neutral-700 sm:-left-[37px]" />
              <h3 className="text-xl font-semibold tracking-tight">{formatExperimentDate(month, true)}</h3>
              <ul className="mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white">
                {entries.map((experiment) => (
                  <li key={experiment.slug}>
                    <Link href={`/experiments/${experiment.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl p-4 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-neutral-700 sm:p-5">
                      <div>
                        <time dateTime={experiment.publishedAt} className="text-xs font-medium text-neutral-600">{formatExperimentDate(experiment.publishedAt)}</time>
                        <h4 className="mt-1 text-lg font-semibold group-hover:text-neutral-800">{experiment.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-600">{experiment.summary}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-neutral-800">
                        <span className="sr-only sm:not-sr-only">Try experiment</span>
                        <ArrowUpRight aria-hidden size={17} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </ExperimentLayout>
  );
}
