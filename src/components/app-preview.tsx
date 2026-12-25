import Image from "next/image";

const orders = [
  {
    id: "ZN-1842",
    vehicle: "VW Golf VII · KR 4A21",
    customer: "Marek Zieliński",
    mechanic: "P. Nowak",
    status: "Nowe",
    tone: "bg-orange-500/15 text-orange-300",
  },
  {
    id: "ZN-1839",
    vehicle: "Toyota Corolla · WA 9182K",
    customer: "Auto-Trans Sp. z o.o.",
    mechanic: "A. Lis",
    status: "W trakcie",
    tone: "bg-indigo-500/15 text-indigo-300",
  },
  {
    id: "ZN-1836",
    vehicle: "Skoda Octavia · GD 2201P",
    customer: "Ewa Kamińska",
    mechanic: "M. Wójcik",
    status: "Oczekuje",
    tone: "bg-amber-500/15 text-amber-300",
  },
  {
    id: "ZN-1831",
    vehicle: "Ford Transit · PO 77LM",
    customer: "Flota Północ",
    mechanic: "P. Nowak",
    status: "Gotowe",
    tone: "bg-cyan-500/15 text-cyan-300",
  },
  {
    id: "ZN-1824",
    vehicle: "BMW 320d · KR 9CEK",
    customer: "Tomasz Baran",
    mechanic: "A. Lis",
    status: "Zakończone",
    tone: "bg-emerald-500/15 text-emerald-300",
  },
];

const navItems = ["Pulpit", "Zlecenia", "Kalendarz", "Magazyn", "Klienci", "Flota"];

export function AppPreview() {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-graphite shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2 border-b border-white/8 bg-obsidian/80 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[11px] text-slate-500">
            warsztat.local / zlecenia
          </span>
        </div>

        <div className="grid min-h-[28rem] grid-cols-1 md:grid-cols-[11.5rem_1fr]">
          <aside className="hidden border-r border-white/8 bg-obsidian/70 p-4 md:block">
            <Image
              src="/images/fleetcore-logo-dark.png"
              alt=""
              width={1064}
              height={226}
              className="mb-6 h-6 w-auto"
            />
            <ul className="space-y-1 text-sm">
              {navItems.map((item, index) => (
                <li
                  key={item}
                  className={`rounded-lg px-2.5 py-2 ${
                    index === 1 ? "bg-blue/15 text-cyan" : "text-slate-400"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div className="p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Zlecenia naprawcze</p>
                <h3 className="mt-1 text-lg font-semibold text-white">Dzisiejsza kolejka warsztatu</h3>
              </div>
              <div className="rounded-lg border border-white/10 bg-panel px-3 py-1.5 font-mono text-xs text-slate-400">
                ⌘K szukaj VIN, tablicy, klienta
              </div>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Aktywne", "12"],
                ["W warsztacie", "7"],
                ["Alerty magazynu", "3"],
                ["Wizyty dziś", "5"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/8 bg-panel px-3 py-2.5">
                  <p className="text-[11px] text-slate-500">{label}</p>
                  <p className="mt-1 text-xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/8">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-panel text-[11px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5 font-medium">Zlecenie</th>
                    <th className="px-3 py-2.5 font-medium">Pojazd</th>
                    <th className="hidden px-3 py-2.5 font-medium lg:table-cell">Klient</th>
                    <th className="hidden px-3 py-2.5 font-medium xl:table-cell">Mechanik</th>
                    <th className="px-3 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t border-white/6">
                      <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs text-cyan">{order.id}</td>
                      <td className="px-3 py-2.5 text-slate-200">{order.vehicle}</td>
                      <td className="hidden px-3 py-2.5 text-slate-400 lg:table-cell">{order.customer}</td>
                      <td className="hidden px-3 py-2.5 text-slate-400 xl:table-cell">{order.mechanic}</td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <span className={`rounded-full px-2 py-0.5 text-xs ${order.tone}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 ml-auto mr-0 w-full max-w-[18rem] rounded-xl border border-slate-200 bg-[#f7f8fb] p-3 shadow-2xl sm:mr-2">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Image
            src="/images/fleetcore-logo-light.png"
            alt="FleetCore"
            width={1064}
            height={226}
            className="h-5 w-auto"
          />
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-700">
            PDF
          </span>
        </div>
        <p className="text-xs font-semibold text-slate-800">Kosztorys naprawy ZN-1839</p>
        <p className="mt-1 text-[11px] leading-4 text-slate-500">
          Toyota Corolla · klocki, tarcze, robocizna · 1 248,00 zł brutto
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-2/3 rounded-full bg-sky-500" />
        </div>
      </div>
    </div>
  );
}
