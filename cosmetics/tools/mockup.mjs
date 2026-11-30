/* პროდუქტის ვიზუალების აღწერა — ქილა/ბოთლი, ფერი, ეტიკეტი */
import { products } from '../src/data/products.mjs';

export const looks = {
  'q10-cream':        { type: 'jar',     cream: '#F0DCB6', tint: '#F7EBD6', lid: 'green' },
  'q10-serum':        { type: 'dropper', cream: '#F3E3BE', tint: '#F8EFDC', cap: 'gold'  },
  'q10-eye':          { type: 'mini',    cream: '#F2E3C6', tint: '#F8F0DF', lid: 'gold'  },
  'shafrani-cream':   { type: 'jar',     cream: '#F3E29C', tint: '#FAF2D6', lid: 'gold'  },
  'shafrani-eye':     { type: 'mini',    cream: '#F5E8B2', tint: '#FAF4DE', lid: 'gold'  },
  'shavi-margaliti':  { type: 'jar',     cream: '#EFEDE9', tint: '#EDEBEF', lid: 'dark'  },
  'samefo-shrati':    { type: 'dropper', cream: '#E9E6E1', tint: '#EDEBEE', cap: 'dark'  },
  'brotseuli-askili': { type: 'jar',     cream: '#F4CFC6', tint: '#FAE6E0', lid: 'green' },
  'drakonis-sisxli':  { type: 'jar',     cream: '#E6AFA8', tint: '#F6DDD8', lid: 'dark'  },
  'barrier-cream':    { type: 'jar',     cream: '#F8F5EE', tint: '#F2EFE6', lid: 'green' },
  'set-q10':          { type: 'trio',    cream: '#F0DCB6', tint: '#F7EBD6', lid: 'green', cap: 'gold' },
  'set-margaliti':    { type: 'duo',     cream: '#EFEDE9', tint: '#EDEBEF', lid: 'dark',  cap: 'dark' },
};

const LID = {
  green: 'linear-gradient(170deg,#4A6B55 0%,#355040 46%,#243A2D 100%)',
  gold:  'linear-gradient(170deg,#E3C78E 0%,#C2A15F 48%,#8E7338 100%)',
  dark:  'linear-gradient(170deg,#4C4A48 0%,#333130 50%,#1E1D1C 100%)',
};
const CAP = {
  gold: 'linear-gradient(170deg,#E7CE97 0%,#C6A765 46%,#917842 100%)',
  dark: 'linear-gradient(170deg,#55534F 0%,#38362F 50%,#201F1C 100%)',
};

const mark = `<svg class="mk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="4"/><path d="M50 24c10 13 18 24 18 33a18 18 0 1 1-36 0c0-9 8-20 18-33z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M50 40v30" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`;

const label = (name, vol, w) => `
  <div class="label" style="width:${w}px">
    <span class="mk-wrap">${mark}</span>
    <b class="brand">KETEA</b>
    <span class="pname">${name}</span>
    <span class="vol">${vol}</span>
  </div>`;

function jar(look, name, vol, scale = 1) {
  return `<div class="item" style="--s:${scale}">
    <div class="lid" style="background:${LID[look.lid] || LID.green}"><i></i></div>
    <div class="body" style="--cream:${look.cream}">${label(name, vol, 196)}</div>
  </div>`;
}
function mini(look, name, vol, scale = 1) {
  return `<div class="item mini" style="--s:${scale}">
    <div class="lid" style="background:${LID[look.lid] || LID.gold}"><i></i></div>
    <div class="body" style="--cream:${look.cream}">${label(name, vol, 150)}</div>
  </div>`;
}
function dropper(look, name, vol, scale = 1) {
  return `<div class="item drop" style="--s:${scale}">
    <div class="cap" style="background:${CAP[look.cap] || CAP.gold}"><i></i></div>
    <div class="collar"></div>
    <div class="neck" style="--cream:${look.cream}"></div>
    <div class="body" style="--cream:${look.cream}">${label(name, vol, 128)}</div>
  </div>`;
}

export function scene(p) {
  const look = looks[p.slug] || { type: 'jar', cream: '#F0DCB6', tint: '#F6EFE2', lid: 'green' };
  const short = p.name.replace(' · ნაკრები', '').replace(' · ', ' ');
  let inner;
  if (look.type === 'dropper') inner = dropper(look, short, p.volume, 1);
  else if (look.type === 'mini') inner = mini(look, short, p.volume, 1);
  else if (look.type === 'duo')
    inner = `<div class="row">${dropper(look, 'სამეფო შრატი', '30 მლ', .74)}${jar(look, 'შავი მარგალიტი', '50 მლ', .86)}</div>`;
  else if (look.type === 'trio')
    inner = `<div class="row">${dropper(look, 'შრატი', '30 მლ', .62)}${jar(look, 'ენერგია Q10', '50 მლ', .78)}${mini(look, 'თვალის', '15 მლ', .62)}</div>`;
  else inner = jar(look, short, p.volume, 1);
  return { html: inner, tint: look.tint };
}

export function page(p) {
  const { html, tint } = scene(p);
  return `<!DOCTYPE html><html lang="ka"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:900px;height:900px;overflow:hidden;font-family:"Noto Sans Georgian",sans-serif}
.stage{
  width:900px;height:900px;position:relative;display:grid;place-items:center;
  background:
    radial-gradient(520px 420px at 28% 20%, rgba(255,255,255,.95), transparent 70%),
    radial-gradient(620px 520px at 78% 88%, ${tint}, transparent 72%),
    linear-gradient(160deg,#F8F4EC 0%,#F1EADC 100%);
}
.stage::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 50% 52%, transparent 52%, rgba(45,58,48,.07) 100%);
}
.plate{position:relative;display:grid;place-items:center;transform:translateY(6px) scale(1.56);transform-origin:center}
.ground{
  position:absolute;bottom:-26px;left:50%;transform:translateX(-50%);
  width:460px;height:54px;border-radius:50%;
  background:radial-gradient(ellipse at center, rgba(42,56,46,.30), rgba(42,56,46,0) 70%);
  filter:blur(5px)
}
.row{display:flex;align-items:flex-end;gap:14px}
.item{position:relative;display:flex;flex-direction:column;align-items:center;transform:scale(var(--s,1));transform-origin:bottom center}
.lid{
  width:300px;height:62px;border-radius:18px 18px 7px 7px;position:relative;
  box-shadow:0 10px 18px -10px rgba(30,40,33,.55), inset 0 2px 0 rgba(255,255,255,.35);
}
.lid i{position:absolute;inset:auto 14px 7px;height:9px;border-radius:4px;
  background:repeating-linear-gradient(90deg, rgba(255,255,255,.22) 0 3px, rgba(0,0,0,.10) 3px 7px);opacity:.55}
.body{
  width:276px;height:236px;margin-top:-5px;border-radius:12px 12px 34px 34px;position:relative;
  background:
    linear-gradient(103deg, rgba(255,255,255,.92) 0 5%, rgba(255,255,255,.38) 13%, rgba(255,255,255,0) 34%,
      rgba(90,72,48,.10) 72%, rgba(255,255,255,.72) 90%, rgba(255,255,255,.25) 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--cream) 86%, #fff) 0%, var(--cream) 42%,
      color-mix(in srgb, var(--cream) 82%, #6b5f4a) 100%);
  box-shadow:0 26px 38px -22px rgba(30,40,33,.55), inset 0 -14px 26px -12px rgba(90,75,55,.55), inset 0 3px 0 rgba(255,255,255,.55);
  display:grid;place-items:center;
}
.item.mini .lid{width:196px;height:46px;border-radius:14px 14px 6px 6px}
.item.mini .body{width:180px;height:150px;border-radius:9px 9px 24px 24px}
.item.drop .cap{
  width:84px;height:120px;border-radius:11px;position:relative;
  box-shadow:0 10px 16px -10px rgba(30,40,33,.5), inset 0 2px 0 rgba(255,255,255,.4)
}
.item.drop .cap i{position:absolute;inset:auto 10px 10px;height:8px;border-radius:4px;
  background:repeating-linear-gradient(90deg, rgba(255,255,255,.25) 0 3px, rgba(0,0,0,.12) 3px 7px);opacity:.5}
.item.drop .collar{width:104px;height:18px;border-radius:4px;margin-top:-4px;z-index:2;
  background:linear-gradient(180deg,#E6E2D9,#B7B0A2 55%,#8D8678);
  box-shadow:0 4px 8px -4px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.6)}
.item.drop .neck{width:74px;height:26px;margin-top:-2px;border-radius:3px 3px 0 0;
  background:linear-gradient(100deg, rgba(255,255,255,.9) 0 8%, rgba(255,255,255,.3) 20%,
    color-mix(in srgb, var(--cream) 90%, #fff) 50%, rgba(120,100,70,.14) 88%, rgba(255,255,255,.6) 100%)}
.item.drop .body{
  width:176px;height:224px;margin-top:-3px;border-radius:14px 14px 24px 24px;
  box-shadow:0 20px 30px -20px rgba(30,40,33,.55), inset 0 -8px 20px -10px rgba(90,75,55,.42)
}
.label{
  background:linear-gradient(180deg,#FDFBF5,#F6F1E6);border-radius:9px;
  padding:13px 10px 11px;text-align:center;line-height:1.25;
  box-shadow:0 3px 9px -4px rgba(40,34,24,.45), inset 0 0 0 1px rgba(150,130,95,.22);
  display:flex;flex-direction:column;align-items:center;gap:2px
}
.mk-wrap{color:#B08A4A;display:block;height:19px}
.mk{width:19px;height:19px;display:block}
.brand{font-size:13.5px;letter-spacing:.26em;color:#2F4A3B;font-weight:700;margin-left:.26em}
.pname{font-family:"Noto Serif Georgian",serif;font-size:15px;color:#23342A;font-weight:600;margin-top:2px}
.vol{font-size:10px;letter-spacing:.14em;color:#8A8578;text-transform:uppercase}
.item.mini .brand{font-size:10.5px}.item.mini .pname{font-size:11.5px}.item.mini .vol{font-size:8px}
.item.drop .brand{font-size:10px}.item.drop .pname{font-size:11px}.item.drop .vol{font-size:8px}
</style></head><body><div class="stage"><div class="plate"><div class="ground"></div>${html}</div></div></body></html>`;
}

export { products };
