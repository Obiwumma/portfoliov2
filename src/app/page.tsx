import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Experience } from "./components/sections/Experience";
import { Stack } from "./components/sections/Stack";
import { Contact } from "./components/sections/Contact";
import { PROFILE, SITE_URL } from "./data/content";

// Tells search engines who this site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Full-Stack Developer",
  url: SITE_URL,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
  sameAs: PROFILE.socials.map((s) => s.href),
  knowsAbout: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Full-stack web development"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Stack />
      <Contact />
    </>
  );
}
