import { Container } from "@/src/components/ui/Container";
import { capabilities, experiencePoints, studioIntro } from "@/src/data/site";

export function About() {
  return (
    <section id="about" className="border-t border-black/10 py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="space-y-4">
          <p className="eyebrow">{studioIntro.eyebrow}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm text-black/56 transition hover:text-black"
          >
            About us
            <span aria-hidden="true">+</span>
          </a>
        </div>

        <div className="space-y-8">
          <h2 className="balance-text max-w-4xl text-3xl font-medium leading-tight tracking-tight text-black sm:text-5xl">
            {studioIntro.title}
          </h2>
          <p className="max-w-3xl text-lg leading-8 text-black/62">
            {studioIntro.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {capabilities.map((item) => (
              <span
                key={item}
                className="rounded-full border border-black/10 bg-white/50 px-4 py-2 text-sm text-black/70"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>

      <Container className="mt-16 grid gap-4 border-t border-black/10 pt-10 md:grid-cols-3">
        {experiencePoints.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.75rem] bg-white/45 p-6"
          >
            <h3 className="text-xl font-medium tracking-tight text-black">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-black/58">
              {item.description}
            </p>
          </article>
        ))}
      </Container>
    </section>
  );
}
