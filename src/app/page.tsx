import { Hero } from "@/components/landing/hero";
import { Catalog } from "@/components/landing/catalog";
import { Features } from "@/components/landing/features";
import { Workflows } from "@/components/landing/workflows";
import { Developers as Edqio } from "@/components/landing/developers";
import { Contact } from "@/components/landing/contact";
import { Cta } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="w-full bg-[#faf8f5]">
      <main>
        <Hero />
        <Catalog />
        <Features />
        <Workflows />
        <Edqio />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
