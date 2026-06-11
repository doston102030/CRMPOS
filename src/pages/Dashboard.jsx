import React from "react";
import { ShoppingCart, Wallet, TrendingUp, Package } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, StatCard, Bottle, useApp, goldText } from "../ui";
import { tip } from "../theme";
import { SALES_TREND, TOP_PERFUMES, RECENT } from "../data";

export default function Dashboard() {
  const { T, fmt, lowStock, outStock } = useApp();
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Bugungi savdo" value={fmt(8920000)} delta="+12.4%" up icon={ShoppingCart} accent={T.gold1} />
        <StatCard label="Oylik tushum" value={fmt(214600000)} delta="+8.1%" up icon={Wallet} accent={T.green} />
        <StatCard label="Sof foyda" value={fmt(72400000)} delta="+5.6%" up icon={TrendingUp} accent={T.blue} />
        <StatCard label="Kam qolgan" value={(lowStock.length + outStock.length) + " ta"} icon={Package} accent={T.red} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4"><div><div className="text-sm" style={{ color: T.muted }}>Savdo trendi</div><div className="text-lg font-semibold" style={{ color: T.text }}>Shu hafta</div></div><span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: T.surface, border: `1px solid ${T.border}`, color: T.muted }}>mln so'm</span></div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}>
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.gold1} stopOpacity={0.5} /><stop offset="100%" stopColor={T.gold1} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.gridLine} vertical={false} />
              <XAxis dataKey="d" stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tip(T)} cursor={{ stroke: T.gold2, strokeWidth: 1 }} /><Area type="monotone" dataKey="v" stroke={T.gold1} strokeWidth={2.5} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <div className="text-lg font-semibold mb-4" style={{ color: T.text }}>TOP sotilgan atirlar</div>
          <div className="space-y-3">{TOP_PERFUMES.map((p, i) => <div key={i} className="flex items-center gap-3"><Bottle hue={p.hue} size={38} /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: T.text }}>{p.name}</div><div className="text-xs" style={{ color: T.muted }}>{p.brand}</div></div><div className="text-sm font-semibold" style={goldText(T)}>{p.sold}×</div></div>)}</div>
        </Card>
      </div>
      <Card className="p-5">
        <div className="text-lg font-semibold mb-4" style={{ color: T.text }}>Oxirgi savdolar</div>
        <div className="space-y-1">{RECENT.map((r) => <div key={r.id} className="row-hover flex items-center gap-4 py-2.5 px-2 rounded-xl transition-colors"><span className="text-sm font-mono w-20" style={{ color: T.muted }}>{r.id}</span><span className="text-sm flex-1" style={{ color: T.text }}>{r.who}</span><span className="text-xs hidden sm:block" style={{ color: T.faint }}>{r.items} mahsulot</span><span className="text-xs px-2 py-0.5 rounded-md" style={{ background: T.surface, border: `1px solid ${T.border}`, color: T.muted }}>{r.pay}</span><span className="text-sm font-semibold w-32 text-right" style={{ color: T.text }}>{fmt(r.sum)}</span><span className="text-xs hidden md:block w-28 text-right" style={{ color: T.faint }}>{r.t}</span></div>)}</div>
      </Card>
    </div>
  );
}
