import { ABOUT } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export const About = () => {
  return (
    <section id="about" className="border-t border-outline-variant relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-4">
          <SectionHeading index="01" title="About" />
        </div>

        <div className="md:col-span-8">
          <Reveal>
            <div className="space-y-5 max-w-2xl">
              {ABOUT.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "font-body-lg text-[20px] md:text-[22px] leading-relaxed text-heading"
                      : "font-body-md text-body-md md:text-[17px] text-on-surface-variant"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-lg border border-outline-variant bg-outline-variant">
              {ABOUT.facts.map((f) => (
                <div key={f.label} className="bg-surface p-5">
                  <dt className="font-label-caps text-[11px] tracking-[0.12em] uppercase text-on-surface-variant">{f.label}</dt>
                  <dd className="mt-2 font-code-sm text-[14px] text-heading flex items-center gap-2">
                    {f.label === "Status" && <span className="h-2 w-2 rounded-full bg-[#28C840]" aria-hidden />}
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
