import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, ShoppingCart, Package, Tags, Warehouse, ArrowDownToLine,
  ArrowUpFromLine, Users, Gift, FileBarChart, LineChart as LineIcon, UserCog,
  Settings, Search, Bell, ChevronLeft, ChevronRight, Plus, Minus, Trash2,
  Printer, CreditCard, Banknote, Wallet, Check, TrendingUp, TrendingDown,
  Crown, Sparkles, Barcode, Filter, MoreHorizontal, Store, Truck, AlertTriangle,
  Shield, Clock, Receipt, Coins, Pencil, PackageX, FolderPlus, BookUser,
  ArrowRight, ArrowLeft, Phone, CheckCircle2,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

/* ===================== THEME ===================== */
const C = {
  bg: "#0A0A0C", bg2: "#0E0E11",
  surface: "rgba(255,255,255,0.035)", surfaceSolid: "#16161A",
  border: "rgba(255,255,255,0.08)", borderStrong: "rgba(255,255,255,0.14)",
  text: "#F4F2EE", muted: "#8A8A93", faint: "#5A5A62",
  gold1: "#E8CE8B", gold2: "#C9A24B",
  green: "#34D399", red: "#F87171", blue: "#7DA9F8",
};
const goldGrad = `linear-gradient(135deg, ${C.gold1} 0%, ${C.gold2} 100%)`;
const goldText = { background: goldGrad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };
const glass = { background: C.surface, border: `1px solid ${C.border}`, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" };
const display = { fontFamily: "'Playfair Display', Georgia, serif" };
const som = (n) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " so'm";

/* ===================== DATA ===================== */
const CATS = ["Barchasi", "Erkaklar", "Ayollar", "Uniseks", "Arab", "Lyuks"];
const PRODUCTS = [
  { id: 1, name: "Sauvage EDP", brand: "Dior", size: "100ml", cat: "Erkaklar", barcode: "478001", buy: 720000, price: 1150000, stock: 14, hue: 205 },
  { id: 2, name: "Bleu EDP", brand: "Chanel", size: "100ml", cat: "Erkaklar", barcode: "478002", buy: 980000, price: 1490000, stock: 7, hue: 220 },
  { id: 3, name: "Oud Wood", brand: "Tom Ford", size: "50ml", cat: "Uniseks", barcode: "478003", buy: 1450000, price: 2200000, stock: 3, hue: 28 },
  { id: 4, name: "Aventus", brand: "Creed", size: "100ml", cat: "Erkaklar", barcode: "478004", buy: 2100000, price: 3100000, stock: 5, hue: 8 },
  { id: 5, name: "Libre EDP", brand: "YSL", size: "90ml", cat: "Ayollar", barcode: "478005", buy: 760000, price: 1290000, stock: 11, hue: 280 },
  { id: 6, name: "Khamrah", brand: "Lattafa", size: "100ml", cat: "Arab", barcode: "478006", buy: 180000, price: 390000, stock: 22, hue: 36 },
  { id: 7, name: "Good Girl", brand: "Carolina H.", size: "80ml", cat: "Ayollar", barcode: "478007", buy: 690000, price: 1190000, stock: 9, hue: 330 },
  { id: 8, name: "Eros EDT", brand: "Versace", size: "100ml", cat: "Erkaklar", barcode: "478008", buy: 540000, price: 950000, stock: 0, hue: 150 },
  { id: 9, name: "Baccarat 540", brand: "MFK", size: "70ml", cat: "Lyuks", barcode: "478009", buy: 2400000, price: 3600000, stock: 2, hue: 45 },
  { id: 10, name: "Yara", brand: "Lattafa", size: "100ml", cat: "Ayollar", barcode: "478010", buy: 150000, price: 350000, stock: 31, hue: 300 },
  { id: 11, name: "Code Parfum", brand: "Armani", size: "75ml", cat: "Erkaklar", barcode: "478011", buy: 620000, price: 1090000, stock: 6, hue: 0 },
  { id: 12, name: "Asad", brand: "Lattafa", size: "100ml", cat: "Arab", barcode: "478012", buy: 170000, price: 370000, stock: 18, hue: 18 },
];
const SALES_TREND = [{ d: "Du", v: 4.2 }, { d: "Se", v: 5.8 }, { d: "Ch", v: 5.1 }, { d: "Pa", v: 7.4 }, { d: "Ju", v: 9.2 }, { d: "Sh", v: 12.6 }, { d: "Ya", v: 8.9 }];
const TOP_PERFUMES = [
  { name: "Sauvage EDP", brand: "Dior", sold: 42, hue: 205 }, { name: "Khamrah", brand: "Lattafa", sold: 38, hue: 36 },
  { name: "Bleu EDP", brand: "Chanel", sold: 29, hue: 220 }, { name: "Yara", brand: "Lattafa", sold: 27, hue: 300 },
  { name: "Aventus", brand: "Creed", sold: 21, hue: 8 },
];
const RECENT = [
  { id: "#10428", who: "Bekzod A.", items: 2, sum: 2640000, pay: "Karta", t: "2 daq oldin" },
  { id: "#10427", who: "Mehmon", items: 1, sum: 390000, pay: "Naqd", t: "18 daq oldin" },
  { id: "#10426", who: "Dilnoza K.", items: 3, sum: 3830000, pay: "Aralash", t: "41 daq oldin" },
  { id: "#10425", who: "Sardor T.", items: 1, sum: 1150000, pay: "Karta", t: "1 soat oldin" },
];
const CUSTOMERS = [
  { name: "Dilnoza Karimova", phone: "+998 90 123 45 67", spent: 18400000, bonus: 184000, vip: "Platinum" },
  { name: "Bekzod Aliyev", phone: "+998 91 234 56 78", spent: 9200000, bonus: 92000, vip: "Gold" },
  { name: "Sardor Tursunov", phone: "+998 93 345 67 89", spent: 4100000, bonus: 41000, vip: "Silver" },
  { name: "Madina Yusupova", phone: "+998 97 456 78 90", spent: 12700000, bonus: 127000, vip: "Gold" },
  { name: "Jasur Rahimov", phone: "+998 99 567 89 01", spent: 1850000, bonus: 18500, vip: "Silver" },
];
const SUPPLIERS = ["Lattafa Distribution", "Lux Parfum Import", "Dubai Aromas", "Euro Cosmetics"];
const STOCK_LOG = [
  { type: "in", product: "Khamrah", qty: 20, who: "Rustam B.", t: "10:24", note: "Kirim · Lattafa Distribution" },
  { type: "out", product: "Sauvage EDP", qty: 1, who: "Aziza N.", t: "10:02", note: "Sotuv #10428" },
  { type: "out", product: "Eros EDT", qty: 2, who: "Aziza N.", t: "09:50", note: "Sotuv #10427" },
  { type: "in", product: "Yara", qty: 15, who: "Rustam B.", t: "Kecha", note: "Kirim · Dubai Aromas" },
  { type: "out", product: "Oud Wood", qty: 1, who: "Doston", t: "Kecha", note: "Chiqim · Buzilgan" },
];
const INTAKE_INIT = [
  { id: "K-0042", supplier: "Lattafa Distribution", product: "Khamrah", qty: 20, buy: 180000, date: "Bugun 10:24" },
  { id: "K-0041", supplier: "Dubai Aromas", product: "Yara", qty: 15, buy: 150000, date: "Kecha 16:10" },
];
const WRITEOFF_INIT = [
  { id: "C-0019", reason: "Buzilgan", product: "Oud Wood", qty: 1, date: "Kecha 14:20" },
  { id: "C-0018", reason: "Qaytarilgan", product: "Bleu EDP", qty: 1, date: "Kecha 12:05" },
];
const USERS = [
  { name: "Doston", role: "Administrator", status: "Faol", last: "Hozir" },
  { name: "Aziza Nazarova", role: "Kassir", status: "Faol", last: "5 daq oldin" },
  { name: "Rustam Bekmurodov", role: "Omborchi", status: "Faol", last: "1 soat oldin" },
  { name: "Kamola Saidova", role: "Kassir", status: "Nofaol", last: "2 kun oldin" },
];
const VIP_DEFAULT = [{ tier: "Silver", from: 1000000, pct: 1 }, { tier: "Gold", from: 8000000, pct: 2 }, { tier: "Platinum", from: 15000000, pct: 3 }];
const DEBTORS_INIT = [
  { id: 1, name: "Akmal Yo'ldoshev", phone: "+998 90 111 22 33", amount: 1490000, due: "15-iyun", status: "active" },
  { id: 2, name: "Nilufar Sobirova", phone: "+998 93 222 33 44", amount: 390000, due: "8-iyun", status: "overdue" },
  { id: 3, name: "Sherzod Qodirov", phone: "+998 97 333 44 55", amount: 2200000, due: "20-iyun", status: "active" },
  { id: 4, name: "Gulnora Ahmedova", phone: "+998 91 444 55 66", amount: 850000, due: "5-iyun", status: "overdue" },
];

const NAV = [
  { id: "dashboard", label: "Boshqaruv paneli", icon: LayoutDashboard, hint: "Umumiy ko'rsatkichlar" },
  { id: "products", label: "Mahsulotlar", icon: Package, hint: "Atirlar ro'yxati" },
  { id: "categories", label: "Kategoriyalar", icon: Tags, hint: "Guruhlar" },
  { id: "warehouse", label: "Ombor", icon: Warehouse, hint: "Qoldiq va harakatlar" },
  { id: "kirim", label: "Kirim", icon: ArrowDownToLine, hint: "Mahsulot qabul qilish" },
  { id: "chiqim", label: "Chiqim", icon: ArrowUpFromLine, hint: "Hisobdan chiqarish" },
  { id: "customers", label: "Mijozlar", icon: Users, hint: "Mijozlar bazasi" },
  { id: "qarz", label: "Qarz daftarcha", icon: BookUser, hint: "Qarzdorlar va to'lovlar" },
  { id: "bonus", label: "Bonus tizimi", icon: Gift, hint: "VIP va bonuslar" },
  { id: "reports", label: "Hisobotlar", icon: FileBarChart, hint: "Savdo hisoboti" },
  { id: "analytics", label: "Analitika", icon: LineIcon, hint: "Grafiklar" },
  { id: "users", label: "Foydalanuvchilar", icon: UserCog, hint: "Xodimlar" },
  { id: "settings", label: "Sozlamalar", icon: Settings, hint: "Tizim sozlamalari" },
];

/* ===================== SHARED UI ===================== */
function Bottle({ hue, size = 44 }) {
  return (
    <div className="rounded-xl flex items-center justify-center shrink-0"
      style={{ width: size, height: size, background: `linear-gradient(160deg, hsl(${hue} 45% 22%), hsl(${hue} 55% 12%))`, border: `1px solid ${C.border}` }}>
      <div style={{ width: size * 0.34, height: size * 0.52, borderRadius: 4, background: `linear-gradient(180deg, hsl(${hue} 60% 60% / .9), hsl(${hue} 60% 40% / .7))`, boxShadow: `0 2px 8px hsl(${hue} 60% 30% / .5)`, borderTop: `3px solid ${C.gold2}` }} />
    </div>
  );
}
function Card({ children, className = "", style = {}, hover = false }) {
  return (
    <div className={`rounded-2xl ${hover ? "transition-all duration-300" : ""} ${className}`} style={{ ...glass, ...style }}
      onMouseEnter={hover ? (e) => (e.currentTarget.style.borderColor = C.borderStrong) : undefined}
      onMouseLeave={hover ? (e) => (e.currentTarget.style.borderColor = C.border) : undefined}>
      {children}
    </div>
  );
}
function StatCard({ label, value, delta, up, icon: Icon, accent }) {
  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between">
        <div className="rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: `${accent}18` }}><Icon size={20} color={accent} /></div>
        {delta != null && <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg" style={{ color: up ? C.green : C.red, background: up ? `${C.green}14` : `${C.red}14` }}>{up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{delta}</span>}
      </div>
      <div className="mt-4 text-2xl font-semibold" style={{ color: C.text }}>{value}</div>
      <div className="text-sm mt-1" style={{ color: C.muted }}>{label}</div>
    </Card>
  );
}
function VipBadge({ tier }) {
  const map = { Platinum: ["#E5E4E2", "#9AA0AA"], Gold: [C.gold1, C.gold2], Silver: ["#C0C0C8", "#8A8A93"] };
  const [a, b] = map[tier] || map.Silver;
  return <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: `linear-gradient(135deg,${a}22,${b}11)`, border: `1px solid ${a}44`, color: a }}><Crown size={11} /> {tier}</span>;
}
function StatusBadge({ stock }) {
  const s = stock === 0 ? ["Tugagan", C.red] : stock <= 5 ? ["Kam qolgan", C.gold1] : ["Sotuvda", C.green];
  return <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: `${s[1]}18`, color: s[1] }}><span style={{ width: 6, height: 6, borderRadius: 99, background: s[1] }} /> {s[0]}</span>;
}
function Toggle({ on, onClick }) {
  return <button onClick={onClick} className="rounded-full p-0.5 transition-all duration-300 shrink-0" style={{ width: 44, height: 25, background: on ? goldGrad : "rgba(255,255,255,.12)" }}><span className="block rounded-full transition-all duration-300" style={{ width: 21, height: 21, background: "#fff", transform: on ? "translateX(19px)" : "translateX(0)" }} /></button>;
}
function Field({ label, value, onChange, mono }) {
  return (
    <label className="block">
      <span className="text-xs" style={{ color: C.muted }}>{label}</span>
      <input value={value} onChange={(e) => onChange?.(e.target.value)} className="mt-1.5 w-full rounded-xl px-3.5 h-11 text-sm outline-none transition-all" style={{ ...glass, color: C.text, fontFamily: mono ? "monospace" : "inherit" }} onFocus={(e) => (e.target.style.borderColor = C.gold2)} onBlur={(e) => (e.target.style.borderColor = C.border)} />
    </label>
  );
}
function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-xs" style={{ color: C.muted }}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1.5 w-full rounded-xl px-3 h-11 text-sm outline-none appearance-none" style={{ ...glass, color: C.text }}>
        {options.map((o) => <option key={o} value={o} style={{ background: C.surfaceSolid }}>{o}</option>)}
      </select>
    </label>
  );
}
function Row({ l, v, color }) { return <div className="flex justify-between text-sm"><span style={{ color: C.muted }}>{l}</span><span style={{ color: color || C.text }}>{v}</span></div>; }
function PageHeader({ title, sub, action }) {
  return <div className="flex items-end justify-between mb-5 flex-wrap gap-3"><div><div className="text-sm" style={{ color: C.muted }}>{sub}</div><div className="text-2xl" style={{ ...display, color: C.text }}>{title}</div></div>{action}</div>;
}
const tip = { background: C.surfaceSolid, border: `1px solid ${C.border}`, borderRadius: 12, color: C.text };

/* ===================== DASHBOARD ===================== */
function Dashboard() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Bugungi savdo" value={som(8920000)} delta="+12.4%" up icon={ShoppingCart} accent={C.gold1} />
        <StatCard label="Oylik tushum" value={som(214600000)} delta="+8.1%" up icon={Wallet} accent={C.green} />
        <StatCard label="Sof foyda" value={som(72400000)} delta="+5.6%" up icon={TrendingUp} accent={C.blue} />
        <StatCard label="Kam qolgan" value="6 ta" delta="−2" up={false} icon={Package} accent={C.red} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4"><div><div className="text-sm" style={{ color: C.muted }}>Savdo trendi</div><div className="text-lg font-semibold" style={{ color: C.text }}>Shu hafta</div></div><span className="text-xs px-2.5 py-1 rounded-lg" style={{ ...glass, color: C.muted }}>mln so'm</span></div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}>
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.gold1} stopOpacity={0.5} /><stop offset="100%" stopColor={C.gold1} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} />
              <XAxis dataKey="d" stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tip} cursor={{ stroke: C.gold2, strokeWidth: 1 }} /><Area type="monotone" dataKey="v" stroke={C.gold1} strokeWidth={2.5} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <div className="text-lg font-semibold mb-4" style={{ color: C.text }}>TOP sotilgan atirlar</div>
          <div className="space-y-3">{TOP_PERFUMES.map((p, i) => <div key={i} className="flex items-center gap-3"><Bottle hue={p.hue} size={38} /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: C.text }}>{p.name}</div><div className="text-xs" style={{ color: C.muted }}>{p.brand}</div></div><div className="text-sm font-semibold" style={goldText}>{p.sold}×</div></div>)}</div>
        </Card>
      </div>
      <Card className="p-5">
        <div className="text-lg font-semibold mb-4" style={{ color: C.text }}>Oxirgi savdolar</div>
        <div className="space-y-1">{RECENT.map((r) => <div key={r.id} className="flex items-center gap-4 py-2.5 px-2 rounded-xl transition-colors hover:bg-white/5"><span className="text-sm font-mono w-20" style={{ color: C.muted }}>{r.id}</span><span className="text-sm flex-1" style={{ color: C.text }}>{r.who}</span><span className="text-xs hidden sm:block" style={{ color: C.faint }}>{r.items} mahsulot</span><span className="text-xs px-2 py-0.5 rounded-md" style={{ ...glass, color: C.muted }}>{r.pay}</span><span className="text-sm font-semibold w-32 text-right" style={{ color: C.text }}>{som(r.sum)}</span><span className="text-xs hidden md:block w-28 text-right" style={{ color: C.faint }}>{r.t}</span></div>)}</div>
      </Card>
    </div>
  );
}

/* ===================== KASSA (POS) ===================== */
function Kassa() {
  const [cat, setCat] = useState("Barchasi");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState([]);
  const [pay, setPay] = useState("naqd");
  const [disc, setDisc] = useState(0);
  const [done, setDone] = useState(false);
  const list = PRODUCTS.filter((p) => (cat === "Barchasi" || p.cat === cat) && (p.name + p.brand).toLowerCase().includes(q.toLowerCase()));
  const add = (p) => { if (p.stock === 0) return; setCart((c) => { const f = c.find((x) => x.id === p.id); return f ? c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }]; }); };
  const setQty = (id, d) => setCart((c) => c.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  const sub = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const discAmt = Math.round(sub * disc / 100);
  const total = sub - discAmt;
  const checkout = () => { if (!cart.length) return; setDone(true); setTimeout(() => { setDone(false); setCart([]); setDisc(0); }, 1400); };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 h-full">
      <div className="flex flex-col min-h-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2 rounded-xl px-3.5 h-12 flex-1" style={glass}><Search size={18} color={C.muted} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Atir nomi yoki brendni qidiring..." className="bg-transparent outline-none text-sm w-full" style={{ color: C.text }} /></div>
          <button className="rounded-xl h-12 px-4 flex items-center gap-2 text-sm" style={{ ...glass, color: C.muted }}><Barcode size={18} /> <span className="hidden sm:inline">Skaner</span></button>
        </div>
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">{CATS.map((c) => <button key={c} onClick={() => setCat(c)} className="px-4 h-9 rounded-xl text-sm whitespace-nowrap transition-all shrink-0" style={cat === c ? { background: goldGrad, color: "#0A0A0C", fontWeight: 600 } : { ...glass, color: C.muted }}>{c}</button>)}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 overflow-y-auto pr-1 content-start">
          {list.map((p) => (
            <button key={p.id} onClick={() => add(p)} disabled={p.stock === 0} className="text-left rounded-2xl p-3 transition-all duration-200 active:scale-[0.97]" style={{ ...glass, opacity: p.stock === 0 ? 0.45 : 1, cursor: p.stock === 0 ? "not-allowed" : "pointer" }}
              onMouseEnter={(e) => { if (p.stock) { e.currentTarget.style.borderColor = C.gold2; e.currentTarget.style.transform = "translateY(-2px)"; } }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}>
              <div className="mb-2"><Bottle hue={p.hue} size={56} /></div>
              <div className="text-[11px]" style={{ color: C.gold1 }}>{p.brand}</div>
              <div className="text-sm font-medium leading-tight truncate" style={{ color: C.text }}>{p.name}</div>
              <div className="text-[11px] mb-2" style={{ color: C.faint }}>{p.size}</div>
              <div className="flex items-center justify-between"><span className="text-sm font-semibold" style={goldText}>{(p.price / 1000).toLocaleString()}k</span><span className="text-[10px]" style={{ color: p.stock <= 5 ? C.red : C.muted }}>{p.stock} dona</span></div>
            </button>
          ))}
        </div>
      </div>
      <Card className="flex flex-col min-h-0" style={{ background: C.bg2 }}>
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2"><ShoppingCart size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Savat</span><span className="text-xs px-2 py-0.5 rounded-full" style={{ ...glass, color: C.muted }}>{cart.length}</span></div>
          {cart.length > 0 && <button onClick={() => setCart([])} className="text-xs flex items-center gap-1" style={{ color: C.red }}><Trash2 size={13} /> Tozalash</button>}
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12"><div className="rounded-2xl flex items-center justify-center mb-3" style={{ width: 56, height: 56, ...glass }}><ShoppingCart size={24} color={C.faint} /></div><div className="text-sm font-medium" style={{ color: C.muted }}>Savat bo'sh</div><div className="text-xs mt-1" style={{ color: C.faint }}>Sotuvni boshlash uchun mahsulot tanlang</div></div>
          ) : cart.map((x) => (
            <div key={x.id} className="flex items-center gap-3 rounded-xl p-2.5" style={glass}>
              <Bottle hue={x.hue} size={40} /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: C.text }}>{x.name}</div><div className="text-xs" style={{ color: C.muted }}>{som(x.price)}</div></div>
              <div className="flex items-center gap-1.5"><button onClick={() => setQty(x.id, -1)} className="rounded-lg w-7 h-7 flex items-center justify-center" style={{ ...glass, color: C.text }}><Minus size={13} /></button><span className="text-sm w-5 text-center" style={{ color: C.text }}>{x.qty}</span><button onClick={() => setQty(x.id, 1)} className="rounded-lg w-7 h-7 flex items-center justify-center" style={{ ...glass, color: C.text }}><Plus size={13} /></button></div>
            </div>
          ))}
        </div>
        <div className="p-4 space-y-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2"><span className="text-xs" style={{ color: C.muted }}>Chegirma:</span>{[0, 5, 10, 15].map((d) => <button key={d} onClick={() => setDisc(d)} className="text-xs px-2.5 py-1 rounded-lg transition-all" style={disc === d ? { background: goldGrad, color: "#0A0A0C", fontWeight: 600 } : { ...glass, color: C.muted }}>{d}%</button>)}</div>
          <div className="grid grid-cols-3 gap-2">{[["naqd", "Naqd", Banknote], ["karta", "Karta", CreditCard], ["aralash", "Aralash", Wallet]].map(([k, l, Ic]) => <button key={k} onClick={() => setPay(k)} className="flex flex-col items-center gap-1 py-2.5 rounded-xl transition-all" style={pay === k ? { background: "rgba(201,162,75,.12)", border: `1px solid ${C.gold2}`, color: C.gold1 } : { ...glass, color: C.muted }}><Ic size={17} /><span className="text-[11px]">{l}</span></button>)}</div>
          <div className="space-y-1.5 pt-1"><Row l="Oraliq summa" v={som(sub)} />{disc > 0 && <Row l={`Chegirma (${disc}%)`} v={"−" + som(discAmt)} color={C.green} />}<div className="flex justify-between items-center pt-2" style={{ borderTop: `1px solid ${C.border}` }}><span className="text-sm" style={{ color: C.muted }}>Jami</span><span className="text-2xl font-bold" style={goldText}>{som(total)}</span></div></div>
          <div className="flex gap-2">
            <button disabled={!cart.length} onClick={checkout} className="flex-1 h-12 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]" style={done ? { background: C.green, color: "#04130C" } : { background: cart.length ? goldGrad : "rgba(255,255,255,.06)", color: cart.length ? "#0A0A0C" : C.faint, boxShadow: cart.length ? "0 8px 24px rgba(201,162,75,.3)" : "none" }}>{done ? <><Check size={20} /> Yakunlandi</> : <>Savdoni yakunlash</>}</button>
            <button className="h-12 w-12 rounded-xl flex items-center justify-center" style={{ ...glass, color: C.text }}><Printer size={18} /></button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ===================== PRODUCTS ===================== */
function Products() {
  const [q, setQ] = useState("");
  const rows = PRODUCTS.filter((p) => (p.name + p.brand).toLowerCase().includes(q.toLowerCase()));
  return (
    <Card className="overflow-hidden">
      <div className="p-4 flex items-center justify-between gap-3" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2 rounded-xl px-3.5 h-10 w-72" style={glass}><Search size={16} color={C.muted} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mahsulot qidirish..." className="bg-transparent outline-none text-sm w-full" style={{ color: C.text }} /></div>
        <div className="flex gap-2"><button className="rounded-xl h-10 px-3.5 flex items-center gap-2 text-sm" style={{ ...glass, color: C.muted }}><Filter size={16} /> Filtr</button><button className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad, color: "#0A0A0C" }}><Plus size={16} /> Yangi</button></div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{ minWidth: 760 }}>
          <thead><tr style={{ color: C.faint }} className="text-left text-xs uppercase tracking-wider"><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3">Barcode</th><th className="font-medium px-4 py-3 text-right">Xarid</th><th className="font-medium px-4 py-3 text-right">Sotuv</th><th className="font-medium px-4 py-3 text-right">Qoldiq</th><th className="font-medium px-4 py-3">Status</th><th className="px-4 py-3"></th></tr></thead>
          <tbody>{rows.map((p) => <tr key={p.id} className="transition-colors hover:bg-white/5" style={{ borderTop: `1px solid ${C.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><Bottle hue={p.hue} size={38} /><div><div className="font-medium" style={{ color: C.text }}>{p.name}</div><div className="text-xs" style={{ color: C.muted }}>{p.brand} · {p.size}</div></div></div></td><td className="px-4 py-3 font-mono text-xs" style={{ color: C.muted }}>{p.barcode}</td><td className="px-4 py-3 text-right" style={{ color: C.muted }}>{som(p.buy)}</td><td className="px-4 py-3 text-right font-medium" style={{ color: C.text }}>{som(p.price)}</td><td className="px-4 py-3 text-right" style={{ color: C.text }}>{p.stock}</td><td className="px-4 py-3"><StatusBadge stock={p.stock} /></td><td className="px-4 py-3 text-right"><button className="rounded-lg w-8 h-8 inline-flex items-center justify-center" style={{ color: C.muted }}><MoreHorizontal size={16} /></button></td></tr>)}</tbody>
        </table>
      </div>
    </Card>
  );
}

/* ===================== CATEGORIES ===================== */
function Categories() {
  const cats = CATS.filter((c) => c !== "Barchasi").map((name) => { const items = PRODUCTS.filter((p) => p.cat === name); return { name, count: items.length, stock: items.reduce((s, p) => s + p.stock, 0), val: items.reduce((s, p) => s + p.price * p.stock, 0), hue: items[0]?.hue ?? 40 }; });
  return (
    <div>
      <PageHeader title="Kategoriyalar" sub="Mahsulot guruhlari" action={<button className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad, color: "#0A0A0C" }}><Plus size={16} /> Kategoriya</button>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cats.map((c) => <Card key={c.name} hover className="p-5"><div className="flex items-center gap-3 mb-4"><div className="rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: `hsl(${c.hue} 50% 20%)` }}><Tags size={20} color={`hsl(${c.hue} 70% 70%)`} /></div><div><div className="font-semibold" style={{ color: C.text }}>{c.name}</div><div className="text-xs" style={{ color: C.muted }}>{c.count} ta mahsulot</div></div></div><div className="flex justify-between text-sm pt-3" style={{ borderTop: `1px solid ${C.border}` }}><div><div className="text-xs" style={{ color: C.faint }}>Qoldiq</div><div style={{ color: C.text }}>{c.stock} dona</div></div><div className="text-right"><div className="text-xs" style={{ color: C.faint }}>Qiymati</div><div style={goldText}>{som(c.val)}</div></div></div></Card>)}
        <button className="rounded-2xl flex flex-col items-center justify-center gap-2 transition-all" style={{ border: `1px dashed ${C.borderStrong}`, color: C.muted, minHeight: 150 }}><FolderPlus size={24} /><span className="text-sm">Yangi kategoriya qo'shish</span></button>
      </div>
    </div>
  );
}

/* ===================== WAREHOUSE ===================== */
function WarehousePage() {
  const totalVal = PRODUCTS.reduce((s, p) => s + p.price * p.stock, 0);
  const totalUnits = PRODUCTS.reduce((s, p) => s + p.stock, 0);
  const low = PRODUCTS.filter((p) => p.stock > 0 && p.stock <= 5);
  const out = PRODUCTS.filter((p) => p.stock === 0);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4"><StatCard label="Ombor qiymati" value={som(totalVal)} icon={Warehouse} accent={C.gold1} /><StatCard label="Jami dona" value={totalUnits + " dona"} icon={Package} accent={C.blue} /><StatCard label="Kam qolgan" value={low.length + " ta"} icon={AlertTriangle} accent={C.gold1} /><StatCard label="Tugagan" value={out.length + " ta"} icon={PackageX} accent={C.red} /></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5"><div className="flex items-center gap-2 mb-4"><AlertTriangle size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Diqqat talab qiladi</span></div><div className="space-y-2">{[...low, ...out].map((p) => <div key={p.id} className="flex items-center gap-3 rounded-xl p-2.5" style={glass}><Bottle hue={p.hue} size={38} /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: C.text }}>{p.name}</div><div className="text-xs" style={{ color: C.muted }}>{p.brand}</div></div><span className="text-sm font-semibold mr-2" style={{ color: p.stock === 0 ? C.red : C.gold1 }}>{p.stock} dona</span><StatusBadge stock={p.stock} /></div>)}</div></Card>
        <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Clock size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Ombor harakatlari</span><span className="ml-auto text-xs flex items-center gap-1.5" style={{ color: C.green }}><span style={{ width: 7, height: 7, borderRadius: 99, background: C.green }} /> Real vaqt</span></div><div className="space-y-2">{STOCK_LOG.map((l, i) => <div key={i} className="flex items-center gap-3 py-2 px-2 rounded-xl hover:bg-white/5 transition-colors"><div className="rounded-lg flex items-center justify-center" style={{ width: 34, height: 34, background: l.type === "in" ? `${C.green}18` : `${C.red}18` }}>{l.type === "in" ? <ArrowDownToLine size={16} color={C.green} /> : <ArrowUpFromLine size={16} color={C.red} />}</div><div className="flex-1 min-w-0"><div className="text-sm" style={{ color: C.text }}>{l.product}</div><div className="text-xs truncate" style={{ color: C.faint }}>{l.note} · {l.who}</div></div><div className="text-right"><div className="text-sm font-semibold" style={{ color: l.type === "in" ? C.green : C.red }}>{l.type === "in" ? "+" : "−"}{l.qty}</div><div className="text-xs" style={{ color: C.faint }}>{l.t}</div></div></div>)}</div></Card>
      </div>
    </div>
  );
}

/* ===================== KIRIM ===================== */
function Kirim() {
  const [list, setList] = useState(INTAKE_INIT);
  const [supplier, setSupplier] = useState(SUPPLIERS[0]);
  const [product, setProduct] = useState(PRODUCTS[0].name);
  const [qty, setQty] = useState("10");
  const add = () => { const p = PRODUCTS.find((x) => x.name === product); setList((l) => [{ id: "K-" + (43 + l.length), supplier, product, qty: +qty || 1, buy: p.buy, date: "Hozir" }, ...l]); };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
      <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Truck size={18} color={C.green} /><span className="font-semibold" style={{ color: C.text }}>Yangi kirim</span></div><div className="space-y-3"><Select label="Yetkazib beruvchi" value={supplier} onChange={setSupplier} options={SUPPLIERS} /><Select label="Mahsulot" value={product} onChange={setProduct} options={PRODUCTS.map((p) => p.name)} /><Field label="Miqdor (dona)" value={qty} onChange={setQty} /><button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad, color: "#0A0A0C" }}><Plus size={17} /> Kirim qilish</button></div></Card>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: C.text, borderBottom: `1px solid ${C.border}` }}>So'nggi kirimlar</div><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 560 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: C.faint }}><th className="font-medium px-4 py-3">№</th><th className="font-medium px-4 py-3">Yetkazib beruvchi</th><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3 text-right">Miqdor</th><th className="font-medium px-4 py-3 text-right">Xarid</th><th className="font-medium px-4 py-3 text-right">Sana</th></tr></thead><tbody>{list.map((r) => <tr key={r.id} className="hover:bg-white/5 transition-colors" style={{ borderTop: `1px solid ${C.border}` }}><td className="px-4 py-3 font-mono text-xs" style={{ color: C.muted }}>{r.id}</td><td className="px-4 py-3" style={{ color: C.text }}>{r.supplier}</td><td className="px-4 py-3" style={{ color: C.text }}>{r.product}</td><td className="px-4 py-3 text-right" style={{ color: C.green }}>+{r.qty}</td><td className="px-4 py-3 text-right" style={{ color: C.muted }}>{som(r.buy)}</td><td className="px-4 py-3 text-right text-xs" style={{ color: C.faint }}>{r.date}</td></tr>)}</tbody></table></div></Card>
    </div>
  );
}

/* ===================== CHIQIM ===================== */
function Chiqim() {
  const REASONS = ["Yo'qotilgan", "Buzilgan", "Qaytarilgan"];
  const [list, setList] = useState(WRITEOFF_INIT);
  const [reason, setReason] = useState(REASONS[0]);
  const [product, setProduct] = useState(PRODUCTS[0].name);
  const [qty, setQty] = useState("1");
  const add = () => setList((l) => [{ id: "C-" + (20 + l.length), reason, product, qty: +qty || 1, date: "Hozir" }, ...l]);
  const rc = { "Yo'qotilgan": C.gold1, "Buzilgan": C.red, "Qaytarilgan": C.blue };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
      <Card className="p-5"><div className="flex items-center gap-2 mb-4"><PackageX size={18} color={C.red} /><span className="font-semibold" style={{ color: C.text }}>Yangi chiqim</span></div><div className="space-y-3"><Select label="Sababi" value={reason} onChange={setReason} options={REASONS} /><Select label="Mahsulot" value={product} onChange={setProduct} options={PRODUCTS.map((p) => p.name)} /><Field label="Miqdor (dona)" value={qty} onChange={setQty} /><button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: `${C.red}22`, border: `1px solid ${C.red}`, color: C.red }}><Minus size={17} /> Chiqim qilish</button></div></Card>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: C.text, borderBottom: `1px solid ${C.border}` }}>So'nggi chiqimlar</div><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 480 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: C.faint }}><th className="font-medium px-4 py-3">№</th><th className="font-medium px-4 py-3">Sababi</th><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3 text-right">Miqdor</th><th className="font-medium px-4 py-3 text-right">Sana</th></tr></thead><tbody>{list.map((r) => <tr key={r.id} className="hover:bg-white/5 transition-colors" style={{ borderTop: `1px solid ${C.border}` }}><td className="px-4 py-3 font-mono text-xs" style={{ color: C.muted }}>{r.id}</td><td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${rc[r.reason]}18`, color: rc[r.reason] }}>{r.reason}</span></td><td className="px-4 py-3" style={{ color: C.text }}>{r.product}</td><td className="px-4 py-3 text-right" style={{ color: C.red }}>−{r.qty}</td><td className="px-4 py-3 text-right text-xs" style={{ color: C.faint }}>{r.date}</td></tr>)}</tbody></table></div></Card>
    </div>
  );
}

/* ===================== CUSTOMERS ===================== */
function Customers() {
  return (
    <Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 680 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: C.faint }}><th className="font-medium px-4 py-3">Mijoz</th><th className="font-medium px-4 py-3">Telefon</th><th className="font-medium px-4 py-3 text-right">Jami xarid</th><th className="font-medium px-4 py-3 text-right">Bonus</th><th className="font-medium px-4 py-3">Status</th></tr></thead><tbody>{CUSTOMERS.map((c, i) => <tr key={i} className="transition-colors hover:bg-white/5" style={{ borderTop: `1px solid ${C.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded-full flex items-center justify-center text-xs font-semibold" style={{ width: 36, height: 36, background: "rgba(201,162,75,.14)", color: C.gold1 }}>{c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div><span className="font-medium" style={{ color: C.text }}>{c.name}</span></div></td><td className="px-4 py-3 font-mono text-xs" style={{ color: C.muted }}>{c.phone}</td><td className="px-4 py-3 text-right font-medium" style={{ color: C.text }}>{som(c.spent)}</td><td className="px-4 py-3 text-right" style={{ color: C.gold1 }}>{som(c.bonus)}</td><td className="px-4 py-3"><VipBadge tier={c.vip} /></td></tr>)}</tbody></table></div></Card>
  );
}

/* ===================== QARZ DAFTARCHA ===================== */
function Qarz() {
  const [list, setList] = useState(DEBTORS_INIT);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [due, setDue] = useState("");
  const active = list.filter((d) => d.status !== "paid");
  const totalDebt = active.reduce((s, d) => s + d.amount, 0);
  const overdue = active.filter((d) => d.status === "overdue");
  const paidToday = list.filter((d) => d.status === "paid").reduce((s, d) => s + d.amount, 0);
  const add = () => {
    if (!name || !amount) return;
    setList((l) => [{ id: Date.now(), name, phone: phone || "—", amount: +amount, due: due || "Muddatsiz", status: "active" }, ...l]);
    setName(""); setPhone(""); setAmount(""); setDue("");
  };
  const pay = (id) => setList((l) => l.map((d) => d.id === id ? { ...d, status: "paid" } : d));
  const sc = { active: [C.gold1, "Muddatida"], overdue: [C.red, "Muddati o'tgan"], paid: [C.green, "To'langan"] };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Jami qarz" value={som(totalDebt)} icon={BookUser} accent={C.gold1} />
        <StatCard label="Qarzdorlar" value={active.length + " ta"} icon={Users} accent={C.blue} />
        <StatCard label="Muddati o'tgan" value={overdue.length + " ta"} icon={AlertTriangle} accent={C.red} />
        <StatCard label="To'langan (bugun)" value={som(paidToday)} icon={CheckCircle2} accent={C.green} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4"><Plus size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Yangi qarz yozish</span></div>
          <div className="space-y-3">
            <Field label="Mijoz ismi" value={name} onChange={setName} />
            <Field label="Telefon raqami" value={phone} onChange={setPhone} mono />
            <Field label="Qarz summasi (so'm)" value={amount} onChange={setAmount} />
            <Field label="To'lash muddati" value={due} onChange={setDue} />
            <button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad, color: "#0A0A0C" }}><Plus size={17} /> Daftarchaga yozish</button>
          </div>
        </Card>
        <Card className="overflow-hidden">
          <div className="p-4 font-semibold flex items-center gap-2" style={{ color: C.text, borderBottom: `1px solid ${C.border}` }}><BookUser size={18} color={C.gold1} /> Qarzdorlar ro'yxati</div>
          <div className="divide-y" style={{ borderColor: C.border }}>
            {list.map((d) => {
              const [col, lbl] = sc[d.status];
              return (
                <div key={d.id} className="flex items-center gap-3 p-4 hover:bg-white/5 transition-colors" style={{ borderTop: `1px solid ${C.border}`, opacity: d.status === "paid" ? 0.55 : 1 }}>
                  <div className="rounded-full flex items-center justify-center text-xs font-semibold shrink-0" style={{ width: 40, height: 40, background: `${col}18`, color: col }}>{d.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium" style={{ color: C.text }}>{d.name}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: C.faint }}><Phone size={11} /> {d.phone}</div>
                  </div>
                  <div className="text-right hidden sm:block"><div className="text-xs" style={{ color: C.faint }}>Muddat</div><div className="text-sm" style={{ color: d.status === "overdue" ? C.red : C.muted }}>{d.due}</div></div>
                  <div className="text-right"><div className="text-base font-semibold" style={{ color: d.status === "paid" ? C.green : C.text }}>{som(d.amount)}</div><span className="text-[11px]" style={{ color: col }}>{lbl}</span></div>
                  {d.status !== "paid" ? (
                    <button onClick={() => pay(d.id)} className="rounded-xl h-10 px-3 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-all shrink-0" style={{ background: `${C.green}18`, color: C.green, border: `1px solid ${C.green}44` }}><Check size={14} /> To'landi</button>
                  ) : (
                    <span className="rounded-xl h-10 px-3 text-xs flex items-center gap-1.5 shrink-0" style={{ color: C.green }}><CheckCircle2 size={14} /> Yopildi</span>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ===================== BONUS ===================== */
function Bonus() {
  const [rate, setRate] = useState(1);
  const colors = { Silver: ["#C0C0C8"], Gold: [C.gold1], Platinum: ["#E5E4E2"] };
  const top = [...CUSTOMERS].sort((a, b) => b.bonus - a.bonus);
  return (
    <div className="space-y-5">
      <Card className="p-5"><div className="flex items-center gap-2 mb-1"><Gift size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Bonus to'plash qoidasi</span></div><div className="text-sm mb-4" style={{ color: C.muted }}>Har bir xariddan mijozga qaytariladigan foiz</div><div className="flex items-center gap-2 flex-wrap">{[0.5, 1, 1.5, 2].map((r) => <button key={r} onClick={() => setRate(r)} className="px-4 h-10 rounded-xl text-sm transition-all" style={rate === r ? { background: goldGrad, color: "#0A0A0C", fontWeight: 600 } : { ...glass, color: C.muted }}>{r}%</button>)}<span className="text-sm ml-2" style={{ color: C.faint }}>1 mln so'm = <span style={{ color: C.gold1 }}>{(10000 * rate).toLocaleString("fr-FR").replace(/\u202f/g, " ")} bonus</span></span></div></Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{VIP_DEFAULT.map((t) => { const a = colors[t.tier][0]; return <Card key={t.tier} hover className="p-5" style={{ background: `linear-gradient(160deg, ${a}10, transparent)` }}><div className="flex items-center justify-between mb-4"><span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: a }}><Crown size={18} /> {t.tier}</span><button style={{ color: C.faint }}><Pencil size={15} /></button></div><div className="text-xs" style={{ color: C.faint }}>Minimal xarid</div><div className="text-lg font-semibold mb-3" style={{ color: C.text }}>{som(t.from)}</div><div className="flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${C.border}` }}><span className="text-sm" style={{ color: C.muted }}>Bonus stavka</span><span className="font-semibold" style={{ color: a }}>{t.pct}%</span></div></Card>; })}</div>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: C.text, borderBottom: `1px solid ${C.border}` }}>Eng ko'p bonusli mijozlar</div><table className="w-full text-sm"><tbody>{top.map((c, i) => <tr key={i} className="hover:bg-white/5 transition-colors" style={{ borderTop: i ? `1px solid ${C.border}` : "none" }}><td className="px-4 py-3" style={{ color: C.faint, width: 40 }}>{i + 1}</td><td className="px-4 py-3 font-medium" style={{ color: C.text }}>{c.name}</td><td className="px-4 py-3"><VipBadge tier={c.vip} /></td><td className="px-4 py-3 text-right font-semibold" style={{ color: C.gold1 }}>{som(c.bonus)}</td></tr>)}</tbody></table></Card>
    </div>
  );
}

/* ===================== REPORTS ===================== */
function Reports() {
  const [period, setPeriod] = useState("Kunlik");
  const mult = { Kunlik: 1, Haftalik: 6.4, Oylik: 26 }[period];
  const base = { sales: 8920000, profit: 3010000, checks: 14, avg: 637000 };
  const catProfit = CATS.filter((c) => c !== "Barchasi").map((name) => { const items = PRODUCTS.filter((p) => p.cat === name); return { name, profit: Math.round(items.reduce((s, p) => s + (p.price - p.buy), 0) * mult) }; }).sort((a, b) => b.profit - a.profit);
  const maxP = Math.max(...catProfit.map((c) => c.profit));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3"><div className="flex gap-2">{["Kunlik", "Haftalik", "Oylik"].map((p) => <button key={p} onClick={() => setPeriod(p)} className="px-4 h-10 rounded-xl text-sm transition-all" style={period === p ? { background: goldGrad, color: "#0A0A0C", fontWeight: 600 } : { ...glass, color: C.muted }}>{p}</button>)}</div><button className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm" style={{ ...glass, color: C.muted }}><Receipt size={16} /> Eksport (PDF)</button></div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4"><StatCard label={period + " savdo"} value={som(Math.round(base.sales * mult))} icon={ShoppingCart} accent={C.gold1} /><StatCard label="Sof foyda" value={som(Math.round(base.profit * mult))} icon={TrendingUp} accent={C.green} /><StatCard label="Cheklar soni" value={Math.round(base.checks * mult) + " ta"} icon={Receipt} accent={C.blue} /><StatCard label="O'rtacha chek" value={som(base.avg)} icon={Coins} accent={C.gold1} /></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5"><div className="font-semibold mb-4" style={{ color: C.text }}>Kategoriya bo'yicha foyda</div><div className="space-y-3">{catProfit.map((c) => <div key={c.name}><div className="flex justify-between text-sm mb-1.5"><span style={{ color: C.text }}>{c.name}</span><span style={{ color: C.muted }}>{som(c.profit)}</span></div><div className="rounded-full h-2" style={{ background: "rgba(255,255,255,.06)" }}><div className="h-2 rounded-full" style={{ width: `${(c.profit / maxP) * 100}%`, background: goldGrad }} /></div></div>)}</div></Card>
        <Card className="p-5"><div className="font-semibold mb-4" style={{ color: C.text }}>Savdo dinamikasi</div><ResponsiveContainer width="100%" height={220}><BarChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} /><XAxis dataKey="d" stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: "rgba(255,255,255,.04)" }} contentStyle={tip} /><Bar dataKey="v" fill={C.gold2} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Card>
      </div>
    </div>
  );
}

/* ===================== ANALYTICS ===================== */
function Analytics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card className="p-5"><div className="text-lg font-semibold mb-4" style={{ color: C.text }}>Foyda trendi (mln so'm)</div><ResponsiveContainer width="100%" height={260}><AreaChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.green} stopOpacity={0.4} /><stop offset="100%" stopColor={C.green} stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} /><XAxis dataKey="d" stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip contentStyle={tip} /><Area type="monotone" dataKey="v" stroke={C.green} strokeWidth={2.5} fill="url(#g2)" /></AreaChart></ResponsiveContainer></Card>
      <Card className="p-5"><div className="text-lg font-semibold mb-4" style={{ color: C.text }}>TOP mahsulotlar (dona)</div><ResponsiveContainer width="100%" height={260}><BarChart data={TOP_PERFUMES} margin={{ left: -22, right: 6, top: 6 }}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} /><XAxis dataKey="name" stroke={C.faint} fontSize={10} tickLine={false} axisLine={false} interval={0} /><YAxis stroke={C.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: "rgba(255,255,255,.04)" }} contentStyle={tip} /><Bar dataKey="sold" fill={C.gold2} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Card>
    </div>
  );
}

/* ===================== USERS ===================== */
function UsersPage() {
  const rc = { Administrator: C.gold1, Kassir: C.blue, Omborchi: C.green };
  return (
    <div><PageHeader title="Foydalanuvchilar" sub="Xodimlar va ruxsatlar" action={<button className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad, color: "#0A0A0C" }}><Plus size={16} /> Xodim</button>} /><Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 620 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: C.faint }}><th className="font-medium px-4 py-3">Xodim</th><th className="font-medium px-4 py-3">Lavozim</th><th className="font-medium px-4 py-3">Holati</th><th className="font-medium px-4 py-3">Oxirgi faollik</th><th className="px-4 py-3"></th></tr></thead><tbody>{USERS.map((u, i) => <tr key={i} className="hover:bg-white/5 transition-colors" style={{ borderTop: `1px solid ${C.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded-full flex items-center justify-center text-xs font-semibold" style={{ width: 36, height: 36, background: `${rc[u.role]}18`, color: rc[u.role] }}>{u.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div><span className="font-medium" style={{ color: C.text }}>{u.name}</span></div></td><td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full" style={{ background: `${rc[u.role]}18`, color: rc[u.role] }}><Shield size={11} /> {u.role}</span></td><td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 text-xs" style={{ color: u.status === "Faol" ? C.green : C.faint }}><span style={{ width: 7, height: 7, borderRadius: 99, background: u.status === "Faol" ? C.green : C.faint }} /> {u.status}</span></td><td className="px-4 py-3 text-xs" style={{ color: C.muted }}>{u.last}</td><td className="px-4 py-3 text-right"><button style={{ color: C.muted }}><MoreHorizontal size={16} /></button></td></tr>)}</tbody></table></div></Card></div>
  );
}

/* ===================== SETTINGS ===================== */
function SettingsPage() {
  const [shop, setShop] = useState("AROMÉ Parfumery");
  const [phone, setPhone] = useState("+998 71 200 00 00");
  const [addr, setAddr] = useState("Toshkent sh., Amir Temur 12");
  const [t, setT] = useState({ dark: true, receipt: true, sound: false, lowAlert: true });
  const tog = (k) => setT((v) => ({ ...v, [k]: !v[k] }));
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Store size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Do'kon ma'lumotlari</span></div><div className="space-y-3"><Field label="Do'kon nomi" value={shop} onChange={setShop} /><Field label="Telefon" value={phone} onChange={setPhone} mono /><Field label="Manzil" value={addr} onChange={setAddr} /><Select label="Valyuta" value="So'm (UZS)" onChange={() => {}} options={["So'm (UZS)", "USD", "EUR"]} /></div></Card>
      <div className="space-y-5">
        <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Receipt size={18} color={C.gold1} /><span className="font-semibold" style={{ color: C.text }}>Chek va interfeys</span></div>{[["dark", "Dark Mode", "Qorong'i premium tema"], ["receipt", "Chek avtomatik chiqsin", "Savdo yakunlangach print"], ["sound", "Tovushli signal", "Mahsulot qo'shilganda"], ["lowAlert", "Kam qolgan ogohlantirish", "5 donadan kam bo'lsa"]].map(([k, title, sub]) => <div key={k} className="flex items-center justify-between py-3" style={{ borderTop: `1px solid ${C.border}` }}><div><div className="text-sm" style={{ color: C.text }}>{title}</div><div className="text-xs" style={{ color: C.faint }}>{sub}</div></div><Toggle on={t[k]} onClick={() => tog(k)} /></div>)}</Card>
        <Card className="p-5 flex items-center justify-between"><div className="flex items-center gap-3"><div className="rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: "rgba(201,162,75,.12)" }}><Sparkles size={20} color={C.gold1} /></div><div><div className="font-semibold" style={{ color: C.text }}>AROMÉ POS</div><div className="text-xs" style={{ color: C.faint }}>Versiya 1.0 · Premium</div></div></div><button className="rounded-xl h-10 px-4 text-sm font-semibold" style={{ background: goldGrad, color: "#0A0A0C" }}>Saqlash</button></Card>
      </div>
    </div>
  );
}

/* ===================== LANDING ===================== */
function Landing({ onChoose }) {
  const opts = [
    { id: "admin", icon: Shield, title: "Admin Panel", desc: "Hisobot, ombor, mahsulot, qarz va sozlamalar", role: "Administrator uchun", gold: false },
    { id: "kassa", icon: CreditCard, title: "Kassa", desc: "Tezkor savdo — to'liq ekran kassa rejimi", role: "Kassir uchun", gold: true },
  ];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden" style={{ background: C.bg }}>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 rounded-full" style={{ width: 700, height: 500, background: "radial-gradient(circle, rgba(201,162,75,.10), transparent 70%)" }} />
      <div className="flex items-center gap-3 mb-10 relative"><div className="rounded-2xl flex items-center justify-center" style={{ width: 52, height: 52, background: goldGrad, boxShadow: "0 8px 28px rgba(201,162,75,.4)" }}><Sparkles size={26} color="#0A0A0C" /></div><div><div className="text-3xl tracking-wide" style={{ ...display, color: C.text }}>AROMÉ</div><div className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.faint }}>Parfumery System</div></div></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl relative">
        {opts.map((o) => { const Icon = o.icon; return (
          <button key={o.id} onClick={() => onChoose(o.id)} className="text-left group rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1" style={{ ...glass, ...(o.gold ? { background: "linear-gradient(160deg, rgba(201,162,75,.12), rgba(201,162,75,.02))", border: `1px solid ${C.gold2}66` } : {}) }}>
            <div className="rounded-xl flex items-center justify-center mb-5" style={{ width: 56, height: 56, background: o.gold ? goldGrad : "rgba(255,255,255,.05)" }}><Icon size={26} color={o.gold ? "#0A0A0C" : C.gold1} /></div>
            <div className="text-xl font-semibold mb-1" style={o.gold ? goldText : { color: C.text }}>{o.title}</div>
            <div className="text-sm mb-4" style={{ color: C.muted }}>{o.desc}</div>
            <div className="flex items-center justify-between"><span className="text-xs" style={{ color: C.faint }}>{o.role}</span><ArrowRight size={18} color={C.gold1} className="transition-transform group-hover:translate-x-1" /></div>
          </button>
        ); })}
      </div>
      <div className="mt-10 text-xs" style={{ color: C.faint }}>Premium Parfumeriya POS & Ombor Boshqaruv Tizimi · v1.0</div>
    </div>
  );
}

/* ===================== KASSA SCREEN (fullscreen) ===================== */
function KassaScreen({ onExit }) {
  return (
    <div className="h-screen w-full flex flex-col overflow-hidden" style={{ background: C.bg, color: C.text }}>
      <div className="pointer-events-none fixed -top-40 -left-40 rounded-full" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(201,162,75,.10), transparent 70%)" }} />
      <header className="h-16 shrink-0 flex items-center justify-between px-6 z-10" style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(10,10,12,.6)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center gap-3"><div className="rounded-xl flex items-center justify-center" style={{ width: 36, height: 36, background: goldGrad }}><Sparkles size={18} color="#0A0A0C" /></div><div><div className="text-lg leading-none" style={display}>AROMÉ — Kassa</div><div className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: C.faint }}>Kassir: Aziza N.</div></div></div>
        <div className="flex items-center gap-3"><div className="hidden sm:flex items-center gap-2 rounded-xl px-3 h-10 text-sm" style={{ ...glass, color: C.muted }}><Clock size={15} /> Smena: 09:00 – 21:00</div><button onClick={onExit} className="flex items-center gap-2 rounded-xl px-4 h-10 text-sm" style={{ ...glass, color: C.text }}><ArrowLeft size={16} /> Chiqish</button></div>
      </header>
      <main className="flex-1 overflow-hidden p-5"><Kassa /></main>
    </div>
  );
}

/* ===================== ADMIN SCREEN ===================== */
function AdminScreen({ onKassa, onExit }) {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const w = collapsed ? 76 : 256;
  const meta = NAV.find((n) => n.id === active);
  const render = () => {
    switch (active) {
      case "dashboard": return <Dashboard />;
      case "products": return <Products />;
      case "categories": return <Categories />;
      case "warehouse": return <WarehousePage />;
      case "kirim": return <Kirim />;
      case "chiqim": return <Chiqim />;
      case "customers": return <Customers />;
      case "qarz": return <Qarz />;
      case "bonus": return <Bonus />;
      case "reports": return <Reports />;
      case "analytics": return <Analytics />;
      case "users": return <UsersPage />;
      case "settings": return <SettingsPage />;
      default: return <Dashboard />;
    }
  };
  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: C.bg, color: C.text }}>
      <div className="pointer-events-none fixed -top-40 -right-40 rounded-full" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(201,162,75,.12), transparent 70%)" }} />
      <aside className="h-full flex flex-col shrink-0 transition-all duration-300 z-10" style={{ width: w, background: C.bg2, borderRight: `1px solid ${C.border}` }}>
        <button onClick={onExit} className="flex items-center gap-3 px-5 h-[68px] shrink-0 w-full text-left" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 36, height: 36, background: goldGrad, boxShadow: "0 4px 16px rgba(201,162,75,.35)" }}><Sparkles size={18} color="#0A0A0C" /></div>
          {!collapsed && <div className="overflow-hidden"><div className="text-lg leading-none tracking-wide" style={{ ...display, color: C.text }}>AROMÉ</div><div className="text-[10px] tracking-[0.25em] uppercase mt-1" style={{ color: C.faint }}>Admin Panel</div></div>}
        </button>
        <div className="px-3 pt-3"><button onClick={onKassa} className="w-full flex items-center gap-3 rounded-xl px-3 h-11 font-semibold transition-all active:scale-[0.98]" style={{ background: goldGrad, color: "#0A0A0C", boxShadow: "0 6px 18px rgba(201,162,75,.3)" }}><CreditCard size={19} className="shrink-0" />{!collapsed && <span>Kassani ochish</span>}</button></div>
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">{NAV.map((n) => { const on = active === n.id; const Icon = n.icon; return (
          <button key={n.id} onClick={() => setActive(n.id)} className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 relative" style={{ color: on ? C.text : C.muted, background: on ? "rgba(201,162,75,.10)" : "transparent" }} onMouseEnter={(e) => { if (!on) e.currentTarget.style.background = "rgba(255,255,255,.04)"; }} onMouseLeave={(e) => { if (!on) e.currentTarget.style.background = "transparent"; }}>
            {on && <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r" style={{ width: 3, height: 20, background: goldGrad }} />}
            <Icon size={19} style={{ color: on ? C.gold1 : "currentColor" }} className="shrink-0" />{!collapsed && <span className="truncate">{n.label}</span>}
          </button>
        ); })}</nav>
        <button onClick={() => setCollapsed((v) => !v)} className="flex items-center gap-2 px-5 h-12 text-sm shrink-0 transition-colors" style={{ color: C.muted, borderTop: `1px solid ${C.border}` }}>{collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /> Yig'ish</>}</button>
      </aside>
      <div className="flex-1 flex flex-col min-w-0 relative">
        <header className="h-[68px] shrink-0 flex items-center justify-between px-6 gap-4" style={{ borderBottom: `1px solid ${C.border}`, background: "rgba(10,10,12,.6)", backdropFilter: "blur(12px)" }}>
          <div><div className="text-xl" style={{ ...display, color: C.text }}>{meta.label}</div><div className="text-xs" style={{ color: C.faint }}>{meta.hint}</div></div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-xl px-3.5 h-10 w-72" style={glass}><Search size={17} color={C.muted} /><input placeholder="Mahsulot, mijoz, chek qidirish..." className="bg-transparent outline-none text-sm w-full" style={{ color: C.text }} /></div>
            <button className="rounded-xl h-10 w-10 flex items-center justify-center relative" style={glass}><Bell size={18} color={C.muted} /><span className="absolute top-2 right-2.5 rounded-full" style={{ width: 7, height: 7, background: C.gold1 }} /></button>
            <div className="flex items-center gap-2.5 rounded-xl pl-1.5 pr-3 h-10" style={glass}><div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: goldGrad }}><span className="text-xs font-bold" style={{ color: "#0A0A0C" }}>D</span></div><div className="hidden sm:block leading-tight"><div className="text-xs font-medium" style={{ color: C.text }}>Doston</div><div className="text-[10px]" style={{ color: C.faint }}>Administrator</div></div></div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-5">{render()}</main>
      </div>
    </div>
  );
}

/* ===================== APP ===================== */
export default function App() {
  const [screen, setScreen] = useState("landing");
  useEffect(() => {
    const id = "arome-fonts";
    if (!document.getElementById(id)) {
      const l = document.createElement("link"); l.id = id; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap";
      document.head.appendChild(l);
    }
  }, []);
  if (screen === "landing") return <Landing onChoose={setScreen} />;
  if (screen === "kassa") return <KassaScreen onExit={() => setScreen("landing")} />;
  return <AdminScreen onKassa={() => setScreen("kassa")} onExit={() => setScreen("landing")} />;
}
