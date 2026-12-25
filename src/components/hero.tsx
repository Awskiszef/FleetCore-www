import { AppPreview } from "@/components/app-preview";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden site-grid">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.18),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:pt-20">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
            Warsztat i flota w jednym systemie
          </p>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
            Zlecenia, kosztorysy, części i pojazdy klientów — bez kartek i arkuszy.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            FleetCore prowadzi przyjęcie auta, wycenę, magazyn i fakturę inFakt w jednym
            obiegu. Recepcja widzi kolejkę, mechanik ma notatki diagnostyczne, a właściciel
            wie, co stoi na stanowisku i czego brakuje na półce.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#funkcje"
              className="focus-ring inline-flex items-center justify-center rounded-lg bg-blue px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan"
            >
              Zobacz funkcje
            </a>
            <a
              href="#kontakt"
              className="focus-ring inline-flex items-center justify-center rounded-lg border border-white/12 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan/40 hover:bg-white/5"
            >
              Zapytaj o wdrożenie
            </a>
          </div>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-slate-500">Wdrożenie</dt>
              <dd className="mt-1 font-medium text-white">Docker / VPS</dd>
            </div>
            <div>
              <dt className="text-slate-500">Dokumenty</dt>
              <dd className="mt-1 font-medium text-white">PDF z logo</dd>
            </div>
            <div>
              <dt className="text-slate-500">Faktury</dt>
              <dd className="mt-1 font-medium text-white">inFakt</dd>
            </div>
          </dl>
        </div>
        <AppPreview />
      </div>
    </section>
  );
}
