import Link from "next/link";

export function SiteHeader() {
  return (
    // 关键修正：彻底变成 bg-transparent (完全透明)，去掉 backdrop-blur (无模糊)
    // 这样当文字向上滑时，就会极其自然地从 Logo 和 按钮之间的“虚无空间”穿行而过，直达视口最顶端
    <header className="sticky top-0 z-50 w-full bg-transparent text-black pointer-events-none">
      {/* 
        这里加了一个 pointer-events-none，是为了防止透明的 header 阻挡用户鼠标去点击后面的 3D 场景。
        内部的按钮和 Logo 我们会单独加回 pointer-events-auto。
      */}
      <div className="grid w-full grid-cols-1 items-center px-4 py-6 sm:px-6 md:grid-cols-12 lg:px-12">
        {/* 左侧：Lusion (开启点击) */}
        <div className="md:col-span-3 pointer-events-auto">
          <Link
            href="/"
            className="text-[1.35rem] font-medium uppercase tracking-[0.05em] text-black transition-opacity hover:opacity-70"
          >
            Lusion
          </Link>
        </div>

        {/* 中间：这是完全透明且空心的 7 列空间。文字上滑时会在这里无障碍通过 */}
        <div className="hidden md:col-span-7 md:block" />

        {/* 右侧：控制组 (开启点击) */}
        <div className="flex items-center gap-3 md:col-span-2 md:justify-end pointer-events-auto">
          {/* 圆形减号按钮 */}
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[0.06] text-black transition-transform duration-300 hover:scale-105">
            <span className="h-[2px] w-3.5 bg-black" />
          </button>

          {/* LET'S TALK 按钮 */}
          <a
            href="#contact"
            className="rounded-full bg-[#222127] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-black"
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              Let&apos;s Talk
              <span className="h-1 w-1 rounded-full bg-white opacity-80" />
            </span>
          </a>

          {/* MENU 按钮 */}
          <button className="flex items-center justify-center gap-2 rounded-full bg-black/[0.06] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-black/[0.1]">
            Menu
            <span className="flex gap-0.5">
              <span className="h-1 w-1 rounded-full bg-black" />
              <span className="h-1 w-1 rounded-full bg-black" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
