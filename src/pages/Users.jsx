import React, { useState } from "react";
import { Plus, Shield, MoreHorizontal, UserCheck, UserX, Trash2, Check } from "lucide-react";
import { PageHeader, Card, Field, Select, Modal, Menu, useApp, goldGrad } from "../ui";

const ROLES = ["Administrator", "Kassir", "Omborchi"];

function UserModal({ open, onClose, onSubmit }) {
  const { T } = useApp();
  const [name, setName] = useState("");
  const [role, setRole] = useState(ROLES[1]);
  const submit = () => {
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), role });
    setName(""); setRole(ROLES[1]);
  };
  return (
    <Modal open={open} onClose={onClose} title="Yangi xodim" width={380}>
      <div className="space-y-3">
        <Field label="Ism familiya" value={name} onChange={setName} />
        <Select label="Lavozim" value={role} onChange={setRole} options={ROLES} />
        <button onClick={submit} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Check size={17} /> Qo'shish</button>
      </div>
    </Modal>
  );
}

export default function UsersPage() {
  const { T, users, addUser, toggleUserStatus, deleteUser, showToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const rc = { Administrator: T.gold1, Kassir: T.blue, Omborchi: T.green };

  const submit = (u) => {
    addUser(u);
    showToast("Xodim qo'shildi");
    setModalOpen(false);
  };
  const remove = (u) => {
    if (u.role === "Administrator") { showToast("Administratorni o'chirib bo'lmaydi", "error"); return; }
    if (window.confirm(`"${u.name}"ni o'chirishni tasdiqlaysizmi?`)) {
      deleteUser(u.id);
      showToast("Xodim o'chirildi");
    }
  };
  const toggle = (u) => {
    if (u.role === "Administrator") { showToast("Administrator holatini o'zgartirib bo'lmaydi", "error"); return; }
    toggleUserStatus(u.id);
  };

  return (
    <div>
      <PageHeader title="Foydalanuvchilar" sub="Xodimlar va ruxsatlar" action={<button onClick={() => setModalOpen(true)} className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={16} /> Xodim</button>} />
      <Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 620 }}><thead><tr className="text-left text-xs uppercase tracking-wider" style={{ color: T.faint }}><th className="font-medium px-4 py-3">Xodim</th><th className="font-medium px-4 py-3">Lavozim</th><th className="font-medium px-4 py-3">Holati</th><th className="font-medium px-4 py-3">Oxirgi faollik</th><th className="px-4 py-3"></th></tr></thead><tbody>{users.map((u) => <tr key={u.id} className="row-hover transition-colors" style={{ borderTop: `1px solid ${T.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded-full flex items-center justify-center text-xs font-semibold" style={{ width: 36, height: 36, background: `${rc[u.role]}18`, color: rc[u.role] }}>{u.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div><span className="font-medium" style={{ color: T.text }}>{u.name}</span></div></td><td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full" style={{ background: `${rc[u.role]}18`, color: rc[u.role] }}><Shield size={11} /> {u.role}</span></td><td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 text-xs" style={{ color: u.status === "Faol" ? T.green : T.faint }}><span style={{ width: 7, height: 7, borderRadius: 99, background: u.status === "Faol" ? T.green : T.faint }} /> {u.status}</span></td><td className="px-4 py-3 text-xs" style={{ color: T.muted }}>{u.last}</td><td className="px-4 py-3 text-right">
        <Menu trigger={<button className="rounded-lg w-8 h-8 inline-flex items-center justify-center" style={{ color: T.muted }}><MoreHorizontal size={16} /></button>} items={[
          { label: u.status === "Faol" ? "Faolsizlantirish" : "Faollashtirish", icon: u.status === "Faol" ? UserX : UserCheck, onClick: () => toggle(u) },
          { label: "O'chirish", icon: Trash2, danger: true, onClick: () => remove(u) },
        ]} />
      </td></tr>)}</tbody></table></div></Card>
      <UserModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={submit} />
    </div>
  );
}
