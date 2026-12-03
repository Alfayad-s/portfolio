const SITE = "https://alfayad.clawdage.com";
const AUTHOR = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Alfayad Shameer",
  url: SITE,
};

export function absoluteUrl(path = "") {
  if (!path) return SITE;
  if (path.startsWith("http")) return path;
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getProjectPageUrl(slug) {
  return `${SITE}/projects/${slug}`;
}

export function getProjectMetadata(project) {
  const pageUrl = getProjectPageUrl(project.slug);
  const title = project.seoTitle || `${project.title} — ${project.subtitle}`;
  const description = project.seoDescription || project.description;
  const imageUrl = absoluteUrl(project.image);
  const image = project.image
    ? {
        url: imageUrl,
        width: project.imageWidth || 1200,
        height: project.imageHeight || 630,
        alt: `${project.title} — ${project.subtitle} by Alfayad Shameer`,
        type: "image/png",
      }
    : undefined;

  return {
    title,
    description,
    keywords: project.keywords || [],
    authors: [{ name: "Alfayad Shameer", url: SITE }],
    creator: "Alfayad Shameer",
    publisher: "Alfayad Shameer",
    category: "technology",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: `${project.title} | Alfayad Shameer`,
      description,
      url: pageUrl,
      siteName: "Alfayad Shameer · alfayad.clawdage.com",
      locale: "en_US",
      type: "article",
      publishedTime: project.year ? `${project.year}-01-01` : undefined,
      modifiedTime: new Date().toISOString(),
      authors: ["Alfayad Shameer"],
      tags: project.keywords || project.technologies || [],
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Alfayad Shameer`,
      description,
      images: image ? [imageUrl] : undefined,
      creator: "@alfayad_shameer",
    },
  };
}

export function getProjectJsonLd(project) {
  const pageUrl = getProjectPageUrl(project.slug);
  const imageUrl = absoluteUrl(project.image);
  const tech = project.technologies || [];
  const faq = project.faq || [];

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: project.seoTitle || project.title,
    description: project.seoDescription || project.description,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${pageUrl}#software` },
    primaryImageOfPage: imageUrl
      ? {
          "@type": "ImageObject",
          url: imageUrl,
          width: project.imageWidth || 1200,
          height: project.imageHeight || 630,
        }
      : undefined,
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    inLanguage: "en",
    author: AUTHOR,
    creator: AUTHOR,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE}/#projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: pageUrl,
      },
    ],
  };

  const software = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "CreativeWork"],
    "@id": `${pageUrl}#software`,
    name: project.title,
    alternateName: project.subtitle,
    description: project.overview || project.description,
    url: pageUrl,
    image: imageUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem:
      project.slug === "zyvault"
        ? "Android"
        : project.slug === "hybridpro"
          ? "Android, iOS, Web"
          : "Web",
    offers: project.link
      ? {
          "@type": "Offer",
          url: project.link,
          price: "0",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        }
      : undefined,
    author: AUTHOR,
    creator: AUTHOR,
    datePublished: project.year ? `${project.year}-01-01` : undefined,
    keywords: (project.keywords || tech).join(", "),
    sameAs: project.link ? [project.link] : undefined,
    featureList: project.features || [],
    screenshot: (project.screenshots || [])
      .slice(0, 5)
      .map((shot) => absoluteUrl(shot.src)),
  };

  const creativeWork = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${pageUrl}#casestudy`,
    name: `${project.title} case study`,
    headline: project.seoTitle || `${project.title} — ${project.subtitle}`,
    description: project.seoDescription || project.description,
    url: pageUrl,
    image: imageUrl,
    author: AUTHOR,
    creator: AUTHOR,
    about: { "@id": `${pageUrl}#software` },
    keywords: (project.keywords || tech).join(", "),
    inLanguage: "en",
  };

  const faqPage =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return [webPage, breadcrumb, software, creativeWork, faqPage].filter(Boolean);
}

export function getProjectsItemListJsonLd(projects) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE}/#projects-list`,
    name: "Featured projects by Alfayad Shameer",
    description:
      "Selected full-stack and mobile products built by Alfayad Shameer, including HybridPro and ZyVault.",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: getProjectPageUrl(project.slug),
      name: project.title,
      description: project.seoDescription || project.description,
      image: absoluteUrl(project.image),
    })),
  };
}
