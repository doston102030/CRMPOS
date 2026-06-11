import React, { useState } from "react";
import { Plus, BookUser, Users, AlertTriangle, CheckCircle2, Check, Phone } from "lucide-react";
import { Card, StatCard, Field, useApp, goldGrad } from "../ui";

export default function Qarz() {
  const { T, fmt, debtors, addDebtor, markDebtorPaid, showToast } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [due, setDue] = useState("");
  const active = debtors.filter((d) => d.status !== "paid");
  const totalDebt = active.reduce((s, d) => s + d.amount, 0);
  const overdue = active.filter((d) => d.status === "overdue");
  const paidToday = debtors.filter((d) => d.status === "paid").reduce((s, d) => s + d.amount, 0);
  const add = () => {
    if (!name || !amount) return;
    addDebtor({ name, phone: phone || "—", amount: +amount, due: due || "Muddatsiz", status: "active" });
    showToast("Qarz daftarchaga yozildi");
    setName(""); setPhone(""); setAmount(""); setDue("");
  };
  const pay = (id) => { markDebtorPaid(id); showToast("To'lov qayd etildi"); };
  const sc = { active: [T.gold1, "Muddatida"], overdue: [T.red, "Muddati o'tgan"], paid: [T.green, "To'langan"] };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Jami qarz" value={fmt(totalDebt)} icon={BookUser} accent={T.gold1} />
        <StatCard label="Qarzdorlar" value={active.length + " ta"} icon={Users} accent={T.blue} />
        <StatCard label="Muddati o'tgan" value={overdue.length + " ta"} icon={AlertTriangle} accent={T.red} />
        <StatCard label="To'langan (bugun)" value={fmt(paidToday)} icon={CheckCircle2} accent={T.green} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 items-start">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4"><Plus size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Yangi qarz yozish</span></div>
          <div className="space-y-3">
            <Field label="Mijoz ismi" value={name} onChange={setName} />
            <Field label="Telefon raqami" value={phone} onChange={setPhone} mono />
            <Field label="Qarz summasi (so'm)" value={amount} onChange={setAmount} />
            <Field label="To'lash muddati" value={due} onChange={setDue} />
            <button onClick={add} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={17} /> Daftarchaga yozish</button>
          </div>
        </Card>
        <Card className="overflow-hidden">
          <div className="p-4 font-semibold flex items-center gap-2" style={{ color: T.text, borderBottom: `1px solid ${T.border}` }}><BookUser size={18} color={T.gold1} /> Qarzdorlar ro'yxati</div>
          <div className="divide-y" style={{ borderColor: T.border }}>
            {debtors.map((d) => {
              const [col, lbl] = sc[d.status];
              return (
                <div key={d.id} className="flex items-center gap-3 p-4 row-hover transition-colors flex-wrap" style={{ borderTop: `1px solid ${T.border}`, opacity: d.status === "paid" ? 0.55 : 1 }}>
                  <div className="rounded-full flex items-center justify-center text-xs font-semibold shrink-0" style={{ width: 40, height: 40, background: `${col}18`, color: col }}>{d.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium" style={{ color: T.text }}>{d.name}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: T.faint }}><Phone size={11} /> {d.phone}</div>
                  </div>
                  <div className="text-right hidden sm:block"><div className="text-xs" style={{ color: T.faint }}>Muddat</div><div className="text-sm" style={{ color: d.status === "overdue" ? T.red : T.muted }}>{d.due}</div></div>
                  <div className="text-right"><div className="text-base font-semibold" style={{ color: d.status === "paid" ? T.green : T.text }}>{fmt(d.amount)}</div><span className="text-[11px]" style={{ color: col }}>{lbl}</span></div>
                  {d.status !== "paid" ? (
                    <button onClick={() => pay(d.id)} className="rounded-xl h-10 px-3 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-all shrink-0" style={{ background: `${T.green}18`, color: T.green, border: `1px solid ${T.green}44` }}><Check size={14} /> To'landi</button>
                  ) : (
                    <span className="rounded-xl h-10 px-3 text-xs flex items-center gap-1.5 shrink-0" style={{ color: T.green }}><CheckCircle2 size={14} /> Yopildi</span>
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
