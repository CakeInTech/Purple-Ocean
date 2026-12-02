import { company } from "@/content/site";
import { ContactForm } from "./contact-form";
import { Founder } from "./founder";

export function Contact() {
  return (
    <section id="contact" className="on-deep cloth-dark relative bg-abyss pt-24 text-foam lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Founder />

        <div className="mt-28 grid gap-12 border-t border-foam/15 pt-20 lg:mt-36 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1] tracking-[-0.015em]">
              Start a project.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-haze">
              Have a question about our business, or want to see if we match your needs? Send us a message. We are
              always happy to meet new partners.
            </p>
            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-sm text-haze">Email</dt>
                <dd>
                  <a href={`mailto:${company.email}`} className="text-lg underline decoration-copper decoration-2 hover:text-copper-bright">
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-haze">Office</dt>
                <dd className="text-lg">{company.region}</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
