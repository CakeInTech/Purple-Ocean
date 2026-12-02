"use client";

import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { founder } from "@/content/site";
import { IconMail } from "@tabler/icons-react";

export function Founder() {
  return (
    <div id="leadership" className="grid items-center gap-12 lg:grid-cols-12">
      <CardContainer containerClassName="py-0 lg:col-span-5" className="w-full">
        <CardBody className="relative h-auto w-full max-w-md rounded-[1.5rem] bg-murex p-8 ring-1 ring-foam/15 [transform-style:preserve-3d]">
          <CardItem translateZ={40} className="w-full">
            <div className="grid aspect-[4/3] w-full place-items-center rounded-2xl bg-[linear-gradient(160deg,#a77bc0_0%,#5b1f6b_55%,#2c0c36_100%)]">
              <span className="font-display text-[7rem] leading-none text-foam/90" aria-hidden="true">
                AY
              </span>
            </div>
          </CardItem>
          <CardItem translateZ={60} as="p" className="mt-6 font-display text-3xl text-foam">
            {founder.name}
          </CardItem>
          <CardItem translateZ={30} as="p" className="text-haze">
            {founder.role}, Purple Ocean FZE
          </CardItem>
        </CardBody>
      </CardContainer>

      <div className="lg:col-span-6 lg:col-start-7">
        <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.02] tracking-[-0.015em] text-foam">
          Talk to the founder, not a sales queue.
        </h2>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-haze">{founder.bio}</p>
        <a
          href={`mailto:${founder.email}`}
          className="mt-8 inline-flex items-center gap-2 text-lg text-foam underline decoration-copper decoration-2 hover:text-copper-bright"
        >
          <IconMail size={20} stroke={1.6} />
          {founder.email}
        </a>
      </div>
    </div>
  );
}
