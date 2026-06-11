import {
  LayoutDashboard, Package, Tags, Warehouse, ArrowDownToLine,
  ArrowUpFromLine, Users, Gift, FileBarChart, LineChart as LineIcon, UserCog,
  Settings, BookUser,
} from "lucide-react";

/* ===================== DATA ===================== */
export const CATS_INIT = ["Erkaklar", "Ayollar", "Uniseks", "Arab", "Lyuks"];
export const PRODUCTS_INIT = [
  { id: 1, name: "Sauvage EDP", brand: "Dior", size: "100ml", cat: "Erkaklar", barcode: "478001", buy: 720000, price: 1150000, stock: 14, hue: 205 },
  { id: 2, name: "Bleu EDP", brand: "Chanel", size: "100ml", cat: "Erkaklar", barcode: "478002", buy: 980000, price: 1490000, stock: 7, hue: 220 },
  { id: 3, name: "Oud Wood", brand: "Tom Ford", size: "50ml", cat: "Uniseks", barcode: "478003", buy: 1450000, price: 2200000, stock: 3, hue: 28 },
  { id: 4, name: "Aventus", brand: "Creed", size: "100ml", cat: "Erkaklar", barcode: "478004", buy: 2100000, price: 3100000, stock: 5, hue: 8 },
  { id: 5, name: "Libre EDP", brand: "YSL", size: "90ml", cat: "Ayollar", barcode: "478005", buy: 760000, price: 1290000, stock: 11, hue: 280 },
  { id: 6, name: "Khamrah", brand: "Lattafa", size: "100ml", cat: "Arab", barcode: "478006", buy: 180000, price: 390000, stock: 22, hue: 36 },
  { id: 7, name: "Good Girl", brand: "Carolina H.", size: "80ml", cat: "Ayollar", barcode: "478007", buy: 690000, price: 1190000, stock: 9, hue: 330 },
  { id: 8, name: "Eros EDT", brand: "Versace", size: "100ml", cat: "Erkaklar", barcode: "478008", buy: 540000, price: 950000, stock: 0, hue: 150 },
  { id: 9, name: "Baccarat 540", brand: "MFK", size: "70ml", cat: "Lyuks", barcode: "478009", buy: 2400000, price: 3600000, stock: 2, hue: 45 },
  { id: 10, name: "Yara", brand: "Lattafa", size: "100ml", cat: "Ayollar", barcode: "478010", buy: 150000, price: 350000, stock: 31, hue: 300 },
  { id: 11, name: "Code Parfum", brand: "Armani", size: "75ml", cat: "Erkaklar", barcode: "478011", buy: 620000, price: 1090000, stock: 6, hue: 0 },
  { id: 12, name: "Asad", brand: "Lattafa", size: "100ml", cat: "Arab", barcode: "478012", buy: 170000, price: 370000, stock: 18, hue: 18 },
];
export const SALES_TREND = [{ d: "Du", v: 4.2 }, { d: "Se", v: 5.8 }, { d: "Ch", v: 5.1 }, { d: "Pa", v: 7.4 }, { d: "Ju", v: 9.2 }, { d: "Sh", v: 12.6 }, { d: "Ya", v: 8.9 }];
export const TOP_PERFUMES = [
  { name: "Sauvage EDP", brand: "Dior", sold: 42, hue: 205 }, { name: "Khamrah", brand: "Lattafa", sold: 38, hue: 36 },
  { name: "Bleu EDP", brand: "Chanel", sold: 29, hue: 220 }, { name: "Yara", brand: "Lattafa", sold: 27, hue: 300 },
  { name: "Aventus", brand: "Creed", sold: 21, hue: 8 },
];
export const RECENT = [
  { id: "#10428", who: "Bekzod A.", items: 2, sum: 2640000, pay: "Karta", t: "2 daq oldin" },
  { id: "#10427", who: "Mehmon", items: 1, sum: 390000, pay: "Naqd", t: "18 daq oldin" },
  { id: "#10426", who: "Dilnoza K.", items: 3, sum: 3830000, pay: "Aralash", t: "41 daq oldin" },
  { id: "#10425", who: "Sardor T.", items: 1, sum: 1150000, pay: "Karta", t: "1 soat oldin" },
];
export const CUSTOMERS = [
  { name: "Dilnoza Karimova", phone: "+998 90 123 45 67", spent: 18400000, bonus: 184000, vip: "Platinum" },
  { name: "Bekzod Aliyev", phone: "+998 91 234 56 78", spent: 9200000, bonus: 92000, vip: "Gold" },
  { name: "Sardor Tursunov", phone: "+998 93 345 67 89", spent: 4100000, bonus: 41000, vip: "Silver" },
  { name: "Madina Yusupova", phone: "+998 97 456 78 90", spent: 12700000, bonus: 127000, vip: "Gold" },
  { name: "Jasur Rahimov", phone: "+998 99 567 89 01", spent: 1850000, bonus: 18500, vip: "Silver" },
];
export const SUPPLIERS = ["Lattafa Distribution", "Lux Parfum Import", "Dubai Aromas", "Euro Cosmetics"];
export const STOCK_LOG_INIT = [
  { type: "in", product: "Khamrah", qty: 20, who: "Rustam B.", t: "10:24", note: "Kirim · Lattafa Distribution" },
  { type: "out", product: "Sauvage EDP", qty: 1, who: "Aziza N.", t: "10:02", note: "Sotuv #10428" },
  { type: "out", product: "Eros EDT", qty: 2, who: "Aziza N.", t: "09:50", note: "Sotuv #10427" },
  { type: "in", product: "Yara", qty: 15, who: "Rustam B.", t: "Kecha", note: "Kirim · Dubai Aromas" },
  { type: "out", product: "Oud Wood", qty: 1, who: "Doston", t: "Kecha", note: "Chiqim · Buzilgan" },
];
export const INTAKE_INIT = [
  { id: "K-0042", supplier: "Lattafa Distribution", product: "Khamrah", qty: 20, buy: 180000, date: "Bugun 10:24" },
  { id: "K-0041", supplier: "Dubai Aromas", product: "Yara", qty: 15, buy: 150000, date: "Kecha 16:10" },
];
export const WRITEOFF_INIT = [
  { id: "C-0019", reason: "Buzilgan", product: "Oud Wood", qty: 1, date: "Kecha 14:20" },
  { id: "C-0018", reason: "Qaytarilgan", product: "Bleu EDP", qty: 1, date: "Kecha 12:05" },
];
export const USERS_INIT = [
  { id: 1, name: "Doston", role: "Administrator", status: "Faol", last: "Hozir" },
  { id: 2, name: "Aziza Nazarova", role: "Kassir", status: "Faol", last: "5 daq oldin" },
  { id: 3, name: "Rustam Bekmurodov", role: "Omborchi", status: "Faol", last: "1 soat oldin" },
  { id: 4, name: "Kamola Saidova", role: "Kassir", status: "Nofaol", last: "2 kun oldin" },
];
export const VIP_DEFAULT = [{ tier: "Silver", from: 1000000, pct: 1 }, { tier: "Gold", from: 8000000, pct: 2 }, { tier: "Platinum", from: 15000000, pct: 3 }];
export const DEBTORS_INIT = [
  { id: 1, name: "Akmal Yo'ldoshev", phone: "+998 90 111 22 33", amount: 1490000, due: "15-iyun", status: "active" },
  { id: 2, name: "Nilufar Sobirova", phone: "+998 93 222 33 44", amount: 390000, due: "8-iyun", status: "overdue" },
  { id: 3, name: "Sherzod Qodirov", phone: "+998 97 333 44 55", amount: 2200000, due: "20-iyun", status: "active" },
  { id: 4, name: "Gulnora Ahmedova", phone: "+998 91 444 55 66", amount: 850000, due: "5-iyun", status: "overdue" },
];

export const NAV = [
  { id: "dashboard", label: "Boshqaruv paneli", icon: LayoutDashboard, hint: "Umumiy ko'rsatkichlar" },
  { id: "products", label: "Mahsulotlar", icon: Package, hint: "Atirlar ro'yxati" },
  { id: "categories", label: "Kategoriyalar", icon: Tags, hint: "Guruhlar" },
  { id: "warehouse", label: "Ombor", icon: Warehouse, hint: "Qoldiq va harakatlar" },
  { id: "kirim", label: "Kirim", icon: ArrowDownToLine, hint: "Mahsulot qabul qilish" },
  { id: "chiqim", label: "Chiqim", icon: ArrowUpFromLine, hint: "Hisobdan chiqarish" },
  { id: "customers", label: "Mijozlar", icon: Users, hint: "Mijozlar bazasi" },
  { id: "qarz", label: "Qarz daftarcha", icon: BookUser, hint: "Qarzdorlar va to'lovlar" },
  { id: "bonus", label: "Bonus tizimi", icon: Gift, hint: "VIP va bonuslar" },
  { id: "reports", label: "Hisobotlar", icon: FileBarChart, hint: "Savdo hisoboti" },
  { id: "analytics", label: "Analitika", icon: LineIcon, hint: "Grafiklar" },
  { id: "users", label: "Foydalanuvchilar", icon: UserCog, hint: "Xodimlar" },
  { id: "settings", label: "Sozlamalar", icon: Settings, hint: "Tizim sozlamalari" },
];
