import React, { useState } from "react";
import { Store, Receipt, Sparkles } from "lucide-react";
import { Card, Field, Select, Toggle, useApp, goldGrad } from "../ui";
import { CURRENCIES } from "../theme";

export default function Settings() {
  const { T, themeMode, toggleTheme, settings, updateSettings, showToast } = useApp();
  const [shop, setShop] = useState(settings.shopName);
  const [phone, setPhone] = useState(settings.phone);
  const [addr, setAddr] = useState(settings.address);

  const save = () => {
    updateSettings({ shopName: shop, phone, address: addr });
    showToast("Saqlandi");
  };

  const toggles = [
    { key: "dark", title: "Dark Mode", sub: "Qorong'i premium tema", on: themeMode === "dark", onClick: toggleTheme },
    { key: "receipt", title: "Chek avtomatik chiqsin", sub: "Savdo yakunlangach print", on: settings.receipt, onClick: () => updateSettings({ receipt: !settings.receipt }) },
    { key: "sound", title: "Tovushli signal", sub: "Mahsulot qo'shilganda", on: settings.sound, onClick: () => updateSettings({ sound: !settings.sound }) },
    { key: "lowAlert", title: "Kam qolgan ogohlantirish", sub: "5 donadan kam bo'lsa", on: settings.lowAlert, onClick: () => updateSettings({ lowAlert: !settings.lowAlert }) },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4"><Store size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Do'kon ma'lumotlari</span></div>
        <div className="space-y-3">
          <Field label="Do'kon nomi" value={shop} onChange={setShop} />
          <Field label="Telefon" value={phone} onChange={setPhone} mono />
          <Field label="Manzil" value={addr} onChange={setAddr} />
          <Select label="Valyuta" value={settings.currency} onChange={(v) => updateSettings({ currency: v })} options={Object.keys(CURRENCIES)} />
        </div>
      </Card>
      <div className="space-y-5">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4"><Receipt size={18} color={T.gold1} /><span className="font-semibold" style={{ color: T.text }}>Chek va interfeys</span></div>
          {toggles.map((t) => (
            <div key={t.key} className="flex items-center justify-between py-3" style={{ borderTop: `1px solid ${T.border}` }}>
              <div><div className="text-sm" style={{ color: T.text }}>{t.title}</div><div className="text-xs" style={{ color: T.faint }}>{t.sub}</div></div>
              <Toggle on={t.on} onClick={t.onClick} />
            </div>
          ))}
        </Card>
        <Card className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: "rgba(201,162,75,.12)" }}><Sparkles size={20} color={T.gold1} /></div>
            <div><div className="font-semibold" style={{ color: T.text }}>AROMÉ POS</div><div className="text-xs" style={{ color: T.faint }}>Versiya 1.0 · Premium</div></div>
          </div>
          <button onClick={save} className="rounded-xl h-10 px-4 text-sm font-semibold active:scale-[0.98] transition-all" style={{ background: goldGrad(T), color: "#0A0A0C" }}>Saqlash</button>
        </Card>
      </div>
    </div>
  );
}
