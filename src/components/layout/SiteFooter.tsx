import { Container } from "@/src/components/ui/Container";
import { socialLinks } from "@/src/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 py-8">
      <Container className="flex flex-col gap-4 text-sm text-black/56 md:flex-row md:items-center md:justify-between">
        <p>Digital production studio crafting thoughtful design, motion, and interactive work.</p>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-black">
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
