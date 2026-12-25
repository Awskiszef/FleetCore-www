import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "FleetCore — system warsztatu i floty",
  description:
    "Zlecenia naprawcze, kosztorysy PDF, magazyn części, kalendarz wizyt i faktury inFakt w jednym systemie dla polskich warsztatów i flot.",
  applicationName: "FleetCore",
  keywords: [
    "FleetCore",
    "warsztat samochodowy",
    "zlecenia naprawcze",
    "kosztorys PDF",
    "magazyn części",
    "inFakt",
    "zarządzanie flotą",
  ],
  openGraph: {
    title: "FleetCore — system warsztatu i floty",
    description:
      "Przyjęcie pojazdu, kosztorys, części i faktura inFakt w jednym miejscu. Wdrożenie na własnym serwerze.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl-PL"
      className={`${manrope.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian text-ink">{children}</body>
    </html>
  );
}
