// All portfolio copy lives here, so updating the site means editing data, not markup.

export const SITE_URL = "https://pascal-obiwumma.vercel.app";

export const PROFILE = {
  name: "Pascal Obiwumma",
  firstName: "Pascal",
  role: "Full-stack developer",
  email: "pobiwumma@gmail.com",
  location: "Abuja, Nigeria",
  availability: "Open to freelance & full-time roles",
  resume: "/fullstack-cv.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/Obiwumma" },
    { label: "LinkedIn", href: "https://linkedin.com/in/pascal-obiwumma" },
    { label: "X (Twitter)", href: "https://x.com/Pascal_FTM" },
  ],
} as const;

export const NAV = [
  { label: "About", target: "about" },
  { label: "Work", target: "work" },
  { label: "Experience", target: "experience" },
  { label: "Stack", target: "stack" },
  { label: "Contact", target: "contact" },
] as const;

export const ABOUT = {
  paragraphs: [
    "I’m a full-stack developer based in Abuja, Nigeria. I work across the whole stack: shaping the data model, building the API, and shipping the interface people actually touch.",
    "I’ve built as a freelancer, on contract and inside fast-moving teams, from live products with real users to e-commerce, audio and machine-learning projects. What I care about most is the problem underneath the feature, and how the finished thing feels to use.",
  ],
  facts: [
    { label: "Based in", value: "Abuja, Nigeria" },
    { label: "Works", value: "Remote-friendly" },
    { label: "Focus", value: "Full-stack web" },
    { label: "Status", value: "Available" },
  ],
};

export interface Project {
  slug: string;
  title: string;
  kind: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Real pixel size of the screenshot; used to show it uncropped. */
  imageWidth?: number;
  imageHeight?: number;
  tech: string[];
  live?: string;
  source?: string;
  featured?: boolean;
  badge?: string;
  role?: string;
  highlights?: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "zuri",
    title: "Zuri",
    kind: "AI EdTech · Live product",
    description:
      "An AI study platform that turns recorded lectures and a university’s past exam questions into short practice sessions, so students see what they’ve got, what they haven’t, and exactly what to revise next.",
    image: "/zuri.png",
    imageWidth: 1504,
    imageHeight: 907,
    imageAlt: "Zuri landing page: “Find out what you don’t understand before your exam does.”",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "AI / LLM API"],
    live: "https://zurilearn.com",
    featured: true,
    badge: "Live product",
    role: "Full-stack developer",
    highlights: [
      "Lectures recorded, transcribed and matched to slides",
      "Concepts explained as diagrams",
      "Practice from real past exam questions",
    ],
  },
  {
    slug: "lockerroom",
    title: "Lockerroom",
    kind: "Full-stack · E-commerce",
    description:
      "Football jersey store with Stripe checkout, JWT auth, a size-aware cart and wishlist, and server-side price and stock validation.",
    image: "/lockerroom.PNG",
    imageAlt: "Lockerroom store homepage with the headline “Wear the badge.”",
    tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Drizzle", "Stripe"],
    live: "https://codealpha-tasks-e-commerce.vercel.app",
    source: "https://github.com/Obiwumma/codealpha_tasks_E-commerce",
  },
  {
    slug: "spotify",
    title: "Spotify Web Clone",
    kind: "Frontend · UI clone",
    description:
      "Pixel-perfect frontend architecture showcasing complex global state management, audio playback controls, and responsive CSS grids.",
    image: "/spotify-clone.PNG",
    imageAlt: "Spotify-style web player with playlists and playback controls",
    tech: ["React", "Zustand", "Tailwind CSS", "Web Audio API"],
    live: "https://react-spotify-drab.vercel.app",
    source: "https://github.com/Obiwumma/react-spotify",
  },
  {
    slug: "predictive-ml",
    title: "Predictive ML",
    kind: "Machine learning · XAI",
    description:
      "University admission prediction system built on a Random Forest model, with every prediction explained using LIME & SHAP.",
    image: "/ai-predicton.PNG",
    imageAlt: "University admission predictor interface with input sliders",
    tech: ["Python", "Random Forest", "LIME", "SHAP"],
    source: "https://github.com/Obiwumma/Admission-Prediction-System-XAI",
  },
];

export const EXPERIENCE = [
  {
    role: "Freelance Web Developer",
    company: "onSpace",
    period: "2025",
    description:
      "Built MVP features in React and Tailwind, including secure client-side authentication and data-heavy dashboards, structured as reusable components that kept the interface fast and easy to extend.",
    tags: ["React", "Tailwind CSS", "Auth", "Dashboards"],
  },
  {
    role: "Web Developer",
    company: "Early Code Institute",
    period: "2025 · 3-month contract",
    description:
      "Built and deployed responsive landing pages focused on conversion, backed by competitive UX research, and delivered sprint work alongside the engineering leads.",
    tags: ["Responsive UI", "UX research", "Landing pages"],
  },
  {
    role: "Software Developer",
    company: "HNG Internship 12",
    period: "2024",
    description:
      "Shipped data-driven full-stack features in a fast-paced, team-based internship, working to shared review and architecture standards.",
    tags: ["Full-stack", "Teamwork", "Code review"],
  },
];

export const STACK = [
  {
    title: "Frontend",
    command: "frontend",
    items: ["TypeScript", "React", "Next.js (App Router)", "Tailwind CSS", "TanStack Query", "Zustand", "Framer Motion"],
  },
  {
    title: "Backend & Databases",
    command: "backend",
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Oracle DB", "Redis", "Supabase", "Drizzle ORM", "WebSockets"],
  },
  {
    title: "AI & Automation",
    command: "ai",
    items: ["OpenAI API", "pgvector", "DialoGPT", "Custom NLP Pipelines", "Make.com", "n8n", "Pabbly Connect"],
  },
  {
    title: "Architecture & DevOps",
    command: "devops",
    items: ["Docker", "AWS", "Cloudflare", "GitHub Actions / CI-CD", "USSD (Africa’s Talking)", "Custom JWT Auth", "Vercel", "Git"],
  },
];
