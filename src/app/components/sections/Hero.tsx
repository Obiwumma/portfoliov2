import Link from "next/link";
import { PROFILE } from "../../data/content";
import { TerminalCard } from "../ui/TerminalCard";
import { Reveal } from "../ui/Reveal";
import { ArrowRight, Download, SOCIAL_ICONS } from "../ui/Icons";

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden />

      <div className="relative max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-14 pb-20 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-outline bg-surface/70 px-3.5 py-1.5 font-code-sm text-[12px] text-on-surface">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#28C840] opacity-70 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#28C840]" />
              </span>
              Available for work <span className="text-on-surface-variant">· {PROFILE.location}</span>
            </p>
          </Reveal>

          <p className="mt-8 font-code-sm text-code-sm md:text-[14px] text-primary-fixed-dim tracking-wide">
            Hi, I&apos;m {PROFILE.name} <span className="text-on-surface-variant">👋</span>
          </p>

          {/* Rendered without a fade so it paints immediately (it's the page's largest text). */}
          <h1 className="mt-4 font-headline-xl text-[34px] leading-[1.15] sm:text-[44px] lg:text-[54px] lg:leading-[1.08] font-bold tracking-[-0.03em] text-heading">
            Full-stack developer building software that{" "}
            <span className="text-primary-fixed-dim text-glow caret">solves real problems</span>
          </h1>

          <Reveal delay={0.1}>
            <p className="mt-7 font-body-lg text-[17px] md:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              I design the data, build the APIs and ship interfaces that feel fast and simple to use, from the
              first idea to a product people rely on. Next.js, TypeScript, Node.js and PostgreSQL are home turf.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="group inline-flex items-center gap-2 font-label-caps text-label-caps bg-primary-fixed-dim text-on-primary px-6 py-4 rounded hover:shadow-[0_0_28px_rgba(102,252,241,0.45)] transition-all duration-300"
              >
                VIEW MY WORK
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 font-label-caps text-label-caps border border-outline text-heading px-6 py-4 rounded hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all duration-300"
              >
                GET IN TOUCH
              </Link>
              <a
                href={PROFILE.resume}
                download="PascalObiwumma_Resume.pdf"
                className="md:hidden inline-flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant px-2 py-4 hover:text-primary-fixed-dim"
              >
                <Download size={15} /> RESUME
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <ul className="mt-10 flex items-center gap-2">
              {PROFILE.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      className="flex h-11 w-11 items-center justify-center rounded border border-outline-variant text-on-surface-variant hover:text-primary-fixed-dim hover:border-primary-fixed-dim/50 transition-colors"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
              <li className="ml-2 font-code-sm text-[12px] text-on-surface-variant hidden sm:block">
                {"// find me online"}
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5" delay={0.15} from="right">
          <TerminalCard />
        </Reveal>
      </div>
    </section>
  );
};
