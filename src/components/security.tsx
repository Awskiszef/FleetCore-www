const items = [
  {
    title: "Własny serwer i Docker",
    body: "FleetCore stawiasz na VPS albo w warsztacie. Baza PostgreSQL i pliki zostają u Ciebie, nie w cudzej chmurze.",
  },
  {
    title: "HTTPS na produkcji",
    body: "Ruch idzie przez certyfikat TLS. Panel i API działają na jednym hoście, bez wystawiania bazy na świat.",
  },
  {
    title: "Szyfrowane ustawienia",
    body: "Klucze inFakt i pozostałe sekrety integracji są szyfrowane kluczem SETTINGS_ENCRYPTION_KEY.",
  },
  {
    title: "Sesje HttpOnly",
    body: "Token sesji siedzi w ciasteczku HttpOnly. Wylogowanie i unieważnienie sesji odcina dostęp od razu.",
  },
  {
    title: "Dziennik audytu",
    body: "Właściciel i administrator widzą, kto zmienił zlecenie, kosztorys albo uprawnienia — z podglądem zmian.",
  },
  {
    title: "Kopie zapasowe",
    body: "Skrypt backupu zrzuca bazę i załączniki. Archiwa można dodatkowo zaszyfrować przed odłożeniem poza serwer.",
  },
];

export function Security() {
  return (
    <section id="bezpieczenstwo" className="border-y border-white/8 bg-graphite/50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">
            Bezpieczeństwo i kontrola danych
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Dane warsztatu i klientów zostają po Twojej stronie
          </h2>
          <p className="mt-3 text-slate-400">
            FleetCore jest systemem self-hosted. Ty decydujesz, gdzie stoi baza, kto ma
            dostęp i jak często schodzą kopie.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/8 bg-panel p-5">
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
