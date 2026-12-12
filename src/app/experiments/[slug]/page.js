import Link from "next/link";
import { notFound } from "next/navigation";
import ExperimentLayout from "@/components/experiments/experiment-layout";
import OfflineSyncDemo from "@/components/experiments/offline-sync-demo";
import { experiments, formatExperimentDate } from "@/data/experiments";
import { absoluteUrl } from "@/lib/project-seo";

const demos = { "offline-sync": OfflineSyncDemo };

export function generateStaticParams() {
  return experiments.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const experiment = experiments.find((entry) => entry.slug === slug);
  if (!experiment) return {};

  const { title, summary: description } = experiment;
  const url = absoluteUrl(`/experiments/${slug}`);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function ExperimentPage({ params }) {
  const { slug } = await params;
  const experiment = experiments.find((entry) => entry.slug === slug);
  const Demo = demos[slug];
  if (!experiment || !Demo) notFound();

  return (
    <ExperimentLayout currentSlug={slug}>
      <header className="mb-6 lg:mb-8">
        <time className="text-sm font-semibold text-neutral-800" dateTime={experiment.publishedAt}>{formatExperimentDate(experiment.publishedAt)}</time>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl xl:text-6xl">{experiment.title}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          {experiment.question}
        </p>
      </header>
      <Demo />
      <div className="mt-9 grid gap-7 border-t border-neutral-200 pt-7 sm:grid-cols-2 sm:gap-12">
        <section>
          <h2 className="text-xl font-semibold tracking-tight">What I learned</h2>
          <p className="mt-2 leading-relaxed text-neutral-600">{experiment.lesson}</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold tracking-tight">In production</h2>
          <p className="mt-2 leading-relaxed text-neutral-600">{experiment.production}</p>
        </section>
      </div>
      {experiment.scenarios?.length > 0 && (
        <section className="mt-10 border-t border-neutral-200 pt-8" aria-labelledby="sync-scenarios">
          <h2 id="sync-scenarios" className="text-2xl font-semibold tracking-tight">Where this matters</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {experiment.scenarios.map(({ title, situation, response }) => (
              <article key={title} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{situation}</p>
                <p className="mt-3 border-t border-neutral-200 pt-3 text-sm leading-relaxed">{response}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {experiment.related?.length > 0 && (
        <section className="mt-10 border-t border-neutral-200 pt-8" aria-labelledby="related-case-studies">
          <h2 id="related-case-studies" className="text-2xl font-semibold tracking-tight">Related case studies</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {experiment.related.map(({ href, title, description }) => (
              <li key={href}>
                <Link href={href} className="block h-full rounded-2xl border border-neutral-200 bg-white p-5 hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-3">
                  <span className="font-semibold">{title} <span aria-hidden>↗</span></span>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </ExperimentLayout>
  );
}
