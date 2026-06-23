import { LazyHeroScene } from "@/src/components/scenes/LazyHeroScene";
import { Container } from "@/src/components/ui/Container";
import { heroCallouts, heroLines } from "@/src/data/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10">
      <Container className="grid min-h-[calc(100vh-4rem)] gap-14 pb-20 pt-16 lg:grid-cols-[minmax(0,1.2fr)_30rem] lg:items-end lg:pb-24">
        <div className="flex flex-col justify-between gap-16">
          <div className="space-y-8">
            <p className="eyebrow">Featured Studio</p>
            <h1 className="balance-text max-w-5xl text-5xl font-medium leading-[0.95] tracking-tight text-black sm:text-7xl lg:text-[7rem]">
              {heroLines[0]}
              <br />
              {heroLines[1]}
            </h1>
          </div>

          <div className="grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2">
            {heroCallouts.map((line) => (
              <div key={line} className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-black/35">
                  Statement
                </p>
                <p className="text-2xl font-medium tracking-tight text-black sm:text-3xl">
                  {line}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:pb-4">
          <LazyHeroScene />
          <div className="flex items-center justify-between border-t border-black/10 pt-4 text-sm text-black/50">
            <span>Immersive, tactile, editorial.</span>
            <a href="#work" className="transition hover:text-black">
              Featured Work
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
