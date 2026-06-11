import React from "react";
import { Warehouse, Package, AlertTriangle, PackageX, ArrowDownToLine, ArrowUpFromLine, Clock } from "lucide-react";
import { Card, StatCard, Bottle, StatusBadge, useApp, glass } from "../ui";
import { LOW_STOCK_THRESHOLD } from "../store";

export default function WarehousePage() {
  const { T, fmt, products, stockLog } = useApp();
  const totalVal = products.reduce((s, p) => s + p.price * p.stock, 0);
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const low = products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD);
  const out = products.filter((p) => p.stock === 0);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4"><StatCard label="Ombor qiymati" value={fmt(totalVal)} icon={Warehouse} accent={T.gold1} /><StatCard label="Jami dona" value={totalUnits + " dona"} icon={Package} accent={T.blue} /><StatCard label="Kam qolgan" value={low.length + " ta"} icon={AlertTriangle} accent={T.gold1} /><StatCard label="Tugagan" value={out.length + " ta"} icon={PackageX} accent={T.red} /></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5"><div className="flex items-center gap-2 mb-4"><AlertTriangle size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Diqqat talab qiladi</span></div><div className="space-y-2">{[...low, ...out].length === 0 && <div className="text-sm py-6 text-center" style={{ color: T.faint }}>Hammasi joyida ✓</div>}{[...low, ...out].map((p) => <div key={p.id} className="flex items-center gap-3 rounded-xl p-2.5" style={glass(T)}><Bottle hue={p.hue} size={38} /><div className="flex-1 min-w-0"><div className="text-sm font-medium truncate" style={{ color: T.text }}>{p.name}</div><div className="text-xs" style={{ color: T.muted }}>{p.brand}</div></div><span className="text-sm font-semibold mr-2" style={{ color: p.stock === 0 ? T.red : T.gold1 }}>{p.stock} dona</span><StatusBadge stock={p.stock} /></div>)}</div></Card>
        <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Clock size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Ombor harakatlari</span><span className="ml-auto text-xs flex items-center gap-1.5" style={{ color: T.green }}><span style={{ width: 7, height: 7, borderRadius: 99, background: T.green }} /> Real vaqt</span></div><div className="space-y-2">{stockLog.map((l, i) => <div key={i} className="row-hover flex items-center gap-3 py-2 px-2 rounded-xl transition-colors"><div className="rounded-lg flex items-center justify-center" style={{ width: 34, height: 34, background: l.type === "in" ? `${T.green}18` : `${T.red}18` }}>{l.type === "in" ? <ArrowDownToLine size={16} color={T.green} /> : <ArrowUpFromLine size={16} color={T.red} />}</div><div className="flex-1 min-w-0"><div className="text-sm" style={{ color: T.text }}>{l.product}</div><div className="text-xs truncate" style={{ color: T.faint }}>{l.note} · {l.who}</div></div><div className="text-right"><div className="text-sm font-semibold" style={{ color: l.type === "in" ? T.green : T.red }}>{l.type === "in" ? "+" : "−"}{l.qty}</div><div className="text-xs" style={{ color: T.faint }}>{l.t}</div></div></div>)}</div></Card>
      </div>
    </div>
  );
}
