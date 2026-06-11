import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { THEMES, formatMoney } from "./theme";
import {
  CATS_INIT, PRODUCTS_INIT, USERS_INIT, VIP_DEFAULT, DEBTORS_INIT, STOCK_LOG_INIT,
} from "./data";

export const LOW_STOCK_THRESHOLD = 5;

const SETTINGS_KEY = "arome.settings";
const THEME_KEY = "arome.theme";

const DEFAULT_SETTINGS = {
  shopName: "AROMÉ Parfumery",
  phone: "+998 71 200 00 00",
  address: "Toshkent sh., Amir Temur 12",
  currency: "So'm (UZS)",
  receipt: true,
  sound: false,
  lowAlert: true,
  bonusRate: 1,
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function loadTheme() {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return JSON.parse(raw) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [themeMode, setThemeMode] = useState(loadTheme);
  const [settings, setSettings] = useState(() => loadJSON(SETTINGS_KEY, DEFAULT_SETTINGS));
  const [products, setProducts] = useState(PRODUCTS_INIT);
  const [categories, setCategories] = useState(CATS_INIT);
  const [users, setUsers] = useState(USERS_INIT);
  const [vipTiers, setVipTiers] = useState(VIP_DEFAULT);
  const [debtors, setDebtors] = useState(DEBTORS_INIT);
  const [stockLog, setStockLog] = useState(STOCK_LOG_INIT);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, JSON.stringify(themeMode));
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    document.body.style.background = THEMES[themeMode].bg;
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.style.setProperty("--scrollbar-thumb", THEMES[themeMode].scrollThumb);
  }, [themeMode]);

  const showToast = useCallback((msg, kind = "ok") => {
    setToast({ msg, kind, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setThemeMode((m) => (m === "dark" ? "light" : "dark"));
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const addProduct = useCallback((p) => {
    setProducts((list) => [{ ...p, id: Math.max(0, ...list.map((x) => x.id)) + 1 }, ...list]);
  }, []);
  const updateProduct = useCallback((id, patch) => {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);
  const deleteProduct = useCallback((id) => {
    setProducts((list) => list.filter((p) => p.id !== id));
  }, []);
  const adjustStock = useCallback((id, delta, log) => {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
    if (log) setStockLog((l) => [log, ...l]);
  }, []);

  const addCategory = useCallback((name) => {
    setCategories((list) => (list.includes(name) ? list : [...list, name]));
  }, []);
  const deleteCategory = useCallback((name) => {
    setCategories((list) => list.filter((c) => c !== name));
  }, []);

  const addUser = useCallback((u) => {
    setUsers((list) => [{ ...u, id: Math.max(0, ...list.map((x) => x.id)) + 1, status: "Faol", last: "Hozir" }, ...list]);
  }, []);
  const toggleUserStatus = useCallback((id) => {
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, status: u.status === "Faol" ? "Nofaol" : "Faol" } : u)));
  }, []);
  const deleteUser = useCallback((id) => {
    setUsers((list) => list.filter((u) => u.id !== id));
  }, []);

  const updateVipTier = useCallback((tier, patch) => {
    setVipTiers((list) => list.map((v) => (v.tier === tier ? { ...v, ...patch } : v)));
  }, []);

  const addDebtor = useCallback((d) => {
    setDebtors((list) => [{ ...d, id: Date.now() }, ...list]);
  }, []);
  const markDebtorPaid = useCallback((id) => {
    setDebtors((list) => list.map((d) => (d.id === id ? { ...d, status: "paid" } : d)));
  }, []);

  const fmt = useCallback((n) => formatMoney(n, settings.currency), [settings.currency]);

  const T = THEMES[themeMode];

  const lowStock = useMemo(
    () => products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD),
    [products]
  );
  const outStock = useMemo(() => products.filter((p) => p.stock === 0), [products]);
  const overdueDebtors = useMemo(
    () => debtors.filter((d) => d.status === "overdue"),
    [debtors]
  );

  const value = {
    themeMode, T, toggleTheme,
    settings, updateSettings,
    fmt,
    products, addProduct, updateProduct, deleteProduct, adjustStock,
    categories, addCategory, deleteCategory,
    users, addUser, toggleUserStatus, deleteUser,
    vipTiers, updateVipTier,
    debtors, addDebtor, markDebtorPaid, overdueDebtors,
    stockLog, setStockLog,
    lowStock, outStock,
    toast, showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
