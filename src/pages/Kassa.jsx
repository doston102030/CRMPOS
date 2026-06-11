import React, { useState } from "react";
import {
  Search, Barcode, Plus, Minus, Trash2, ShoppingCart, Banknote, CreditCard, Wallet, Check, Printer,
} from "lucide-react";
import { Card, Row, Modal, useApp, goldGrad, goldText, glass } from "../ui";
import { playBeep, printReceipt } from "../utils";

export default function Kassa() {
  const { T, fmt, products, categories, adjustStock, settings } = useApp();
  const CATS = ["Barchasi", ...categories];
  const [cat, setCat] = useState("Barchasi");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState([]);
  const [pay, setPay] = useState("naqd");
  const [disc, setDisc] = useState(0);
  const [done, setDone] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [scanCode, setScanCode] = useState("");
  const [scanMsg, setScanMsg] = useState("");

  const list = products.filter((p) => (cat === "Barchasi" || p.cat === cat) && (p.name + p.brand).toLowerCase().includes(q.toLowerCase()));

  const add = (p) => {
    if (p.stock === 0) return;
    if (settings.sound) playBeep();
    setCart((c) => {
      const f = c.find((x) => x.id === p.id);
      return f ? c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }];
    });
  };
  const setQty = (id, d) => setCart((c) => c.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  const sub = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const discAmt = Math.round(sub * disc / 100);
  const total = sub - discAmt;

  const checkout = () => {
    if (!cart.length) return;
    cart.forEach((x) => {
      adjustStock(x.id, -x.qty, { type: "out", product: x.name, qty: x.qty, who: "Kassir", t: "Hozir", note: "Sotuv" });
    });
    if (settings.receipt) printReceipt({ shop: settings, items: cart, sub, discAmt, disc, total, pay, fmt });
    setDone(true);
    setTimeout(() => { setDone(false); setCart([]); setDisc(0); }, 1400);
  };

  const printCart = () => {
    if (!cart.length) return;
    printReceipt({ shop: settings, items: cart, sub, discAmt, disc, total, pay, fmt });
  };

  const scan = () => {
    const code = scanCode.trim();
    if (!code) return;
    const found = products.find((p) => p.barcode === code);
    if (!found) { setScanMsg("Bunday barkod topilmadi"); return; }
    if (found.stock === 0) { setScanMsg(`${found.name} omborda yo'q`); return; }
    add(found);
    setScanMsg(`${found.name} savatga qo'shildi ✓`);
    setScanCode("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 h-full">
      <div className="flex flex-col min-h-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2 rounded-xl px-3.5 h-12 flex-1" style={glass(T)}><Search size={18} color={T.muted} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Atir nomi yoki brendni qidiring..." className="bg-transparent outline-none text-sm w-full" style={{ color: T.text }} /></div>
          <button onClick={() => { setScanOpen(true); setScanMsg(""); setScanCode(""); }} className="rounded-xl h-12 px-4 flex items-center gap-2 text-sm transition-colors" style={{ ...glass(T), color: T.muted }}><Barcode size={18} /> <span className="hidden sm:inline">Skaner</span></button>
        </div>
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">{CATS.map((c) => <button key={c} onClick={() => setCat(c)} className="px-4 h-9 rounded-xl text-sm whitespace-nowrap transition-all shrink-0" style={cat === c ? { background: goldGrad(T), color: "#0A0A0C", fontWeight: 600 } : { ...glass(T), color: T.muted }}>{c}</button>)}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 overflow-y-auto pr-1 content-start">
          {list.map((p) => (
            <button key={p.id} onClick={() => add(p)} disabled={p.stock === 0} className="text-left rounded-2xl p-3 transition-all duration-200 active:scale-[0.97]" style={{ ...glass(T), opacity: p.stock === 0 ? 0.45 : 1, cursor: p.stock === 0 ? "not-allowed" : "pointer" }}
              onMouseEnter={(e) => { if (p.stock) { e.currentTarget.style.borderColor = T.gold2; e.currentTarget.style.transform = "translateY(-2px)"; } }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "none"; }}>
              <div className="mb-2"><div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 56, height: 56, background: `linear-gradient(160deg, hsl(${p.hue} 45% 22%), hsl(${p.hue} 55% 12%))`, border: `1px solid ${T.border}` }}><div style={{ width: 56 * 0.34, height: 56 * 0.52, borderRadius: 4, background: `linear-gradient(180deg, hsl(${p.hue} 60% 60% / .9), hsl(${p.hue} 60% 40% / .7))`, boxShadow: `0 2px 8px hsl(${p.hue} 60% 30% / .5)`, borderTop: `3px solid ${T.gold2}` }} /></div></div>
              <div className="text-[11px]" style={{ color: T.gold1 }}>{p.brand}</div>
              <div className="text-sm font-medium leading-tight truncate" style={{ color: T.text }}>{p.name}</div>
              <div className="text-[11px] mb-2" style={{ color: T.faint }}>{p.size}</div>
              <div className="flex items-center justify-between"><span className="text-sm font-semibold" style={goldText(T)}>{(p.price / 1000).toLocaleString()}k</span><span className="text-[10px]" style={{ color: p.stock <= 5 ? T.red : T.muted }}>{p.stock} dona</span></div>
            </button>
          ))}
          {list.length === 0 && <div className="col-span-full text-center py-10 text-sm" style={{ color: T.faint }}>Mahsulot topilmadi</div>}
        </div>
      </div>
      <Card className="flex flex-col min-h-0" style={{ background: T.bg2 }}>
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2"><ShoppingCart size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Savat</span><span className="text-xs px-2 py-0.5 rounded-full" style={{ ...glass(T), color: T.muted }}>{cart.length}</span></div>
          {cart.length > 0 && <button onClick={() => setCart([])} className="text-xs flex items-center gap-1" style={{ color: T.red }}><Trash2 size={13} /> Tozalash</button>}
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12"><div className="rounded-2xl flex items-center justify-center mb-3" style={{ width: 56, height: 56, ...glass(T) }}><ShoppingCart size={24} color={T.faint} /></div><div className="text-sm font-medium" style={{ color: T.muted }}>Savat bo'sh</div><div className="text-xs mt-1" style={{ color: T.faint }}>Sotuvni boshlash uchun mahsulot tanlang</div></div>
          ) : cart.map((x) => (
            <div key={x.id} className="flex items-center gap-3 rounded-xl p-2.5" style={glass(T)}>
              <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 40, height: 40, background: `linear-gradient(160deg, hsl(${x.hue} 45% 22%), hsl(${x.hue} 55% 12%))`, border: `1px solid ${T.border}` }}><div style={{ width: 40 * 0.34, height: 40 * 0.52, borderRadius: 4, background: `linear-gradient(180deg, hsl(${x.hue} 60% 60% / .9), hsl(${x.hue} 60% 40% / .7))`, boxShadow: `0 2px 8px hsl(${x.hue} 60% 30% / .5)`, borderTop: `3px solid ${T.gold2}` }} /></div>
              <div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: T.text }}>{x.name}</div><div className="text-xs" style={{ color: T.muted }}>{fmt(x.price)}</div></div>
              <div className="flex items-center gap-1.5"><button onClick={() => setQty(x.id, -1)} className="rounded-lg w-7 h-7 flex items-center justify-center" style={{ ...glass(T), color: T.text }}><Minus size={13} /></button><span className="text-sm w-5 text-center" style={{ color: T.text }}>{x.qty}</span><button onClick={() => setQty(x.id, 1)} className="rounded-lg w-7 h-7 flex items-center justify-center" style={{ ...glass(T), color: T.text }}><Plus size={13} /></button></div>
            </div>
          ))}
        </div>
        <div className="p-4 space-y-3" style={{ borderTop: `1px solid ${T.border}` }}>
          <div className="flex items-center gap-2"><span className="text-xs" style={{ color: T.muted }}>Chegirma:</span>{[0, 5, 10, 15].map((d) => <button key={d} onClick={() => setDisc(d)} className="text-xs px-2.5 py-1 rounded-lg transition-all" style={disc === d ? { background: goldGrad(T), color: "#0A0A0C", fontWeight: 600 } : { ...glass(T), color: T.muted }}>{d}%</button>)}</div>
          <div className="grid grid-cols-3 gap-2">{[["naqd", "Naqd", Banknote], ["karta", "Karta", CreditCard], ["aralash", "Aralash", Wallet]].map(([k, l, Ic]) => <button key={k} onClick={() => setPay(k)} className="flex flex-col items-center gap-1 py-2.5 rounded-xl transition-all" style={pay === k ? { background: "rgba(201,162,75,.12)", border: `1px solid ${T.gold2}`, color: T.gold1 } : { ...glass(T), color: T.muted }}><Ic size={17} /><span className="text-[11px]">{l}</span></button>)}</div>
          <div className="space-y-1.5 pt-1"><Row l="Oraliq summa" v={fmt(sub)} />{disc > 0 && <Row l={`Chegirma (${disc}%)`} v={"−" + fmt(discAmt)} color={T.green} />}<div className="flex justify-between items-center pt-2" style={{ borderTop: `1px solid ${T.border}` }}><span className="text-sm" style={{ color: T.muted }}>Jami</span><span className="text-2xl font-bold" style={goldText(T)}>{fmt(total)}</span></div></div>
          <div className="flex gap-2">
            <button disabled={!cart.length} onClick={checkout} className="flex-1 h-12 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]" style={done ? { background: T.green, color: "#04130C" } : { background: cart.length ? goldGrad(T) : "rgba(255,255,255,.06)", color: cart.length ? "#0A0A0C" : T.faint, boxShadow: cart.length ? "0 8px 24px rgba(201,162,75,.3)" : "none" }}>{done ? <><Check size={20} /> Yakunlandi</> : <>Savdoni yakunlash</>}</button>
            <button onClick={printCart} disabled={!cart.length} className="h-12 w-12 rounded-xl flex items-center justify-center transition-opacity" style={{ ...glass(T), color: T.text, opacity: cart.length ? 1 : 0.4, cursor: cart.length ? "pointer" : "not-allowed" }} title="Chekni chop etish"><Printer size={18} /></button>
          </div>
        </div>
      </Card>

      <Modal open={scanOpen} onClose={() => setScanOpen(false)} title="Barkod skaner" width={380}>
        <div className="space-y-3">
          <div className="text-sm" style={{ color: T.muted }}>Mahsulot barkodini kiriting yoki skanerdan o'qiting.</div>
          <div className="flex items-center gap-2 rounded-xl px-3.5 h-12" style={glass(T)}>
            <Barcode size={18} color={T.muted} />
            <input autoFocus value={scanCode} onChange={(e) => setScanCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") scan(); }} placeholder="478001" className="bg-transparent outline-none text-sm w-full font-mono" style={{ color: T.text }} />
          </div>
          {scanMsg && <div className="text-xs" style={{ color: scanMsg.includes("✓") ? T.green : T.red }}>{scanMsg}</div>}
          <button onClick={scan} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={17} /> Savatga qo'shish</button>
        </div>
      </Modal>
    </div>
  );
}
