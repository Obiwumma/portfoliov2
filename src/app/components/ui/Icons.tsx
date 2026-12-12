import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const stroke = (size = 18): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const ArrowUpRight = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowUp = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M12 19V5M5 12l7-7 7 7" /></svg>
);
export const ArrowRight = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Download = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);
export const Mail = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const MapPin = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Copy = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></svg>
);
export const Check = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="m5 12 5 5 9-10" /></svg>
);
export const CheckCircle = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>
);
export const Code = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
);
export const Menu = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
);
export const Close = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Send = ({ size, ...p }: P) => (
  <svg {...stroke(size)} {...p}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" /></svg>
);

export const GitHubIcon = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);
export const LinkedInIcon = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);
export const XIcon = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const SOCIAL_ICONS: Record<string, (p: P) => React.ReactElement> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  "X (Twitter)": XIcon,
};
