"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/src/components/scenes/HeroScene"), {
  loading: () => (
    <div className="flex h-full min-h-[26rem] items-center justify-center bg-white/60">
      <div className="h-24 w-24 rounded-full border border-black/10 bg-black/5" />
    </div>
  ),
  ssr: false,
});

export function LazyHeroScene() {
  return (
    <div className="h-full min-h-[26rem] overflow-hidden rounded-[2rem] border border-black/10 bg-white/60">
      <HeroScene />
    </div>
  );
}
