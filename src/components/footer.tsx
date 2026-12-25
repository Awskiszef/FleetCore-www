import Image from "next/image";

const links = [
  { href: "#funkcje", label: "Funkcje" },
  { href: "#jak-to-dziala", label: "Jak to działa" },
  { href: "#bezpieczenstwo", label: "Bezpieczeństwo" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-obsidian py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Image
            src="/images/fleetcore-logo-dark.png"
            alt="FleetCore"
            width={1064}
            height={226}
            className="h-8 w-auto"
          />
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            System dla warsztatów samochodowych i flot. Zlecenia, dokumenty PDF, magazyn
            i faktury inFakt w jednym obiegu.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400" aria-label="Stopka">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="focus-ring hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-4 text-sm text-slate-400 sm:px-6">
        © 2026 FleetCore · ATLASHC
      </div>
    </footer>
  );
}
