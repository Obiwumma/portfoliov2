import Image from "next/image";
import { PROJECTS, PROFILE, type Project } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { SpotlightCard } from "../ui/SpotlightCard";
import { ArrowUpRight, Check, Code } from "../ui/Icons";

const linkBase =
  "inline-flex items-center gap-1.5 font-label-caps text-label-caps rounded transition-all duration-300";

function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "lg" }) {
  const pad = size === "lg" ? "px-5 py-3.5" : "px-3.5 py-2.5";
  return (
    <div className="flex flex-wrap gap-2.5">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site (opens in a new tab)`}
          className={`${linkBase} ${pad} bg-primary-fixed-dim/10 border border-primary-fixed-dim/40 text-primary-fixed-dim hover:bg-primary-fixed-dim hover:text-on-primary hover:shadow-[0_0_20px_rgba(102,252,241,0.35)]`}
        >
          {size === "lg" ? "VISIT LIVE SITE" : "LIVE DEMO"} <ArrowUpRight size={15} />
        </a>
      )}
      {project.source && (
        <a
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
          className={`${linkBase} ${pad} border border-outline text-on-surface hover:border-primary-fixed-dim hover:text-primary-fixed-dim`}
        >
          <Code size={15} /> SOURCE
        </a>
      )}
    </div>
  );
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Built with">
      {tech.map((t) => (
        <li
          key={t}
          className="font-code-sm text-[12px] border border-outline-variant rounded px-2.5 py-1 text-on-surface-variant bg-background/60 transition-colors duration-300 group-hover:border-primary-fixed-dim/25 group-hover:text-on-surface"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <SpotlightCard className="group relative grid lg:grid-cols-12 overflow-hidden rounded-xl border border-outline bg-surface transition-colors duration-500 hover:border-primary-fixed-dim/40">
        <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-primary-fixed-dim/70 to-transparent" aria-hidden />

        {/* Screenshot shown whole, in a browser frame, so it stays sharp at this size */}
        <div className="relative lg:col-span-7 flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-outline-variant bg-surface-container-lowest px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="absolute inset-0 bg-cyber-grid opacity-70 pointer-events-none" aria-hidden />
          <div
            className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-fixed-dim/15 blur-3xl pointer-events-none"
            aria-hidden
          />

          <div className="relative w-full overflow-hidden rounded-lg border border-outline bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(102,252,241,0.06)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.01]">
            <div className="flex items-center gap-3 border-b border-outline-variant bg-surface-container-low px-3.5 py-2.5">
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
              </div>
              {project.live && (
                <span className="mx-auto max-w-[70%] truncate rounded-md bg-background/80 px-3 py-1 font-code-sm text-[11px] text-on-surface-variant">
                  {project.live.replace(/^https?:\/\//, "")}
                </span>
              )}
              <span className="w-10.5" aria-hidden />
            </div>
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth ?? 1600}
              height={project.imageHeight ?? 1000}
              sizes="(max-width: 1024px) 92vw, 640px"
              quality={90}
              className="block h-auto w-full"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 flex flex-col">
          <div className="flex flex-wrap items-center gap-3">
            {project.badge && (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#28C840]/10 border border-[#28C840]/30 px-3 py-1 font-code-sm text-[12px] text-[#5BE07A]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#28C840] opacity-70 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                </span>
                {project.badge}
              </span>
            )}
            <span className="font-code-sm text-[12px] text-on-surface-variant">Featured project</span>
          </div>

          <h3 className="mt-5 font-headline-lg text-[36px] md:text-[44px] font-bold tracking-tight text-heading">
            {project.title}
          </h3>
          {project.role && (
            <p className="mt-1 font-code-sm text-code-sm text-primary-fixed-dim">
              Role <span className="text-on-surface-variant">{"//"}</span> {project.role}
            </p>
          )}
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant leading-relaxed">{project.description}</p>

          {project.highlights && (
            <ul className="mt-6 space-y-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 font-body-md text-[15px] text-on-surface">
                  <Check size={17} className="mt-0.5 shrink-0 text-primary-fixed-dim" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <TechList tech={project.tech} />
          </div>
          <div className="mt-8 pt-6 border-t border-outline-variant/70 lg:mt-auto">
            <ProjectLinks project={project} size="lg" />
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <SpotlightCard className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-primary-fixed-dim/40 hover:shadow-[0_18px_50px_-20px_rgba(102,252,241,0.25)]">
        <div className="relative aspect-16/10 overflow-hidden border-b border-outline-variant bg-surface-container-lowest">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top-left transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>

        <div className="flex grow flex-col p-6">
          <p className="font-code-sm text-[12px] text-primary-fixed-dim/90">{project.kind}</p>
          <h3 className="mt-2 font-headline-md text-headline-md text-heading flex items-center gap-2">
            <span className="text-primary-fixed-dim/60 text-sm font-normal" aria-hidden>&gt;_</span>
            {project.title}
          </h3>
          <p className="mt-3 font-body-md text-[15px] leading-relaxed text-on-surface-variant">{project.description}</p>
          <div className="mt-6 mb-6">
            <TechList tech={project.tech} />
          </div>
          <div className="mt-auto pt-5 border-t border-outline-variant/60">
            <ProjectLinks project={project} />
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

export const Projects = () => {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="work" className="border-t border-outline-variant relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-32">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-code-sm text-code-sm text-primary-fixed-dim mb-3">
              02 <span className="text-on-surface-variant">{"//"}</span> work
            </p>
            <h2 className="font-headline-lg text-[28px] md:text-headline-lg text-heading tracking-tight">Selected work</h2>
            <p className="mt-3 font-body-md text-body-md text-on-surface-variant max-w-xl">
              A live product with real users, plus projects that show how I build across the stack.
            </p>
          </div>
          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed-dim transition-colors"
          >
            MORE ON GITHUB
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="flex flex-col gap-gutter">
          {featured.map((p) => (
            <FeaturedProject key={p.slug} project={p} />
          ))}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {rest.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
