/* ===================== THEME ===================== */
export const THEMES = {
  dark: {
    mode: "dark",
    bg: "#0A0A0C", bg2: "#0E0E11",
    surface: "rgba(255,255,255,0.035)", surfaceSolid: "#16161A",
    border: "rgba(255,255,255,0.08)", borderStrong: "rgba(255,255,255,0.14)",
    text: "#F4F2EE", muted: "#8A8A93", faint: "#5A5A62",
    gold1: "#E8CE8B", gold2: "#C9A24B",
    green: "#34D399", red: "#F87171", blue: "#7DA9F8",
    glow1: "rgba(201,162,75,.12)", glow2: "rgba(201,162,75,.10)",
    accent: "rgba(201,162,75,.12)",
    goldShadow: "0 8px 28px rgba(201,162,75,.4)",
    goldShadowMd: "0 6px 18px rgba(201,162,75,.3)",
    goldShadowSm: "0 4px 16px rgba(201,162,75,.35)",
    overlay: "rgba(0,0,0,.55)",
    scrollThumb: "rgba(255,255,255,.08)",
    gridLine: "rgba(255,255,255,.05)", chartHover: "rgba(255,255,255,.04)",
  },
  light: {
    mode: "light",
    bg: "#F6F4EF", bg2: "#FFFFFF",
    surface: "rgba(20,16,8,0.035)", surfaceSolid: "#FFFFFF",
    border: "rgba(20,16,8,0.09)", borderStrong: "rgba(20,16,8,0.16)",
    text: "#201D17", muted: "#6F6A60", faint: "#A29C8F",
    gold1: "#B8893A", gold2: "#8C6A1F",
    green: "#0E9467", red: "#DC2626", blue: "#3458C4",
    glow1: "rgba(184,137,58,.06)", glow2: "rgba(184,137,58,.05)",
    accent: "rgba(184,137,58,.10)",
    goldShadow: "0 8px 22px rgba(184,137,58,.18)",
    goldShadowMd: "0 6px 14px rgba(184,137,58,.14)",
    goldShadowSm: "0 4px 12px rgba(184,137,58,.16)",
    overlay: "rgba(20,16,8,.35)",
    scrollThumb: "rgba(20,16,8,.14)",
    gridLine: "rgba(20,16,8,.06)", chartHover: "rgba(20,16,8,.045)",
  },
};

export const goldGrad = (T) => `linear-gradient(135deg, ${T.gold1} 0%, ${T.gold2} 100%)`;
export const goldText = (T) => ({ background: goldGrad(T), WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" });
export const glass = (T) => ({ background: T.surface, border: `1px solid ${T.border}`, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" });
export const display = { fontFamily: "'Playfair Display', Georgia, serif" };
export const tip = (T) => ({ background: T.surfaceSolid, border: `1px solid ${T.border}`, borderRadius: 12, color: T.text });

/* ===================== CURRENCY ===================== */
export function formatNumber(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
export const CURRENCIES = {
  "So'm (UZS)": { code: "UZS", rate: 1, format: (n) => formatNumber(n) + " so'm" },
  USD: { code: "USD", rate: 1 / 12650, format: (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  EUR: { code: "EUR", rate: 1 / 13700, format: (n) => "€" + n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
};
export function formatMoney(amount, currencyKey) {
  const cur = CURRENCIES[currencyKey] || CURRENCIES["So'm (UZS)"];
  return cur.format(amount * cur.rate);
}
