import React, { useEffect, useState } from "react";
import { Gift, Crown, Pencil, Check } from "lucide-react";
import { Card, Field, Modal, VipBadge, useApp, goldGrad, glass } from "../ui";
import { formatNumber } from "../theme";
import { CUSTOMERS } from "../data";

function TierModal({ tier, onClose, onSubmit }) {
  const { T } = useApp();
  const [from, setFrom] = useState("");
  const [pct, setPct] = useState("");
  useEffect(() => {
    if (tier) { setFrom(String(tier.from)); setPct(String(tier.pct)); }
  }, [tier]);
  if (!tier) return null;
  return (
    <Modal open={!!tier} onClose={onClose} title={`${tier.tier} darajasini tahrirlash`} width={380}>
      <div className="space-y-3">
        <Field label="Minimal xarid (so'm)" value={from} onChange={setFrom} mono />
        <Field label="Bonus stavka (%)" value={pct} onChange={setPct} mono />
        <button onClick={() => onSubmit({ from: +from || 0, pct: +pct || 0 })} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Check size={17} /> Saqlash</button>
      </div>
    </Modal>
  );
}

export default function Bonus() {
  const { T, fmt, settings, updateSettings, vipTiers, updateVipTier, showToast } = useApp();
  const [editing, setEditing] = useState(null);
  const colors = { Silver: ["#C0C0C8"], Gold: [T.gold1], Platinum: ["#E5E4E2"] };
  const top = [...CUSTOMERS].sort((a, b) => b.bonus - a.bonus);
  const submit = (patch) => {
    updateVipTier(editing.tier, patch);
    showToast(`${editing.tier} darajasi yangilandi`);
    setEditing(null);
  };
  return (
    <div className="space-y-5">
      <Card className="p-5"><div className="flex items-center gap-2 mb-1"><Gift size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Bonus to'plash qoidasi</span></div><div className="text-sm mb-4" style={{ color: T.muted }}>Har bir xariddan mijozga qaytariladigan foiz</div><div className="flex items-center gap-2 flex-wrap">{[0.5, 1, 1.5, 2].map((r) => <button key={r} onClick={() => updateSettings({ bonusRate: r })} className="px-4 h-10 rounded-xl text-sm transition-all" style={settings.bonusRate === r ? { background: goldGrad(T), color: "#0A0A0C", fontWeight: 600 } : { ...glass(T), color: T.muted }}>{r}%</button>)}<span className="text-sm ml-2" style={{ color: T.faint }}>1 mln so'm = <span style={{ color: T.gold1 }}>{formatNumber(10000 * settings.bonusRate)} bonus</span></span></div></Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{vipTiers.map((t) => { const a = colors[t.tier][0]; return <Card key={t.tier} hover className="p-5" style={{ background: `linear-gradient(160deg, ${a}10, transparent)` }}><div className="flex items-center justify-between mb-4"><span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: a }}><Crown size={18} /> {t.tier}</span><button onClick={() => setEditing(t)} className="rounded-lg w-7 h-7 flex items-center justify-center transition-colors" style={{ color: T.faint }} onMouseEnter={(e) => (e.currentTarget.style.color = T.gold1)} onMouseLeave={(e) => (e.currentTarget.style.color = T.faint)}><Pencil size={15} /></button></div><div className="text-xs" style={{ color: T.faint }}>Minimal xarid</div><div className="text-lg font-semibold mb-3" style={{ color: T.text }}>{fmt(t.from)}</div><div className="flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${T.border}` }}><span className="text-sm" style={{ color: T.muted }}>Bonus stavka</span><span className="font-semibold" style={{ color: a }}>{t.pct}%</span></div></Card>; })}</div>
      <Card className="overflow-hidden"><div className="p-4 font-semibold" style={{ color: T.text, borderBottom: `1px solid ${T.border}` }}>Eng ko'p bonusli mijozlar</div><table className="w-full text-sm"><tbody>{top.map((c, i) => <tr key={i} className="row-hover transition-colors" style={{ borderTop: i ? `1px solid ${T.border}` : "none" }}><td className="px-4 py-3" style={{ color: T.faint, width: 40 }}>{i + 1}</td><td className="px-4 py-3 font-medium" style={{ color: T.text }}>{c.name}</td><td className="px-4 py-3"><VipBadge tier={c.vip} /></td><td className="px-4 py-3 text-right font-semibold" style={{ color: T.gold1 }}>{fmt(c.bonus)}</td></tr>)}</tbody></table></Card>

      <TierModal tier={editing} onClose={() => setEditing(null)} onSubmit={submit} />
    </div>
  );
}
