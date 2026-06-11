import React from "react";
import { Shield, CreditCard, Sparkles, ArrowRight } from "lucide-react";
import { useApp, goldGrad, goldText, glass, display } from "../ui";

export default function Landing({ onChoose }) {
  const { T } = useApp();
  const opts = [
    { id: "admin", icon: Shield, title: "Admin Panel", desc: "Hisobot, ombor, mahsulot, qarz va sozlamalar", role: "Administrator uchun", gold: false },
    { id: "kassa", icon: CreditCard, title: "Kassa", desc: "Tezkor savdo — to'liq ekran kassa rejimi", role: "Kassir uchun", gold: true },
  ];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden" style={{ background: T.bg }}>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 rounded-full" style={{ width: 700, height: 500, background: `radial-gradient(circle, ${T.glow1}, transparent 70%)` }} />
      <div className="flex items-center gap-3 mb-10 relative"><div className="rounded-2xl flex items-center justify-center" style={{ width: 52, height: 52, background: goldGrad(T), boxShadow: "0 8px 28px rgba(201,162,75,.4)" }}><Sparkles size={26} color="#0A0A0C" /></div><div><div className="text-3xl tracking-wide" style={{ ...display, color: T.text }}>AROMÉ</div><div className="text-[11px] tracking-[0.3em] uppercase" style={{ color: T.faint }}>Parfumery System</div></div></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl relative">
        {opts.map((o) => { const Icon = o.icon; return (
          <button key={o.id} onClick={() => onChoose(o.id)} className="text-left group rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1" style={{ ...glass(T), ...(o.gold ? { background: `linear-gradient(160deg, ${T.glow1}, transparent)`, border: `1px solid ${T.gold2}66` } : {}) }}>
            <div className="rounded-xl flex items-center justify-center mb-5" style={{ width: 56, height: 56, background: o.gold ? goldGrad(T) : "rgba(255,255,255,.05)" }}><Icon size={26} color={o.gold ? "#0A0A0C" : T.gold1} /></div>
            <div className="text-xl font-semibold mb-1" style={o.gold ? goldText(T) : { color: T.text }}>{o.title}</div>
            <div className="text-sm mb-4" style={{ color: T.muted }}>{o.desc}</div>
            <div className="flex items-center justify-between"><span className="text-xs" style={{ color: T.faint }}>{o.role}</span><ArrowRight size={18} color={T.gold1} className="transition-transform group-hover:translate-x-1" /></div>
          </button>
        ); })}
      </div>
      <div className="mt-10 text-xs" style={{ color: T.faint }}>Premium Parfumeriya POS & Ombor Boshqaruv Tizimi · v1.0</div>
    </div>
  );
}
