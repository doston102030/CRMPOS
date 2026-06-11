import React, { useState } from "react";
import { Plus, Tags, FolderPlus, X, Check } from "lucide-react";
import { Card, PageHeader, Field, Modal, useApp, goldGrad } from "../ui";

export default function Categories() {
  const { T, fmt, products, categories, addCategory, deleteCategory, showToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");

  const cats = categories.map((catName) => {
    const items = products.filter((p) => p.cat === catName);
    return { name: catName, count: items.length, stock: items.reduce((s, p) => s + p.stock, 0), val: items.reduce((s, p) => s + p.price * p.stock, 0), hue: items[0]?.hue ?? 40 };
  });

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (categories.includes(trimmed)) { showToast("Bu kategoriya allaqachon mavjud", "error"); return; }
    addCategory(trimmed);
    showToast("Kategoriya qo'shildi");
    setName("");
    setModalOpen(false);
  };

  const remove = (c) => {
    const msg = c.count > 0
      ? `"${c.name}" kategoriyasida ${c.count} ta mahsulot bor. Baribir o'chirilsinmi?`
      : `"${c.name}" kategoriyasini o'chirishni tasdiqlaysizmi?`;
    if (window.confirm(msg)) {
      deleteCategory(c.name);
      showToast("Kategoriya o'chirildi");
    }
  };

  return (
    <div>
      <PageHeader title="Kategoriyalar" sub="Mahsulot guruhlari" action={<button onClick={() => setModalOpen(true)} className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={16} /> Kategoriya</button>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cats.map((c) => (
          <Card key={c.name} hover className="p-5 relative group">
            <button onClick={() => remove(c)} className="absolute top-3 right-3 rounded-lg w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: T.faint }} title="O'chirish"><X size={14} /></button>
            <div className="flex items-center gap-3 mb-4"><div className="rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: `hsl(${c.hue} 50% 20%)` }}><Tags size={20} color={`hsl(${c.hue} 70% 70%)`} /></div><div><div className="font-semibold" style={{ color: T.text }}>{c.name}</div><div className="text-xs" style={{ color: T.muted }}>{c.count} ta mahsulot</div></div></div>
            <div className="flex justify-between text-sm pt-3" style={{ borderTop: `1px solid ${T.border}` }}><div><div className="text-xs" style={{ color: T.faint }}>Qoldiq</div><div style={{ color: T.text }}>{c.stock} dona</div></div><div className="text-right"><div className="text-xs" style={{ color: T.faint }}>Qiymati</div><div style={{ background: goldGrad(T), WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{fmt(c.val)}</div></div></div>
          </Card>
        ))}
        <button onClick={() => setModalOpen(true)} className="rounded-2xl flex flex-col items-center justify-center gap-2 transition-all" style={{ border: `1px dashed ${T.borderStrong}`, color: T.muted, minHeight: 150 }} onMouseEnter={(e) => (e.currentTarget.style.borderColor = T.gold2)} onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.borderStrong)}><FolderPlus size={24} /><span className="text-sm">Yangi kategoriya qo'shish</span></button>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Yangi kategoriya" width={380}>
        <div className="space-y-3">
          <Field label="Kategoriya nomi" value={name} onChange={setName} placeholder="Masalan: Niche" />
          <button onClick={submit} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Check size={17} /> Qo'shish</button>
        </div>
      </Modal>
    </div>
  );
}
