import { SiteFooter } from "@/src/components/layout/SiteFooter";
import { SiteHeader } from "@/src/components/layout/SiteHeader";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { Hero } from "@/src/components/sections/Hero";
import { Work } from "@/src/components/sections/Work";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
