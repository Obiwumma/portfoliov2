import Link from "next/link";
import { PROFILE } from "../../data/content";
import { ArrowUp, SOCIAL_ICONS } from "../ui/Icons";

export const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant w-full mt-auto relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center w-full py-8 px-margin-mobile md:px-gutter max-w-container-max mx-auto gap-6">
        <div className="text-center md:text-left">
          <p className="font-label-caps text-label-caps text-on-surface">
            © {new Date().getFullYear()} PASCAL OBIWUMMA <span className="text-on-surface-variant">{"//"} FULL-STACK DEVELOPER</span>
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-2 inline-block font-code-sm text-[12px] text-on-surface-variant hover:text-primary-fixed-dim transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>

        <div className="flex items-center gap-6">
          <ul className="flex gap-1">
            {PROFILE.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="flex h-10 w-10 items-center justify-center rounded text-on-surface-variant hover:text-primary-fixed-dim transition-colors"
                  >
                    <Icon size={17} />
                  </a>
                </li>
              );
            })}
          </ul>
          <Link
            href="#top"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed-dim transition-colors duration-200 flex items-center gap-2 group"
          >
            BACK TO TOP
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
