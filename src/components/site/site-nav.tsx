"use client";

import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { nav } from "@/content/site";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo />
        <NavItems items={nav} />
        <NavbarButton href="#contact">Start a project</NavbarButton>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle isOpen={open} onClick={() => setOpen(!open)} controls="mobile-menu" />
        </MobileNavHeader>
        <MobileNavMenu id="mobile-menu" isOpen={open} onClose={() => setOpen(false)}>
          {nav.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={() => setOpen(false)}
              className="w-full rounded-xl px-3 py-3 text-lg text-ink hover:bg-mauve/70"
            >
              {item.name}
            </a>
          ))}
          <NavbarButton href="#contact" onClick={() => setOpen(false)} className="mt-3 w-full">
            Start a project
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
