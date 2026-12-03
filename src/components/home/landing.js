import { listTestimonials } from "@/lib/testimonials";
import CurrentCompany from "@/components/home/current-company";
import FeaturedProjects from "@/components/home/featured-projects";
import HeroLine from "@/components/home/hero-line";
import SpotlightRow from "@/components/home/spotlight-row";
import TechStack from "@/components/home/tech-stack";
import ThemeToggle from "@/components/home/theme-toggle";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { TbBrandFacebook, TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandX } from "react-icons/tb";

const socials = [
  { name: "Instagram", href: "https://instagram.com/f.aydh", Icon: TbBrandInstagram },
  { name: "X", href: "https://x.com/alfayad_shameer", Icon: TbBrandX },
  { name: "Facebook", href: "https://www.facebook.com/share/1K6LYL2B4w/", Icon: TbBrandFacebook },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/alfayad", Icon: TbBrandLinkedin },
  { name: "GitHub", href: "https://github.com/Alfayad-s", Icon: TbBrandGithub },
];

function DockShape() {
  const cut = 28;
  const top = 28;
  const bodyW = 64;
  const bodyH = top + cut;
  const width = bodyW + cut * 2;
  const side = bodyH - cut;

  const d = [
    `M 0 ${bodyH}`,
    `H ${width}`,
    `A ${cut} ${cut} 0 0 1 ${width - cut} ${side}`,
    `A ${top} ${top} 0 0 0 ${width - cut - top} 0`,
    `H ${cut + top}`,
    `A ${top} ${top} 0 0 0 ${cut} ${side}`,
    `A ${cut} ${cut} 0 0 1 0 ${bodyH}`,
    "Z",
  ].join(" ");

  return (
    <svg
      aria-hidden
      width={width}
      height={bodyH}
      viewBox={`0 0 ${width} ${bodyH}`}
      className="absolute bottom-0 left-1/2 -translate-x-1/2"
    >
      <path d={d} fill="#fff" />
    </svg>
  );
}

export default async function Landing() {
  const testimonials = await listTestimonials();

  return (
    <div className="home-layout relative flex min-h-screen w-full flex-col gap-8 px-6 pt-16 pb-24 sm:px-10 lg:grid lg:gap-5 lg:px-12 lg:pt-14 lg:pb-24 xl:gap-6 xl:px-16 2xl:px-20 2xl:gap-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 right-[-6%] h-[380px] w-[460px] rounded-full bg-white/80 blur-3xl" />
        <div className="absolute top-[42%] -left-20 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[-4%] bottom-10 h-72 w-[55%] rounded-[100%] bg-white/70 blur-2xl" />
      </div>

      <section className="home-hero relative grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10 xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-x-14 2xl:grid-cols-[minmax(0,1fr)_560px] 2xl:gap-x-16">
        <div className="home-hero-intro flex min-h-0 w-full min-w-0 flex-col lg:col-start-1 lg:row-start-1">
          <div className="home-hero-identity flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-10 xl:gap-12">
            <div className="relative shrink-0">
              <Image
                src="/profile.png"
                alt="Alfayad Shameer"
                width={1024}
                height={1536}
                priority
                className="home-hero-avatar size-28 rounded-full object-cover object-[center_30%] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.55)] ring-[5px] ring-white lg:size-36 xl:size-44 2xl:size-52"
              />
              <span className="absolute top-3 right-1 size-3.5 rounded-full bg-neutral-300 ring-[5px] ring-[#e6e6e6] lg:top-4 xl:size-4" />
            </div>

            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-neutral-800 xl:text-base">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 tracking-[0.04em]">
                  <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.16)]" />
                  <span>MERN</span>
                  <span className="text-neutral-300" aria-hidden>
                    |
                  </span>
                  <span className="text-neutral-500">AI</span>
                  <span className="text-neutral-300" aria-hidden>
                    |
                  </span>
                  <span className="text-neutral-500">WEB</span>
                  <span className="text-neutral-300" aria-hidden>
                    |
                  </span>
                  <span className="text-neutral-500">Apps</span>
                  <span className="text-neutral-300" aria-hidden>
                    |
                  </span>
                  <span>Developer</span>
                </span>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                <h1 className="home-hero-title text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950 sm:text-5xl lg:text-[3.4rem] xl:text-[4.25rem] 2xl:text-[5rem]">
                  Hi, I’m Alfayad
                  <span className="sr-only">
                    {" "}
                    Shameer (Fayad) — full-stack and mobile app developer in Bengaluru
                  </span>
                </h1>
                <nav aria-label="Social media" className="flex items-center gap-1 xl:gap-1.5">
                  {socials.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="inline-flex size-8 items-center justify-center rounded-full text-neutral-800 transition hover:bg-white hover:text-neutral-950 xl:size-10"
                    >
                      <Icon className="size-4 xl:size-5" aria-hidden />
                    </a>
                  ))}
                </nav>
              </div>
              <HeroLine />

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4 xl:mt-6">
                <a
                  href="https://www.linkedin.com/in/alfayad"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 xl:px-6 xl:py-3 xl:text-base"
                >
                  Show More About Me
                  <ArrowRight className="size-4 xl:size-5" />
                </a>
                <a
                  href="/resume/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-1 py-2.5 text-sm font-medium text-neutral-900 transition hover:text-neutral-600 xl:text-base"
                >
                  <Download className="size-4 xl:size-5" />
                  Download Resume
                </a>
                <span className="hidden h-11 w-px bg-neutral-300 lg:block xl:h-12" aria-hidden />
                <TechStack />
              </div>
            </div>
          </div>
          <p className="mt-6 flex flex-col items-start gap-2 text-sm leading-snug text-neutral-600 lg:mt-8 lg:h-auto lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-2.5 lg:gap-y-0 lg:leading-none xl:text-base">
            <span className="inline-flex items-center gap-2 font-medium text-neutral-900">
              <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.16)]" />
              Open for freelance
            </span>
            <span className="hidden text-neutral-300 lg:inline" aria-hidden>
              ·
            </span>
            <a
              href="mailto:alfayadshameer056@gmail.com"
              className="break-all transition hover:text-neutral-950 lg:break-normal"
            >
              alfayadshameer056@gmail.com
            </a>
            <span className="hidden text-neutral-300 lg:inline" aria-hidden>
              ·
            </span>
            <a
              href="https://hirefayad.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-950"
            >
              Hire me
            </a>
          </p>
        </div>
        <div className="home-hero-company min-h-0 w-full lg:col-start-2 lg:row-start-1 lg:w-[380px] xl:w-[480px] 2xl:w-[560px]">
          <CurrentCompany />
        </div>
      </section>

      <SpotlightRow testimonials={testimonials} />

      <FeaturedProjects />

      <div className="fixed bottom-0 left-1/2 z-50 -translate-x-1/2">
        <div className="relative h-14 w-[120px]">
          <DockShape />
          <div className="absolute inset-0 flex items-center justify-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
