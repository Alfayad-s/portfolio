import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project, className = "" }) {
  if (!project) return null;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card group relative block h-[156px] w-full overflow-hidden rounded-[24px] bg-neutral-950 text-left transition duration-300 hover:-translate-y-1 sm:w-[210px] lg:h-[200px] lg:w-full xl:h-[240px] xl:rounded-[28px] 2xl:h-[280px] 2xl:rounded-[32px] ${className}`}
    >
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes="(min-width: 1536px) 480px, (min-width: 1024px) 360px, (min-width: 640px) 210px, calc(100vw - 48px)"
        className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black via-black/80 to-transparent px-4 pt-16 pb-4 xl:gap-4 xl:px-5 xl:pb-5 2xl:px-6 2xl:pb-6">
        <div className="min-w-0">
          <p className="card-title truncate text-[15px] font-semibold text-white xl:text-lg 2xl:text-2xl">
            {project.title}
          </p>
          <p className="card-body mt-0.5 truncate text-xs text-white/70 xl:mt-1 xl:text-sm 2xl:text-base">
            {project.subtitle || project.description}
          </p>
        </div>
        <span className="card-action grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white transition group-hover:scale-105 xl:size-10 2xl:size-12">
          <ArrowUpRight className="size-4 xl:size-5 2xl:size-6" />
        </span>
      </div>
    </Link>
  );
}
