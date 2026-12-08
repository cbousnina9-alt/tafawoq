// Après `next build` en export statique : supprime les fichiers __next._full.txt,
// copies exactes de <route>.txt que le routeur client ne demande jamais.
// Cloudflare Pages limite un déploiement à 20 000 fichiers ; cela en retire ~3 000.
import fs from 'node:fs';
import path from 'node:path';
const OUT = 'out';
if (process.env.STATIC_EXPORT !== '1' || !fs.existsSync(OUT)) process.exit(0);
let removed = 0, total = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    total++;
    if (e.name === '__next._full.txt' && fs.existsSync(dir + '.txt')) { fs.rmSync(p); removed++; }
  }
};
walk(OUT);
console.log(`✓ prune-export: ${removed} doublons supprimés, ${total - removed} fichiers dans ${OUT}/`);
if (total - removed > 19000) console.warn('⚠ plus de 19 000 fichiers : proche de la limite Cloudflare Pages (20 000).');

// Page 404 en arabe : la page par défaut de Next.js (« 404: This page could not be found ») est en anglais
// et sans navigation. Cloudflare Pages sert out/404.html pour toute adresse inconnue.
const page404 = `<!doctype html><html lang="ar-DZ" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>الصفحة غير موجودة | تفوّق</title><link rel="icon" href="/icon.svg"><style>
body{margin:0;font-family:"IBM Plex Sans Arabic",Tahoma,Arial,sans-serif;background:#f5f7fc;color:#18213a;line-height:1.8}
header{background:#2251e3;color:#fff;padding:14px 18px}header a{color:#fff;font-weight:700;text-decoration:none;font-size:1.25rem}
main{max-width:720px;margin:40px auto;padding:0 16px}h1{font-size:1.6rem;margin:0 0 10px}
.card{background:#fff;border:1px solid #e1e7f5;border-radius:16px;padding:22px}
ul{padding-inline-start:1.2em}a{color:#2251e3}.btn{display:inline-block;background:#2251e3;color:#fff;border-radius:10px;padding:10px 18px;text-decoration:none;font-weight:700;margin-top:8px}
</style></head><body><header><a href="/ar">تفوّق</a></header><main><div class="card">
<h1>الصفحة غير موجودة</h1>
<p>ربما تغيّر الرابط أو حُذفت الصفحة. يمكنك متابعة التصفح من هنا:</p>
<ul>
<li><a href="/ar/ep">فروض واختبارات التعليم الابتدائي</a></li>
<li><a href="/ar/em">فروض واختبارات التعليم المتوسط</a></li>
<li><a href="/ar/es">فروض واختبارات التعليم الثانوي</a></li>
<li><a href="/ar/bem">مواضيع شهادة التعليم المتوسط</a> و<a href="/ar/bac">مواضيع البكالوريا</a></li>
<li><a href="/ar/advice">نصائح ومقالات المراجعة</a></li>
</ul>
<p>إذا وصلت إلى هنا من رابط داخل الموقع، <a href="/ar/contact">أخبرنا</a> لنصلحه.</p>
<a class="btn" href="/ar">العودة إلى الصفحة الرئيسية</a>
</div></main></body></html>`;
fs.writeFileSync(path.join(OUT, '404.html'), page404);
console.log('✓ 404.html (arabe) écrit');
