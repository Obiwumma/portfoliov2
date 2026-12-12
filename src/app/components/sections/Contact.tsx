"use client";

import { useState } from "react";
import { PROFILE } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { ArrowUpRight, Check, CheckCircle, Copy, Mail, MapPin, Send, SOCIAL_ICONS } from "../ui/Icons";

const inputClass =
  "w-full bg-surface-container-lowest border border-outline-variant rounded-md px-4 py-3.5 text-heading font-body-md text-[15px] placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-fixed-dim transition-colors duration-200";

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    // Web3Forms public access key (safe to ship in the browser).
    formData.append("access_key", "a5836a49-b547-49d1-9244-900f21e85036");
    formData.append("subject", "New message from your portfolio");
    formData.append("from_name", "Portfolio contact form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
        form.reset();
      } else {
        setErrorMessage("Something went wrong sending your message. Please try again, or email me directly.");
      }
    } catch {
      setErrorMessage("Network error. Please try again, or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-outline-variant relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(40rem_18rem_at_50%_100%,rgba(102,252,241,0.08),transparent_70%)] pointer-events-none" aria-hidden />

      <div className="relative max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-gutter">
        {/* Left: invitation + direct contact */}
        <Reveal from="left" className="lg:col-span-5 flex flex-col">
          <p className="font-code-sm text-code-sm text-primary-fixed-dim mb-3">
            05 <span className="text-on-surface-variant">{"//"}</span> contact
          </p>
          <h2 className="font-headline-lg text-[32px] md:text-[40px] leading-tight font-bold tracking-tight text-heading">
            Let&apos;s build something scalable.
          </h2>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant max-w-md">
            Available for freelance contracts and full-time web development roles. Have an idea, a role or a problem
            that needs solving? Send a message and I&apos;ll get back to you.
          </p>

          <div className="mt-10 rounded-lg border border-outline bg-surface p-5">
            <p className="font-label-caps text-[11px] tracking-[0.12em] uppercase text-on-surface-variant">Email</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2.5 font-code-sm text-[15px] sm:text-[16px] text-heading hover:text-primary-fixed-dim transition-colors break-all"
              >
                <Mail size={18} className="shrink-0 text-primary-fixed-dim" />
                {PROFILE.email}
              </a>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 font-label-caps text-[11px] border border-outline-variant rounded px-3 py-2 text-on-surface hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors"
                  aria-live="polite"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "COPIED" : "COPY"}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-label-caps text-[11px] bg-primary-fixed-dim/10 border border-primary-fixed-dim/40 rounded px-3 py-2 text-primary-fixed-dim hover:bg-primary-fixed-dim hover:text-on-primary transition-colors"
                >
                  SEND EMAIL <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <p className="mt-5 pt-4 border-t border-outline-variant flex items-center gap-2.5 font-code-sm text-[13px] text-on-surface-variant">
              <MapPin size={16} className="text-primary-fixed-dim" />
              {PROFILE.location} <span className="text-outline">·</span> open to remote
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {PROFILE.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="inline-flex items-center gap-2 rounded border border-outline-variant px-3.5 py-2.5 font-code-sm text-[13px] text-on-surface-variant hover:text-primary-fixed-dim hover:border-primary-fixed-dim/50 transition-colors"
                  >
                    <Icon size={16} />
                    {s.label.replace(" (Twitter)", "")}
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Right: form */}
        <Reveal from="right" delay={0.1} className="lg:col-span-7">
          {isSuccess ? (
            <div className="h-full min-h-105 rounded-xl border border-primary-fixed-dim/30 bg-surface p-8 flex flex-col items-center justify-center text-center gap-4 shadow-2xl shadow-primary-fixed-dim/5">
              <CheckCircle size={52} className="text-primary-fixed-dim" />
              <h3 className="font-headline-md text-headline-md text-heading">Message sent</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                Thanks for reaching out. I&apos;ll reply to your email soon.
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-2 font-label-caps text-label-caps text-primary-fixed-dim hover:underline underline-offset-4"
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-outline-variant bg-surface p-6 md:p-10 flex flex-col gap-5 shadow-2xl shadow-black/50"
            >
              <div className="flex items-center gap-2 font-code-sm text-[12px] text-on-surface-variant -mt-1 mb-1">
                <span className="text-primary">$</span> send --message
              </div>

              {errorMessage && (
                <div role="alert" className="bg-red-500/10 border border-red-500/40 text-red-300 p-3.5 rounded font-body-md text-sm">
                  {errorMessage}{" "}
                  <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-2">
                    {PROFILE.email}
                  </a>
                </div>
              )}

              {/* Spam trap: humans never see or fill this */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-label-caps text-label-caps text-on-surface-variant">Name</label>
                  <input type="text" id="name" name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-label-caps text-label-caps text-on-surface-variant">Email</label>
                  <input type="email" id="email" name="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-label-caps text-label-caps text-on-surface-variant">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your project, role or idea…"
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 w-full md:w-auto md:self-start inline-flex items-center justify-center gap-2 font-label-caps text-label-caps bg-primary-fixed-dim text-on-primary px-8 py-4 rounded-md hover:shadow-[0_0_24px_rgba(102,252,241,0.45)] disabled:opacity-60 disabled:cursor-wait transition-all duration-300"
              >
                {isSubmitting ? "SENDING…" : "SEND MESSAGE"}
                {!isSubmitting && <Send size={15} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
};
