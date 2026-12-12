"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, PROFILE } from "../../data/content";
import { Close, Download, Menu } from "../ui/Icons";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav link for the section currently on screen.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.target)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock the page behind the open mobile menu; close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the mobile menu first, then scroll once the page is unlocked,
  // so the section lands exactly under the header.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${target}`);
    }, 60);
  };

  return (
    <header
      className={`w-full top-0 sticky z-50 transition-colors duration-300 border-b ${
        scrolled || open ? "bg-background/85 backdrop-blur-md border-outline-variant" : "bg-transparent border-transparent"
      }`}
    >
      <div className="flex justify-between items-center w-full h-16 md:h-18 px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <Link
          href="#top"
          onClick={() => setOpen(false)}
          className="font-headline-md text-[18px] md:text-[20px] font-bold text-heading tracking-tight flex items-center gap-1.5 group"
          aria-label="Pascal Obiwumma, back to top"
        >
          <span className="text-primary-fixed-dim transition-transform duration-300 group-hover:translate-x-0.5">&gt;_</span>
          <span>
            <span className="text-primary-fixed-dim">PASCAL</span> OBIWUMMA
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const isActive = active === item.target;
            return (
              <Link
                key={item.target}
                href={`#${item.target}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative font-nav-link text-[13px] uppercase tracking-widest px-3.5 py-2 rounded transition-colors duration-200 ${
                  isActive ? "text-primary-fixed-dim" : "text-on-surface-variant hover:text-heading"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded bg-primary-fixed-dim/10 border border-primary-fixed-dim/20"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resume}
            download="PascalObiwumma_Resume.pdf"
            className="hidden md:inline-flex items-center gap-2 font-label-caps text-label-caps border border-outline px-4 py-2.5 rounded text-heading bg-background hover:border-primary-fixed-dim hover:text-primary-fixed-dim hover:shadow-[0_0_15px_rgba(102,252,241,0.2)] transition-all duration-300"
          >
            <Download size={15} /> RESUME
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden -mr-2 p-2.5 text-heading rounded"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <Close size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-x-0 top-16 overflow-hidden bg-background border-t border-outline-variant"
          >
            <div className="flex flex-col h-full px-margin-mobile py-8">
              <ul className="flex flex-col gap-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.target}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <Link
                      href={`#${item.target}`}
                      onClick={(e) => goTo(e, item.target)}
                      className={`flex items-baseline gap-4 py-3 font-headline-lg text-[32px] tracking-tight ${
                        active === item.target ? "text-primary-fixed-dim" : "text-heading"
                      }`}
                    >
                      <span className="font-code-sm text-code-sm text-primary-fixed-dim/70">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-4">
                <a
                  href={PROFILE.resume}
                  download="PascalObiwumma_Resume.pdf"
                  className="flex items-center justify-center gap-2 font-label-caps text-label-caps bg-primary-fixed-dim text-on-primary px-6 py-4 rounded"
                >
                  <Download size={16} /> DOWNLOAD RESUME
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-center font-code-sm text-code-sm text-on-surface-variant py-2"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
