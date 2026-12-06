// Bouwt index.html uit links.json. Gebruik: node bouw.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const c = JSON.parse(readFileSync(new URL('./links.json', import.meta.url)));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ICON = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.8z"/></svg>',
  gids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const knoppen = c.links.filter(l => !l.uit).map(l => `  <a class="btn${l.hoofd ? ' main' : ''}" href="${esc(l.href)}" rel="noopener">
    ${ICON[l.type] || ICON.link}
    <span><b>${esc(l.titel)}</b><small>${esc(l.sub || '')}</small></span><span class="arr">→</span>
  </a>`).join('\n');
const [w1, ...rest] = c.titel.split(' ');
const host = c.url.replace(/^https?:\/\//, '').replace(/\/$/, '').toUpperCase();
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.titel)} · Links</title>
<meta name="description" content="${esc(c.intro)}">
<meta property="og:title" content="${esc(c.titel)} · ${esc(c.intro.split('.')[0])}.">
<meta property="og:description" content="${esc(c.intro)}">
<meta property="og:image" content="${esc(c.url)}logo.png">
<meta property="og:url" content="${esc(c.url)}">
<meta name="theme-color" content="#0B0B0E">
<link rel="icon" href="logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;1,800;1,900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--violet:#9B5CFF;--ink:#0B0B0E;--can:#F4F3EF;--card:#18181D;--line:#2A2A31;--mute:#9A9AA6}
*{box-sizing:border-box}
html,body{margin:0;overflow-x:hidden;background:var(--ink);color:var(--can);font-family:Inter,system-ui,sans-serif}
body{min-height:100vh;display:flex;justify-content:center;padding:0 20px 40px}
.strook{position:fixed;top:0;left:0;right:0;height:10px;background:linear-gradient(90deg,#B4FF1A,#1E3BFF,#FF9A1A,#BDEBFF,#A85CFF,#F4F3EF,#FF4A12,#FF2E93,#00F5C8,#FFE500,#D80032,#5B3BFF)}
main{width:100%;max-width:460px;text-align:center;padding-top:58px}
.logo{width:104px;height:104px;border-radius:50%;display:block;margin:0 auto 22px;box-shadow:6px 5px 0 var(--can)}
h1{margin:0}
h1 img{width:min(300px,80%);height:auto;display:block;margin:0 auto}
.tag{font-family:"Barlow Condensed",sans-serif;font-weight:900;font-style:italic;font-size:22px;letter-spacing:1.5px;color:var(--violet);margin:16px 0 6px}
.sub{color:var(--mute);font-size:15px;line-height:1.5;margin:0 0 28px}
a.btn{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 14px;padding:16px 18px;border:2px solid var(--line);border-radius:4px;background:var(--card);color:var(--can);text-decoration:none;text-align:left;transition:transform .12s,border-color .12s,box-shadow .12s;transform:skewX(-6deg)}
a.btn>*{transform:skewX(6deg)}
a.btn:hover,a.btn:focus-visible{border-color:var(--violet);box-shadow:5px 4px 0 var(--violet);outline:none}
a.btn.main{background:var(--violet);color:var(--ink);border-color:var(--violet);box-shadow:5px 4px 0 var(--can)}
a.btn.main small{color:#1d0d40}
a.btn svg{flex:0 0 26px;width:26px;height:26px}
a.btn b{display:block;font-family:"Barlow Condensed",sans-serif;font-weight:800;font-style:italic;font-size:23px;letter-spacing:.4px;line-height:1.05;text-transform:uppercase}
a.btn small{display:block;color:var(--mute);font-size:13px;margin-top:3px}
a.btn .arr{margin-left:auto;font-family:"Barlow Condensed",sans-serif;font-weight:600;font-size:20px;opacity:.8}
footer{margin-top:30px;color:#55555f;font-size:13px;font-family:"Barlow Condensed",sans-serif;font-weight:600;letter-spacing:2.5px}
</style>
</head>
<body>
<div class="strook"></div>
<main>
  <img class="logo" src="logo.png" alt="${esc(c.titel)} logo" width="104" height="104">
  <h1><img src="woordmerk.svg" alt="${esc(c.titel)}" width="300" height="47"></h1>
  <p class="tag">${esc(c.tagline)}</p>
  <p class="sub">${esc(c.intro)}</p>
${knoppen}
  <footer>${esc(host)}</footer>
</main>
</body>
</html>
`;
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log(`index.html gebouwd: ${c.links.filter(l => !l.uit).length} knoppen`);
