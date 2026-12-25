import {
  IconBox,
  IconCalendar,
  IconCar,
  IconFleet,
  IconInvoice,
  IconPdf,
  IconShield,
  IconWrench,
} from "@/components/icons";

const modules = [
  {
    title: "Zlecenia naprawcze",
    body: "Pełny cykl życia zlecenia, przypisywanie mechaników, historia zmian i notatki diagnostyczne.",
    icon: IconWrench,
  },
  {
    title: "Kosztorysy i protokoły PDF",
    body: "Szybkie wyceny i protokoły przyjęcia pojazdu generowane do PDF z logo warsztatu.",
    icon: IconPdf,
  },
  {
    title: "Magazyn części",
    body: "Stany magazynowe, rezerwacje pod zlecenia, automatyczne rozchody i alerty niskiego stanu.",
    icon: IconBox,
  },
  {
    title: "Kalendarz wizyt",
    body: "Planowanie stanowisk i konwersja wizyty jednym kliknięciem na zlecenie.",
    icon: IconCalendar,
  },
  {
    title: "Klienci, pojazdy i VIN/CEPiK",
    body: "Pełna historia serwisowa, dekoder VIN i dane pojazdów.",
    icon: IconCar,
  },
  {
    title: "Fakturowanie (inFakt)",
    body: "Wystawianie i weryfikacja faktur bezpośrednio ze zlecenia.",
    icon: IconInvoice,
  },
  {
    title: "Zarządzanie flotą",
    body: "Ewidencja pojazdów firmowych i dzienniki eksploatacji.",
    icon: IconFleet,
  },
  {
    title: "Role i bezpieczeństwo (RBAC)",
    body: "Oddzielne uprawnienia dla Właściciela, Administratora, Recepcji i Mechanika — z ochroną danych osobowych klientów.",
    icon: IconShield,
  },
];

export function Features() {
  return (
    <section id="funkcje" className="border-t border-white/8 bg-graphite/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">Funkcje</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Moduły, które zamykają dzień w warsztacie
          </h2>
          <p className="mt-3 text-slate-400">
            Od przyjęcia auta do faktury. Każdy moduł trzyma dane przy zleceniu, a nie w
            osobnym zeszycie.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-2xl border border-white/8 bg-panel p-5 transition-colors hover:border-cyan/30"
            >
              <module.icon className="h-6 w-6 text-cyan" />
              <h3 className="mt-4 text-base font-semibold text-white">{module.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{module.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
