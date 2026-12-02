import { company, edqio, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-deep bg-abyss pt-28 pb-10 text-haze">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p
          className="font-display text-[clamp(3.5rem,14vw,11rem)] leading-[0.85] tracking-[-0.03em] text-foam/[0.12] select-none"
          aria-hidden="true"
        >
          Purple Ocean
        </p>
        <div className="mt-10 flex flex-col gap-8 border-t border-foam/15 pt-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold text-foam">{company.name}</p>
            <p className="mt-1 text-sm">{company.tagline}. Technology and trade from the {company.region}.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {nav.map((n) => (
              <a key={n.link} href={n.link} className="hover:text-foam">
                {n.name}
              </a>
            ))}
            <a href={edqio.url} target="_blank" rel="noopener" className="hover:text-foam">
              edqio.com
            </a>
            <a href="#contact" className="hover:text-foam">
              Contact
            </a>
          </nav>
        </div>
        <p className="mt-10 text-xs">© {company.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
