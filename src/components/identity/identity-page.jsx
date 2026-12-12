import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { identity, identityFaqs } from "@/data/identity";
import { getIdentityJsonLd } from "@/lib/identity-seo";

const facts = [
  ["Full name", identity.fullName],
  ["Role", identity.jobTitle],
  ["From", identity.from],
  ["Works in", identity.worksIn],
  ["Employer", identity.employer],
  ["Official site", "alfayad.clawdage.com"],
];

export default function IdentityPage({ page }) {
  const schemas = getIdentityJsonLd(page);

  return (
    <main className="relative min-h-screen overflow-x-hidden px-6 py-16 sm:px-10 lg:px-16">
      {schemas.map((schema, index) => (
        <Script
          key={`identity-schema-${index}`}
          id={`identity-schema-${page.slug}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <p className="text-sm font-medium text-neutral-600">
          <Link href="/" className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-950">
            Portfolio
          </Link>
          <span aria-hidden className="px-2 text-neutral-300">
            /
          </span>
          Official identity
        </p>

        <header className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Image
            src="/profile.png"
            alt={identity.fullName}
            width={160}
            height={160}
            className="size-24 rounded-full object-cover object-[center_30%] ring-4 ring-white sm:size-28"
            priority
          />
          <div>
            <p className="text-sm font-medium tracking-[0.04em] text-neutral-700">
              {identity.jobTitle} · Bengaluru
            </p>
            <h1 className="mt-2 text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950 sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">{page.lead}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{page.disambiguation}</p>
          </div>
        </header>

        <section aria-labelledby="identity-facts">
          <h2 id="identity-facts" className="text-2xl font-bold tracking-[-0.03em] text-neutral-950">
            Official facts
          </h2>
          <dl className="mt-4 divide-y divide-neutral-300/80 rounded-[28px] bg-white px-5 py-2 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-neutral-500">{label}</dt>
                <dd className="text-sm font-medium text-neutral-950 sm:text-base">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="identity-work">
          <h2 id="identity-work" className="text-2xl font-bold tracking-[-0.03em] text-neutral-950">
            Selected work
          </h2>
          <ul className="mt-4 grid gap-3">
            {identity.work.map((item) => (
              <li key={item.name} className="rounded-[24px] bg-white px-5 py-4 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
                <p className="text-lg font-semibold text-neutral-950">{item.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{item.summary}</p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {item.href.startsWith("/") ? (
                    <Link href={item.href} className="font-medium underline decoration-neutral-300 underline-offset-4">
                      Case study
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="font-medium underline decoration-neutral-300 underline-offset-4"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Case study
                    </a>
                  )}
                  <a
                    href={item.live}
                    className="font-medium underline decoration-neutral-300 underline-offset-4"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live product
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="identity-profiles">
          <h2 id="identity-profiles" className="text-2xl font-bold tracking-[-0.03em] text-neutral-950">
            Official profiles
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {identity.profiles.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.4)]"
                  target={profile.href.startsWith("http") && !profile.href.includes("alfayad.clawdage.com") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {profile.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-neutral-600">
            Email:{" "}
            <a className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4" href={`mailto:${identity.email}`}>
              {identity.email}
            </a>
            {" · "}
            <a className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4" href={identity.resumeUrl}>
              Resume
            </a>
          </p>
        </section>

        <section aria-labelledby="identity-faq">
          <h2 id="identity-faq" className="text-2xl font-bold tracking-[-0.03em] text-neutral-950">
            Questions
          </h2>
          <div className="mt-4 grid gap-3">
            {identityFaqs.map((item) => (
              <details key={item.question} className="rounded-[24px] bg-white px-5 py-4 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]" open>
                <summary className="cursor-pointer text-base font-semibold text-neutral-950">{item.question}</summary>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="More about Alfayad Shameer" className="border-t border-neutral-300/80 pt-6">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-4"
          >
            Back to portfolio
          </Link>
        </nav>
      </div>
    </main>
  );
}
