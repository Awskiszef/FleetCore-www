import { FaqContact } from "@/components/faq-contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Security } from "@/components/security";
import { Workflow } from "@/components/workflow";

export default function Home() {
  return (
    <>
      <a
        href="#funkcje"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-blue focus:px-3 focus:py-2 focus:text-obsidian"
      >
        Przejdź do treści
      </a>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <Security />
        <FaqContact />
      </main>
      <Footer />
    </>
  );
}
