import { listProfilePhotos } from "@/lib/profile-photos";
import { listTestimonials } from "@/lib/testimonials";
import CurrentCompany from "@/components/home/current-company";
import FeaturedProjects from "@/components/home/featured-projects";
import GithubActivity from "@/components/home/github-activity";
import HeroLine from "@/components/home/hero-line";
import MonkeytypeStatus from "@/components/home/monkeytype-status";
import ProfilePortrait from "@/components/home/profile-portrait";
import SpotlightRow from "@/components/home/spotlight-row";
import TestimonialCard from "@/components/home/testimonial-card";
import HireMe from "@/components/home/hire-overlay";
import TechStack from "@/components/home/tech-stack";
import { ArrowRight, Download } from "lucide-react";
import { TbBrandFacebook, TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandX } from "react-icons/tb";

const socials = [
  { name: "Instagram", href: "https://instagram.com/f.aydh", Icon: TbBrandInstagram },
  { name: "X", href: "https://x.com/alfayad_shameer", Icon: TbBrandX },
  { name: "Facebook", href: "https://www.facebook.com/share/1K6LYL2B4w/", Icon: TbBrandFacebook },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/alfayad", Icon: TbBrandLinkedin },
  { name: "GitHub", href: "https://github.com/Alfayad-s", Icon: TbBrandGithub },
];

function IdentityHeading() {
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-neutral-800 xl:text-base">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 tracking-[0.04em]">
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.16)]" />
          Full-stack software engineer
        </span>
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 xl:gap-x-4">
        <h1 className="home-hero-title text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950 sm:text-5xl lg:text-[3.15rem] xl:text-[4rem] 2xl:text-[4.6rem]">
          Alfayad Shameer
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
    </>
  );
}

function DockShape() {
  const cut = 28;
  const top = 22;
  const bodyW = 176;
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
  const [testimonials, portraits] = await Promise.all([listTestimonials(), listProfilePhotos()]);

  return (
    <div className="home-layout relative flex min-h-screen w-full flex-col gap-8 px-6 pt-16 pb-24 sm:px-10 lg:grid lg:gap-5 lg:px-12 lg:pt-14 lg:pb-24 xl:gap-6 xl:px-16 2xl:px-20 2xl:gap-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 right-[-6%] h-[380px] w-[460px] rounded-full bg-white/80 blur-3xl" />
        <div className="absolute top-[42%] -left-20 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[-4%] bottom-10 h-72 w-[55%] rounded-[100%] bg-white/70 blur-2xl" />
      </div>

      <section className="home-hero relative grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,340px)] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,420px)] xl:gap-x-12 2xl:grid-cols-[minmax(0,1fr)_minmax(20rem,480px)] 2xl:gap-x-14">
        <div className="home-hero-intro flex min-h-0 w-full min-w-0 flex-col lg:col-start-1 lg:row-start-1">
          <div className="home-hero-identity flex flex-col items-start gap-4 lg:flex-row lg:gap-8 xl:gap-10 2xl:gap-12">
            <div className="profile-rail grid w-full grid-cols-[7.25rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3 sm:grid-cols-[8.25rem_minmax(0,1fr)] lg:flex lg:w-[12.75rem] lg:shrink-0 lg:flex-col lg:gap-3 xl:w-[14.5rem] 2xl:w-[16rem]">
              <div className="relative mx-auto aspect-square w-[calc(100%-10px)]">
                <ProfilePortrait photos={portraits.photos.map((photo) => photo.url)} />
                <span className="absolute top-[14%] right-[12%] size-3 rounded-full bg-neutral-300 ring-4 ring-[#e6e6e6] xl:size-3.5 xl:ring-[5px]" />
              </div>
              <div className="min-w-0 lg:hidden">
                <IdentityHeading />
              </div>
              <div className="col-span-2 hidden w-full flex-col gap-3 lg:contents">
                <GithubActivity className="h-auto min-h-0 w-full" />
                <MonkeytypeStatus className="h-auto min-h-0 w-full" />
              </div>
            </div>

            <div className="min-w-0 w-full flex-1">
              <div className="hidden lg:block">
                <IdentityHeading />
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 xl:text-base">
                Full-stack software engineer from Alappuzha, Kerala, working in Bengaluru.
              </p>
              <HeroLine />

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4 xl:mt-6">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 xl:px-6 xl:py-3 xl:text-base"
                >
                  View Case Studies
                  <ArrowRight className="size-4 xl:size-5" />
                </a>
                <a
                  href="/resume/Resume_1_Alfayad.pdf"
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
            <HireMe />
          </p>
        </div>
        <div className="home-hero-company flex min-h-0 w-full min-w-0 flex-col gap-5 lg:col-start-2 lg:row-start-1">
          <CurrentCompany />
          <TestimonialCard testimonials={testimonials} />
        </div>
      </section>

      <SpotlightRow />

      <div className="flex flex-col gap-3 lg:hidden">
        <GithubActivity />
        <MonkeytypeStatus />
      </div>

      <FeaturedProjects />

      <div className="fixed bottom-0 left-1/2 z-50 -translate-x-1/2">
        <div className="relative h-[50px] w-[232px]">
          <DockShape />
          <div className="absolute inset-0 flex items-center justify-center">
            <HireMe className="inline-flex items-center justify-center rounded-full bg-[#ff7a18] px-5 py-2 text-sm font-semibold text-white">
              Contact Me
            </HireMe>
          </div>
        </div>
      </div>
    </div>
  );
}
