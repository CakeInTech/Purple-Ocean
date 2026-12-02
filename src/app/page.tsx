import { SiteNav } from "@/components/site/site-nav";
import { Hero } from "@/components/site/hero";
import { DepthGauge } from "@/components/site/depth-gauge";
import { Services } from "@/components/site/services";
import { EdqioShowcase } from "@/components/site/edqio-showcase";
import { GlobalNetwork } from "@/components/site/global-network";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-copper focus:px-4 focus:py-2 focus:text-abyss"
      >
        Skip to content
      </a>
      <SiteNav />
      <DepthGauge />
      <main id="main">
        <Hero />
        <Services />
        <EdqioShowcase />
        <GlobalNetwork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
