import React, { useState } from "react";
import {
  LayoutDashboard, Package, Tags, Warehouse, ArrowDownToLine, ArrowUpFromLine,
  Users, Gift, FileBarChart, LineChart as LineIcon, UserCog, Settings as SettingsIcon,
  Search, Bell, ChevronLeft, ChevronRight, CreditCard, Sparkles, BookUser,
  AlertTriangle, PackageX, LogOut,
} from "lucide-react";
import { useApp, goldGrad, glass, display, Menu } from "../ui";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import WarehousePage from "../pages/Warehouse";
import Kirim from "../pages/Kirim";
import Chiqim from "../pages/Chiqim";
import Customers from "../pages/Customers";
import Qarz from "../pages/Qarz";
import Bonus from "../pages/Bonus";
import Reports from "../pages/Reports";
import Analytics from "../pages/Analytics";
import UsersPage from "../pages/Users";
import Settings from "../pages/Settings";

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
  { id: "settings", label: "Sozlamalar", icon: SettingsIcon, hint: "Tizim sozlamalari" },
];

export default function AdminScreen({ onKassa, onExit }) {
  const { T, settings, lowStock, overdueDebtors } = useApp();
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const w = collapsed ? 76 : 256;
  const meta = NAV.find((n) => n.id === active);

  const notifications = [
    ...(settings.lowAlert ? lowStock.map((p) => ({ label: `${p.name} — kam qoldi (${p.stock} dona)`, icon: PackageX, onClick: () => setActive("warehouse") })) : []),
    ...overdueDebtors.map((d) => ({ label: `${d.name} — qarz muddati o'tgan`, icon: AlertTriangle, danger: true, onClick: () => setActive("qarz") })),
  ];
  const hasAlerts = notifications.length > 0;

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
      case "settings": return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: T.bg, color: T.text }}>
      <div className="pointer-events-none fixed -top-40 -right-40 rounded-full" style={{ width: 500, height: 500, background: `radial-gradient(circle, ${T.glow1}, transparent 70%)` }} />
      <aside className="h-full flex flex-col shrink-0 transition-all duration-300 z-10" style={{ width: w, background: T.bg2, borderRight: `1px solid ${T.border}` }}>
        <button onClick={onExit} className="flex items-center gap-3 px-5 h-[68px] shrink-0 w-full text-left" style={{ borderBottom: `1px solid ${T.border}` }}>
          <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 36, height: 36, background: goldGrad(T), boxShadow: "0 4px 16px rgba(201,162,75,.35)" }}><Sparkles size={18} color="#0A0A0C" /></div>
          {!collapsed && <div className="overflow-hidden"><div className="text-lg leading-none tracking-wide" style={{ ...display, color: T.text }}>AROMÉ</div><div className="text-[10px] tracking-[0.25em] uppercase mt-1" style={{ color: T.faint }}>Admin Panel</div></div>}
        </button>
        <div className="px-3 pt-3"><button onClick={onKassa} className="w-full flex items-center gap-3 rounded-xl px-3 h-11 font-semibold transition-all active:scale-[0.98]" style={{ background: goldGrad(T), color: "#0A0A0C", boxShadow: "0 6px 18px rgba(201,162,75,.3)" }}><CreditCard size={19} className="shrink-0" />{!collapsed && <span>Kassani ochish</span>}</button></div>
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">{NAV.map((n) => { const on = active === n.id; const Icon = n.icon; return (
          <button key={n.id} onClick={() => setActive(n.id)} className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 relative" style={{ color: on ? T.text : T.muted, background: on ? T.glow1 : "transparent" }} onMouseEnter={(e) => { if (!on) e.currentTarget.style.background = "rgba(255,255,255,.04)"; }} onMouseLeave={(e) => { if (!on) e.currentTarget.style.background = "transparent"; }}>
            {on && <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r" style={{ width: 3, height: 20, background: goldGrad(T) }} />}
            <Icon size={19} style={{ color: on ? T.gold1 : "currentColor" }} className="shrink-0" />{!collapsed && <span className="truncate">{n.label}</span>}
          </button>
        ); })}</nav>
        <button onClick={() => setCollapsed((v) => !v)} className="flex items-center gap-2 px-5 h-12 text-sm shrink-0 transition-colors" style={{ color: T.muted, borderTop: `1px solid ${T.border}` }}>{collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /> Yig'ish</>}</button>
      </aside>
      <div className="flex-1 flex flex-col min-w-0 relative">
        <header className="h-[68px] shrink-0 flex items-center justify-between px-6 gap-4" style={{ borderBottom: `1px solid ${T.border}`, background: T.mode === "dark" ? "rgba(10,10,12,.6)" : "rgba(255,255,255,.6)", backdropFilter: "blur(12px)" }}>
          <div><div className="text-xl" style={{ ...display, color: T.text }}>{meta.label}</div><div className="text-xs" style={{ color: T.faint }}>{meta.hint}</div></div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-xl px-3.5 h-10 w-72" style={glass(T)}><Search size={17} color={T.muted} /><input placeholder="Mahsulot, mijoz, chek qidirish..." className="bg-transparent outline-none text-sm w-full" style={{ color: T.text }} /></div>
            <Menu trigger={<button className="rounded-xl h-10 w-10 flex items-center justify-center relative" style={glass(T)}><Bell size={18} color={T.muted} />{hasAlerts && <span className="absolute top-2 right-2.5 rounded-full" style={{ width: 7, height: 7, background: T.gold1 }} />}</button>} items={hasAlerts ? notifications : [{ label: "Bildirishnomalar yo'q", icon: Bell, onClick: () => {} }]} />
            <Menu trigger={<button className="flex items-center gap-2.5 rounded-xl pl-1.5 pr-3 h-10" style={glass(T)}><div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: goldGrad(T) }}><span className="text-xs font-bold" style={{ color: "#0A0A0C" }}>D</span></div><div className="hidden sm:block leading-tight text-left"><div className="text-xs font-medium" style={{ color: T.text }}>Doston</div><div className="text-[10px]" style={{ color: T.faint }}>Administrator</div></div></button>} items={[
              { label: "Sozlamalar", icon: SettingsIcon, onClick: () => setActive("settings") },
              { label: "Chiqish", icon: LogOut, danger: true, onClick: onExit },
            ]} />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-5">{render()}</main>
      </div>
    </div>
  );
}
