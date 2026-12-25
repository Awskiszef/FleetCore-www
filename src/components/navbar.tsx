"use client";

import Image from "next/image";
import { useState } from "react";
import { IconClose, IconMenu } from "@/components/icons";

const links = [
  { href: "#funkcje", label: "Funkcje" },
  { href: "#jak-to-dziala", label: "Jak to działa" },
  { href: "#bezpieczenstwo", label: "Bezpieczeństwo" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0D10]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="focus-ring flex items-center" aria-label="FleetCore — strona główna">
          <Image
            src="/images/fleetcore-logo-dark.png"
            alt="FleetCore"
            width={1064}
            height={226}
            className="h-8 w-auto sm:h-9"
            preload
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Główne">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontakt"
            className="focus-ring inline-flex rounded-lg bg-blue px-3 py-2 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan sm:px-3.5"
          >
            Umów demo
          </a>
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Zamknij menu" : "Otwórz menu"}</span>
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/8 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobilne">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring rounded-lg px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="focus-ring mt-2 rounded-lg bg-blue px-3 py-2.5 text-center text-sm font-semibold text-obsidian"
              onClick={() => setOpen(false)}
            >
              Umów demo
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
