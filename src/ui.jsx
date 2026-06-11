import React, { useEffect, useRef, useState } from "react";
import { TrendingUp, TrendingDown, Crown, X, Check, AlertTriangle, ChevronDown } from "lucide-react";
import { goldGrad, goldText, glass, display } from "./theme";
import { useApp, LOW_STOCK_THRESHOLD } from "./store";

/* ===================== BASICS ===================== */
export function Bottle({ hue, size = 44 }) {
  const { T } = useApp();
  return (
    <div className="rounded-xl flex items-center justify-center shrink-0"
      style={{ width: size, height: size, background: `linear-gradient(160deg, hsl(${hue} 45% 22%), hsl(${hue} 55% 12%))`, border: `1px solid ${T.border}` }}>
      <div style={{ width: size * 0.34, height: size * 0.52, borderRadius: 4, background: `linear-gradient(180deg, hsl(${hue} 60% 60% / .9), hsl(${hue} 60% 40% / .7))`, boxShadow: `0 2px 8px hsl(${hue} 60% 30% / .5)`, borderTop: `3px solid ${T.gold2}` }} />
    </div>
  );
}

export function Card({ children, className = "", style = {}, hover = false }) {
  const { T } = useApp();
  return (
    <div className={`rounded-2xl ${hover ? "transition-all duration-300" : ""} ${className}`} style={{ ...glass(T), ...style }}
      onMouseEnter={hover ? (e) => (e.currentTarget.style.borderColor = T.borderStrong) : undefined}
      onMouseLeave={hover ? (e) => (e.currentTarget.style.borderColor = T.border) : undefined}>
      {children}
    </div>
  );
}

export function StatCard({ label, value, delta, up, icon: Icon, accent }) {
  const { T } = useApp();
  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between">
        <div className="rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: `${accent}18` }}><Icon size={20} color={accent} /></div>
        {delta != null && <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg" style={{ color: up ? T.green : T.red, background: up ? `${T.green}14` : `${T.red}14` }}>{up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{delta}</span>}
      </div>
      <div className="mt-4 text-2xl font-semibold" style={{ color: T.text }}>{value}</div>
      <div className="text-sm mt-1" style={{ color: T.muted }}>{label}</div>
    </Card>
  );
}

export function VipBadge({ tier }) {
  const { T } = useApp();
  const map = { Platinum: ["#E5E4E2", "#9AA0AA"], Gold: [T.gold1, T.gold2], Silver: ["#C0C0C8", "#8A8A93"] };
  const [a, b] = map[tier] || map.Silver;
  return <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: `linear-gradient(135deg,${a}22,${b}11)`, border: `1px solid ${a}44`, color: a }}><Crown size={11} /> {tier}</span>;
}

export function StatusBadge({ stock }) {
  const { T } = useApp();
  const s = stock === 0 ? ["Tugagan", T.red] : stock <= LOW_STOCK_THRESHOLD ? ["Kam qolgan", T.gold1] : ["Sotuvda", T.green];
  return <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: `${s[1]}18`, color: s[1] }}><span style={{ width: 6, height: 6, borderRadius: 99, background: s[1] }} /> {s[0]}</span>;
}

export function Toggle({ on, onClick }) {
  const { T } = useApp();
  return <button onClick={onClick} className="rounded-full p-0.5 transition-all duration-300 shrink-0" style={{ width: 44, height: 25, background: on ? goldGrad(T) : "rgba(255,255,255,.12)" }}><span className="block rounded-full transition-all duration-300" style={{ width: 21, height: 21, background: "#fff", transform: on ? "translateX(19px)" : "translateX(0)" }} /></button>;
}

export function Field({ label, value, onChange, mono, placeholder, type = "text" }) {
  const { T } = useApp();
  return (
    <label className="block">
      <span className="text-xs" style={{ color: T.muted }}>{label}</span>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} className="mt-1.5 w-full rounded-xl px-3.5 h-11 text-sm outline-none transition-all" style={{ ...glass(T), color: T.text, fontFamily: mono ? "monospace" : "inherit" }} onFocus={(e) => (e.target.style.borderColor = T.gold2)} onBlur={(e) => (e.target.style.borderColor = T.border)} />
    </label>
  );
}

export function Select({ label, value, onChange, options }) {
  const { T } = useApp();
  return (
    <label className="block">
      <span className="text-xs" style={{ color: T.muted }}>{label}</span>
      <div className="relative mt-1.5">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl px-3 h-11 text-sm outline-none appearance-none" style={{ ...glass(T), color: T.text }}>
          {options.map((o) => <option key={o} value={o} style={{ background: T.surfaceSolid, color: T.text }}>{o}</option>)}
        </select>
        <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" color={T.muted} />
      </div>
    </label>
  );
}

export function Row({ l, v, color }) {
  const { T } = useApp();
  return <div className="flex justify-between text-sm"><span style={{ color: T.muted }}>{l}</span><span style={{ color: color || T.text }}>{v}</span></div>;
}

export function PageHeader({ title, sub, action }) {
  const { T } = useApp();
  return <div className="flex items-end justify-between mb-5 flex-wrap gap-3"><div><div className="text-sm" style={{ color: T.muted }}>{sub}</div><div className="text-2xl" style={{ ...display, color: T.text }}>{title}</div></div>{action}</div>;
}

export { goldGrad, goldText, glass, display };
export { useApp };

/* ===================== MODAL ===================== */
export function Modal({ open, onClose, title, children, width = 440 }) {
  const { T } = useApp();
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: T.overlay }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="rounded-2xl w-full p-5 animate-[fadeIn_.15s_ease]" style={{ ...glass(T), background: T.surfaceSolid, maxWidth: width, maxHeight: "90vh", overflowY: "auto" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-semibold" style={{ color: T.text }}>{title}</div>
          <button onClick={onClose} className="rounded-lg w-8 h-8 flex items-center justify-center transition-colors" style={{ color: T.muted }} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.06)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}><X size={17} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ===================== DROPDOWN MENU ===================== */
export function Menu({ trigger, items, align = "right" }) {
  const { T } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  return (
    <div className="relative inline-block" ref={ref}>
      <span onClick={() => setOpen((v) => !v)}>{trigger}</span>
      {open && (
        <div className="absolute z-40 mt-1.5 rounded-xl py-1.5 min-w-[170px] shadow-2xl" style={{ ...glass(T), background: T.surfaceSolid, [align]: 0 }}>
          {items.map((it, i) => (
            <button key={i} onClick={() => { setOpen(false); it.onClick(); }} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-left transition-colors" style={{ color: it.danger ? T.red : T.text }} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.05)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
              {it.icon && <it.icon size={15} />}{it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===================== TOAST ===================== */
export function ToastHost() {
  const { toast, T } = useApp();
  if (!toast) return null;
  const ok = toast.kind !== "error";
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm shadow-2xl animate-[fadeIn_.15s_ease]" style={{ ...glass(T), background: T.surfaceSolid, color: T.text }}>
      {ok ? <Check size={16} color={T.green} /> : <AlertTriangle size={16} color={T.red} />}
      {toast.msg}
    </div>
  );
}
