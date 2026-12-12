import { identity, identityFaqs, SITE } from "@/data/identity";

export function identityUrl(path = "") {
  if (!path) return SITE;
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getIdentityMetadata(page) {
  const url = identityUrl(page.path);
  const keywords = [
    page.query,
    "Alfayad Shameer",
    "who is Alfayad Shameer",
    "who is Alfayad",
    "who is Fayad",
    "who is Alfayad S",
    "Fayad developer",
    "Alfayad S developer",
    "Alfayad Shameer Bengaluru",
    "Alfayad Shameer Kerala",
    "Alfayad-s",
  ];

  return {
    title: {
      absolute: `${page.title} — Alfayad Shameer`,
    },
    description: page.description,
    keywords,
    authors: [{ name: identity.fullName, url: SITE }],
    creator: identity.fullName,
    publisher: identity.fullName,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.title} | ${identity.fullName}`,
      description: page.description,
      url,
      siteName: `${identity.fullName} · alfayad.clawdage.com`,
      type: "profile",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${identity.fullName}, full-stack software engineer`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | ${identity.fullName}`,
      description: page.description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getIdentityJsonLd(page) {
  const url = identityUrl(page.path);
  const personId = `${SITE}/#person`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
      primaryImageOfPage: identity.portrait,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: identity.fullName,
      givenName: identity.givenName,
      familyName: identity.familyName,
      alternateName: identity.aliases,
      jobTitle: identity.jobTitle,
      url: SITE,
      image: identity.portrait,
      email: `mailto:${identity.email}`,
      description: identity.shortBio,
      homeLocation: {
        "@type": "Place",
        name: identity.from,
      },
      workLocation: {
        "@type": "Place",
        name: identity.worksIn,
      },
      worksFor: {
        "@type": "Organization",
        name: identity.employer,
        url: identity.employerUrl,
      },
      sameAs: identity.sameAs,
      knowsLanguage: ["English", "Malayalam"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      mainEntity: identityFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: identity.fullName,
          item: SITE,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.title,
          item: url,
        },
      ],
    },
  ];
}
