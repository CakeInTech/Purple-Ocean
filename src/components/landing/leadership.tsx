"use client";

import { IconArrowRight, IconCheck, IconMail } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button, EASE, Eyebrow, MONO, Section } from "@/components/landing/ui";

const EMAIL = "a.yusuf@purpleocean.us";

const TOPICS = ["ERP", "E-Government", "Custom software", "Sourcing & logistics", "Edqio for my school", "Something else"];

const PRINCIPLES = [
  { title: "One team, start to finish", body: "The people who scope your project build it, and pick up the phone afterwards." },
  { title: "Everything in writing", body: "Scope, timeline and price agreed before we start. Changes get written down too." },
  { title: "Made to be kept", body: "Audit trails, access control and handover documents come as standard, not extras." },
];

export function Leadership() {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <Section id="leadership" labelledBy={`${id}-heading`} className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:gap-10">
        <motion.div {...reveal()} className="lg:col-span-5">
          <Eyebrow>Leadership</Eyebrow>
          <h2 id={`${id}-heading`} className="mt-6 max-w-[16ch] text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            Who you will be dealing with
          </h2>
          <p className="mt-6 max-w-[46ch] text-base text-pretty text-(--paper)/65 sm:text-lg">
            Purple Ocean is run by its founder. The person who answers your first email stays accountable for
            the work until it is done.
          </p>
        </motion.div>

        <motion.figure
          {...reveal(0.1)}
          className="rounded-[20px] bg-[#141414] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] lg:col-span-7"
        >
          <div className="flex h-full flex-col rounded-[14px] bg-(--ink) p-6 ring-1 ring-white/[0.06] sm:p-8">
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid size-14 shrink-0 place-items-center rounded-xl bg-(--brand)/15 text-lg font-semibold text-(--brand)"
              >
                AY
              </span>
              <div>
                <p className="text-lg font-medium">A. Yusuf</p>
                <p className="text-sm text-(--paper)/55" style={MONO}>
                  FOUNDER · PURPLE OCEAN FZE
                </p>
              </div>
            </div>
            <blockquote className="mt-8 max-w-[52ch] text-xl leading-snug tracking-tight text-pretty text-(--paper)/90 sm:text-2xl">
              A. Yusuf founded Purple Ocean FZE and leads both sides of the business, the software projects and the
              trade work. Most of our projects begin with a short email to the address below.
            </blockquote>
            <ul role="list" className="mt-10 grid gap-6 border-t border-white/[0.06] pt-6 sm:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <li key={item.title}>
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <IconCheck className="size-4 text-(--brand)" stroke={2} aria-hidden />
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-pretty text-(--paper)/55">{item.body}</p>
                </li>
              ))}
            </ul>
            <figcaption className="mt-8">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-sm text-sm text-(--paper)/75 hover:text-(--paper) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)"
              >
                <IconMail className="size-4" stroke={1.75} aria-hidden />
                {EMAIL}
              </a>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </Section>
  );
}

const field =
  "mt-2 block w-full rounded-lg bg-white/[0.04] px-3.5 py-2.5 text-(--paper) ring-1 ring-white/10 placeholder:text-(--paper)/30 transition-shadow duration-150 focus:ring-2 focus:ring-(--brand) focus:outline-none";

export function Contact() {
  const id = useId();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter an email address we can reply to, like name@company.com.");
      return;
    }
    setError(null);
    const subject = `${topic} enquiry from ${name || email}`;
    const body = `Name: ${name}\nEmail: ${email}\nOrganisation: ${org}\nTopic: ${topic}\n\n${details}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Section id="contact" labelledBy={`${id}-heading`} className="pb-24 sm:pb-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 id={`${id}-heading`} className="mt-6 max-w-[14ch] text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            Start with a short note
          </h2>
          <p className="mt-6 max-w-[42ch] text-base text-pretty text-(--paper)/65 sm:text-lg">
            You do not need a spec. Tell us what is slowing you down, and we will come back with questions, a
            rough plan, or an honest &ldquo;this one isn&apos;t for us&rdquo;.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="text-(--paper)/45" style={MONO}>
                EMAIL
              </dt>
              <dd className="mt-1">
                <a href={`mailto:${EMAIL}`} className="text-(--paper) underline decoration-(--brand)/50 underline-offset-4 hover:decoration-(--brand)">
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-(--paper)/45" style={MONO}>
                OFFICE
              </dt>
              <dd className="mt-1 text-(--paper)">Purple Ocean FZE, United Arab Emirates</dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-[20px] bg-[#141414] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] lg:col-span-7"
        >
          <div className="rounded-[14px] bg-(--ink) p-6 ring-1 ring-white/[0.06] sm:p-8">
            <fieldset>
              <legend className="text-sm font-medium">What is it about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPICS.map((item) => (
                  <label
                    key={item}
                    className={cn(
                      "cursor-pointer rounded-full px-3.5 py-1.5 text-sm ring-1 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--paper)",
                      topic === item
                        ? "bg-(--brand) text-neutral-950 ring-(--brand)"
                        : "text-(--paper)/65 ring-white/15 hover:text-(--paper) hover:ring-white/30",
                    )}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={item}
                      checked={topic === item}
                      onChange={() => setTopic(item)}
                      className="sr-only"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-(--paper)/65">
                Name
                <input name="name" autoComplete="name" className={field} />
              </label>
              <label className="block text-sm text-(--paper)/65">
                Email <span className="text-(--brand)">(required)</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                  className={cn(field, error && "ring-red-400/70")}
                  placeholder="name@company.com"
                />
              </label>
              <label className="block text-sm text-(--paper)/65 sm:col-span-2">
                Organisation
                <input name="org" autoComplete="organization" className={field} />
              </label>
              <label className="block text-sm text-(--paper)/65 sm:col-span-2">
                What are you trying to get done?
                <textarea name="details" rows={4} className={cn(field, "resize-y")} />
              </label>
            </div>
            {error && (
              <p id={`${id}-error`} role="alert" className="mt-3 text-sm text-red-300">
                {error}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" scheme="dark" size="lg" rounded>
                Send message
                <IconArrowRight data-icon="inline-end" aria-hidden />
              </Button>
              <p aria-live="polite" className="text-sm text-(--paper)/55">
                {sent ? "Your email app should open with the message ready to send." : "Opens your email app."}
              </p>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}
