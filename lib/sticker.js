import qrcode from 'qrcode-generator';

function rr(x, px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }

export function qrDots(x, text, px, py, sz) {
  // Scan-safe: solid square finder patterns, round data dots, 3-module quiet zone.
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), Q = 3, m = sz / (n + 2 * Q), ox = px + Q * m, oy = py + Q * m;
  x.fillStyle = '#fff'; x.fillRect(px, py, sz, sz); x.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if ((r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7) || !q.isDark(r, c)) continue;
    x.beginPath(); x.arc(ox + (c + 0.5) * m, oy + (r + 0.5) * m, m * 0.5, 0, 6.2832); x.fill();
  }
  [[0, 0], [0, n - 7], [n - 7, 0]].forEach((p) => {
    const fx = ox + p[1] * m, fy = oy + p[0] * m;
    x.fillStyle = '#000'; x.fillRect(fx, fy, 7 * m, 7 * m);
    x.fillStyle = '#fff'; x.fillRect(fx + m, fy + m, 5 * m, 5 * m);
    x.fillStyle = '#000'; x.fillRect(fx + 2 * m, fy + 2 * m, 3 * m, 3 * m);
  });
}

function wrapTxt(x, t, max) { const w = t.split(' '), L = []; let l = ''; w.forEach((s) => { const n = l ? l + ' ' + s : s; if (x.measureText(n).width > max && l) { L.push(l); l = s; } else l = n; }); if (l) L.push(l); return L.slice(0, 3); }
function star(x, cx, cy, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); const g = x.createLinearGradient(cx, cy - r, cx, cy + r); g.addColorStop(0, '#fbbf24'); g.addColorStop(1, '#f59e0b'); x.fillStyle = g; x.fill(); }
function gLogo(x, px, py) {
  x.save(); x.translate(px, py); x.scale(4, 4);
  [['#4285F4', 'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'], ['#34A853', 'M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'], ['#FBBC05', 'M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'], ['#EA4335', 'M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z']].forEach((p) => { x.fillStyle = p[0]; x.fill(new Path2D(p[1])); });
  x.restore();
}

export function makeSticker(name, link, host, img) {
  const Wd = 1150, H = 1750, c = document.createElement('canvas'); c.width = Wd; c.height = H;
  const x = c.getContext('2d'), cx = Wd / 2, F = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  const g = x.createLinearGradient(0, 0, Wd, H); g.addColorStop(0, '#667eea'); g.addColorStop(0.5, '#764ba2'); g.addColorStop(1, '#f97316');
  x.fillStyle = g; rr(x, 0, 0, Wd, H, 110); x.fill();
  x.fillStyle = '#faf8fd'; rr(x, 57, 57, Wd - 114, H - 114, 100); x.fill();
  x.beginPath(); x.arc(cx, 215, 125, 0, 6.2832); x.fillStyle = '#fff'; x.fill();
  const rg = x.createLinearGradient(cx - 125, 90, cx + 125, 340); rg.addColorStop(0, '#667eea'); rg.addColorStop(1, '#f97316'); x.lineWidth = 14; x.strokeStyle = rg; x.stroke();
  x.textAlign = 'center';
  if (img) { x.save(); x.beginPath(); x.arc(cx, 215, 112, 0, 6.2832); x.clip(); const s = Math.min(210 / img.width, 210 / img.height), w = img.width * s, h = img.height * s; x.drawImage(img, cx - w / 2, 215 - h / 2, w, h); x.restore(); }
  else { x.fillStyle = '#764ba2'; x.font = '700 120px ' + F; x.textBaseline = 'middle'; x.fillText(name.charAt(0).toUpperCase(), cx, 222); }
  x.textBaseline = 'alphabetic'; x.fillStyle = '#1f2937'; x.font = '700 54px ' + F;
  let y = 400; wrapTxt(x, name, 960).forEach((l) => { x.fillText(l, cx, y); y += 64; });
  const tg = x.createLinearGradient(cx - 190, 0, cx + 190, 0); tg.addColorStop(0, '#667eea'); tg.addColorStop(1, '#764ba2');
  x.fillStyle = tg; x.font = '800 88px ' + F; x.fillText('Review us', cx, y + 30);
  const sy = y + 100; for (let k = 0; k < 5; k++) star(x, cx - 160 + k * 80, sy, 34);
  const qy = sy + 60; qrDots(x, link, 309, qy, 532);
  x.fillStyle = '#6b7280'; x.font = '700 42px ' + F; x.fillText('Scan to share your experience', cx, qy + 617);
  gLogo(x, cx - 48, qy + 660);
  x.font = '600 30px ' + F; x.fillText('powered by ' + host, cx, qy + 820);
  return c;
}

export function loadImage(src) {
  return new Promise((res) => { if (!src) return res(null); const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}

export async function downloadSticker({ name, slug, link, baseUrl, logo }) {
  const img = await loadImage(logo);
  let host = baseUrl; try { host = new URL(baseUrl).host; } catch (e) {}
  const cv = makeSticker(name, link, host, img);
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = slug + '-review-sticker.png';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
