/* ===================== SOUND ===================== */
let audioCtx = null;
export function playBeep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
  } catch {
    /* audio not available */
  }
}

/* ===================== RECEIPT PRINT ===================== */
export function printReceipt({ shop, items, sub, discAmt, disc, total, pay, fmt }) {
  const win = window.open("", "_blank", "width=380,height=600");
  if (!win) return;
  const payLabel = { naqd: "Naqd", karta: "Karta", aralash: "Aralash" }[pay] || pay;
  const rows = items.map((x) => `
    <tr>
      <td style="padding:4px 0;">${x.name}<br/><span style="color:#888;font-size:11px;">${x.qty} x ${fmt(x.price)}</span></td>
      <td style="padding:4px 0;text-align:right;white-space:nowrap;">${fmt(x.price * x.qty)}</td>
    </tr>`).join("");
  win.document.write(`
    <html>
      <head>
        <title>Chek</title>
        <style>
          body { font-family: 'Courier New', monospace; padding: 16px; color: #111; font-size: 13px; }
          h1 { font-size: 16px; text-align: center; margin: 0 0 4px; letter-spacing: 2px; }
          .sub { text-align: center; color: #555; font-size: 11px; margin-bottom: 12px; }
          table { width: 100%; border-collapse: collapse; }
          hr { border: none; border-top: 1px dashed #999; margin: 8px 0; }
          .row { display: flex; justify-content: space-between; }
          .total { font-size: 15px; font-weight: bold; }
          .footer { text-align: center; margin-top: 14px; font-size: 11px; color: #555; }
        </style>
      </head>
      <body>
        <h1>${shop.shopName || "AROMÉ"}</h1>
        <div class="sub">${shop.address || ""}${shop.phone ? " · " + shop.phone : ""}</div>
        <div class="sub">${new Date().toLocaleString("ru-RU")}</div>
        <hr/>
        <table>${rows}</table>
        <hr/>
        <div class="row"><span>Oraliq summa</span><span>${fmt(sub)}</span></div>
        ${disc > 0 ? `<div class="row"><span>Chegirma (${disc}%)</span><span>−${fmt(discAmt)}</span></div>` : ""}
        <div class="row"><span>To'lov turi</span><span>${payLabel}</span></div>
        <hr/>
        <div class="row total"><span>JAMI</span><span>${fmt(total)}</span></div>
        <div class="footer">Xaridingiz uchun rahmat!<br/>AROMÉ Parfumery</div>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 200);
}

/* ===================== REPORT EXPORT (PRINT/PDF) ===================== */
export function printReport({ shop, period, stats, catProfit, fmt }) {
  const win = window.open("", "_blank", "width=480,height=700");
  if (!win) return;
  const statRows = stats.map((s) => `
    <tr><td style="padding:6px 0;color:#555;">${s.label}</td><td style="padding:6px 0;text-align:right;font-weight:bold;">${s.value}</td></tr>`).join("");
  const catRows = catProfit.map((c) => `
    <tr><td style="padding:6px 0;">${c.name}</td><td style="padding:6px 0;text-align:right;">${fmt(c.profit)}</td></tr>`).join("");
  win.document.write(`
    <html>
      <head>
        <title>Hisobot — ${period}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #111; }
          h1 { font-size: 20px; margin: 0 0 4px; }
          h2 { font-size: 14px; margin: 24px 0 8px; color: #333; }
          .sub { color: #666; font-size: 12px; margin-bottom: 16px; }
          table { width: 100%; border-collapse: collapse; }
          hr { border: none; border-top: 1px solid #ddd; margin: 16px 0; }
        </style>
      </head>
      <body>
        <h1>${shop.shopName || "AROMÉ"} — Hisobot</h1>
        <div class="sub">${period} · ${new Date().toLocaleString("ru-RU")}</div>
        <hr/>
        <h2>Asosiy ko'rsatkichlar</h2>
        <table>${statRows}</table>
        <h2>Kategoriya bo'yicha foyda</h2>
        <table>${catRows}</table>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 200);
}
