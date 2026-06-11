import React, { useState } from "react";
import { ShoppingCart, TrendingUp, Receipt, Coins } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, StatCard, useApp, goldGrad, glass } from "../ui";
import { tip } from "../theme";
import { SALES_TREND } from "../data";
import { printReport } from "../utils";

export default function Reports() {
  const { T, fmt, products, categories, settings, showToast } = useApp();
  const [period, setPeriod] = useState("Kunlik");
  const mult = { Kunlik: 1, Haftalik: 6.4, Oylik: 26 }[period];
  const base = { sales: 8920000, profit: 3010000, checks: 14, avg: 637000 };
  const catProfit = categories.map((name) => { const items = products.filter((p) => p.cat === name); return { name, profit: Math.round(items.reduce((s, p) => s + (p.price - p.buy), 0) * mult) }; }).sort((a, b) => b.profit - a.profit);
  const maxP = Math.max(1, ...catProfit.map((c) => c.profit));

  const stats = [
    { label: period + " savdo", value: fmt(Math.round(base.sales * mult)) },
    { label: "Sof foyda", value: fmt(Math.round(base.profit * mult)) },
    { label: "Cheklar soni", value: Math.round(base.checks * mult) + " ta" },
    { label: "O'rtacha chek", value: fmt(base.avg) },
  ];

  const exportPdf = () => {
    printReport({ shop: settings, period, stats, catProfit, fmt });
    showToast("Hisobot tayyorlandi");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3"><div className="flex gap-2">{["Kunlik", "Haftalik", "Oylik"].map((p) => <button key={p} onClick={() => setPeriod(p)} className="px-4 h-10 rounded-xl text-sm transition-all" style={period === p ? { background: goldGrad(T), color: "#0A0A0C", fontWeight: 600 } : { ...glass(T), color: T.muted }}>{p}</button>)}</div><button onClick={exportPdf} className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm transition-colors" style={{ ...glass(T), color: T.muted }}><Receipt size={16} /> Eksport (PDF)</button></div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4"><StatCard label={period + " savdo"} value={fmt(Math.round(base.sales * mult))} icon={ShoppingCart} accent={T.gold1} /><StatCard label="Sof foyda" value={fmt(Math.round(base.profit * mult))} icon={TrendingUp} accent={T.green} /><StatCard label="Cheklar soni" value={Math.round(base.checks * mult) + " ta"} icon={Receipt} accent={T.blue} /><StatCard label="O'rtacha chek" value={fmt(base.avg)} icon={Coins} accent={T.gold1} /></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5"><div className="font-semibold mb-4" style={{ color: T.text }}>Kategoriya bo'yicha foyda</div><div className="space-y-3">{catProfit.map((c) => <div key={c.name}><div className="flex justify-between text-sm mb-1.5"><span style={{ color: T.text }}>{c.name}</span><span style={{ color: T.muted }}>{fmt(c.profit)}</span></div><div className="rounded-full h-2" style={{ background: T.gridLine }}><div className="h-2 rounded-full" style={{ width: `${(c.profit / maxP) * 100}%`, background: goldGrad(T) }} /></div></div>)}</div></Card>
        <Card className="p-5"><div className="font-semibold mb-4" style={{ color: T.text }}>Savdo dinamikasi</div><ResponsiveContainer width="100%" height={220}><BarChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}><CartesianGrid strokeDasharray="3 3" stroke={T.gridLine} vertical={false} /><XAxis dataKey="d" stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: T.chartHover }} contentStyle={tip(T)} /><Bar dataKey="v" fill={T.gold2} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Card>
      </div>
    </div>
  );
}
