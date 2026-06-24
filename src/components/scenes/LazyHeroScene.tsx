"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/src/components/scenes/HeroScene"), {
  // 骨架屏加载状态（Skeleton Loading），纯黑背景确保不闪烁
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#050505]">
      {/* 极简呼吸圈 */}
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute h-full w-full animate-ping rounded-full bg-purple-500/20 opacity-75" />
        <div className="h-6 w-6 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm" />
      </div>
    </div>
  ),
  ssr: false,
});

export function LazyHeroScene() {
  return (
    // 移除白底、移除内部圆角和边框，将其彻底做成 100% 镂空的深邃黑舞台
    <div className="h-full w-full overflow-hidden bg-[#050505]">
      <HeroScene />
    </div>
  );
}
