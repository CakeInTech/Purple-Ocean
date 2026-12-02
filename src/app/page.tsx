import { Hero } from "@/components/landing/hero";
import { Catalog } from "@/components/landing/catalog";
import { Features } from "@/components/landing/features";
import { Workflows } from "@/components/landing/workflows";
import { Developers as Edqio } from "@/components/landing/developers";
import { Network } from "@/components/landing/network";
import { Leadership, Contact } from "@/components/landing/leadership";
import { Cta } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="w-full bg-[#0a0a0a]">
      <main>
        <Hero />
        <Catalog />
        <Features />
        <Workflows />
        <Edqio />
        <Network />
        <Leadership />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
