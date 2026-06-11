import React from "react";
import { Sparkles, Clock, ArrowLeft } from "lucide-react";
import { useApp, goldGrad, glass, display } from "../ui";
import Kassa from "../pages/Kassa";

export default function KassaScreen({ onExit }) {
  const { T } = useApp();
  return (
    <div className="h-screen w-full flex flex-col overflow-hidden" style={{ background: T.bg, color: T.text }}>
      <div className="pointer-events-none fixed -top-40 -left-40 rounded-full" style={{ width: 500, height: 500, background: `radial-gradient(circle, ${T.glow1}, transparent 70%)` }} />
      <header className="h-16 shrink-0 flex items-center justify-between px-6 z-10" style={{ borderBottom: `1px solid ${T.border}`, background: T.mode === "dark" ? "rgba(10,10,12,.6)" : "rgba(255,255,255,.6)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center gap-3"><div className="rounded-xl flex items-center justify-center" style={{ width: 36, height: 36, background: goldGrad(T) }}><Sparkles size={18} color="#0A0A0C" /></div><div><div className="text-lg leading-none" style={display}>AROMÉ — Kassa</div><div className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: T.faint }}>Kassir: Aziza N.</div></div></div>
        <div className="flex items-center gap-3"><div className="hidden sm:flex items-center gap-2 rounded-xl px-3 h-10 text-sm" style={{ ...glass(T), color: T.muted }}><Clock size={15} /> Smena: 09:00 – 21:00</div><button onClick={onExit} className="flex items-center gap-2 rounded-xl px-4 h-10 text-sm" style={{ ...glass(T), color: T.text }}><ArrowLeft size={16} /> Chiqish</button></div>
      </header>
      <main className="flex-1 overflow-hidden p-5"><Kassa /></main>
    </div>
  );
}
