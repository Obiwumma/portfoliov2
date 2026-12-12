import { STACK } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export const Stack = () => {
  return (
    <section id="stack" className="border-t border-outline-variant relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-4">
          <SectionHeading index="04" title="Stack" kicker="The tools I reach for, grouped by where they live." />
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STACK.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06}>
              <div className="h-full rounded-lg border border-outline-variant bg-surface/70 p-5 md:p-6 transition-colors duration-300 hover:border-primary-fixed-dim/30">
                <p className="font-code-sm text-[12px] text-on-surface-variant">
                  <span className="text-primary">$</span> ls {group.command}/
                </p>
                <h3 className="mt-2 font-headline-md text-[18px] text-heading">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="font-code-sm text-[12.5px] border border-outline-variant rounded px-2.5 py-1 text-on-surface bg-background/60 hover:text-primary-fixed-dim hover:border-primary-fixed-dim/50 transition-colors duration-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
