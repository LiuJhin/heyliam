import { Container } from "@/src/components/ui/Container";
import { navigationItems } from "@/src/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f5f2ea]/90 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="text-sm font-semibold uppercase tracking-[0.32em] text-black"
        >
          Lusion
        </a>

        <nav className="hidden items-center gap-8 text-sm text-black/60 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-black/12 px-4 py-2 text-sm font-medium text-black transition hover:border-black/30 hover:bg-black/5"
        >
          Start a project
        </a>
      </Container>
    </header>
  );
}
