import { EXPERIENCE } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export const Experience = () => {
  return (
    <section id="experience" className="border-t border-outline-variant relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-4">
          <SectionHeading index="03" title="Experience" kicker="Freelance, contract and team work." />
        </div>

        <ol className="md:col-span-8 relative">
          {/* timeline rail */}
          <div
            className="absolute left-1.25 top-2 bottom-2 w-px bg-linear-to-b from-primary-fixed-dim/60 via-outline to-transparent"
            aria-hidden
          />
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 0.08} from="right" className="relative pl-10 pb-12 last:pb-0 group">
              <span
                className="absolute left-0 top-2 h-2.75 w-2.75 rounded-full border-2 border-primary-fixed-dim/70 bg-background transition-all duration-300 group-hover:bg-primary-fixed-dim group-hover:shadow-[0_0_12px_rgba(102,252,241,0.8)]"
                aria-hidden
              />
              <div className="rounded-lg border border-transparent -ml-4 -my-4 p-4 transition-colors duration-300 group-hover:border-outline-variant group-hover:bg-surface/60">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-body-lg text-[18px] font-semibold text-heading">
                    {job.role} <span className="text-primary-fixed-dim">@ {job.company}</span>
                  </h3>
                  <p className="font-code-sm text-[12px] text-on-surface-variant shrink-0">{job.period}</p>
                </div>
                <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{job.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
                  {job.tags.map((t) => (
                    <li key={t} className="font-code-sm text-[12px] text-on-surface-variant border border-outline-variant rounded px-2 py-0.5">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
