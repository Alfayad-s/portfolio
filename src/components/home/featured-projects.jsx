import EdgeCut from "@/components/home/edge-cut";
import ProjectCard from "@/components/home/project-card";
import { projectsData } from "@/data/projectsData";
import { ArrowRight, LayoutGrid } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative grid items-end gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-stretch lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-8 2xl:grid-cols-[280px_minmax(0,1fr)]"
    >
      <div className="lg:flex lg:flex-col lg:justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white/80 px-3 py-1 text-xs font-medium text-neutral-700 xl:text-sm 2xl:px-3.5 2xl:py-1.5 2xl:text-base">
          <LayoutGrid className="size-3.5 xl:size-4 2xl:size-5" />
          My Projects
        </span>
        <h2 className="card-title mt-2 text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950 lg:text-[2rem] xl:text-[2.75rem] 2xl:text-[3.25rem]">
          Featured
          <br />
          Projects
        </h2>
        <p className="card-body mt-1.5 max-w-xs text-sm leading-snug text-neutral-500 lg:max-w-[190px] xl:mt-2 xl:max-w-[240px] xl:text-base 2xl:max-w-[280px] 2xl:text-lg">
          Live products I built end to end — a Mac utility, fitness, and personal finance.
        </p>
        <a
          href="#projects"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.4)] transition hover:bg-neutral-50 xl:mt-3 xl:px-5 xl:py-2.5 xl:text-base 2xl:mt-4 2xl:px-6 2xl:py-3 2xl:text-lg"
        >
          View Projects
          <ArrowRight className="size-4 xl:size-5 2xl:size-6" />
        </a>
      </div>

      <div className="projects-cut relative -mr-6 rounded-l-[36px] bg-white py-4 pr-4 pl-4 sm:-mr-10 sm:pr-6 sm:pl-6 lg:-mr-12 lg:rounded-l-[40px] lg:py-5 lg:pr-8 lg:pl-5 xl:-mr-16 2xl:-mr-20">
        <EdgeCut side="right" />
        <div className="projects-cut-grid relative z-10 grid items-stretch gap-5 pr-4 sm:w-max sm:grid-cols-2 sm:pr-6 lg:h-full lg:w-full lg:grid-cols-3 lg:gap-4 lg:pr-0">
          {projectsData.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
