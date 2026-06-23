import { Container } from "@/src/components/ui/Container";
import { contactOptions, philosophy } from "@/src/data/site";

export function Contact() {
  return (
    <section id="contact" className="border-t border-black/10 py-24 sm:py-28">
      <Container className="space-y-16">
        <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr]">
          <p className="eyebrow">Philosophy</p>

          <div className="space-y-8">
            <h2 className="balance-text max-w-4xl text-3xl font-medium leading-tight tracking-tight text-black sm:text-5xl">
              {philosophy.title}
            </h2>
            <div className="grid gap-6 lg:grid-cols-2">
              {philosophy.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-black/60">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 border-y border-black/10 py-12">
          {philosophy.closingLines.map((line) => (
            <p
              key={line}
              className="balance-text text-4xl font-medium leading-none tracking-tight text-black sm:text-6xl lg:text-[5.5rem]"
            >
              {line}
            </p>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_24rem]">
          <div className="space-y-4">
            <p className="eyebrow">Contact</p>
            <h3 className="max-w-2xl text-2xl font-medium tracking-tight text-black sm:text-4xl">
              Ready to start a premium interactive experience.
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactOptions.map((option) => (
              <a
                key={option.label}
                href={option.href}
                className="rounded-[1.5rem] border border-black/10 bg-white/60 p-5 transition hover:bg-white"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-black/38">{option.label}</p>
                <p className="mt-3 text-lg font-medium text-black">{option.value}</p>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
