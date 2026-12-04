"use client";

import { IconArrowRight } from "@tabler/icons-react";
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button, Eyebrow, MONO, Section } from "@/components/landing/ui";

export const EMAIL = "info@purpleocean.us";

const TOPICS = ["General trading", "IT solutions", "Edqio for my school", "Something else"];

const field =
  "mt-2 block w-full rounded-lg bg-black/[0.04] px-3.5 py-2.5 text-(--paper) ring-1 ring-black/10 placeholder:text-(--paper)/30 transition-shadow duration-150 focus:ring-2 focus:ring-(--brand) focus:outline-none";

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
            Get in touch
          </h2>
          <p className="mt-6 max-w-[42ch] text-base text-pretty text-(--paper)/65 sm:text-lg">
            Tell us what you need, whether it is goods or software, and we will get back to you.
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
          className="rounded-[20px] bg-[#efebe4] p-1.5 shadow-[0_30px_80px_-30px_rgba(31,22,48,0.128)] lg:col-span-7"
        >
          <div className="rounded-[14px] bg-(--ink) p-6 ring-1 ring-black/[0.06] sm:p-8">
            <fieldset>
              <legend className="text-sm font-medium">What is it about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPICS.map((item) => (
                  <label
                    key={item}
                    className={cn(
                      "cursor-pointer rounded-full px-3.5 py-1.5 text-sm ring-1 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--paper)",
                      topic === item
                        ? "bg-(--brand) text-white ring-(--brand)"
                        : "text-(--paper)/65 ring-black/15 hover:text-(--paper) hover:ring-black/30",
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
              <Button type="submit" size="lg" rounded>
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
