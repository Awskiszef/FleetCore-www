"use client";

import { useState } from "react";

const steps = [
  {
    id: "intake",
    label: "1. Przyjęcie pojazdu (protokół PDF)",
    title: "Recepcja spisuje stan auta i drukuje protokół",
    points: [
      "Przebieg, paliwo, uszkodzenia i uwagi klienta trafiają do protokołu przyjęcia.",
      "Do 12 zdjęć stanu pojazdu zostaje przy zleceniu — bez luźnych plików w telefonie.",
      "PDF z logo warsztatu idzie do podpisu. Po zatwierdzeniu protokół jest tylko do odczytu.",
    ],
    previewTitle: "Protokół przyjęcia · ZN-1842",
    previewRows: [
      ["Pojazd", "VW Golf VII · KR 4A21"],
      ["VIN", "WVWZZZAUZFW123456"],
      ["Paliwo", "1/2"],
      ["Stan", "Rysa na zderzaku P, felga LP otarta"],
    ],
  },
  {
    id: "estimate",
    label: "2. Diagnoza i kosztorys PDF",
    title: "Mechanik dopisuje diagnozę, recepcja wysyła wycenę",
    points: [
      "Notatki diagnostyczne zostają w historii zlecenia, nie na kartce przy podnośniku.",
      "Części z magazynu wchodzą do kosztorysu z numerem OEM i ceną netto.",
      "Klient dostaje PDF z częściami, robocizną i VAT. Zaakceptowana wycena przechodzi na zlecenie.",
    ],
    previewTitle: "Kosztorys · Toyota Corolla",
    previewRows: [
      ["Klocki hamulcowe przód", "186,00 zł netto"],
      ["Tarcze hamulcowe kpl.", "412,00 zł netto"],
      ["Robocizna 1,8 rbh", "216,00 zł netto"],
      ["Razem brutto", "1 001,22 zł"],
    ],
  },
  {
    id: "repair",
    label: "3. Naprawa i magazyn części",
    title: "Części schodzą z półki razem ze statusem naprawy",
    points: [
      "Rezerwacja części pod zlecenie blokuje stan, zanim mechanik zejdzie do magazynu.",
      "Rozchód zapisuje się przy zamknięciu prac — bez ręcznego odejmowania w Excelu.",
      "Alert niskiego stanu pokazuje, czego zabraknie przy kolejnej podobnej naprawie.",
    ],
    previewTitle: "Magazyn · rezerwacje ZN-1839",
    previewRows: [
      ["Klocki TRW GDB1550", "stan 4 · rez. 1"],
      ["Tarcze Zimmermann 280 mm", "stan 2 · rez. 1"],
      ["Płyn DOT-4 1 l", "stan 1 · poniżej minimum"],
      ["Status zlecenia", "W trakcie"],
    ],
  },
  {
    id: "invoice",
    label: "4. Wydanie i faktura inFakt",
    title: "Auto wraca do klienta, faktura wychodzi ze zlecenia",
    points: [
      "Status Gotowe oznacza, że pojazd czeka na odbiór, a nie że ktoś „już dzwonił”.",
      "Fakturę wystawiasz i sprawdzasz w inFakt bez przepisywania pozycji.",
      "Historia serwisowa zostaje przy kliencie i VIN — przy kolejnej wizycie widać, co było robione.",
    ],
    previewTitle: "Faktura inFakt · ZN-1831",
    previewRows: [
      ["Nabywca", "Flota Północ"],
      ["Pojazd", "Ford Transit · PO 77LM"],
      ["Kwota", "2 460,00 zł brutto"],
      ["Status", "Wystawiona i powiązana ze zleceniem"],
    ],
  },
];

export function Workflow() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="jak-to-dziala" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">Jak to działa</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Jedna naprawa, cztery kroki, zero przepisywania
          </h2>
          <p className="mt-3 text-slate-400">
            Przejdź przez obieg zlecenia tak, jak wygląda on w warsztacie: od protokołu
            przyjęcia do faktury.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-2" role="tablist" aria-label="Kroki naprawy">
            {steps.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`workflow-panel-${item.id}`}
                  id={`workflow-tab-${item.id}`}
                  className={`focus-ring rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    selected
                      ? "border-cyan/40 bg-cyan/10 text-white"
                      : "border-white/8 bg-panel text-slate-300 hover:border-white/16"
                  }`}
                  onClick={() => setActive(index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`workflow-panel-${step.id}`}
            aria-labelledby={`workflow-tab-${step.id}`}
            className="rounded-2xl border border-white/8 bg-panel p-5 sm:p-6"
          >
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              {step.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-white/8 bg-obsidian p-4">
              <p className="font-mono text-xs text-cyan">{step.previewTitle}</p>
              <dl className="mt-3 space-y-2 text-sm">
                {step.previewRows.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 border-b border-white/6 pb-2 last:border-0 last:pb-0">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right text-slate-200">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
