"use client";

import { LazyHeroScene } from "@/src/components/scenes/LazyHeroScene";
import { heroLines } from "@/src/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full bg-[#f4f2ec] text-black selection:bg-black selection:text-white"
    >
      {/* 标语行：采用与上方 Header 纵向绝对严丝合缝的 12 列网格 */}
      <div className="grid w-full grid-cols-1 pb-16 pt-2 px-4 sm:px-6 md:grid-cols-12 lg:px-12">
        {/* 关键对齐点：左侧空出 3 列（宽度和上方的 LUSION 标志完全一致） */}
        <div className="hidden md:col-span-3 md:block" />

        {/* 中间：占据 7 列。现在它的左边缘将与 Header 里的空白区起点（即 LOGO 结束的位置）垂直绝对对齐 */}
        <div className="col-span-12 md:col-span-7">
          <h1 className="max-w-4xl text-[7.5vw] font-normal leading-[1.15] tracking-tight text-black sm:text-4xl md:text-[2.4rem] lg:text-[2.65rem]">
            {heroLines
              ? heroLines[0]
              : "We help brands create digital experiences"}
          </h1>
        </div>

        <div className="hidden md:col-span-2 md:block" />
      </div>

      {/* 3D 舞台容器：贴合全局大边距 */}
      <div className="px-4 sm:px-6 lg:px-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2.5rem] bg-[#050505] shadow-[0_30px_70px_rgba(0,0,0,0.07)] md:aspect-[21/9]">
          <LazyHeroScene />
        </div>
      </div>

      {/* 底部加号网格刻度栏 */}
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative flex items-center justify-between py-6 text-[10px] font-bold uppercase tracking-[0.25em] text-black/40">
          <span className="text-base font-light select-none">+</span>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-6">
            <span className="text-base font-light opacity-60 hidden sm:inline">
              +
            </span>
            <span className="tracking-[0.3em] font-medium text-black/70">
              Scroll to explore
            </span>
            <span className="text-base font-light opacity-60 hidden sm:inline">
              +
            </span>
          </div>
          <span className="text-base font-light select-none">+</span>
        </div>
      </div>
    </section>
  );
}
