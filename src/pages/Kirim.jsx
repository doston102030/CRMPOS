import React, { useState } from "react";
import { Truck, Plus } from "lucide-react";
import { Card, Select, Field, useApp, goldGrad } from "../ui";
import { SUPPLIERS, INTAKE_INIT } from "../data";

export default function Kirim() {
  const { T, fmt, products, adjustStock, showToast } = useApp();
  const [list, setList] = useState(INTAKE_INIT);
  const [supplier, setSupplier] = useState(SUPPLIERS[0]);
  const [product, setProduct] = useState(products[0]?.name || "");
  const [qty, setQty] = useState("10");

  const add = () => {
    const p = products.find((x) => x.name === product);
    if (!p) return;
    const n = +qty || 1;
    setList((l) => [{ id: "K-" + (43 + l.length), supplier, product, qty: n, buy: p.buy, date: "Hozir" }, ...l]);
    adjustStock(p.id, n, { type: "in", product: p.name, qty: n, who: "Siz", t: "Hozir", note: "Kirim · " + supplier });
    showToast(`${p.name}: +${n} dona qabul qilindi`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
      <Card className="p-5"><div className="flex items-center gap-2 mb-4"><Truck size={18} color={T.green} /><span className="font-semibold" style={{ color: T.text }}>Yangi kirim</span></div><div className="space-y-3"><Select label="Yetkazib beruvchi" value={supplier} onChange={setSupplier} options={SUPPLIERS} /><Select label="Mahsulot" value={product} onChange={setProduct} options={products.map((p) => p.name)} /><Field label="Miqdor (dona)" value={qty} onChange={setQty} /><button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={17} /> Kirim qilish</button></div></Card>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: T.text, borderBottom: `1px solid ${T.border}` }}>So'nggi kirimlar</div><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 560 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: T.faint }}><th className="font-medium px-4 py-3">№</th><th className="font-medium px-4 py-3">Yetkazib beruvchi</th><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3 text-right">Miqdor</th><th className="font-medium px-4 py-3 text-right">Xarid</th><th className="font-medium px-4 py-3 text-right">Sana</th></tr></thead><tbody>{list.map((r) => <tr key={r.id} className="row-hover transition-colors" style={{ borderTop: `1px solid ${T.border}` }}><td className="px-4 py-3 font-mono text-xs" style={{ color: T.muted }}>{r.id}</td><td className="px-4 py-3" style={{ color: T.text }}>{r.supplier}</td><td className="px-4 py-3" style={{ color: T.text }}>{r.product}</td><td className="px-4 py-3 text-right" style={{ color: T.green }}>+{r.qty}</td><td className="px-4 py-3 text-right" style={{ color: T.muted }}>{fmt(r.buy)}</td><td className="px-4 py-3 text-right text-xs" style={{ color: T.faint }}>{r.date}</td></tr>)}</tbody></table></div></Card>
    </div>
  );
}
