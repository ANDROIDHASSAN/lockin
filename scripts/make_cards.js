// Writes the README's animated cards to ../assets, a dark and a light copy of each.
// Run: node scripts/make_cards.js   (no dependencies)
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'assets');

const THEMES = {
  dark: { bg1: '#0A0A0A', bg2: '#1C130D', card: '#141414', line: '#2A2A2A', text: '#F4F2EC', dim: '#9A958C', glow: '#FF6B2C' },
  light: { bg1: '#FAFAFA', bg2: '#FFF1E8', card: '#FFFFFF', line: '#E7E2DA', text: '#1C1917', dim: '#6B645C', glow: '#FF8A50' },
};
const ACCENT = '#FF6B2C';
const SANS = "'Inter Tight','Segoe UI',Helvetica,Arial,sans-serif";
const SERIF = "'Instrument Serif',Georgia,'Times New Roman',serif";

function hero(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="380" viewBox="0 0 1200 380" role="img" aria-label="Lock In: lock your screen to one lecture until the timer ends">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient>
  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB27D"/><stop offset="1" stop-color="${ACCENT}"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="${t.glow}" stop-opacity=".35"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
  <style>
    .word{font:400 112px ${SERIF};fill:${t.text}}
    .in{font:italic 400 112px ${SERIF};fill:${ACCENT}}
    .tag{font:600 30px ${SANS};fill:${t.text}}
    .sub{font:500 20px ${SANS};fill:${t.dim}}
    .chip{font:600 16px ${SANS};fill:${t.text}}
    .fade{opacity:0;animation:up .9s ease-out forwards}
    .d1{animation-delay:.15s}.d2{animation-delay:.45s}.d3{animation-delay:.75s}.d4{animation-delay:1.05s}
    @keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    .arc{stroke-dasharray:691;stroke-dashoffset:691;animation:fill 6s ease-in-out infinite}
    @keyframes fill{0%{stroke-dashoffset:691}70%,100%{stroke-dashoffset:0}}
    .shackle{animation:shut 6s ease-in-out infinite}
    @keyframes shut{0%,10%{transform:translateY(-16px)}22%,100%{transform:none}}
    .pulse{transform-origin:960px 190px;animation:pulse 3s ease-in-out infinite}
    @keyframes pulse{0%,100%{transform:scale(.92);opacity:.7}50%{transform:scale(1.06);opacity:1}}
    .blink{animation:blink 6s steps(1) infinite}
    @keyframes blink{0%,21%{opacity:0}22%,100%{opacity:1}}
  </style>
</defs>
<rect width="1200" height="380" rx="28" fill="url(#bg)"/>
<circle class="pulse" cx="960" cy="190" r="190" fill="url(#glow)"/>
<g class="fade d1"><text x="70" y="160"><tspan class="word">lock </tspan><tspan class="in">in</tspan></text></g>
<g class="fade d2"><text class="tag" x="74" y="222">Lock your screen to one lecture.</text></g>
<g class="fade d3"><text class="sub" x="74" y="258">Until the timer ends, nothing else opens. Then write what you learned.</text></g>
<g class="fade d4">
  ${['Android', 'macOS', 'Windows', 'Web'].map((n, i) => `<g transform="translate(${74 + i * 118},292)"><rect width="106" height="38" rx="19" fill="none" stroke="${t.line}" stroke-width="1.5"/><text class="chip" x="53" y="25" text-anchor="middle">${n}</text></g>`).join('')}
</g>
<circle cx="960" cy="190" r="110" fill="none" stroke="${t.line}" stroke-width="14"/>
<circle class="arc" cx="960" cy="190" r="110" fill="none" stroke="url(#ring)" stroke-width="14" stroke-linecap="round" transform="rotate(-90 960 190)"/>
<g class="shackle"><path d="M932 186v-24a28 28 0 0 1 56 0v24" fill="none" stroke="${t.text}" stroke-width="11" stroke-linecap="round"/></g>
<rect x="918" y="182" width="84" height="64" rx="14" fill="${ACCENT}"/>
<circle cx="960" cy="208" r="8" fill="${t.bg1}"/><rect x="956" y="210" width="8" height="18" rx="4" fill="${t.bg1}"/>
<text class="sub blink" x="960" y="340" text-anchor="middle" style="font-weight:700;letter-spacing:4px;fill:${ACCENT}">LOCKED IN</text>
</svg>
`;
}

function steps(t) {
  const items = [
    ['1', 'Paste a lecture', 'Any YouTube video or playlist,', 'or a course from the app.'],
    ['2', 'Pick a time, slide to lock', 'Other apps, tabs and videos', 'stay out until it ends.'],
    ['3', 'Write what you learned', 'One line. Lock In quizzes you', 'on it before you forget.'],
  ];
  const w = 340, gap = 50, x0 = 70;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="260" viewBox="0 0 1200 260" role="img" aria-label="How it works: paste a lecture, pick a time and slide to lock, write what you learned">
<defs><style>
  .n{font:700 22px ${SANS};fill:#fff}
  .h{font:700 23px ${SANS};fill:${t.text}}
  .p{font:500 17px ${SANS};fill:${t.dim}}
  .card{fill:${t.card};stroke:${t.line};stroke-width:1.5}
  .hi{fill:none;stroke:${ACCENT};stroke-width:2.5;opacity:0;animation:hi 6s infinite}
  .s1{animation-delay:0s}.s2{animation-delay:2s}.s3{animation-delay:4s}
  @keyframes hi{0%{opacity:0}5%,28%{opacity:1}33%,100%{opacity:0}}
  .flow{stroke:${ACCENT};stroke-width:3;stroke-dasharray:6 8;animation:flow 1s linear infinite}
  @keyframes flow{to{stroke-dashoffset:-14}}
</style></defs>
${items.map(([n, h, a, b], i) => {
    const x = x0 + i * (w + gap);
    return `<g>
  <rect class="card" x="${x}" y="30" width="${w}" height="200" rx="22"/>
  <rect class="hi s${i + 1}" x="${x}" y="30" width="${w}" height="200" rx="22"/>
  <circle cx="${x + 46}" cy="78" r="22" fill="${ACCENT}"/><text class="n" x="${x + 46}" y="86" text-anchor="middle">${n}</text>
  <text class="h" x="${x + 28}" y="146">${h}</text>
  <text class="p" x="${x + 28}" y="180">${a}</text>
  <text class="p" x="${x + 28}" y="204">${b}</text>
</g>${i < 2 ? `<line class="flow" x1="${x + w + 8}" y1="130" x2="${x + w + gap - 8}" y2="130"/>` : ''}`;
  }).join('\n')}
</svg>
`;
}

function stats(t) {
  // Counts from website/build.js on 14 Dec 2026: 165 modules, 273 topics, 8612 videos, 1854 lesson files.
  const items = [['165', 'modules'], ['273', 'topics'], ['8,612', 'videos'], ['1,854', 'lessons']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="150" viewBox="0 0 1200 150" role="img" aria-label="Inside the app: 165 modules, 273 topics, 8,612 videos, 1,854 lessons">
<defs><style>
  .v{font:700 48px ${SANS};fill:${ACCENT}}
  .l{font:600 18px ${SANS};fill:${t.dim};letter-spacing:2px}
  .f{opacity:0;animation:up .8s ease-out forwards}
  @keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
</style></defs>
<rect x="1" y="1" width="1198" height="148" rx="24" fill="${t.card}" stroke="${t.line}" stroke-width="1.5"/>
${items.map(([v, l], i) => `<g class="f" style="animation-delay:${0.15 + i * 0.25}s"><text class="v" x="${150 + i * 300}" y="78" text-anchor="middle">${v}</text><text class="l" x="${150 + i * 300}" y="112" text-anchor="middle">${l.toUpperCase()}</text></g>`).join('')}
${[1, 2, 3].map((i) => `<line x1="${i * 300}" y1="36" x2="${i * 300}" y2="114" stroke="${t.line}" stroke-width="1.5"/>`).join('')}
</svg>
`;
}

function divider(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="24" viewBox="0 0 1200 24">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${ACCENT}" stop-opacity="0"/><stop offset=".5" stop-color="${ACCENT}"/><stop offset="1" stop-color="${ACCENT}" stop-opacity="0"/></linearGradient>
<style>.s{animation:m 4s ease-in-out infinite}@keyframes m{0%{transform:translateX(-400px)}100%{transform:translateX(1200px)}}</style></defs>
<rect x="0" y="11" width="1200" height="2" rx="1" fill="${t.line}"/>
<rect class="s" x="0" y="10" width="400" height="4" rx="2" fill="url(#g)"/>
</svg>
`;
}

for (const [name, t] of Object.entries(THEMES)) {
  fs.writeFileSync(path.join(out, `hero-${name}.svg`), hero(t));
  fs.writeFileSync(path.join(out, `steps-${name}.svg`), steps(t));
  fs.writeFileSync(path.join(out, `stats-${name}.svg`), stats(t));
  fs.writeFileSync(path.join(out, `divider-${name}.svg`), divider(t));
}
console.log('wrote', fs.readdirSync(out).filter((f) => f.endsWith('.svg')).length, 'svg files');
