import React from "react";
import { Card, VipBadge, useApp } from "../ui";
import { CUSTOMERS } from "../data";

export default function Customers() {
  const { T, fmt } = useApp();
  return (
    <Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 680 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: T.faint }}><th className="font-medium px-4 py-3">Mijoz</th><th className="font-medium px-4 py-3">Telefon</th><th className="font-medium px-4 py-3 text-right">Jami xarid</th><th className="font-medium px-4 py-3 text-right">Bonus</th><th className="font-medium px-4 py-3">Status</th></tr></thead><tbody>{CUSTOMERS.map((c, i) => <tr key={i} className="row-hover transition-colors" style={{ borderTop: `1px solid ${T.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded-full flex items-center justify-center text-xs font-semibold" style={{ width: 36, height: 36, background: "rgba(201,162,75,.14)", color: T.gold1 }}>{c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div><span className="font-medium" style={{ color: T.text }}>{c.name}</span></div></td><td className="px-4 py-3 font-mono text-xs" style={{ color: T.muted }}>{c.phone}</td><td className="px-4 py-3 text-right font-medium" style={{ color: T.text }}>{fmt(c.spent)}</td><td className="px-4 py-3 text-right" style={{ color: T.gold1 }}>{fmt(c.bonus)}</td><td className="px-4 py-3"><VipBadge tier={c.vip} /></td></tr>)}</tbody></table></div></Card>
  );
}
