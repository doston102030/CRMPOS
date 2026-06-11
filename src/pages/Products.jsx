import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, Filter, Plus, MoreHorizontal, Pencil, Trash2, Check } from "lucide-react";
import { Card, Bottle, StatusBadge, Field, Select, Modal, Menu, useApp, goldGrad, glass } from "../ui";

const STOCK_FILTERS = ["Barchasi", "Sotuvda", "Kam qolgan", "Tugagan"];

function matchesStock(p, f) {
  if (f === "Barchasi") return true;
  if (f === "Tugagan") return p.stock === 0;
  if (f === "Kam qolgan") return p.stock > 0 && p.stock <= 5;
  return p.stock > 5;
}

function emptyForm(categories) {
  return { name: "", brand: "", size: "", cat: categories[0] || "", barcode: "", buy: "", price: "", stock: "" };
}

function ProductModal({ open, onClose, onSubmit, initial, categories, title }) {
  const { T } = useApp();
  const [form, setForm] = useState(initial);
  useEffect(() => { if (open) setForm(initial); }, [open, initial]);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = () => {
    if (!form.name.trim() || !form.price) return;
    onSubmit({
      ...form,
      buy: +form.buy || 0,
      price: +form.price || 0,
      stock: +form.stock || 0,
    });
  };
  return (
    <Modal open={open} onClose={onClose} title={title} width={460}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nomi" value={form.name} onChange={set("name")} />
          <Field label="Brend" value={form.brand} onChange={set("brand")} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Hajmi" value={form.size} onChange={set("size")} placeholder="100ml" />
          <Select label="Kategoriya" value={form.cat} onChange={set("cat")} options={categories} />
        </div>
        <Field label="Barcode" value={form.barcode} onChange={set("barcode")} mono />
        <div className="grid grid-cols-3 gap-3">
          <Field label="Xarid narxi" value={form.buy} onChange={set("buy")} mono />
          <Field label="Sotuv narxi" value={form.price} onChange={set("price")} mono />
          <Field label="Qoldiq" value={form.stock} onChange={set("stock")} mono />
        </div>
        <button onClick={submit} className="w-full h-11 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Check size={17} /> Saqlash</button>
      </div>
    </Modal>
  );
}

function FilterPopover({ catFilter, setCatFilter, stockFilter, setStockFilter, categories }) {
  const { T } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  const active = catFilter !== "Barchasi" || stockFilter !== "Barchasi";
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((v) => !v)} className="rounded-xl h-10 px-3.5 flex items-center gap-2 text-sm transition-colors" style={active ? { background: "rgba(201,162,75,.12)", border: `1px solid ${T.gold2}`, color: T.gold1 } : { ...glass(T), color: T.muted }}><Filter size={16} /> Filtr{active && <span className="rounded-full" style={{ width: 6, height: 6, background: T.gold1 }} />}</button>
      {open && (
        <div className="absolute right-0 mt-1.5 z-40 rounded-xl p-3.5 w-64 space-y-3 shadow-2xl" style={{ ...glass(T), background: T.surfaceSolid }}>
          <Select label="Kategoriya" value={catFilter} onChange={setCatFilter} options={["Barchasi", ...categories]} />
          <Select label="Holati" value={stockFilter} onChange={setStockFilter} options={STOCK_FILTERS} />
          <button onClick={() => { setCatFilter("Barchasi"); setStockFilter("Barchasi"); }} className="w-full h-9 rounded-xl text-xs font-medium transition-colors" style={{ ...glass(T), color: T.muted }}>Tozalash</button>
        </div>
      )}
    </div>
  );
}

export default function Products() {
  const { T, fmt, products, categories, addProduct, updateProduct, deleteProduct, showToast } = useApp();
  const [q, setQ] = useState("");
  const [catFilter, setCatFilter] = useState("Barchasi");
  const [stockFilter, setStockFilter] = useState("Barchasi");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const empty = useMemo(() => emptyForm(categories), [categories]);

  const rows = products.filter((p) =>
    (p.name + p.brand).toLowerCase().includes(q.toLowerCase()) &&
    (catFilter === "Barchasi" || p.cat === catFilter) &&
    matchesStock(p, stockFilter)
  );

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p); setModalOpen(true); };

  const submit = (data) => {
    if (editing) {
      updateProduct(editing.id, data);
      showToast("Mahsulot yangilandi");
    } else {
      addProduct({ ...data, hue: Math.floor(Math.random() * 360) });
      showToast("Yangi mahsulot qo'shildi");
    }
    setModalOpen(false);
  };

  const remove = (p) => {
    if (window.confirm(`"${p.name}" mahsulotini o'chirishni tasdiqlaysizmi?`)) {
      deleteProduct(p.id);
      showToast("Mahsulot o'chirildi");
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-4 flex items-center justify-between gap-3 flex-wrap" style={{ borderBottom: `1px solid ${T.border}` }}>
        <div className="flex items-center gap-2 rounded-xl px-3.5 h-10 w-72" style={glass(T)}><Search size={16} color={T.muted} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mahsulot qidirish..." className="bg-transparent outline-none text-sm w-full" style={{ color: T.text }} /></div>
        <div className="flex gap-2">
          <FilterPopover catFilter={catFilter} setCatFilter={setCatFilter} stockFilter={stockFilter} setStockFilter={setStockFilter} categories={categories} />
          <button onClick={openAdd} className="rounded-xl h-10 px-4 flex items-center gap-2 text-sm font-semibold" style={{ background: goldGrad(T), color: "#0A0A0C" }}><Plus size={16} /> Yangi</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{ minWidth: 760 }}>
          <thead><tr style={{ color: T.faint }} className="text-left text-xs uppercase tracking-wider"><th className="font-medium px-4 py-3">Mahsulot</th><th className="font-medium px-4 py-3">Barcode</th><th className="font-medium px-4 py-3 text-right">Xarid</th><th className="font-medium px-4 py-3 text-right">Sotuv</th><th className="font-medium px-4 py-3 text-right">Qoldiq</th><th className="font-medium px-4 py-3">Status</th><th className="px-4 py-3"></th></tr></thead>
          <tbody>{rows.map((p) => <tr key={p.id} className="row-hover transition-colors" style={{ borderTop: `1px solid ${T.border}` }}><td className="px-4 py-3"><div className="flex items-center gap-3"><Bottle hue={p.hue} size={38} /><div><div className="font-medium" style={{ color: T.text }}>{p.name}</div><div className="text-xs" style={{ color: T.muted }}>{p.brand} · {p.size}</div></div></div></td><td className="px-4 py-3 font-mono text-xs" style={{ color: T.muted }}>{p.barcode}</td><td className="px-4 py-3 text-right" style={{ color: T.muted }}>{fmt(p.buy)}</td><td className="px-4 py-3 text-right font-medium" style={{ color: T.text }}>{fmt(p.price)}</td><td className="px-4 py-3 text-right" style={{ color: T.text }}>{p.stock}</td><td className="px-4 py-3"><StatusBadge stock={p.stock} /></td><td className="px-4 py-3 text-right">
            <Menu trigger={<button className="rounded-lg w-8 h-8 inline-flex items-center justify-center" style={{ color: T.muted }}><MoreHorizontal size={16} /></button>} items={[
              { label: "Tahrirlash", icon: Pencil, onClick: () => openEdit(p) },
              { label: "O'chirish", icon: Trash2, danger: true, onClick: () => remove(p) },
            ]} />
          </td></tr>)}</tbody>
        </table>
        {rows.length === 0 && <div className="text-center py-10 text-sm" style={{ color: T.faint }}>Mahsulot topilmadi</div>}
      </div>
      <ProductModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={submit} initial={editing || empty} categories={categories} title={editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot"} />
    </Card>
  );
}
