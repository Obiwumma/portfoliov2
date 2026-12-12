import { Reveal } from "./Reveal";

interface Props {
  index: string;
  title: string;
  kicker?: string;
}

/** Terminal-style section label, e.g. "02 // work". */
export function SectionHeading({ index, title, kicker }: Props) {
  return (
    <Reveal className="mb-stack-lg md:mb-0">
      <p className="font-code-sm text-code-sm text-primary-fixed-dim mb-3">
        {index} <span className="text-on-surface-variant">{"//"}</span> {title.toLowerCase()}
      </p>
      <h2 className="font-headline-lg text-[28px] md:text-headline-lg text-heading tracking-tight">{title}</h2>
      {kicker && (
        <p className="font-body-md text-body-md text-on-surface-variant mt-3 max-w-xs">{kicker}</p>
      )}
    </Reveal>
  );
}
