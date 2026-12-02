"use client";

import { useState } from "react";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

const topics = ["ERP", "E-Government", "Custom software", "Sourcing and logistics", "Edqio for my school", "Something else"];

const field =
  "mt-2 block w-full rounded-xl border border-foam/20 bg-abyss/60 px-4 py-3 text-foam placeholder:text-haze/60 transition-colors focus:border-copper focus:outline-none focus-visible:outline-none";

export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter an email address we can reply to, like name@company.com.");
      return;
    }
    setError(null);
    const subject = `${topic} enquiry from ${name || email}`;
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${details}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[1.5rem] bg-aubergine/80 p-6 ring-1 ring-foam/12 sm:p-8">
      <fieldset>
        <legend className="text-[0.95rem] font-semibold text-foam">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-sm ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper",
                topic === t ? "bg-copper text-abyss ring-copper" : "text-haze ring-foam/25 hover:text-foam hover:ring-foam/50",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-haze">
          Your name
          <input name="name" autoComplete="name" className={field} placeholder="Amina Hassan" />
        </label>
        <label className="block text-sm text-haze">
          Email <span className="text-copper-bright">(required)</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "email-error" : undefined}
            className={cn(field, error && "border-copper")}
            placeholder="name@company.com"
          />
        </label>
      </div>
      {error && (
        <p id="email-error" role="alert" className="mt-2 text-sm text-copper-bright">
          {error}
        </p>
      )}

      <label className="mt-5 block text-sm text-haze">
        Your business, website or project
        <textarea
          name="details"
          rows={4}
          className={cn(field, "resize-y")}
          placeholder="Tell us what you run today and what you want to change."
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center rounded-full bg-copper px-7 font-semibold text-abyss transition duration-200 hover:-translate-y-0.5 hover:bg-copper-bright"
        >
          Send to Purple Ocean
        </button>
        <p className="text-sm text-haze" aria-live="polite">
          {sent ? "Your email app should now be open with the message ready to send." : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
