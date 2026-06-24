import { Container } from "@/src/components/ui/Container";
import { socialLinks } from "@/src/data/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black pt-32 pb-16 text-white selection:bg-white selection:text-black">
      {/* 背景装饰：类似 Lusion 的暗微光晕效果，提升空间深邃感 */}
      <div className="absolute top-0 left-1/4 -z-10 h-[400px] w-[600px] rounded-full bg-blue-500/5 blur-[120px]" />
      <div className="absolute right-1/4 bottom-0 -z-10 h-[300px] w-[500px] rounded-full bg-purple-500/5 blur-[100px]" />

      <Container>
        <div className="flex flex-col gap-24">
          {/* 上半部分：Lusion 标志性的巨型巨幕标语与 CTA 动作 */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                Get in touch
              </p>
              <h2 className="text-4xl font-light leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
                Have a big idea? <br />
                <span className="font-serif italic text-white/80">
                  Let&apos;s build
                </span>{" "}
                something
                <span className="font-normal"> remarkable.</span>
              </h2>
            </div>

            {/* 右侧：超大互动感按钮 (Lusion 极其注重这种吸引点击的巨大区块) */}
            <div className="flex lg:col-span-4 lg:justify-end lg:pt-16">
              <a
                href="mailto:hello@yourdomain.com"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/20 px-8 py-8 transition-all duration-500 hover:border-white hover:bg-white"
              >
                <span className="relative z-10 text-sm font-medium tracking-wider text-white transition-colors duration-500 group-hover:text-black">
                  LET&apos;S TALK →
                </span>
                {/* 悬停时的沙漏/圆形放大填充动效 */}
                <span className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-100" />
              </a>
            </div>
          </div>

          {/* 中间：三列式现代网格，展示系统理念、社交媒体和项目类型 */}
          <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-16 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/30">
                Capabilities
              </p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Creative Direction</li>
                <li>Digital Systems</li>
                <li>Interactive Experiences</li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/30">
                Connect
              </p>
              <div className="flex flex-col space-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="relative w-fit text-sm text-white/60 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/30">
                Studio
              </p>
              <p className="max-w-[240px] text-sm leading-relaxed text-white/50">
                Building products, designing systems, creating experiences
                worldwide.
              </p>
            </div>
          </div>

          {/* 下半部分：极简底栏（版权、致敬与致谢） */}
          <div className="flex flex-col gap-6 border-t border-white/5 pt-8 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p>© {new Date().getFullYear()} HEYLIAM. ALL RIGHTS RESERVED.</p>
            </div>
            <div className="flex items-center gap-1">
              <span>Crafted with</span>
              <span className="mx-1 text-white/60 font-mono">Next.js</span>
              <span>•</span>
              <span className="mx-1 text-white/60 font-mono">Three.js</span>
              <span>•</span>
              <span className="mx-1 text-white/60 font-mono">GSAP</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
