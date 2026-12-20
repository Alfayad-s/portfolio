import HybridproDetail from "@/components/home/hybridpro-detail";
import MacflowDetail from "@/components/home/macflow-detail";
import ZyvaultDetail from "@/components/home/zyvault-detail";
import DynamicIsland from "@/components/smoothui/dynamic-island";
import { getAllProjects, getProjectBySlug } from "@/data/projectsData";
import { getProjectJsonLd, getProjectMetadata } from "@/lib/project-seo";
import Script from "next/script";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return getProjectMetadata(project);
}

function ProjectFonts({ slug }) {
  if (slug === "hybridpro") {
    return (
      <>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,800;10..72,900&family=Instrument+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </>
    );
  }

  if (slug === "macflow") {
    return (
      <>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </>
    );
  }

  if (slug === "zyvault") {
    return (
      <>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;500;600&family=Noto+Sans+Malayalam:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </>
    );
  }

  return null;
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLdBlocks = getProjectJsonLd(project);
  const Detail =
    slug === "macflow"
      ? MacflowDetail
      : slug === "hybridpro"
        ? HybridproDetail
        : slug === "zyvault"
          ? ZyvaultDetail
          : null;

  if (!Detail) notFound();

  return (
    <main className="relative min-h-dvh overflow-x-hidden">
      <ProjectFonts slug={slug} />
      {jsonLdBlocks.map((block, index) => (
        <Script
          key={block["@id"] || `project-schema-${index}`}
          id={`project-schema-${slug}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
      <div className="fixed top-0 left-1/2 z-50 -translate-x-1/2">
        <DynamicIsland />
      </div>
      <Detail />
    </main>
  );
}
