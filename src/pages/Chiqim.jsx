import React, { useState } from "react";
import { PackageX, Minus } from "lucide-react";
import { Card, Select, Field, useApp } from "../ui";
import { WRITEOFF_INIT } from "../data";

const REASONS = ["Yo'qotilgan", "Buzilgan", "Qaytarilgan"];

export default function Chiqim() {
  const { T, products, adjustStock, showToast } = useApp();
  const [list, setList] = useState(WRITEOFF_INIT);
  const [reason, setReason] = useState(REASONS[0]);
  const [product, setProduct] = useState(products[0]?.name || "");
  const [qty, setQty] = useState("1");
  const rc = { "Yo'qotilgan": T.gold1, "Buzilgan": T.red, "Qaytarilgan": T.blue };

  const add = () => {
    const p = products.find((x) => x.name === product);
    if (!p) return;
    let n = +qty || 1;
    if (n > p.stock) {
      n = p.stock;
      showToast(`Omborda faqat ${p.stock} dona bor — shuncha hisobdan chiqarildi`, "error");
    }
    if (n <= 0) { showToast(`${p.name} omborda yo'q`, "error"); return; }
    setList((l) => [{ id: "C-" + (20 + l.length), reason, product, qty: n, date: "Hozir" }, ...l]);
    adjustStock(p.id, -n, { type: "out", product: p.name, qty: n, who: "Siz", t: "Hozir", note: "Chiqim · " + reason });
    if (n === (+qty || 1)) showToast(`${p.name}: −${n} dona hisobdan chiqarildi`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
      <Card className="p-5"><div className="flex items-center gap-2 mb-4"><PackageX size={18} color={T.red} /><span className="font-semibold" style={{ color: T.text }}>Yangi chiqim</span></div><div className="space-y-3"><Select label="Sababi" value={reason} onChange={setReason} options={REASONS} /><Select label="Mahsulot" value={product} onChange={setProduct} options={products.map((p) => p.name)} /><Field label="Miqdor (dona)" value={qty} onChange={setQty} /><button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: `${T.red}22`, border: `1px solid ${T.red}`, color: T.red }}><Minus size={17} /> Chiqim qilish</button></div></Card>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: T.text, borderBottom: `1px solid ${T.border}` }}>So'nggi chiqimlar</div><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 480 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: T.faint }}><th className="font-medium px-4 py-3">№</th><th className="font-medium px-4 py-3">Sababi</th><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3 text-right">Miqdor</th><th className="font-medium px-4 py-3 text-right">Sana</th></tr></thead><tbody>{list.map((r) => <tr key={r.id} className="row-hover transition-colors" style={{ borderTop: `1px solid ${T.border}` }}><td className="px-4 py-3 font-mono text-xs" style={{ color: T.muted }}>{r.id}</td><td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${rc[r.reason]}18`, color: rc[r.reason] }}>{r.reason}</span></td><td className="px-4 py-3" style={{ color: T.text }}>{r.product}</td><td className="px-4 py-3 text-right" style={{ color: T.red }}>−{r.qty}</td><td className="px-4 py-3 text-right text-xs" style={{ color: T.faint }}>{r.date}</td></tr>)}</tbody></table></div></Card>
    </div>
  );
}
