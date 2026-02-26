"use client";

import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import PriceSummary from "@/components/PriceSummary";

// Dynamically import RoomPreview (heavy canvas, skip SSR)
const RoomPreview = dynamic(() => import("@/components/RoomPreview"), {
  ssr: false,
});

export default function BuilderPage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#FAFAF7]">
      {/* ── Top Nav ────────────────────────────────────────── */}
      <header className="flex-shrink-0 bg-white/80 backdrop-blur-sm border-b border-black/[0.06] z-30">
        <div className="h-14 px-4 flex items-center justify-between max-w-[1600px] mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-[#E07A3A]">monis</span>
              <span className="text-gray-900">.rent</span>
            </span>
            <span className="hidden sm:inline-block text-[0.65rem] text-gray-500 font-semibold px-2 py-0.5 bg-stone-100 rounded-full uppercase tracking-wider">
              Workspace Builder
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs text-gray-500 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
              Bali delivery available
            </span>
            <span>Free setup &amp; assembly</span>
            <span>Cancel anytime</span>
          </div>
        </div>
      </header>

      {/* ── Desktop layout (≥ lg): 3 columns ──────────────── */}
      <div
        className="hidden lg:grid flex-1 overflow-hidden"
        style={{ gridTemplateColumns: "272px 1fr 272px" }}
      >
        <div className="p-3 overflow-hidden">
          <Sidebar />
        </div>
        <div className="p-4 flex flex-col justify-center gap-2 overflow-hidden">
          <RoomPreview />
          <p className="text-center text-[0.6rem] text-gray-400 font-medium tracking-wide">
            Items snap to their real position on the desk · Pick from the left
            panel
          </p>
        </div>
        <div className="p-3 overflow-hidden">
          <PriceSummary />
        </div>
      </div>

      {/* ── Mobile / tablet layout (< lg): stacked ─────────── */}
      <div className="flex flex-col flex-1 overflow-y-auto gap-3 p-3 lg:hidden">
        <RoomPreview />
        <Sidebar />
        <PriceSummary />
        <div className="h-2" />
      </div>
    </div>
  );
}
