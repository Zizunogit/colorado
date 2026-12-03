
/* ===== Inter+ · peças comuns às duas linhas ===== */
window.C = (function(){
const P={
home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
ticket:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z M15 7v10',
bag:'M5 8h14l-1 12H6z M9 8V6a3 3 0 0 1 6 0v2',
tv:'M3 7h18v12H3z M8 3l4 4 4-4',
grid:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
gift:'M4 10h16v10H4z M3 7h18v3H3z M12 7v13 M12 7c-2-4-6-3-5 0 M12 7c2-4 6-3 5 0',
check:'M5 12.5l4.5 4.5L19 7',
bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 21h4',
search:'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14z M16 16l4.5 4.5',
back:'M15 5l-7 7 7 7',
chev:'M9 5l7 7-7 7',
arrow:'M5 12h14 M13 6l6 6-6 6',
arrowur:'M7 17L17 7 M9 7h8v8',
play:'M8 5v14l11-7z',
news:'M4 5h13v14H4z M17 9h3v8a2 2 0 0 1-2 2 M7 9h7 M7 13h7 M7 16h4',
trophy:'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M8 20h8',
user:'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4 20a8 8 0 0 1 16 0',
users:'M9 5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 5.5a3 3 0 0 1 0 6 M18 14.5a5.5 5.5 0 0 1 3.5 5.5',
card:'M3 6h18v12H3z M3 10h18 M7 15h4',
pix:'M12 3l9 9-9 9-9-9z M8 12h8',
wallet:'M4 7h16v12H4z M4 7l12-3v3 M15 12h5v3h-5z',
truck:'M2 6h12v10H2z M14 9h4l3 3v4h-7 M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
clock:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 7v5l3 2',
pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M12 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
plus:'M12 5v14 M5 12h14',
qr:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2v2h-2z M18 18h2v2h-2z M18 14h2 M14 18h2',
bolt:'M13 3L5 14h6l-1 7 8-11h-6z',
cal:'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
lock:'M6 11h12v9H6z M8 11V8a4 4 0 0 1 8 0v3',
share:'M12 4v11 M7 9l5-5 5 5 M5 14v6h14v-6',
food:'M4 11h16 M5 11a7 7 0 0 1 14 0 M4 15h16l-1 4H5z',
wc:'M7 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M17 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M5 10h4v5H8v5H6v-5H5z M15 10h4l1 6h-2v4h-2v-4h-2z',
radio:'M4 9h16v11H4z M8 9l9-5 M8 14a1.5 1.5 0 1 0 0 .1 M13 13h4 M13 16h4',
shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
heart:'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
cam:'M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z',
door:'M6 3h12v18H6z M14 12h1',
car:'M4 13l2-6h12l2 6v5H4z M4 13h16 M7 16h1 M16 16h1',
eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
history:'M3 12a9 9 0 1 0 3-6.7 M3 4v5h5 M12 8v4l3 2',
menu:'M4 7h16 M4 12h16 M4 17h10',
chat:'M4 5h16v11H9l-5 4z',
sun:'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
note:'M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3z M20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
gear:'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M12 2v3 M12 19v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M2 12h3 M19 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
phone:'M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
globe:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
mapi:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14',
img:'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15 9a1.5 1.5 0 1 0 0 .1',
bank:'M3 10l9-6 9 6 M5 10v8 M9 10v8 M15 10v8 M19 10v8 M3 20h18',
ball:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z M12 8V3.5 M15.5 10.5l4.5-1.5 M14.2 14.5l2.6 4 M9.8 14.5l-2.6 4 M8.5 10.5L4 9',
vote:'M5 11l3 3 5-6 M3 4h18v16H3z',
whistle:'M3 10h11a5 5 0 1 1-5 5 M3 10v4h6 M14 6l2-3',
tag:'M3 12V4h8l10 10-8 8z M8 8h.01',
shirt:'M8 4l-5 3 2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 0 1-8 0z'
};
const I=(n,c='')=>`<svg class="i ${c}${n==='play'?' f':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* Brasão oficial do Inter (arquivo do clube, com traço branco). Nunca recriado. */
const CREST=(s=34,st='')=>`<span class="crest" style="width:${s}px;height:${s}px;border-radius:50%;background:#fff;padding:${Math.max(1.5,s*.05).toFixed(1)}px;box-sizing:border-box;display:block;flex:none;${st}"><img src="img/escudo.png" alt="Brasão do Sport Club Internacional" style="width:100%;height:100%;display:block"></span>`;

/* Três adversários fictícios */
const TEAMS={
 cas:{name:'Serrano',full:'Clube Atlético Serrano',sig:'CAS'},
 sel:{name:'Litoral',full:'Sociedade Esportiva Litoral',sig:'SEL'},
 aba:{name:'Baía',full:'Atlético Baía',sig:'ABA'}
};
function EMB(t,s=34){
 if(t==='cas') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="flex:none" role="img" aria-label="Clube Atlético Serrano (fictício)"><defs><clipPath id="cS${s}"><path d="M50 12l34 8v28c0 22-15 35-34 42C31 83 16 70 16 48V20z"/></clipPath></defs><path d="M50 7l39 9v32c0 25-17 40-39 48C28 88 11 73 11 48V16z" fill="#fff"/><path d="M50 10l36 8.5V48c0 23.5-16 37.5-36 45C30 85.5 14 71.5 14 48V18.5z" fill="#1d1d1d"/><g clip-path="url(#cS${s})"><rect x="0" y="0" width="100" height="100" fill="#f4f4f4"/>${[0,1,2,3,4].map(k=>`<rect x="${16+k*14}" y="0" width="7" height="100" fill="#1d1d1d"/>`).join('')}<rect x="0" y="12" width="100" height="24" fill="#1d1d1d"/></g><text x="50" y="31" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="15" fill="#fff" letter-spacing="1">CAS</text><path d="M50 1.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" fill="#e8b400"/></svg>`;
 if(t==='sel') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="flex:none" role="img" aria-label="Sociedade Esportiva Litoral (fictício)"><defs><path id="aL${s}" d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0"/></defs><circle cx="50" cy="50" r="48" fill="#fff"/><circle cx="50" cy="50" r="45" fill="#0f6e3c"/><circle cx="50" cy="50" r="27" fill="#fff"/><text font-family="Montserrat" font-weight="800" font-size="9.5" fill="#fff" letter-spacing="1.6"><textPath href="#aL${s}" startOffset="2%">S.E. LITORAL · 1931 · S.E. LITORAL ·</textPath></text><path d="M27 58c6-5 11-5 17 0s11 5 17 0 11-5 13 0" fill="none" stroke="#0f6e3c" stroke-width="3.5"/><text x="50" y="52" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="17" fill="#0f6e3c">SEL</text></svg>`;
 return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="flex:none" role="img" aria-label="Atlético Baía (fictício)"><defs><clipPath id="cB${s}"><path d="M18 12h64v40c0 20-14 32-32 38C32 84 18 72 18 52z"/></clipPath></defs><path d="M13 7h74v45c0 23-16 37-37 44C29 89 13 75 13 52z" fill="#fff"/><path d="M16 10h68v42c0 21.5-15 34.5-34 41.5C31 86.5 16 73.5 16 52z" fill="#1d4fa3"/><g clip-path="url(#cB${s})"><rect x="0" y="0" width="100" height="100" fill="#1d4fa3"/><rect x="31" y="0" width="13" height="100" fill="#fff"/><rect x="44" y="0" width="13" height="100" fill="#f0b400"/><rect x="57" y="0" width="13" height="100" fill="#fff"/></g><circle cx="50" cy="47" r="17" fill="#fff" stroke="#1d4fa3" stroke-width="3"/><text x="50" y="53.5" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="16" fill="#1d4fa3">AB</text></svg>`;
}

let seed=11;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
function QR(size,fg='#2b2b2a',bg='#fff'){seed=11;const n=25,c=size/n;let r='';const f=(x,y)=>`<rect x="${x*c}" y="${y*c}" width="${7*c}" height="${7*c}" fill="${fg}"/><rect x="${(x+1)*c}" y="${(y+1)*c}" width="${5*c}" height="${5*c}" fill="${bg}"/><rect x="${(x+2)*c}" y="${(y+2)*c}" width="${3*c}" height="${3*c}" fill="${fg}"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const fin=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!fin&&rnd()>.5)r+=`<rect x="${x*c}" y="${y*c}" width="${c+.25}" height="${c+.25}" fill="${fg}"/>`}
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block;background:${bg}">${r}${f(0,0)}${f(18,0)}${f(0,18)}</svg>`}
const BARCODE=(w=120,h=30,c='#2b2b2a')=>{seed=5;let x=0,r='';while(x<w){const bw=1+Math.floor(rnd()*3);if(rnd()>.4)r+=`<rect x="${x}" y="0" width="${bw}" height="${h}" fill="${c}"/>`;x+=bw+1}return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${r}</svg>`};

const IMG=(n,st='',alt='')=>`<img src="img/${n}" alt="${alt}" style="${st}">`;

/* ---------- tela inicial do celular (estilo iOS, ícones genéricos) ---------- */
/* ícones de sistema desenhados (genéricos, estilo iOS) */
const AP={
phone:`<svg viewBox="0 0 60 60"><defs><linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6be37e"/><stop offset="1" stop-color="#22b33f"/></linearGradient></defs><rect width="60" height="60" fill="url(#gP)"/><path d="M22.5 15c1.2-.3 2.4.3 3 1.4l2.6 5.2c.5 1 .3 2.2-.5 3l-2.4 2.3c1.7 3.6 4.5 6.4 8.1 8.1l2.3-2.4c.8-.8 2-1 3-.5l5.2 2.6c1.1.6 1.7 1.8 1.4 3l-.9 3.6c-.3 1.3-1.5 2.2-2.8 2.1C27.6 44.3 15.7 32.4 15 17.5c-.1-1.3.8-2.5 2.1-2.8z" fill="#fff"/></svg>`,
safari:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><defs><linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb6ff"/><stop offset="1" stop-color="#1b6ef3"/></linearGradient></defs><circle cx="30" cy="30" r="22" fill="url(#gS)"/><g stroke="#fff" stroke-width="1.2" opacity=".85">${Array.from({length:24},(_,k)=>{const a=k*15*Math.PI/180,r1=k%6?19.5:17.5;return `<line x1="${30+r1*Math.cos(a)}" y1="${30+r1*Math.sin(a)}" x2="${30+21*Math.cos(a)}" y2="${30+21*Math.sin(a)}"/>`}).join('')}</g><path d="M41 19L27 27l-8 14 14-8z" fill="#fff"/><path d="M41 19L27 27l6 6z" fill="#ff3b30"/></svg>`,
msg:`<svg viewBox="0 0 60 60"><defs><linearGradient id="gM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6be37e"/><stop offset="1" stop-color="#22b33f"/></linearGradient></defs><rect width="60" height="60" fill="url(#gM)"/><path d="M30 14c-10 0-18 6.5-18 14.5 0 4.6 2.6 8.6 6.7 11.3-.3 2.4-1.6 4.6-3.6 6.2 3.9.2 7.2-1.2 9.4-3.4 1.8.4 3.6.6 5.5.6 10 0 18-6.5 18-14.5S40 14 30 14z" fill="#fff"/></svg>`,
music:`<svg viewBox="0 0 60 60"><defs><linearGradient id="gU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a85"/><stop offset="1" stop-color="#f0243f"/></linearGradient></defs><rect width="60" height="60" fill="url(#gU)"/><path d="M25 18l18-4v22.5a5 5 0 1 1-3-4.6V20.6l-12 2.7v16.2a5 5 0 1 1-3-4.6z" fill="#fff"/></svg>`,
camera:`<svg viewBox="0 0 60 60"><defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e9ee"/><stop offset="1" stop-color="#a7a7ad"/></linearGradient></defs><rect width="60" height="60" fill="url(#gC)"/><rect x="10" y="20" width="40" height="26" rx="5" fill="#3a3a3c"/><path d="M22 20l3-5h10l3 5z" fill="#3a3a3c"/><circle cx="30" cy="33" r="9" fill="#1c1c1e" stroke="#8e8e93" stroke-width="2"/><circle cx="30" cy="33" r="4.5" fill="#2c4a6e"/><circle cx="28" cy="31" r="1.5" fill="#cfe3ff"/><circle cx="43" cy="25" r="1.6" fill="#ffd60a"/></svg>`,
photos:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><g transform="translate(30 30)">${['#ff9500','#ffcc00','#8ad24e','#34c759','#32ade6','#5856d6','#af52de','#ff3b30'].map((col,k)=>`<ellipse cx="0" cy="-10" rx="5.5" ry="10" fill="${col}" opacity=".85" transform="rotate(${k*45})"/>`).join('')}</g></svg>`,
maps:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#f2efe6"/><path d="M0 38L60 22v14L0 52z" fill="#c9e7b4"/><path d="M34 0h10L26 60H16z" fill="#fff"/><path d="M-2 30L62 12" stroke="#ffd60a" stroke-width="5"/><path d="M38 14c-4.4 0-8 3.4-8 7.6 0 5.8 8 13.4 8 13.4s8-7.6 8-13.4c0-4.2-3.6-7.6-8-7.6z" fill="#ff3b30"/><circle cx="38" cy="21.5" r="3" fill="#fff"/></svg>`,
weather:`<svg viewBox="0 0 60 60"><defs><linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ff"/><stop offset="1" stop-color="#1c63d6"/></linearGradient></defs><rect width="60" height="60" fill="url(#gW)"/><circle cx="24" cy="24" r="9" fill="#ffd60a"/><path d="M22 44h20a7 7 0 0 0 .8-14 9 9 0 0 0-17.3 2.3A6 6 0 0 0 22 44z" fill="#fff"/></svg>`,
cal:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><text x="30" y="20" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="10" fill="#ff3b30">QUA</text><text x="30" y="46" text-anchor="middle" font-family="Inter,Arial" font-weight="300" font-size="28" fill="#1c1c1e">22</text></svg>`
};
const APP=(k,label,extra='')=>`<div class="col ac gap4"><span class="hi" style="padding:0;background:none">${extra||AP[k]}</span>${label?`<span class="hl">${label}</span>`:''}</div>`;
/* tela inicial do celular: única para as duas linhas */
function HOME(){
 const push=`<div class="row sp"><div class="row" style="gap:6px"><span style="width:20px;height:20px;border-radius:5px;background:var(--red);display:grid;place-items:center">${CREST(15)}</span><span style="font:600 11px Inter;letter-spacing:.02em">INTER+</span></div><span style="font-size:10px;color:#6b6b6b">agora</span></div><span style="font:700 12px Inter;margin-top:2px">Notícia primeiro no Inter+</span><span style="font-size:11.5px;color:#575756">Escalação confirmada para domingo. Toca pra ver quem joga.</span>`;
 const widget=`<div class="row sp"><span style="width:22px;height:22px;border-radius:6px;background:var(--red);display:grid;place-items:center">${CREST(16)}</span><span style="font:700 9px Inter;background:var(--red);padding:2px 6px;border-radius:5px">DOM</span></div><div class="row" style="gap:6px">${CREST(26)}<span style="font:800 12px Montserrat">x</span>${EMB('cas',26)}</div><span style="font:700 11px Inter">18h30 · Beira-Rio</span>`;
 const inter=`<span style="width:100%;height:100%;display:grid;place-items:center;background:#E30513">${CREST(38)}</span>`;
 return `<div class="home rel" style="background:#3D3D3C">
 <div class="abs" style="inset:0">${IMG('wall_fogo.jpg','width:100%;height:100%;object-fit:cover')}</div>
 <div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),transparent 30%,transparent 70%,rgba(0,0,0,.3))"></div>
 <div class="rel col" style="height:100%;padding:40px 14px 8px;gap:12px">
  <div class="push col gap4">${push}</div>
  <div class="g2" style="gap:12px">
   <div class="wdg col" style="justify-content:space-between"><span style="font-size:10px;font-weight:600;opacity:.85">Porto Alegre</span><span style="font:300 38px/1 Inter;letter-spacing:-1px">19:42</span><span style="font-size:10px;opacity:.85">qua, 22 de abril</span></div>
   <div class="wdg col" style="justify-content:space-between">${widget}</div>
  </div>
  <div class="g4" style="gap:12px 10px">${APP('camera','Câmera')}${APP('photos','Fotos')}${APP('maps','Mapas')}${APP('weather','Clima')}${APP('','Inter+',inter)}${APP('cal','Agenda')}</div>
  <div class="mta col ac gap10"><span class="srch">${I('search','s')} Buscar</span>
   <div class="hdock">${['phone','safari','msg','music'].map(k=>APP(k,'')).join('')}</div></div>
 </div></div>`;
}
return {P,I,CREST,EMB,TEAMS,QR,BARCODE,IMG,HOME};
})();

/* ===== Inter+ · Família Colorada (V1) — reconstrução a partir do handoff .md ===== */
window.FC=(function(){
const {I,P,CREST,QR,BARCODE}=C;
const X={copy:'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',pause:'M8 5v14 M16 5v14',x:'M6 6l12 12 M18 6L6 18',flash:'M8 3h8l-2 6h4L9 21l2-8H7z',sliders:'M4 6h10 M18 6h2 M4 12h4 M12 12h8 M4 18h12 M18 18h2 M16 4v4 M10 10v4 M16 16v4',
 parking:'M5 4h7a5 5 0 0 1 0 10H9v6H5z M9 8v2',safe:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',hammer:'M14 4l6 6-3 3-6-6z M11 7L3 15l3 3 8-8',lantern:'M9 3h6v4l2 3v11H7V10l2-3z M12 13v3',cross:'M12 5v14 M5 12h14'};
const i=(n,c='')=>X[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[n]}"/></svg>`:I(n,c);
const IMG=(n,st='',alt='')=>`<img src="img/${n}" alt="${alt}" style="${st}">`;

/* ---------- escudo fictício do adversário: Minuano FC ---------- */
const MIN=(s=34)=>`<img src="img/minuano.webp" alt="Minuano FC (fictício)" style="height:${s}px;width:auto;flex:none;display:block">`;

/* ---------- rabiscos brancos ---------- */
const SVGW=(w,h,inner,st)=>`<svg class="rb" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="${st}" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
const R={
 burst:(st,r=0)=>SVGW(46,46,`<g transform="rotate(${r} 23 23)"><path d="M23 4v12"/><path d="M8 12l8 8"/><path d="M4 28h12"/></g>`,st),
 arc:(st,r=0)=>SVGW(70,40,`<g transform="rotate(${r} 35 20)"><path d="M6 34a30 30 0 0 1 58 0"/><path d="M16 34a20 20 0 0 1 38 0"/></g>`,st),
 star:(st,s=30)=>`<svg class="rb" width="${s}" height="${s}" viewBox="0 0 30 30" style="${st}" aria-hidden="true"><path d="M15 1c1.5 8 5.5 12 14 14-8.5 2-12.5 6-14 14-1.5-8-5.5-12-14-14 8.5-2 12.5-6 14-14z" fill="#fff"/></svg>`,
 ast:(st)=>SVGW(30,30,`<path d="M15 4v22"/><path d="M5 9l20 12"/><path d="M5 21l20-12"/>`,st),
 crack:(st)=>SVGW(34,60,`<path d="M20 4l-10 16 12 8-12 14 10 14"/>`,st)
};

/* ---------- peças ---------- */
const SB=(dark=false)=>`<div class="sb ${dark?'dk':''}"><span>19:42</span><span class="sbr"><i class="sig"></i><b>5G</b><i class="bat"></i></span></div>`;
const BLOBS=(v=0)=>`<svg class="blobs" viewBox="0 0 390 420" preserveAspectRatio="none" aria-hidden="true"><g fill="#B61918" opacity=".55">${[
 '<path d="M-40 40C40-20 150 10 170 90s-60 150-150 140S-120 100-40 40z"/><path d="M260-30c80-10 170 40 160 130s-90 110-150 70-90-190-10-200z"/>',
 '<path d="M-30 120c60-70 190-60 220 20s-70 150-160 130-120-80-60-150z"/><path d="M300 10c70 20 120 90 80 160s-130 50-150-20 0-160 70-140z"/>',
 '<path d="M180-40c90 0 170 60 150 140s-120 90-180 40-60-180 30-180z"/><path d="M-60 200c40-60 140-70 160 0s-40 140-110 130-90-70-50-130z"/>'][v%3]}</g></svg>`;
const SHEET=(top,inner,st='')=>`<div class="sheet" style="top:${top}px;${st}">${inner}</div>`;
const HI=(onWhite)=>`<i class="hind ${onWhite?'w':''}"></i>`;
const TT=(a,b,st='')=>`<div class="tt" style="${st}"><span class="tl">${a}</span><span class="tb">${b}</span></div>`;
const BTN=(t,ic='',st='')=>`<div class="btn" style="${st}">${ic?i(ic):''}<span>${t}</span></div>`;
const BTN2=(t,st='')=>`<div class="btn s2" style="${st}"><span>${t}</span></div>`;
const RB=(ic,st='',sm=false)=>`<span class="rbtn ${sm?'sm':''}" data-ic="${ic}" style="${st}">${i(ic)}</span>`;
const TAG=(t,v='',st='')=>`<span class="tag ${v}" style="${st}"><i></i>${t}</span>`;
const MENU=a=>`<nav class="menu">${[['Início','home'],['Jogos','ticket'],['Loja','bag'],['Inter TV','tv'],['Mais','grid']].map(([t,ic])=>`<span class="${t===a?'on':''}" title="${t}">${i(ic)}</span>`).join('')}</nav>`;
/* Rodada 8 (A · tudo em chips): um jeito só pra trocar de vista ou filtrar no app inteiro, a peça da Loja.
   CATR = no vermelho (escolhido branco, os outros só contorno); CROW = na folha branca (escolhido rosa claro). A linha rola pro lado quando passa da borda. */
const CATR=(arr,on,st='')=>`<div class="ds5-catr" style="${st}" role="tablist">${arr.map(t=>`<span class="chip ds5-cat ${t===on?'onw':'onr'}" role="tab" aria-selected="${t===on}">${t}</span>`).join('')}</div>`;
const CROW=(arr,on,st='',cls='')=>`<div class="ds5-crow ${cls}" style="${st}" role="tablist">${arr.map(t=>`<span class="chip ds5-cat ${t===on?'on':''}" role="tab" aria-selected="${t===on}">${t}</span>`).join('')}</div>`;
const AV=(f,s=44,st='')=>`<span class="av" style="width:${s}px;height:${s}px;${st}">${IMG(f,'width:100%;height:100%;object-fit:cover')}</span>`;
const VS=(s=56)=>`<div class="vs"><div class="col ac gap6">${CREST(s)}<b>Inter</b></div><span class="vsb">VS</span><div class="col ac gap6">${MIN(s)}<b>Minuano</b></div></div>`;
const OKC=(s=56)=>`<span class="okc" style="width:${s}px;height:${s}px">${i('check')}</span>`;

/* ---------- ingresso ---------- */
function TICKET(o){
 const head=`<div class="tkh">${IMG('estadio.jpg','position:absolute;inset:0;width:100%;height:100%;object-fit:cover')}<div class="abs" style="inset:0;background:linear-gradient(120deg,rgba(77,15,26,.95),rgba(153,33,50,.88))"></div>
 <div class="rel col" style="height:100%;justify-content:space-between;padding:16px 18px 18px"><div class="row sp"><span class="tkk">Brasileirão · 37ª rodada</span><span class="tkp">${o.n||'1 de 3'}</span></div>
 <div class="row sp"><div class="row gap6">${CREST(30)}<b class="tkt">Inter x Minuano</b>${MIN(30)}</div></div><span class="tkd">Dom, 29 nov · 18h30 · Beira-Rio</span></div></div>`;
 return `<div class="ticket" style="${o.st||''}">${head}${o.body}<div class="perf"><i class="l"></i><i class="r"></i></div>${o.stub}</div>`;
}
const KV=(arr)=>`<div class="kv">${arr.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;

const S={
abertura:()=>`<div class="scr">${BLOBS(0)}${SB()}
${CREST(46,'position:absolute;left:20px;top:58px')}
${IMG('casal.webp','position:absolute;left:50%;transform:translateX(-50%);top:118px;height:420px;width:auto','Casal de torcedores com a Camisa I 2026')}
${R.burst('left:22px;top:180px',-20)}${R.star('right:40px;top:150px',32)}${R.ast('right:28px;top:330px')}${R.arc('left:150px;top:118px')}
${SHEET(514,`<div class="col ac tc" style="padding:46px 30px 0;gap:14px"><h2 class="tw" style="font-size:32px">O Inter sempre contigo</h2><p class="pa" style="max-width:300px">Ingresso, check-in, loja, prêmios e Inter TV num app só, pra todo colorado.</p>${BTN('Começar','','width:100%;margin-top:14px')}</div>`)}${HI(1)}</div>`,

inicio:()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${AV('av_mariana.jpg',48,'border:3px solid #fff')}<div class="col grow" style="margin-left:12px;color:#fff"><b style="font:800 18px Montserrat">Oi, Mariana</b><span style="font:500 13px Montserrat;opacity:.85">Bom te ver de novo</span></div>${RB('search')}</div>
${TT('Próximo jogo','Inter x Minuano','top:124px')}
<div class="col" style="position:absolute;left:20px;right:20px;top:222px;gap:14px"><div class="card wcard" style="padding:18px 20px 20px"><div class="row sp">${TAG('Vendas abertas')}${RB('heart','',1)}</div>${VS(52)}
<div class="col ac" style="gap:2px;margin-top:-2px"><b class="dp">Dom · 29/11 · 18h30</b><span class="pa">Beira-Rio · Brasileirão · 37ª rodada</span></div>
<div class="row sp" style="margin-top:16px;gap:14px"><div class="col" style="flex:none"><span class="pa" style="font-size:11px">a partir de</span><b class="price" style="font-size:26px">R$ 60</b></div>${BTN('Comprar ingresso','ticket','flex:1;height:52px')}</div></div>
<div class="row" style="background:#992132;border-radius:24px;padding:14px 14px 14px 18px;gap:14px;color:#fff">${i('star')}<div class="col grow"><b style="font:800 15px Montserrat">1.250 pontos</b><span style="font:500 12px Montserrat;opacity:.85">Faltam 50 pra bola do jogo</span></div><span class="rbtn sm" style="background:#EDEDED;color:#992132">${i('arrow')}</span></div>
<div class="g4" style="gap:10px;margin-top:4px">${[['Ingresso','ticket'],['Check-in','qr'],['Prêmios','gift'],['Loja','bag']].map(([t,ic])=>`<div class="short">${i(ic)}<span>${t}</span></div>`).join('')}</div></div>
${MENU('Início')}${HI()}</div>`,

jogos:()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Explore','Os próximos jogos','top:64px')}
${CATR(['Todos','Masculino','Feminino','Base'],'Todos','top:166px')}
<div class="card wcard" style="position:absolute;left:20px;right:20px;top:236px;padding:16px 18px"><div class="row" style="gap:6px">${TAG('Vendas abertas')}${TAG('Brasileirão','w2')}</div>${VS(52)}
<div class="row jc" style="gap:8px;margin:6px 0 14px">${[['02','dias'],['18','h'],['30','min']].map(([a,b])=>`<div class="cd"><b>${a}</b><span>${b}</span></div>`).join('')}</div>${BTN('Ingressos','ticket','width:100%')}</div>
<div class="col" style="position:absolute;left:20px;right:20px;top:540px;gap:10px">${[['06','DEZ','Minuano x Inter','Brasileirão · fora'],['13','DEZ','Inter x Minuano','Copa · Beira-Rio']].map(([d,m,t,s])=>`<div class="lrow"><div class="col ac" style="width:44px"><b style="font:800 20px Montserrat;color:#992132">${d}</b><span style="font:700 10px Montserrat;color:#575756">${m}</span></div>${MIN(34)}<div class="col grow"><b class="ln">${t}</b><span class="pa">${s}</span></div>${i('chev','s')}</div>`).join('')}</div>
${MENU('Jogos')}${HI()}</div>`,

setor:()=>`<div class="scr">${BLOBS(0)}${SB()}
<div class="row" style="position:absolute;left:20px;right:20px;top:58px;gap:12px">${RB('back')}<div class="col" style="color:#fff"><b style="font:800 18px Montserrat">Inter x Minuano</b><span style="font:500 13px Montserrat;opacity:.85">Dom, 29/11 · 18h30</span></div></div>
<div class="card wcard" style="position:absolute;left:20px;right:20px;top:132px;padding:14px"><svg viewBox="0 0 320 210" style="width:100%;display:block"><defs><pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#EEDCDC"/><line x1="0" y1="0" x2="0" y2="8" stroke="#D9BDBD" stroke-width="3"/></pattern></defs>
<rect x="60" y="6" width="200" height="38" rx="19" fill="#E30513"/><text x="160" y="22" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="10" fill="#fff">INFERIOR NORTE</text><text x="160" y="36" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="9" fill="#fff">R$ 60</text>
<rect x="60" y="166" width="200" height="38" rx="19" fill="#FCE3E3"/><text x="160" y="182" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="10" fill="#992132">SUPERIOR SUL</text><text x="160" y="196" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="9" fill="#992132">R$ 40</text>
<rect x="6" y="52" width="46" height="106" rx="20" fill="#FCE3E3"/><text x="29" y="108" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9" fill="#992132" transform="rotate(-90 29 105)">CADEIRA</text>
<rect x="268" y="52" width="46" height="106" rx="20" fill="url(#hz)"/><text x="291" y="108" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9" fill="#575756" transform="rotate(90 291 105)">VISITANTE</text>
<rect x="60" y="52" width="200" height="106" rx="12" fill="#3E9B57"/><g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"><rect x="68" y="60" width="184" height="90" rx="4"/><line x1="160" y1="60" x2="160" y2="150"/><circle cx="160" cy="105" r="16"/><rect x="68" y="85" width="22" height="40"/><rect x="230" y="85" width="22" height="40"/></g></svg></div>
${SHEET(392,`<div style="padding:34px 22px 0" class="col gap10"><h3 class="tw" style="font-size:22px">Escolha o setor</h3>${[['Inferior Norte','Restam 120 lugares','R$ 60',1],['Superior Sul','Atrás do gol','R$ 40',0],['Cadeira','Lateral coberta','R$ 120',0]].map(([a,b,p,on])=>`<div class="opt ${on?'on':''}"><span class="radio"></span><div class="col grow"><b class="ln">${a}</b><span class="pa">${b}</span></div><b class="ln" style="color:#992132">${p}</b></div>`).join('')}
<div class="row sp" style="margin-top:12px"><div class="col"><b class="ln">Inferior Norte</b><span class="pa">R$ 60/pessoa</span></div>${BTN('Continuar','','width:170px')}</div></div>`)}${HI(1)}</div>`,

familia:()=>`<div class="scr">${BLOBS(1)}${SB()}${TT('Quem vai','contigo?','top:64px;max-width:190px')}
${IMG('criancas.webp','position:absolute;right:-18px;top:170px;width:292px;height:auto','Duas crianças com o kit infantil do Inter')}${R.burst('right:262px;top:226px',-30)}${R.star('right:22px;top:110px',24)}
${SHEET(330,`<div style="padding:34px 22px 0" class="col gap10">${[['av_mariana.jpg','Mariana Costa','Tu · titular · inteira',1],['av_pedro.jpg','Pedro Costa','Filho · 9 anos · meia',1],['av_ana.jpg','Ana Costa','Filha · 5 anos · meia',0],['av_carlos.jpg','Carlos Costa','Pai · 64 anos · meia',1]].map(([f,a,b,on])=>`<div class="opt ${on?'on':''}">${AV(f,42)}<div class="col grow"><b class="ln">${a}</b><span class="pa">${b}</span></div><span class="chk ${on?'on':''}">${on?i('check','s'):''}</span></div>`).join('')}
<div class="row sp" style="margin-top:8px"><div class="col"><span class="pa">3 ingressos · 2 meias</span><b class="price">R$ 120</b></div>${BTN('Ir para pagamento','','width:200px')}</div></div>`)}${HI(1)}</div>`,

pagamento:()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Quase lá','Pagamento','top:64px')}
<div class="card wcard row" style="position:absolute;left:20px;right:20px;top:176px;padding:14px 16px;gap:12px">${CREST(40)}<div class="col grow"><b class="ln">Inter x Minuano</b><span class="pa">Inferior Norte · 3 ingressos</span></div>${MIN(32)}</div>
${SHEET(300,`<div style="padding:36px 22px 0" class="col gap10"><h3 class="tw" style="font-size:22px">Como tu quer pagar?</h3>${[['pix','Pix','Aprovação na hora',0],['card','Cartão •••• 4321','Crédito · salvo',1],['wallet','Saldo Inter+','R$ 42,00 disponível',0]].map(([ic,a,b,on])=>`<div class="opt ${on?'on':''}"><span class="oic">${i(ic)}</span><div class="col grow"><b class="ln">${a}</b><span class="pa">${b}</span></div><span class="radio ${on?'':'off'}"></span></div>`).join('')}
<div class="row sp" style="margin-top:14px"><span class="pa" style="font-size:14px">Total</span><b class="price">R$ 120</b></div>${BTN('Pagar R$ 120','lock','width:100%')}</div>`)}${HI(1)}</div>`,

carteira:()=>`<div class="scr">${BLOBS(0)}${SB()}
<div class="row" style="position:absolute;left:20px;right:20px;top:60px;gap:12px">${OKC(50)}<div class="col" style="color:#fff"><b style="font:800 24px Montserrat">Tudo certo!</b><span style="font:500 13px Montserrat;opacity:.85">3 ingressos na tua carteira</span></div></div>${R.star('right:30px;top:62px',30)}
<div class="tstack" style="position:absolute;left:20px;right:20px;top:150px"><div class="ticket tghost tg2"></div><div class="ticket tghost tg1"></div>
${TICKET({st:'position:relative',body:KV([['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14'],['Abertura','16h30'],['Titular','Mariana'],['Tipo','Inteira']]),
 stub:`<div class="stub row sp">${QR(52,'#4D0F1A','#FCE3E3')}<div class="col grow" style="margin-left:12px"><b class="ln" style="font-size:14px">Mariana Costa</b><span class="pa" style="font-size:11px">Nº 0001-2934-5512</span><b style="font:700 11px Montserrat;color:#E30513;margin-top:3px">Toque pra abrir o QR</b></div>${BARCODE(44,40,'#4D0F1A')}</div>`})}</div>
${SHEET(616,`<div class="col ac" style="padding:22px 22px 0;gap:12px"><div class="row" style="gap:5px"><i class="dot on"></i><i class="dot"></i><i class="dot"></i></div><div class="row" style="gap:10px;width:100%">${BTN('Abrir QR','qr','flex:1;height:52px')}${RB('share','background:#FCE3E3')}${RB('users','background:#FCE3E3')}</div></div>`)}${MENU('Jogos')}${HI()}</div>`,

qr:()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('x')}<b style="font:800 22px Montserrat;color:#fff">Portão 7</b>${RB('lantern')}</div>
<div style="position:absolute;left:24px;right:24px;top:132px">${TICKET({n:'1 de 3',body:`<div class="col ac" style="padding:18px 0 14px;gap:12px"><div class="rel" style="width:206px;height:206px">${QR(206,'#4D0F1A','#fff')}<span class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;padding:5px;border-radius:12px">${CREST(40)}</span></div>
<div class="col" style="width:206px;gap:6px"><div class="row sp"><span class="pa">Código muda em</span><b class="ln" style="color:#E30513">0:24</b></div><div class="pbar"><i style="width:80%"></i></div></div></div>`,
 stub:`<div class="stub row sp"><div class="col"><b class="ln" style="font-size:14px">Mariana Costa</b><span class="pa">Titular · Portão 7 · Cadeira A-14</span></div>${TAG('Inteira','rd')}</div>`})}</div>
<div class="col ac" style="position:absolute;left:0;right:0;bottom:40px;gap:10px;color:#fff"><div class="row" style="gap:5px"><i class="dot on w"></i><i class="dot w"></i><i class="dot w"></i></div><span style="font:500 13px Montserrat;opacity:.9">Arrasta pro lado pra ver o do Pedro e do Carlos.</span></div>${HI()}</div>`,

checkin:()=>`<div class="scr">${BLOBS(2)}${SB()}${R.burst('left:40px;top:96px',-10)}${R.burst('right:40px;top:96px',100)}
<div class="col ac" style="position:absolute;left:0;right:0;top:92px;gap:12px;color:#fff">${OKC(100)}<b style="font:800 32px Montserrat;letter-spacing:-.03em">Check-in feito!</b><span class="pill gr">+50 pontos</span><span style="font:500 13px Montserrat;opacity:.85">Portão 7 · 17:52</span></div>
${SHEET(430,`<div style="padding:36px 22px 0" class="col gap10"><div class="row sp"><div class="col"><h3 class="tw" style="font-size:22px">Modo Jogo</h3><span class="pa">Atalhos até o apito final</span></div><span class="toggle"></span></div>
<div class="g2" style="gap:10px;margin-top:6px">${[['pin','Teu lugar','A-14'],['food','Bar','60 m'],['users','Escalação','17h30'],['wc','Banheiro','40 m']].map(([ic,a,b])=>`<div class="rcard">${i(ic)}<span class="pa">${a}</span><b class="ln" style="font-size:18px">${b}</b></div>`).join('')}</div></div>`)}${HI(1)}</div>`,

pontos:()=>`<div class="scr">${BLOBS(0)}${SB()}
<div class="col" style="position:absolute;left:20px;top:64px;color:#fff"><span class="tl">Meus pontos</span><b style="font:800 76px/1 Montserrat;letter-spacing:-.04em">1.300</b><span class="tag wh" style="margin-top:12px">${''}<i></i>Nível 4 · Colorado raiz</span></div>
<span class="abs" style="right:20px;top:84px;width:104px;height:104px;border-radius:50%;border:5px solid #fff;overflow:hidden">${IMG('bola.jpg','width:100%;height:100%;object-fit:cover','Bola autografada')}</span>${R.star('right:30px;top:206px',22)}
${SHEET(272,`<div style="padding:34px 22px 0" class="col gap10"><div class="rcard" style="flex-direction:row;gap:14px;align-items:center"><span class="av" style="width:52px;height:52px">${IMG('bola.jpg','width:100%;height:100%;object-fit:cover')}</span><div class="col grow" style="gap:6px;align-items:stretch"><div class="row sp"><b class="ln">Bola do jogo</b><span class="pa">1.300 pts</span></div>${TAG('Liberada pra troca','ok')}<div class="pbar"><i style="width:100%"></i></div></div></div>
<h3 class="tw" style="font-size:18px;margin-top:6px">Como tu ganhou</h3>${[['qr','Check-in · Inter x Minuano','Hoje','+50'],['star','Missão da semana','26/11','+40'],['qr','Check-in · jogo anterior','22/11','+50'],['user','Cadastro no Inter+','10/11','+100']].map(([ic,a,b,c])=>`<div class="hrow"><span class="oic sm">${i(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:13.5px">${a}</b><span class="pa">${b}</span></div><b class="ln" style="color:#992132">${c}</b></div>`).join('')}</div>`)}${MENU('Mais')}${HI()}</div>`,

premios:()=>`<div class="scr">${BLOBS(1)}${SB()}${TT('Ponto vira','prêmio','top:64px')}<span class="tag wh" style="position:absolute;right:20px;top:112px"><i></i>1.300 pts</span>
${CATR(['Por pontos','Leilões','Sorteios'],'Por pontos','top:166px')}
<div class="g2" style="position:absolute;left:20px;right:20px;top:236px;gap:12px">${[['bola.jpg','Bola autografada','1.300',1],['autografada.jpg','Camisa autografada','3.000',0],['vestiario.jpg','Visita ao vestiário','5.000',0],['familia.jpg','Foto no gramado','2.200',0]].map(([f,a,b,ok])=>`<div class="pcard"><div class="rel" style="height:132px;border-radius:22px;overflow:hidden">${IMG(f,'width:100%;height:100%;object-fit:cover',a)}${ok?`<span class="abs" style="left:8px;top:8px">${TAG('Liberado','ok')}</span>`:''}</div><b class="ln" style="margin-top:10px">${a}</b><b style="font:800 18px Montserrat;color:#992132">${b} pts</b></div>`).join('')}</div>${HI()}</div>`,

troca:()=>`<div class="scr">${BLOBS(2)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px"><span class="tag wh"><i></i>Certificado</span><div class="row" style="gap:10px">${RB('heart','',1)}${RB('share','',1)}</div></div>
<span class="abs" style="left:50%;top:118px;margin-left:-155px;width:310px;height:310px;border-radius:50%;border:8px solid #fff;overflow:hidden;box-sizing:border-box">${IMG('bola.jpg','width:100%;height:100%;object-fit:cover','Bola do jogo autografada')}</span>
${R.burst('left:14px;top:140px',-20)}${R.arc('right:8px;top:116px',30)}${R.star('right:30px;top:390px',26)}${R.ast('left:30px;top:380px')}
${SHEET(470,`<div class="col ac tc" style="padding:36px 22px 0;gap:6px"><s class="pa" style="font-size:15px">3.000 pts</s><b class="price" style="font-size:44px">1.300 pts</b><b class="ln" style="font-size:17px">Bola do jogo autografada</b>
<div class="row jc" style="gap:8px;margin:10px 0 18px">${['Elenco 2026','Caixa','Certificado'].map((t,k)=>`<span class="chip ${k?'':'on'}">${t}</span>`).join('')}</div>${BTN('Trocar 1.300 pontos','gift','width:100%')}</div>`)}${HI(1)}</div>`,

loja:()=>`<div class="scr">${BLOBS(0)}${SB()}${TT('Explore','O manto novo','top:64px')}${RB('search','position:absolute;right:20px;top:72px')}
${CATR(['Todos','Camisas','Treino','Infantil','Casa'],'Camisas','top:166px')}
<div class="rel" style="position:absolute;left:20px;top:236px;width:286px;height:440px;border-radius:30px;background:#FCE3E3;overflow:hidden">
<span class="ghost">INTER</span><div class="row sp" style="position:absolute;left:18px;right:18px;top:18px">${TAG('Lançamento')}${RB('heart','background:#fff',1)}</div>
${IMG('camisa_home.webp','position:absolute;left:50%;top:64px;width:208px;margin-left:-104px;transform:rotate(-6deg);filter:drop-shadow(0 16px 18px rgba(77,15,26,.3))','Camisa I 2026')}
<div class="col" style="position:absolute;left:20px;bottom:20px"><b class="ln" style="font-size:18px">Camisa I 2026</b><b class="price">R$ 349</b><span class="pa">Sócio · R$ 297</span></div><span class="rbtn" style="position:absolute;right:18px;bottom:22px;background:#992132;color:#fff">${i('plus')}</span></div>
<div style="position:absolute;left:318px;top:256px;width:200px;height:400px;border-radius:30px;background:#FFE3D3;overflow:hidden">${IMG('camisa_away.webp','position:absolute;left:16px;top:90px;width:180px','Camisa II 2026')}</div>
${MENU('Loja')}${HI()}</div>`,

produto:()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px"><span class="tag wh"><i></i>Em estoque</span><div class="row" style="gap:10px">${RB('heart','',1)}${RB('bag','',1)}</div></div>
<span class="ghost wt">INTER</span><div class="abs" style="left:50%;top:132px;margin-left:-118px">${IMG('costas.webp','width:236px;display:block;transform:rotate(4deg);filter:drop-shadow(0 14px 18px rgba(77,15,26,.35))','Camisa I 2026 de costas, MARIANA 10')}</div>${R.burst('left:26px;top:150px',-20)}${R.crack('right:30px;top:300px')}${R.star('right:46px;top:140px',24)}
${SHEET(470,`<div class="col ac tc" style="padding:34px 22px 0;gap:6px"><s class="pa" style="font-size:15px">R$ 429</s><b class="price" style="font-size:44px">R$ 389</b><b class="ln" style="font-size:16px">Camisa I 2026 · MARIANA 10</b>
<div class="row jc" style="gap:10px;margin:12px 0 18px">${['P','M','G','GG','XG'].map(s=>`<span class="size ${s==='G'?'on':''}">${s}</span>`).join('')}</div>${BTN('Comprar R$ 389','bag','width:100%')}</div>`)}${HI(1)}</div>`,

pedido:()=>`<div class="scr">${BLOBS(2)}${SB()}
<div class="col" style="position:absolute;left:20px;top:68px;gap:10px;color:#fff;max-width:200px">${OKC(56)}<b style="font:800 32px/1.02 Montserrat;letter-spacing:-.04em">Pedido feito!</b><span style="font:500 13px Montserrat;opacity:.85">Nº 102.587 · +30 pontos</span></div>
<div class="abs" style="right:-30px;top:82px">${IMG('costas.webp','width:190px;display:block;transform:rotate(10deg);filter:drop-shadow(0 14px 18px rgba(77,15,26,.35))','Camisa I 2026 de costas, MARIANA 10')}</div>${R.arc('right:110px;top:70px',-20)}
${SHEET(330,`<div style="padding:36px 22px 0" class="col gap10"><h3 class="tw" style="font-size:22px">Acompanhamento</h3><div class="tline">${[['Pedido confirmado','Hoje, 19:42',1],['Separado no estoque','Amanhã',0],['A caminho','Santa Rosa, RS',0],['Entregue','Previsão: sexta, 12/12',0]].map(([a,b,on])=>`<div class="ts ${on?'on':''}"><i></i><div class="col"><b class="ln" style="${on?'':'color:#575756;font-weight:600'}">${a}</b><span class="pa">${b}</span></div></div>`).join('')}</div>
<div class="rcard" style="flex-direction:row;gap:14px;align-items:center">${i('pin')}<div class="col"><b class="ln">Rua das Flores, 120</b><span class="pa">Santa Rosa, RS · 98780-000 · frete grátis</span></div></div></div>`)}${HI(1)}</div>`,

tv:()=>`<div class="scr">${BLOBS(0)}${SB()}${TT('Inter TV','Ao vivo agora','top:64px')}
<div class="rel" style="position:absolute;left:20px;right:20px;top:170px;height:210px;border-radius:30px;overflow:hidden">${IMG('tunel.jpg','width:100%;height:100%;object-fit:cover','Transmissão ao vivo')}<span class="abs" style="left:14px;top:14px">${TAG('Ao vivo','rd')}</span><span class="abs rbtn" style="left:50%;top:50%;transform:translate(-50%,-50%);width:58px;height:58px">${i('pause')}</span></div>
${SHEET(404,`<div style="padding:36px 22px 0" class="col gap10"><div class="col"><h3 class="tw" style="font-size:22px">Bastidores: a preparação</h3><span class="pa">3.214 assistindo</span></div>
<div class="row" style="gap:8px">${['Entrevistas','Base','Gols'].map((t,k)=>`<span class="chip ${k?'':'on'}">${t}</span>`).join('')}</div>
<div class="row" style="gap:12px;overflow:hidden;margin-top:4px">${[['coletiva.jpg','Coletiva pós-treino','18:24'],['vestiario.jpg','Papo de vestiário','09:12']].map(([f,t,d])=>`<div class="col" style="flex:none;width:200px;gap:6px"><div class="rel" style="height:116px;border-radius:22px;overflow:hidden">${IMG(f,'width:100%;height:100%;object-fit:cover',t)}<span class="abs" style="right:10px;bottom:10px;font:700 11px Montserrat;color:#fff;background:rgba(77,15,26,.75);padding:3px 8px;border-radius:999px">${d}</span></div><b class="ln" style="font-size:14px">${t}</b></div>`).join('')}</div></div>`)}${MENU('Inter TV')}${HI()}</div>`,

notif:()=>`<div class="scr" style="background:#4D0F1A">${IMG('aerea_v.jpg','position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center','Beira-Rio visto de cima')}<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(77,15,26,.85) 0%,rgba(77,15,26,.15) 38%,rgba(77,15,26,.1) 62%,rgba(77,15,26,.85) 100%)"></div>${SB()}
<div class="col ac" style="position:absolute;left:0;right:0;top:70px;color:#fff"><span style="font:600 16px Montserrat;opacity:.9">quarta-feira, 9 de dezembro</span><b style="font:600 88px/1 Montserrat;letter-spacing:-.03em">19:42</b></div>
<div class="notif" style="top:262px"><div class="row sp"><div class="row" style="gap:8px"><span style="width:26px;height:26px;border-radius:7px;background:#E30513;display:grid;place-items:center">${CREST(20)}</span><b style="font:700 12px Montserrat;color:#4D0F1A">Inter+ · agora</b></div></div><b class="ln" style="margin-top:8px">Treino aberto no Beira-Rio no sábado</b><span class="pa" style="color:#4D0F1A;opacity:.85">Entrada livre pra quem tiver o app. Tu leu aqui primeiro.</span></div>
<div class="notif" style="top:382px;left:30px;right:30px;opacity:.6;padding:12px 14px"><b class="ln" style="font-size:13px">Inter+ · 2 h</b><span class="pa" style="color:#4D0F1A">Faltam 4 dias pro jogo. Teu ingresso tá na carteira.</span></div>
<div class="row sp" style="position:absolute;left:44px;right:44px;bottom:54px"><span class="lsb">${i('lantern')}</span><span class="lsb">${i('cam')}</span></div>${HI()}</div>`,

noticia:()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back')}<span class="tag wh"><i></i>Primeiro no app</span>${RB('share')}</div>
<div class="rel" style="position:absolute;left:20px;right:20px;top:128px;height:230px;border-radius:30px;overflow:hidden">${IMG('fachada_noite.jpg','width:100%;height:100%;object-fit:cover','Fachada do Beira-Rio à noite com o letreiro SC INTERNACIONAL')}</div>
${SHEET(380,`<div style="padding:36px 24px 0" class="col gap10"><h3 class="tw" style="font-size:24px">Treino aberto no Beira-Rio no sábado</h3><span class="pa">Redação Inter+ · há 2 min</span>
<p class="pb">O Beira-Rio abre as portas para o treino de sábado, às 10h. A entrada é gratuita e liberada pelo Inter+: é só gerar o ingresso no app e fazer o check-in no portão 7.</p><p class="pb">Quem fizer o check-in ganha 50 pontos, que valem na troca por prêmios.</p></div>`)}${HI(1)}</div>`,

mais:()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Tudo do Inter','num lugar só','top:64px')}${AV('av_mariana.jpg',52,'position:absolute;right:20px;top:72px;border:3px solid #fff')}
${SHEET(206,`<div style="padding:40px 20px 0"><div class="g3" style="gap:10px">${[['Ingresso','ticket',1],['Check-in','qr',1],['Prêmios','gift',1],['Loja','bag',1],['Inter TV','tv',1],['Notícias','news',1],['Sócio','user',0],['Família','users',0],['Bolão','trophy',0],['Leilões','hammer',0],['Estacionar','parking',0],['Colorada Segura','safe',0]].map(([t,ic,r])=>`<div class="tile ${r?'r':''}">${i(ic)}<span>${t}</span></div>`).join('')}</div></div>`)}${MENU('Mais')}${HI()}</div>`
};
return {S,H:{i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}};
})();

/* ===== Inter+ · layout aplicado · Onda 0 (Fundação) =====
   Mesmas peças da Família Colorada (fc.js), seguindo o mapa de wireframes v3.1. */
window.HF=window.HF||{};
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR}=FC.H;
const S=FC.S;
const FLD=(l,v,ic='',st='')=>`<div class="fld" style="${st}"><div class="col grow"><small>${l}</small><b>${v||'&nbsp;'}</b></div>${ic?`<span class="fic">${i(ic)}</span>`:''}</div>`;
const TOG=(t,s,on)=>`<div class="tgl"><div class="col grow"><b class="ln" style="font-size:14px">${t}</b>${s?`<span class="pa">${s}</span>`:''}</div><span class="toggle ${on?'':'off'}"></span></div>`;
const ROW=(ic,t,s,r='',chev=true)=>`<div class="lr"><span class="oic sm">${i(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${t}</b>${s?`<span class="pa">${s}</span>`:''}</div>${r?`<b class="ln" style="font-size:14px;color:#992132">${r}</b>`:''}${chev?`<span class="chv">${i('chev','s')}</span>`:''}</div>`;
const PROG=(cur,names=['Teus dados','Contato e senha','Privacidade'])=>`<div class="stp" role="img" aria-label="Passo ${cur} de ${names.length}, ${names[cur-1]}">${names.map((t,k)=>`<div class="stp-s ${k<cur-1?'ok':k===cur-1?'on':''}"><i></i><span>${t}</span></div>`).join('')}</div>`;
const TOPROW=(l,r='')=>`<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${l}${r}</div>`;
const WB=(t,ic='',st='')=>`<div class="btn wb" style="${st}">${ic?i(ic):''}<span>${t}</span></div>`;

/* E01 · Abertura — tela 01 aprovada + "Já tenho conta" */
HF.E01=()=>`<div class="scr">${BLOBS(0)}${SB()}
${CREST(46,'position:absolute;left:20px;top:58px')}
${IMG('casal.webp','position:absolute;left:50%;transform:translateX(-50%);top:110px;height:420px;width:auto','Casal de torcedores com a Camisa I 2026')}
${R.burst('left:22px;top:180px',-20)}${R.star('right:40px;top:150px',32)}${R.ast('right:28px;top:330px')}${R.arc('left:150px;top:110px')}
${SHEET(500,`<div class="col ac tc" style="padding:42px 30px 0;gap:12px"><h2 class="tw" style="font-size:32px">O Inter sempre contigo</h2><p class="pa" style="max-width:300px;font-size:13.5px">Ingresso, check-in, loja, prêmios e Inter TV num app só, pra todo colorado.</p>${BTN('Começar','','width:100%;margin-top:10px')}<span class="lnk">Já tenho conta</span></div>`)}${HI(1)}</div>`;

/* E02 · Entrar */
HF.E02=()=>`<div class="scr">${BLOBS(1)}${SB()}
${CREST(46,'position:absolute;left:20px;top:58px')}${R.star('right:34px;top:74px',26)}
${TT('Bem-vindo','de volta','top:126px')}
${SHEET(250,`<div class="col" style="padding:40px 22px 0;gap:12px">
${FLD('E-mail ou CPF','mariana.costa@email.com')}${FLD('Senha','••••••••','eye')}
<span class="lnk" style="align-self:flex-end;margin:-2px 4px 4px">Esqueci minha senha</span>
${BTN('Entrar','','width:100%')}
<div class="or"><i></i><span>ou</span><i></i></div>
<div class="row" style="gap:10px">${BTN2('Google','flex:1')}${BTN2('Apple','flex:1')}</div>
<div class="hint">${i('lock','s')}<span>Na próxima vez, tu entra com a digital ou o rosto.</span></div>
<p class="pa tc" style="margin-top:4px">Ainda não tem conta? <b style="color:#992132">Criar conta</b></p></div>`)}${HI(1)}</div>`;

/* E03 · Cadastro · teus dados */
HF.E03=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">Passo 1 de 3</span>`)}
${TT('Criar','tua conta','top:128px')}
${SHEET(250,`<div class="col" style="padding:38px 22px 0;gap:10px">${PROG(1)}
${FLD('Nome completo','Mariana Costa')}${FLD('CPF','123.456.789-09')}
<div class="row" style="gap:10px">${FLD('Nascimento','14/03/1988','','flex:1')}${FLD('Cidade','Santa Rosa, RS','pin','flex:1.3')}</div>
<div class="col ap-gen" style="gap:8px;margin-top:2px" role="radiogroup" aria-label="Gênero"><b class="ln" style="font-size:14px">Gênero</b><div class="row" style="gap:8px;flex-wrap:wrap">${['Masculino','Feminino','Outros','Não informar'].map(t=>`<span class="chip" style="height:40px">${t}</span>`).join('')}</div></div>
${TOG('Já sou sócio do Inter','A gente busca teu plano pelo CPF',true)}
${BTN('Continuar','','width:100%;margin-top:6px')}</div>`)}${HI(1)}</div>`;

/* E07 · Cadastro · contato e senha (passo 2 de 3) — pedido do Mestre em 02/12: o passo existia no indicador, faltava a tela */
HF.E07=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">Passo 2 de 3</span>`)}
${TT('Contato','e senha','top:128px')}${R.star('right:40px;top:150px',24)}
${SHEET(250,`<div class="col" style="padding:38px 22px 0;gap:10px">${PROG(2)}
${FLD('E-mail','mariana.costa@email.com')}${FLD('Celular','(55) 99123-4567')}
${FLD('Senha','Pelo menos 8 caracteres','eye')}${FLD('Confirmar senha','Repete a senha','eye')}
<div class="pw-rules" aria-live="polite"><span data-r="len">${i('check','s')}8 caracteres ou mais</span><span data-r="num">${i('check','s')}Um número</span><span data-r="eq">${i('check','s')}As duas iguais</span></div>
${BTN('Continuar','','width:100%;margin-top:6px')}</div>`)}${HI(1)}</div>`;

/* E04 · Cadastro · privacidade (LGPD) */
HF.E04=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">Passo 3 de 3</span>`)}
${TT('Tu escolhe','o que recebe','top:128px')}
${SHEET(250,`<div class="col" style="padding:38px 22px 0;gap:6px">${PROG(3)}
${TOG('Notícias e avisos de jogo','Gol, escalação e abertura de vendas',true)}
${TOG('Ofertas da loja e de parceiros','Promoções e cupons, no máximo 2 por semana',false)}
${TOG('Minha localização no estádio','Pra mostrar bar e banheiro mais perto',false)}
<p class="pa" style="margin:6px 0 8px">Tu muda isso quando quiser em Dados e privacidade. Lê os <b style="color:#992132">Termos de uso</b> e a <b style="color:#992132">Política de privacidade</b>.</p>
${BTN('Criar conta','','width:100%')}</div>`)}${HI(1)}</div>`;

/* E05 · Boas-vindas e interesses */
HF.E05=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TT('Bem-vindo,','colorado!','top:70px')}${IMG('criancas.webp','position:absolute;right:-24px;top:150px;width:250px;height:auto','Duas crianças com o kit infantil do Inter')}${R.star('left:40px;top:220px',28)}${R.burst('left:120px;top:190px',-30)}
${SHEET(318,`<div class="col" style="padding:36px 22px 0;gap:12px"><h3 class="tw" style="font-size:22px">O que tu quer acompanhar?</h3>
<div class="row" style="gap:8px;flex-wrap:wrap">${[['Masculino',1],['Gurias Coloradas',1],['Base',0],['Inter TV',1],['Loja',0]].map(([t,on])=>`<span class="chip ${on?'on':''}">${on?i('check','s'):''}${t}</span>`).join('')}</div>
${FLD('Tua cidade','Santa Rosa, RS','pin')}<p class="pa" style="margin-top:-4px">Pra mostrar o Prefeito Colorado e os jogos perto de ti.</p>
${TOG('Avisar gol, escalação e vendas','',true)}
${BTN('Ir pro Inter+','','width:100%;margin-top:4px')}</div>`)}${HI(1)}</div>`;

/* E06 · Recuperar senha */
HF.E06=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Recuperar','senha','top:128px')}
${SHEET(250,`<div class="col" style="padding:38px 22px 0;gap:12px"><p class="pb" style="margin:0">Mandamos um código de 6 números pro <b style="color:#4D0F1A">m•••@email.com</b>.</p>
<div class="code">${['4','8','1','','',''].map((x,k)=>`<span class="${k===3?'cur':''}">${x}</span>`).join('')}</div>
<p class="pa">Não chegou? <b style="color:#992132">Reenviar em 0:42</b></p>
<div class="kpad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(x=>`<span>${x}</span>`).join('')}</div>
${BTN('Confirmar','','width:100%')}</div>`)}${HI(1)}</div>`;

/* I01 · Início — tela 02 aprovada + botão de carteira (Rodada 1, d3) */
HF.I01=()=>S.inicio().replace(`${RB('search')}</div>`,`<div class="row" style="gap:10px">${RB('wallet')}${RB('search')}</div></div>`);
/* I03 · Mais — tela 19 aprovada */
HF.I03=()=>S.mais();

/* I04 · Busca */
HF.I04=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(`<div class="row" style="gap:10px;flex:1">${RB('back')}<div class="srch">${i('search','s')}<span>Buscar no Inter+</span></div></div>`)}
${CATR(['Tudo','Jogos','Loja','Notícias','Atletas'],'Tudo','top:128px')}
${SHEET(190,`<div class="col" style="padding:36px 22px 0;gap:4px"><h3 class="tw" style="font-size:18px;margin-bottom:6px">Buscas recentes</h3>
${ROW('history','Camisa I 2026','Loja')}${ROW('history','Inter x Minuano','Jogos · 29/11')}${ROW('history','Estacionamento','Serviços')}
<h3 class="tw" style="font-size:18px;margin:18px 0 10px">Serviços</h3>
<div class="g3" style="gap:10px">${[['food','Pedir no bar'],['car','Minha vaga'],['chat','Ouvidoria'],['shield','Colorada Segura'],['card','Carteirinha'],['clock','Tour']].map(([ic,t])=>`<div class="tile r">${i(ic)}<span>${t}</span></div>`).join('')}</div></div>`)}${HI(1)}</div>`;

/* C01 · Carteira */
HF.C01=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),RB('gear'))}
<div class="tt" style="left:20px;top:122px"><span class="tl">Carteira</span><span class="tb" style="font-size:48px">R$ 80,00</span></div>
<div class="row" style="position:absolute;left:20px;right:20px;top:232px;gap:10px">${WB('Adicionar saldo','plus','flex:1')}${WB('Pagar contas','card','flex:1')}</div>
${SHEET(318,`<div class="col" style="padding:36px 22px 0;gap:4px"><div class="row sp"><h3 class="tw" style="font-size:18px">Contas em aberto</h3>${TAG('2 contas','w2')}</div>
${ROW('user','Mensalidade · novembro','Vence 05/12','R$ 79,90')}${ROW('ball','Escolinha do Pedro · nov','Vence 10/12','R$ 160,00')}
<h3 class="tw" style="font-size:18px;margin:18px 0 4px">Movimentações</h3>
${ROW('pix','Saldo adicionado','Pix · hoje','+ R$ 50,00',false)}${ROW('food','Bar Norte 1','Senha 084 · 22/11','− R$ 42,00',false)}${ROW('ticket','Ingressos Inter x Minuano','3 ingressos · 20/11','− R$ 120,00',false)}</div>`)}${HI(1)}</div>`;

/* C02 · Adicionar saldo (Pix) */
HF.C02=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Adicionar','saldo','top:122px')}
<div class="row" style="position:absolute;left:20px;right:20px;top:230px;gap:8px">${['R$ 20','R$ 50','R$ 100','Outro'].map((t,k)=>`<span class="chip ${k===1?'onw':'onr'}" style="flex:1;justify-content:center">${t}</span>`).join('')}</div>
${SHEET(300,`<div class="col" style="padding:34px 22px 0;gap:12px"><div class="row sp" style="align-items:flex-end"><div class="col"><span class="pa">Pix de</span><b class="price" style="font-size:36px">R$ 50,00</b></div><div class="col" style="align-items:flex-end;gap:2px"><span class="pa">Expira em</span><b class="ln" style="color:#E30513">9:42</b></div></div>
<div class="pixc"><span class="pa">Pix copia e cola</span><b>00020126580014br.gov.bcb.pix0136…</b></div>
${BTN('Copiar código Pix','copy','width:100%')}
<ol class="pxs"><li><b>1</b><span>Copia o código</span></li><li><b>2</b><span>Abre o app do teu banco e escolhe Pix copia e cola</span></li><li><b>3</b><span>Caiu o Pix, o saldo aparece na hora</span></li></ol>
${ROW('qr','Mostrar QR code','Pra pagar de outro celular ou do computador')}</div>`)}${HI(1)}</div>`;

/* C03 · Pagar contas em lote */
HF.C03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'))}
${TT('Pagar','contas','top:122px')}
${SHEET(240,`<div class="col" style="padding:36px 22px 0;gap:10px"><h3 class="tw" style="font-size:18px">O que tu vai pagar</h3>
${[['user','Mensalidade · novembro','Vence 05/12','R$ 79,90',1],['ball','Escolinha do Pedro · nov','Vence 10/12','R$ 160,00',1],['clock','Tour do Beira-Rio','12/12 · 2 pessoas','R$ 50,00',0]].map(([ic,t,s,v,on])=>`<div class="opt ${on?'on':''}"><span class="oic">${i(ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s} · ${v}</span></div><span class="chk ${on?'on':''}">${on?i('check','s'):''}</span></div>`).join('')}
<h3 class="tw" style="font-size:18px;margin-top:6px">Pagar com</h3>
<div class="row" style="gap:8px"><div class="opt on" style="flex:1.3"><span class="radio"></span><b class="ln" style="font-size:13.5px">Cartão •••• 4321</b></div><div class="opt" style="flex:1"><span class="radio off"></span><b class="ln" style="font-size:13.5px">Pix</b></div></div>
<div class="row sp" style="margin-top:6px"><div class="col"><span class="pa">2 contas</span><b class="price" style="font-size:26px">R$ 239,90</b></div>${BTN('Pagar tudo','lock','width:180px')}</div></div>`)}${HI(1)}</div>`;

/* U02 · Dados e privacidade */
HF.U02=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
<div class="row" style="position:absolute;left:20px;right:20px;top:126px;gap:14px;color:#fff">${AV('av_mariana.jpg',64,'border:3px solid #fff')}<div class="col"><b style="font:800 22px Montserrat;letter-spacing:-.02em">Mariana Costa</b><span style="font:500 13px Montserrat;opacity:.9">Sócia Vermelha desde 2009</span></div></div>
${SHEET(236,`<div class="col" style="padding:36px 22px 0;gap:4px"><h3 class="tw" style="font-size:22px;margin-bottom:4px">Dados e privacidade</h3>
${ROW('user','Meus dados','Nome, CPF, contato e endereço')}${ROW('car','Veículos','IHU-2B19 · usado no estacionamento')}${ROW('lock','Senha e biometria','Digital ligada')}${ROW('shield','Consentimentos','1 de 3 ligados')}
${TOG('Perfil público','Outros colorados veem tuas fotos públicas',false)}
${BTN2('Baixar meus dados','width:100%;margin-top:8px')}<span class="lnk tc" style="margin-top:6px">Excluir minha conta</span></div>`)}${HI(1)}</div>`;

/* X01 · Carregando (esqueleto do Início) */
HF.X01=()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row" style="position:absolute;left:20px;right:20px;top:58px;gap:12px"><span class="sk w" style="width:48px;height:48px;border-radius:50%"></span><div class="col grow" style="gap:6px"><span class="sk w" style="width:120px;height:14px"></span><span class="sk w" style="width:90px;height:10px"></span></div><span class="sk w" style="width:52px;height:52px;border-radius:50%"></span></div>
<div class="col" style="position:absolute;left:20px;top:130px;gap:10px"><span class="sk w" style="width:200px;height:30px"></span><span class="sk w" style="width:260px;height:34px"></span></div>
<div class="card wcard col" style="position:absolute;left:20px;right:20px;top:226px;height:240px;gap:14px"><span class="sk" style="width:110px;height:26px;border-radius:999px"></span><div class="row" style="justify-content:space-around"><span class="sk" style="width:52px;height:52px;border-radius:50%"></span><span class="sk" style="width:30px;height:16px"></span><span class="sk" style="width:52px;height:52px;border-radius:50%"></span></div><span class="sk" style="width:70%;height:12px;align-self:center"></span><span class="sk" style="width:100%;height:52px;border-radius:999px;margin-top:auto"></span></div>
<span class="sk w" style="position:absolute;left:20px;right:20px;top:486px;height:64px;border-radius:24px"></span>
<div class="g4" style="position:absolute;left:20px;right:20px;top:568px;gap:10px">${[1,2,3,4].map(()=>`<span class="sk w" style="height:82px;border-radius:22px"></span>`).join('')}</div>
${MENU('Início')}${HI()}</div>`;

/* X02 · Lista vazia (Meus ingressos) */
HF.X02=()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Meus','ingressos','top:64px')}
${CATR(['Próximos','Passados'],'Próximos','top:166px')}
${SHEET(220,`<div class="col ac tc" style="padding:76px 30px 0;gap:12px"><span class="empty">${i('ticket')}</span><h3 class="tw" style="font-size:24px">Ainda sem ingressos</h3><p class="pa" style="font-size:13.5px;max-width:270px">Quando tu comprar, eles aparecem aqui, prontos pra abrir no portão.</p>${BTN('Ver próximos jogos','ticket','width:100%;margin-top:8px')}</div>`,'border-radius:0')}
${MENU('Jogos')}${HI()}</div>`;

/* X03 · Sem internet */
HF.X03=()=>`<div class="scr">${BLOBS(0)}${SB()}
<div class="offl">${i('globe')}<div class="col grow"><b>Tu tá sem internet</b><span>Ingresso, carteirinha e vaga abrem assim mesmo.</span></div></div>
<div class="tstack" style="position:absolute;left:20px;right:20px;top:156px"><div class="ticket tghost tg2"></div><div class="ticket tghost tg1"></div>${TICKET({st:'position:relative',body:`<div class="kv3h">${[['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`,stub:`<div class="stub row" style="gap:14px">${QR(56,'#4D0F1A','#FCE3E3')}<div class="col grow"><b class="ln">Mariana Costa</b><span class="pa">Salvo no celular às 14:02</span></div></div>`})}</div>
${SHEET(600,`<div class="col ac" style="padding:22px 22px 0;gap:12px"><div class="row" style="gap:5px" aria-label="Ingresso 1 de 3"><i class="dot on"></i><i class="dot"></i><i class="dot"></i></div>${BTN('Abrir QR','qr','width:100%')}<p class="pa tc">O QR continua mudando a cada 30 segundos, mesmo sem sinal.</p></div>`)}${HI(1)}</div>`;

/* X04 · Erro no pagamento */
HF.X04=()=>`<div class="scr">${BLOBS(2)}${SB()}${R.burst('left:60px;top:100px',-10)}
<div class="col ac" style="position:absolute;left:0;right:0;top:96px;gap:12px;color:#fff"><span class="okc bad" style="width:96px;height:96px"><b>!</b></span><b style="font:800 30px Montserrat;letter-spacing:-.03em">Pagamento não passou</b><span class="pill gr">Nada foi cobrado</span></div>
${SHEET(400,`<div class="col" style="padding:38px 22px 0;gap:12px"><p class="pb" style="margin:0">O banco recusou o <b style="color:#4D0F1A">Cartão •••• 4321</b>. Pode ser limite ou cartão vencido. Tenta outro jeito de pagar:</p>
<div class="opt on"><span class="oic">${i('pix')}</span><div class="col grow"><b class="ln" style="font-size:14px">Pagar com Pix</b><span class="pa">Aprovação na hora</span></div><span class="radio"></span></div>
<div class="opt"><span class="oic">${i('card')}</span><div class="col grow"><b class="ln" style="font-size:14px">Usar outro cartão</b><span class="pa">Crédito ou débito</span></div><span class="radio off"></span></div>
${BTN('Pagar R$ 120 com Pix','pix','width:100%;margin-top:6px')}<p class="pa tc">Teus 3 ingressos ficam guardados por 10 minutos.</p></div>`)}${HI(1)}</div>`;

/* X05 · Instalar o app */
HF.X05=()=>`<div class="scr">${BLOBS(1)}${SB()}${TT('Inter+','no teu celular','top:64px')}
<div class="phone"><div class="pscr"><span class="appi">${CREST(44)}</span><span class="appl">Inter+</span>${[1,2,3,4,5,6,7].map(()=>`<i></i>`).join('')}</div></div>${R.star('right:40px;top:200px',28)}${R.arc('left:40px;top:240px',-20)}
${SHEET(450,`<div class="col" style="padding:36px 22px 0;gap:6px"><h3 class="tw" style="font-size:22px">Instala em um toque</h3><p class="pa" style="margin-bottom:6px">Ingresso e carteirinha abrem mesmo sem internet.</p>
${ROW('phone','App Store','iPhone e iPad')}${ROW('phone','Google Play','Android')}
<div class="hint" style="margin-top:8px">${i('plus','s')}<span>Ou adiciona à tela inicial pelo navegador.</span></div></div>`)}${HI(1)}</div>`;

/* O01 · Portão · leitura (operador) */
HF.O01=()=>`<div class="scr" style="background:#4D0F1A">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;color:#fff">${RB('back','background:rgba(255,255,255,.12);color:#fff')}<div class="col ac"><b style="font:800 20px Montserrat">Portão 7</b><span style="font:500 12px Montserrat;opacity:.8">Operador · Jorge</span></div>${RB('lantern','background:rgba(255,255,255,.12);color:#fff')}</div>
<div class="camv"><span class="cn tl"></span><span class="cn tr"></span><span class="cn bl"></span><span class="cn br"></span><span class="scanl"></span></div>
<p class="tc" style="position:absolute;left:0;right:0;top:520px;margin:0;color:#fff;font:600 15px Montserrat">Aponta pro QR do torcedor</p>
<div class="g3" style="position:absolute;left:20px;right:20px;top:574px;gap:10px">${[['1.284','entradas'],['+38','por minuto'],['3','recusados']].map(([a,b])=>`<div class="ost"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<div class="row" style="position:absolute;left:20px;right:20px;top:684px;gap:10px">${BTN2('Digitar código','flex:1;background:rgba(255,255,255,.12);color:#fff')}${BTN2('Ver fila','flex:1;background:rgba(255,255,255,.12);color:#fff')}</div>${HI()}</div>`;

/* O02 · Portão · resultado */
HF.O02=()=>`<div class="scr" style="background:#2E8B57">${SB()}
<div class="col ac tc" style="position:absolute;left:20px;right:20px;top:120px;gap:14px;color:#fff"><span class="okc" style="width:130px;height:130px">${i('check')}</span><b style="font:800 44px Montserrat;letter-spacing:-.03em">Liberado</b><span style="font:600 16px Montserrat;opacity:.95">Pode entrar</span></div>
<div class="card wcard col" style="position:absolute;left:20px;right:20px;top:470px;gap:12px"><div class="row" style="gap:12px">${AV('av_mariana.jpg',52)}<div class="col grow"><b class="ln" style="font-size:16px">Mariana Costa</b><span class="pa">Inteira · Ingresso 1 de 3</span></div>${TAG('Sócia','w2')}</div>
<div class="kv3h" style="padding:4px 0 0">${[['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>
<div style="position:absolute;left:20px;right:20px;top:700px">${WB('Ler próximo','qr','width:100%;color:#2E8B57')}</div>${HI()}</div>`;

/* O05 · Painel do clube (computador) */
HF.O05=()=>`<div class="hdesk"><aside><div class="row" style="gap:10px;margin-bottom:18px">${CREST(38)}<b style="font:800 16px Montserrat;color:#fff">Inter+ Clube</b></div>${['Painel','Jogos','Check-ins','Sócios','Vendas','Conteúdo','Missões','Leilões','Prefeitos','Parceiros','Ouvidoria','Segurança'].map((x,k)=>`<span class="${k?'':'on'}">${x}</span>`).join('')}</aside>
<main><div class="row sp"><div class="col"><span class="pa">Dia de jogo · ao vivo</span><b style="font:800 26px Montserrat;color:#4D0F1A;letter-spacing:-.02em">Inter x Minuano · hoje, 18h30</b></div>${TAG('Portões abertos','rd')}</div>
<div class="g4" style="gap:12px">${[['Check-ins','38.412','de 46.300 vendidos',83],['Vendas do dia','R$ 1,2 mi','ingressos, bar e loja',0],['Pedidos no bar','4.210','12 min de espera média',0],['Sócios em dia','91.768','de 126.947',72]].map(([a,b,c,p])=>`<div class="kpi"><span>${a}</span><b>${b}</b><small>${c}</small>${p?`<div class="pbar"><i style="width:${p}%"></i></div>`:''}</div>`).join('')}</div>
<div class="row" style="gap:12px;align-items:stretch;flex:1"><div class="pnl" style="flex:1.4"><b class="ln">Entradas por portão</b>${[['Portão 3',72],['Portão 5',88],['Portão 7',94],['Portão 8',61],['Portão 10',45]].map(([p,v])=>`<div class="hb"><span>${p}</span><div class="pbar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join('')}</div>
<div class="pnl" style="flex:1"><b class="ln">Últimas vendas</b>${[['Ingresso · Inf. Norte','R$ 60'],['Camisa I 2026','R$ 349'],['Combo bar','R$ 42'],['Vaga A','R$ 40']].map(([a,b])=>`<div class="row sp tr"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div></main></div>`;
window.HFH={FLD,TOG,ROW,PROG,TOPROW,WB};
})();
/* ===== Inter+ · tela pronta · Onda 1 ===== */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;

/* ---- design.js ---- */
/* ---- Design · Compra do ingresso (J01, J02, J03, J05, J06) ---- */

/* mapa compacto do Beira-Rio (só cores dos tokens) */
const DS_MAP=()=>`<svg viewBox="0 0 320 178" style="width:100%;display:block" role="img" aria-label="Mapa do Beira-Rio com o setor Inferior Norte marcado"><defs><pattern id="dshz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#FFF7F4"/><line x1="0" y1="0" x2="0" y2="8" stroke="#EEDCDC" stroke-width="3"/></pattern></defs>
<path d="M98 4 H222 Q234 4 234 16 V32 Q234 38 228 38 H92 Q86 38 86 32 V16 Q86 4 98 4 Z" fill="#E30513"/><text x="160" y="25.5" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9.5" fill="#fff">INFERIOR NORTE · R$ 60</text>
<path d="M92 140 H228 Q234 140 234 146 V162 Q234 174 222 174 H98 Q86 174 86 162 V146 Q86 140 92 140 Z" fill="#FCE3E3"/><text x="160" y="161.5" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9.5" fill="#992132">SUPERIOR SUL · R$ 40</text>
<rect x="4" y="4" width="76" height="170" rx="34" fill="#FCE3E3"/><text x="42" y="93" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9" fill="#992132">CADEIRA</text>
<rect x="240" y="4" width="76" height="170" rx="34" fill="url(#dshz)" stroke="#EEDCDC" stroke-width="1.5"/><text x="278" y="93" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="8.5" fill="#575756">VISITANTE</text>
<rect x="88" y="44" width="144" height="90" rx="8" fill="#2E8B57"/><g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"><rect x="94" y="50" width="132" height="78" rx="2"/><line x1="160" y1="50" x2="160" y2="128"/><circle cx="160" cy="89" r="11"/><rect x="94" y="72" width="18" height="34"/><rect x="208" y="72" width="18" height="34"/><rect x="94" y="81" width="7" height="16"/><rect x="219" y="81" width="7" height="16"/></g></svg>`;

/* parte de baixo da J03 (reaproveitada por baixo da janela da J05) */
const DS_J03=()=>`${BLOBS(0)}${SB()}
${TOPROW(`<div class="row" style="gap:12px">${RB('back')}<div class="col" style="color:#fff"><b style="font:800 18px Montserrat">Inter x Minuano</b><span style="font:500 13px Montserrat;opacity:.9">Dom, 29/11 · 18h30 · Beira-Rio</span></div></div>`)}
<div class="card wcard" style="position:absolute;left:20px;right:20px;top:118px;padding:10px 10px">${DS_MAP()}</div>
${SHEET(326,`<div class="col" style="padding:26px 22px 0;gap:8px">
<h3 class="tw" style="font-size:18px">Setor</h3>
<div class="row" style="gap:8px">${[['Inf. Norte','R$ 60',1],['Sup. Sul','R$ 40',0],['Cadeira','R$ 120',0]].map(([a,p,on])=>`<div class="ds-sec ${on?'on':''}"><b>${a}</b><span>${p}</span></div>`).join('')}</div>
<div class="row sp" style="margin-top:8px"><h3 class="tw" style="font-size:18px">Quem vai contigo</h3><span class="lnk ds-add">${i('plus','s')}<span>Adicionar convidado</span></span></div>
${[['av_mariana.jpg','Mariana','Tu · titular · inteira','R$ 60',1],['av_pedro.jpg','Pedro','Filho · 9 anos · meia','R$ 30',1],['av_ana.jpg','Ana','Filha · 5 anos · meia','R$ 30',0],['av_carlos.jpg','Carlos','Pai · 64 anos · meia','R$ 30',1]].map(([f,a,b,p,on])=>`<div class="opt ds-fam ${on?'on':''}">${AV(f,38)}<div class="col grow"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div><b class="ds-pp">${on?p:''}</b><span class="chk ${on?'on':''}">${on?i('check','s'):''}</span></div>`).join('')}
</div>
<div class="ds-bar"><div class="col"><span class="pa">3 ingressos · 2 meias</span><b class="price" style="font-size:26px">R$ 120</b></div><div class="btn" style="flex:1;margin-left:16px">${i('lock')}<span>Pagar</span><b class="ds-bv">R$ 120</b></div></div>`)}`;

/* J01 · Jogos — tela 03 aprovada, com a aba Gurias */
HF.J01=()=>S.jogos().replace('>Feminino<','>Gurias<')
 .replace('<div class="row jc" style="gap:8px;margin:6px 0 14px">','<div class="row jc" style="gap:8px;margin:6px 0 10px">')
 .replace('top:540px;gap:10px','top:562px;gap:10px')
 .replace(`<span>Ingressos</span></div></div>`,`<span>Ingressos</span></div><span class="ds-win">${i('star','s')}<span>Sócio Vermelho compra primeiro</span></span></div>`);

/* J02 · Jogo */
HF.J02=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<div class="row" style="gap:10px">${RB('share')}${RB('heart')}</div>`)}
<div class="rel" style="position:absolute;left:20px;right:20px;top:124px;height:168px;border-radius:30px;overflow:hidden;z-index:2">${IMG('estadio.jpg','width:100%;height:100%;object-fit:cover','Beira-Rio lotado')}<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(77,15,26,.15) 0%,rgba(77,15,26,.85) 100%)"></div>
<div class="abs col" style="left:18px;right:18px;bottom:14px;gap:6px;color:#fff"><div class="row" style="gap:8px">${CREST(34)}<b style="font:800 22px Montserrat;letter-spacing:-.02em">Inter x Minuano</b>${MIN(34)}</div><span style="font:600 13px Montserrat">Dom, 29/11 · 18h30 · Brasileirão · 37ª rodada</span></div>
<span class="abs" style="left:14px;top:14px">${TAG('Vendas abertas')}</span></div>${R.star('left:150px;top:74px',26)}
${SHEET(316,`<div class="col" style="padding:32px 22px 0;gap:10px"><div class="row sp"><h3 class="tw" style="font-size:22px">Venda de ingressos</h3><span class="pa">a partir de R$ 60</span></div>
${[['Sócio Vermelho','Aberta agora','check',1],['Sócio Branco','Abre amanhã, 10h','clock',0],['Torcedor','Abre sexta, 10h','clock',0]].map(([a,b,ic,on])=>`<div class="opt ds-plan ${on?'on':''}"><span class="oic">${i(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div>${on?TAG('Teu plano'):`<span class="ds-lock">${i('lock','s')}</span>`}</div>`).join('')}
${BTN('Escolher setor','ticket','width:100%;margin-top:4px')}
<div class="g2" style="gap:10px;margin-top:4px"><div class="rcard ds-mini">${i('trophy')}<b class="ln" style="font-size:14px">Palpite do jogo</b><span class="pa">Acerta o placar e ganha pontos</span></div><div class="rcard ds-mini">${i('mapi')}<b class="ln" style="font-size:14px">Como chegar</b><span class="pa">Portão 7 · ônibus e vagas</span></div></div>
</div>`)}${HI(1)}</div>`;

/* J03 · Setor e quem vai — telas 04 e 05 aprovadas numa só */
HF.J03=()=>`<div class="scr">${DS_J03()}${HI(1)}</div>`;

/* J05 · Pagamento (janela) — sobe por cima da J03 */
HF.J05=()=>`<div class="scr">${DS_J03()}<div class="ds-dim"></div>
<div class="ds-win2"><i class="ds-grab"></i><div class="row sp"><div class="col"><h3 class="tw" style="font-size:22px">Como tu quer pagar?</h3><span class="pa">Inter x Minuano · Inf. Norte · 3 ingressos</span></div>${RB('x','background:#FCE3E3',1)}</div>
<div class="col" style="gap:8px;margin-top:14px">${[['pix','Pix','Aprovação na hora',0],['card','Cartão •••• 4321','Crédito · salvo',1],['wallet','Saldo Inter+','R$ 42,00 disponível',0]].map(([ic,a,b,on])=>`<div class="opt ${on?'on':''}"><span class="oic">${i(ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div><span class="radio ${on?'':'off'}"></span></div>`).join('')}
<div class="row" style="gap:8px">${['Apple Pay','Google Pay'].map(t=>`<div class="opt" style="flex:1;height:52px;padding:0 14px"><b class="ln grow" style="font-size:14px">${t}</b><span class="radio off"></span></div>`).join('')}</div></div>
<div class="row sp" style="margin:14px 0 10px"><span class="pa" style="font-size:14px">Total</span><b class="price" style="font-size:26px">R$ 120</b></div>
${BTN('Pagar R$ 120','lock','width:100%')}</div>${HI(1)}</div>`;

/* J06 · Ingresso na carteira — tela 07 aprovada + Adicionar à Wallet */
HF.J06=()=>S.carteira()
 .replace('style="top:616px;"','style="top:566px;"')
 .replace(/<div class="row" style="gap:10px;width:100%">([\s\S]*?)<\/div><\/div><\/div>/,(m,inner)=>`<div class="row" style="gap:10px;width:100%">${BTN('Abrir QR','qr','flex:1;height:52px')}${RB('users','background:#FCE3E3')}</div><div class="row" style="gap:10px;width:100%"><div class="btn s2" style="flex:1;height:52px">${i('wallet')}<span>Adicionar à Wallet</span></div>${RB('share','background:#FCE3E3')}</div></div></div>`);


/* ---- ux.js ---- */
const UX_KV3=(a)=>`<div class="kv3h">${a.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;
const UX_ST=(t,v)=>`<span class="ux-st ${v}">${v==='on'?'<i></i>':v==='sale'?i('tag'):i('arrowur')}${t}</span>`;
const UX_MT=(d,h,t,s,tag)=>`<div class="ux-mt"><div class="l"><b>${d}</b><span>${h}</span></div><div class="r"><b class="ln">${t}</b><span class="pa">${s}</span>${tag?`<div style="margin-top:6px">${tag}</div>`:''}</div></div>`;

/* I06 · Minha carteira (janela) */
HF.I06=()=>{const bg=HF.I01();return bg.slice(0,bg.lastIndexOf('</div>'))+`<div class="ux-dim"></div>
<div class="ux-jan" role="dialog" aria-label="Minha carteira"><i class="ux-grab"></i>
<div class="row sp"><div class="col"><h3 class="tw" style="font-size:22px">Minha carteira</h3><span class="pa">Tudo pra entrar no Beira-Rio</span></div><span class="ux-x" data-ic="x" aria-label="Fechar">${i('x')}</span></div>
${CROW(['Ingresso de hoje','Carteirinha','Vaga'],'Ingresso de hoje','margin-right:-20px')}
${TICKET({n:'1 de 3',body:UX_KV3([['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14']]),
 stub:`<div class="stub row" style="gap:12px">${QR(46,'#4D0F1A','#FCE3E3')}<div class="col grow"><b class="ln" style="font-size:14px">Mariana Costa</b><span class="pa" style="font-size:11.5px">Inteira · abertura 16h30</span></div>${UX_ST('Ativo','on')}</div>`})}
${BTN('Abrir QR','qr','width:100%')}
<p class="pa tc" style="margin:-4px 0 0">Abre mesmo sem internet.</p></div>${HI(1).replace('hind','hind ux-top')}</div>`};

/* J07 · Meus ingressos */
HF.J07=()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Meus','ingressos','top:64px')}
${CATR(['Próximos','Passados'],'Próximos','top:154px')}
<div class="tstack" style="position:absolute;left:20px;right:20px;top:222px"><div class="ticket tghost tg2"></div><div class="ticket tghost tg1"></div>
${TICKET({st:'position:relative',n:'1 de 3',body:UX_KV3([['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14']]),
 stub:`<div class="stub row" style="gap:12px">${QR(44,'#4D0F1A','#FCE3E3')}<div class="col grow"><b class="ln" style="font-size:14px">Mariana Costa</b><b style="font:700 11.5px Montserrat;color:#992132">Toque pra abrir o QR</b></div>${UX_ST('Ativo','on')}</div>`})}</div>
<div class="row jc" style="position:absolute;left:0;right:0;top:560px;gap:5px" aria-label="Ingresso 1 de 3"><i class="dot on w"></i><i class="dot w"></i><i class="dot w"></i></div>
<div class="row" style="position:absolute;left:20px;right:20px;top:576px;gap:10px">${WB('Transferir','arrowur','flex:1;height:46px;font-size:15px')}${WB('Revender','tag','flex:1;height:46px;font-size:15px')}</div>
<div class="row" style="position:absolute;left:20px;right:20px;top:636px;gap:10px;align-items:stretch">
<div class="ux-row ux-half"><b class="ln">13 dez · Copa</b><span class="pa">1 ingresso</span>${UX_ST('À venda','sale')}</div>
<div class="ux-row ux-half"><b class="ln">18 jan · Gauchão</b><span class="pa">2 ingressos</span>${UX_ST('1 transferido','tr')}</div></div>
${MENU('Jogos')}${HI()}</div>`;

/* J08 · Ingresso aberto (QR no portão) */
HF.J08=()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:56px">${RB('back')}${CREST(60)}${RB('sun')}</div>
<b class="abs tc" style="left:0;right:0;top:126px;font:700 14px Montserrat;color:#fff;opacity:.92">Brasileirão · Inter x Minuano</b>
<div class="ux-route abs" style="left:0;right:0;top:156px">Portão 7${i('arrow')}A-14</div>
<b class="abs tc" style="left:0;right:0;top:206px;font:700 14px Montserrat;color:#fff;opacity:.92">Inferior Norte · Beira-Rio</b>
<div class="ux-qrc" style="top:246px"><div class="rel" style="width:210px;height:210px">${QR(210,'#4D0F1A','#fff')}<span class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;padding:5px;border-radius:12px">${CREST(42)}</span></div></div>
<div class="ux-qrtab" style="top:494px">${i('clock')}<span>muda em <b>0:24</b></span></div>
<div class="ux-kv2" style="top:556px">${[['Abertura dos portões','29/11 · 16h30'],['Início do jogo','29/11 · 18h30'],['Nome','Mariana Costa'],['Ingresso','1 de 3']].map(([a,b],k)=>`<div class="${k%2?'r':''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="col ac" style="position:absolute;left:0;right:0;top:686px;gap:10px;color:#fff"><div class="row" style="gap:5px" aria-label="Ingresso 1 de 3"><i class="dot on w"></i><i class="dot w"></i><i class="dot w"></i></div><b style="font:700 14px Montserrat">Arrasta pro lado: Pedro e Carlos</b>
<span class="ux-pillw" style="margin-top:4px">${i('globe')}Funciona sem internet</span></div>${HI()}</div>`;

/* J09 · Transferir ingresso */
HF.J09=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'))}
${TT('Transferir','ingresso','top:122px')}
${SHEET(250,`<div class="col ux-onw" style="padding:38px 22px 0;gap:12px">
${UX_MT('29','NOV','Inter x Minuano · 18h30','Inf. Norte · Portão 7 · Cadeira A-16',`<span class="ux-st sale">Meia · 60+</span>`)}
<h3 class="tw" style="font-size:18px;margin-top:4px">Pra quem vai?</h3>
${FLD('CPF ou e-mail de quem vai receber','321.654.987-00','user')}
<div class="ux-found">${AV('av_carlos.jpg',40)}<div class="col grow"><b class="ln" style="font-size:14px">Carlos C.</b><span class="pa">Tá na tua família no Inter+</span></div><span class="ux-okm">${i('check')}</span></div>
<div class="ux-warn">${i('lock')}<p>Ele recebe na carteira dele. Até ele aceitar, tu pode cancelar. <b>Depois do aceite, não dá pra desfazer.</b></p></div>
<p class="pa" style="margin:0 4px">É meia-entrada: no portão, ele mostra um documento com foto.</p>
${BTN('Transferir ingresso','arrowur','width:100%;margin-top:2px')}</div>`)}${HI(1)}</div>`;

/* J10 · Revenda oficial */
HF.J10=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Revender','pelo clube','top:122px')}
${SHEET(250,`<div class="col" style="padding:38px 22px 0;gap:16px">
${UX_MT('29','NOV','Inter x Minuano · 18h30','Inf. Norte · Portão 7 · Cadeira A-14',`<span class="ux-st sale">Inteira</span>`)}
<div class="ux-val"><div class="col"><span class="pa">Tu recebe se vender</span><b class="price" style="font-size:34px">R$ 60,00</b></div><span class="pa" style="text-align:right;max-width:130px">O mesmo que tu pagou, sem taxa</span></div>
<div class="ux-htl"><div class="on"><i></i><b>Anunciado</b><span>Agora</span></div><div><i></i><b>Vendido</b><span>Quando alguém comprar</span></div><div><i></i><b>Crédito na carteira</b><span>Na hora da venda</span></div></div>
<div class="ux-warn">${i('qr')}<p>Enquanto tá à venda, teu QR fica pausado. Se não vender até 2 h antes do jogo, ele volta pra ti.</p></div>
${BTN('Colocar à venda','tag','width:100%')}</div>`)}${HI(1)}</div>`;


/* ---- motion.js ---- */
/* helpers do Motion: ingresso arejado do dia de jogo (2 escudos + 1 linha, só Portão/Setor/Cadeira, QR 52) */
const MO_HEAD=()=>`<div class="tkh mo-tkh">${IMG('estadio.jpg','position:absolute;inset:0;width:100%;height:100%;object-fit:cover')}<div class="abs" style="inset:0;background:linear-gradient(120deg,rgba(77,15,26,.95),rgba(153,33,50,.88))"></div>
<div class="rel row sp" style="height:100%;padding:0 22px"><div class="row" style="gap:10px">${CREST(34)}<b class="tkt" style="margin:0">Inter x Minuano</b>${MIN(34)}</div><span class="tkp">1 de 3</span></div></div>`;
const MO_TICKET=()=>`<div class="ticket mo-tk">${MO_HEAD()}
<div class="kv3h mo-kv">${[['Portão','7'],['Setor','Inf. Norte'],['Cadeira','A-14']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="perf"><i class="l"></i><i class="r"></i></div>
<div class="stub row mo-stub">${QR(52,'#4D0F1A','#fff')}<div class="col grow"><b class="ln" style="font-size:14px">Mariana Costa</b><span class="pa">Inteira · Titular</span></div><div class="row mo-fam" title="Ingressos do Pedro e do Carlos">${AV('av_pedro.jpg',34)}${AV('av_carlos.jpg',34)}</div></div></div>`;

/* I02 · Início · dia de jogo */
HF.I02=()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${AV('av_mariana.jpg',48,'border:3px solid #fff')}<div class="col grow" style="margin-left:12px;color:#fff"><b style="font:800 18px Montserrat">Hoje tem Inter!</b><span style="font:500 13px Montserrat;opacity:.9">Portões abrem 16h30</span></div><div class="row" style="gap:10px">${RB('wallet')}${RB('search')}</div></div>
${TT('Faltam','2h 14min','top:132px')}${R.star('right:34px;top:150px',26)}
<div style="position:absolute;left:20px;right:20px;top:240px">${MO_TICKET()}</div>
<div class="col" style="position:absolute;left:20px;right:20px;top:526px;gap:14px">${BTN('Abrir QR','qr','width:100%')}
<div class="g2" style="gap:12px">${[['car','Minha vaga','Placa IHU-2B19'],['food','Pedir no bar','Fila de 5 min']].map(([ic,t,s])=>`<div class="short mo-short"><span class="oic sm">${i(ic,'s')}</span><div class="col"><b>${t}</b><span>${s}</span></div></div>`).join('')}</div></div>
${MENU('Início')}${HI()}</div>`;

/* D01 · Check-in do sócio */
HF.D01=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Sócia Vermelha</span>`)}
${TT('Vai no','jogo?','top:122px')}${R.burst('right:40px;top:132px',20)}${R.star('right:96px;top:186px',22)}
<div class="card wcard" style="position:absolute;left:20px;right:20px;top:232px;padding:16px 20px 18px">${VS(48)}<div class="col ac" style="gap:2px"><b class="dp">Dom · 29/11 · 18h30</b><span class="pa">Beira-Rio · teu lugar Inf. Norte, A-14</span></div></div>
${SHEET(446,`<div class="col" style="padding:38px 22px 0;gap:12px"><h3 class="tw" style="font-size:22px">Confirma tua presença</h3><p class="pa" style="margin-top:-6px;font-size:13px">Responde até as 16h30 de domingo.</p>
${BTN('Vou no jogo','check','width:100%')}${BTN2('Não vou, liberar meu lugar','width:100%')}
<div class="hint">${i('star','s')}<span>Liberar o lugar dá +30 pontos e ajuda outro colorado a ir.</span></div></div>`)}${HI(1)}</div>`;

/* D02 · Check-in feito + Modo Jogo — tela 09 aprovada + aviso de que ligou sozinho */
HF.D02=()=>S.checkin().replace(`</div></div></div><i class="hind w">`,`</div><div class="hint" style="margin-top:4px">${i('qr','s')}<span>Ligou sozinho quando o portão leu teu QR.</span></div></div></div><i class="hind w">`);


/* ---- ui.js ---- */
/* ---- UI · peças do grupo Sócio (prefixo UI_) ---- */
/* Planos: um só jeito de escolher plano (S02 e S06). Valores de Branco e Campeão do Mundo são fictícios. */
const UI_PLANOS=[['Branco','shirt','R$ 39,90'],['Vermelho','heart','R$ 79,90'],['Campeão do Mundo','trophy','R$ 149,90']];
const UI_PLANS=(on,atual=-1)=>`<div class="ui-pls">${UI_PLANOS.map(([n,ic,p],k)=>`<div class="opt ui-pl ${k===on?'on':''}"><span class="ui-pli">${i(ic,'s')}</span>${k===atual?TAG('Atual','w2'):`<span class="radio ${k===on?'':'off'}"></span>`}<b class="ui-pln">${n}</b><b class="ui-plp">${p}</b><span class="ui-plm">por mês</span></div>`).join('')}</div>`;
/* Tabela "O que muda": rótulo em cima, 3 valores alinhados às colunas dos planos */
const UI_BEN=[['Prioridade no ingresso','','48 h antes','72 h antes'],['Desconto no ingresso','20%','50%','Grátis'],['Desconto na loja','5%','15%','20%'],['Pontos por check-in','50','75','100'],['Tour do Beira-Rio','','Meia','Grátis'],['Votar nas eleições','v','v','v']];
const UI_CMP=(on)=>`<div class="ui-cmp">${UI_BEN.map(([l,...v])=>`<div class="ui-cr"><span class="ui-cl">${l}</span><div class="ui-cv">${v.map((x,k)=>x==='v'?`<b>${i('check')}</b>`:x?`<b class="${k===on?'ui-on':''}">${x}</b>`:`<b class="no">Não tem</b>`).join('')}</div></div>`).join('')}</div>`;
/* Forma de pagamento: mesma linha de S.pagamento (ícone, nome, apoio, radio à direita) */
const UI_PAY=(arr,on)=>arr.map(([ic,a,b],k)=>`<div class="opt ${k===on?'on':''}"><span class="oic">${i(ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div><span class="radio ${k===on?'':'off'}"></span></div>`).join('');
/* Total + ação principal (mesmo arranjo de S.setor e C03) */
const UI_TOT=(l,v,btn,ic='',w='200px')=>`<div class="row sp" style="gap:14px"><div class="col" style="flex:none"><span class="pa">${l}</span><b class="price" style="font-size:26px">${v}</b></div>${BTN(btn,ic,`width:${w}`)}</div>`;

/* S01 · Sócio */
HF.S01=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
${TT('Sócia','Vermelha','top:122px')}${R.star('right:34px;top:136px',26)}
<div class="card ui-mc" style="position:absolute;left:20px;right:20px;top:228px">${CREST(46)}<div class="col grow"><b class="ui-mct">Carteirinha · Mariana Costa</b><span class="ui-mcs">Nº 1.209.384 · desde 2009</span></div><span class="ui-mcq">${QR(40,'#4D0F1A','#fff')}</span></div>
${SHEET(346,`<div class="col" style="padding:34px 22px 0;gap:12px">
<div class="banner ui-ban"><span class="okc bad" style="width:40px;height:40px">${i('clock')}</span><div class="col grow"><b class="ln">2 mensalidades em aberto · R$ 159,80</b><span class="pa">Venceu 05/11 · toca pra pagar</span></div><span class="chv">${i('chev','s')}</span></div>
<div class="row sp" style="margin-top:4px"><h3 class="tw" style="font-size:18px">Teus benefícios</h3><span class="pa">4 usados em 2026</span></div>
<div class="g3" style="gap:10px">${[['ticket','Prioridade','48 h antes'],['tag','Desconto loja','15%'],['mapi','Tour','Meia'],['vote','Eleições','Tu vota · 12/12'],['qr','Check-in','+75 pontos'],['tv','Inter TV','Liberada']].map(([ic,t,s])=>`<div class="tile r ui-tile">${i(ic)}<span>${t}</span><small>${s}</small></div>`).join('')}</div>
<div class="row" style="gap:10px;margin-top:4px">${BTN2('Trocar de plano','flex:1;height:48px;font-size:14px')}${BTN2('Cancelar plano','flex:1;height:48px;font-size:14px')}</div></div>`)}${HI(1)}</div>`;

/* S02 · Planos lado a lado */
HF.S02=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TT('Seja','sócio','top:64px')}
<div class="row" style="position:absolute;right:20px;top:100px;gap:8px"><span class="chip onw ui-chip">Mensal</span><span class="chip onr ui-chip">Anual</span></div>
${SHEET(180,`<div class="col" style="padding:38px 20px 0;gap:12px">${UI_PLANS(1)}
<h3 class="tw" style="font-size:18px;margin-top:4px">O que muda</h3>
${UI_CMP(1)}
${UI_TOT('Vermelho · por mês','R$ 79,90','Quero ser sócio')}</div>`)}${HI(1)}</div>`;

/* S03 · Adesão (passo 3 de 3, sem barra de %) */
HF.S03=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">Passo 3 de 3</span>`)}
${TT('Adesão','Como pagar','top:122px')}
<div class="card wcard row" style="position:absolute;left:20px;right:20px;top:222px;padding:12px 12px 12px 14px;gap:12px"><span class="oic" style="background:#FCE3E3">${i('heart')}</span><div class="col grow"><b class="ln">Plano Vermelho</b><span class="pa">R$ 79,90/mês · titular Mariana</span></div><span class="lnk ui-lnk">Trocar</span></div>
${SHEET(316,`<div class="col" style="padding:30px 22px 0;gap:10px">${PROG(3,['Plano','Dependentes','Pagamento'])}<h3 class="tw" style="font-size:20px">Como tu quer pagar todo mês?</h3>
${UI_PAY([['bank','Débito automático','Conta •••• 0815 · todo dia 5'],['pix','Pix todo mês','Código copia e cola no dia 1'],['card','Cartão •••• 4321','Crédito · salvo']],0)}
${TOG('Lembrete 3 dias antes','A gente avisa antes de cobrar',true)}
<div style="margin-top:6px">${UI_TOT('Por mês','R$ 79,90','Confirmar adesão')}</div></div>`)}${HI(1)}</div>`;

/* S04 · Carteirinha digital (QR grande, lido no portão) */
HF.S04=()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back')}<b style="font:800 22px Montserrat;color:#fff">Carteirinha</b>${RB('sun')}</div>
<div class="ui-cc" style="top:128px"><div class="ui-cch">${IMG('estadio.jpg','position:absolute;inset:0;width:100%;height:100%;object-fit:cover')}<div class="ui-cchb"></div>
<div class="rel row" style="gap:12px">${AV('av_mariana.jpg',58,'border:3px solid #fff')}<div class="col grow"><b style="font:800 19px/1.15 Montserrat;letter-spacing:-.02em">Mariana Costa</b><span style="font:600 13px Montserrat;opacity:.92">Sócia desde 2009</span></div>${CREST(44)}</div></div>
<div class="col ac" style="padding:18px 0 16px;gap:12px">${QR(232,'#4D0F1A','#fff')}
<div class="col" style="width:232px;gap:6px"><div class="row sp"><span class="pa">Código muda em</span><b class="ln" style="color:#E30513">0:24</b></div><div class="pbar"><i style="width:80%"></i></div></div></div>
<div class="ui-ccs"><div class="kv3h">${[['Nº','1.209.384'],['Plano','Vermelho'],['Situação','Em dia']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div></div></div>
<div class="row" style="position:absolute;left:24px;right:24px;top:624px;gap:10px">${WB('Adicionar à Wallet','wallet','flex:1')}${RB('share')}</div>
<p class="tc ui-cht" style="position:absolute;left:24px;right:24px;top:696px;margin:0">Abre sem internet e direto da tela de bloqueio.</p>${HI()}</div>`;

/* S05 · Mensalidades (Pix copia e cola como caminho principal) */
HF.S05=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),RB('history'))}
<div class="tt" style="top:122px"><span class="tl">2 em aberto</span><span class="tb" style="font-size:48px">R$ 159,80</span></div>
${SHEET(250,`<div class="col" style="padding:32px 22px 0;gap:10px"><h3 class="tw" style="font-size:18px">O que tu vai pagar</h3>
${[['clock','Outubro','Venceu 05/11 · R$ 79,90'],['clock','Novembro','Vence 05/12 · R$ 79,90']].map(([ic,t,s])=>`<div class="opt on"><span class="oic">${i(ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s}</span></div><span class="chk on">${i('check','s')}</span></div>`).join('')}
${ROW('check','Setembro · pago','Débito em 05/10','Comprovante')}
<h3 class="tw" style="font-size:18px;margin-top:4px">Pagar com</h3>
${UI_PAY([['pix','Pix copia e cola','Copia o código e paga no teu banco'],['card','Cartão •••• 4321','Crédito · salvo']],0)}
${BTN('Pagar R$ 159,80 com Pix','pix','width:100%;margin-top:4px')}</div>`)}${HI(1)}</div>`;

/* S06 · Trocar de plano */
HF.S06=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Trocar','de plano','top:122px')}
${SHEET(248,`<div class="col" style="padding:38px 20px 0;gap:12px">${UI_PLANS(2,1)}
<h3 class="tw" style="font-size:18px;margin-top:4px">O que muda pra ti</h3>
<div class="col">${[['Prioridade no ingresso','48 h antes','72 h antes'],['Desconto no ingresso','50%','Grátis'],['Desconto na loja','15%','20%']].map(([l,a,b])=>`<div class="ui-dr"><span class="pa grow" style="font-size:13px;font-weight:600;color:#4D0F1A">${l}</span><s>${a}</s>${i('arrow')}<b class="ln" style="font-size:14px;color:#992132">${b}</b></div>`).join('')}</div>
<div class="rcard" style="gap:2px"><span class="pa">Diferença deste mês, proporcional</span><b class="price" style="font-size:26px">R$ 22,40</b><span class="pa">Depois, R$ 149,90/mês a partir de 05/01.</span></div>
${BTN('Trocar plano','','width:100%')}</div>`)}${HI(1)}</div>`;

/* S07 · Cancelar (com oferta) — cancelar sempre visível (CDC) */
HF.S07=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'))}
${TT('Cancelar','teu plano','top:122px')}
${SHEET(236,`<div class="col" style="padding:34px 22px 0;gap:12px"><h3 class="tw" style="font-size:20px">Por que tu quer sair?</h3>
<div class="ui-why">${['Preço','Não vou aos jogos','Mudei de cidade','Outro'].map((t,k)=>`<div class="opt ${k?'':'on'}"><span class="radio ${k?'off':''}"></span><b class="ln">${t}</b></div>`).join('')}</div>
<div class="ui-off"><span class="ui-offi">${i('gift')}</span><div class="col grow"><span class="tag wh"><i></i>Oferta pra ti</span><b>Fica 3 meses com 50%</b><span>R$ 39,95/mês até fevereiro. Depois volta pra R$ 79,90.</span></div></div>
${BTN('Aceitar oferta','','width:100%')}
${BTN2('Continuar cancelamento','width:100%')}
<p class="pa tc">Tu cancela quando quiser, sem multa.</p></div>`)}${HI(1)}</div>`;


/* ---- writer.js ---- */
const WR_P=(f,n,st,note,v='')=>`<div class="lr wr-p">${AV(f,46)}<div class="col grow" style="gap:5px"><b class="ln">${n}</b><div class="row" style="gap:8px"><span class="wr-st ${v}">${st}</span><span class="pa">${note}</span></div></div><span class="chv">${i('chev','s')}</span></div>`;
const WR_STAR=(s=14)=>`<svg width="${s}" height="${s}" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 1c1.5 8 5.5 12 14 14-8.5 2-12.5 6-14 14-1.5-8-5.5-12-14-14 8.5-2 12.5-6 14-14z" fill="#E30513"/></svg>`;

/* F01 · Família */
HF.F01=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>4 pessoas</span>`)}
${TT('Minha','família','top:122px')}${R.star('right:34px;top:150px',26)}
<div class="wr-photo" style="top:218px;height:150px">${IMG('familia.jpg','width:100%;height:100%;object-fit:cover;object-position:50% 62%','Família Costa sentada no gramado do Beira-Rio com a camisa do Inter')}</div>
${SHEET(384,`<div class="col" style="padding:30px 22px 0;gap:0">
${WR_P('av_mariana.jpg','Mariana · titular','Sócia Vermelha','desde 2009','v')}
${WR_P('av_pedro.jpg','Pedro · 9 anos','Acesso próprio','R$ 50 por semana')}
${WR_P('av_ana.jpg','Ana · 5 anos','Sem CPF','Usa a tua conta')}
${WR_P('av_carlos.jpg','Carlos · 64 anos','Sócio Branco','Meia-entrada','v')}
${BTN('Adicionar pessoa','plus','width:100%;margin-top:16px')}</div>`)}${HI(1)}</div>`;

/* F02 · Adicionar dependente */
HF.F02=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Chegou mais','um colorado?','top:122px')}${R.star('right:36px;top:76px',28)}${R.burst('right:30px;top:178px',40)}
${SHEET(250,`<div class="col" style="padding:36px 22px 0;gap:12px">
<span class="wr-lbl">Quem é pra ti?</span>
<div class="wr-chips">${[['Filho ou filha',1],['Pai ou mãe',0],['Outro',0]].map(([t,on])=>`<span class="chip ${on?'on':''}">${on?i('check','s'):''}${t}</span>`).join('')}</div>
${FLD('Nome','Bento Costa','','margin-top:4px')}${FLD('Data de nascimento','12/11/2026','cal')}
${TOG('Ele já tem CPF?','Sem CPF, tudo certo. Dá pra pôr depois.',false)}
<div class="hint">${i('lock','s')}<span>Dado de criança fica contigo: só tu, que é a responsável, vê e muda o cadastro do Bento.</span></div>
${BTN('Adicionar o Bento','plus','width:100%;margin-top:4px')}</div>`)}${HI(1)}</div>`;

/* F03 · Sócio desde o berço */
HF.F03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('x'),`<span class="tag wh"><i></i>Bem-vindo, Bento!</span>`)}
${R.star('left:44px;top:664px',26)}${R.burst('right:40px;top:656px',40)}
<div class="wr-cert" style="top:132px"><div class="wr-ci">
${CREST(96)}
<span class="wr-k" style="margin-top:16px">Certificado</span>
<h2 class="wr-ct">Sócio desde<span>o berço</span></h2>
<div class="wr-div"><i></i>${WR_STAR(12)}${WR_STAR(16)}${WR_STAR(12)}<i></i></div>
<span class="pa" style="font-size:13px">O mais novo colorado da família Costa</span>
<b class="wr-nm">Bento Costa</b>
<p class="pb" style="max-width:250px;font-size:14px">Nasceu em 12 de novembro de 2026. E já nasceu colorado.</p>
<div class="wr-kv"><div><span>Nascimento</span><b>12/11/2026</b></div><div><span>Responsável</span><b>Mariana Costa</b></div></div>
</div></div>
<div class="col" style="position:absolute;left:20px;right:20px;top:712px;gap:6px">${WB('Compartilhar certificado','share','width:100%')}<span class="wr-wl">${i('img','s')}Salvar imagem no celular</span></div>${HI()}</div>`;

/* F04 · Limites do dependente */
HF.F04=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
<div class="row" style="position:absolute;left:20px;right:20px;top:126px;gap:14px;color:#fff">${AV('av_pedro.jpg',64,'border:3px solid #fff')}<div class="col"><b style="font:800 22px Montserrat;letter-spacing:-.02em">Pedro · 9 anos</b><span style="font:500 13px Montserrat;opacity:.9">Limites no bar e na loja</span></div></div>
${SHEET(236,`<div class="col" style="padding:36px 22px 0;gap:0">
<div class="wr-sum"><span class="pa">Gasto nesta semana</span><b class="price">R$ 18 de R$ 50</b><span class="pa">Sobram R$ 32. Última compra: pipoca e refri no Bar Norte 1.</span></div>
${FLD('Limite por semana','R$ 50','sliders','margin-top:14px')}
<div style="margin-top:4px">${TOG('Pode pedir no bar','Só lanche e bebida sem álcool',true)}${TOG('Pode comprar na loja','Desligado: ele vê, mas não compra',false)}${TOG('Me avisar a cada compra','Chega notificação no teu celular',true)}</div>
${ROW('phone','Acesso no celular dele','Ligado · ver código')}
${BTN('Salvar limites','','width:100%;margin-top:14px')}</div>`)}${HI(1)}</div>`;

/* F05 · Acesso próprio (7+) */
HF.F05=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Acesso','do Pedro','top:122px')}${AV('av_pedro.jpg',64,'position:absolute;right:20px;top:132px;border:3px solid #fff')}${R.star('right:96px;top:122px',22)}
${SHEET(250,`<div class="col" style="padding:36px 22px 0;gap:14px">
<h3 class="tw" style="font-size:20px">Lê com o celular do Pedro</h3>
<div class="wr-qr"><div class="qrbox">${QR(140,'#4D0F1A','#fff')}</div><div class="col grow"><span class="pa">Ou digita o código</span><b class="wr-code">482 731</b><span class="pa">Vale por 10 minutos</span></div></div>
<ol class="pxs"><li><b>1</b><span>Instala o Inter+ no celular dele</span></li><li><b>2</b><span>Toca em <b style="all:unset;font-weight:700;color:#4D0F1A">Entrar com código da família</b></span></li><li><b>3</b><span>Aponta a câmera pra este QR</span></li></ol>
<div class="hint">${i('eye','s')}<span>Ele vê ingressos, pontos e Inter TV. Pagar, só no bar e até R$ 50 por semana.</span></div>
<div class="btn s2" style="width:100%">${i('chat')}<span>Mandar código por mensagem</span></div></div>`)}${HI(1)}</div>`;


/* ---- dev.js ---- */
/* ===== Dev · Colorada Segura (G01–G04) + Central de segurança (O04) =====
   Tom sério e acolhedor: nada pisca, nada anima. Alvos de toque grandes, rótulos pra leitor de tela,
   conversa da central como região que avisa mensagem nova sem tirar o foco. */
const DEV_INI=(l,s=42)=>`<span class="dev-ini" style="width:${s}px;height:${s}px" aria-hidden="true">${l}</span>`;
const DEV_LBL=(t,st='')=>`<span class="dev-lbl" style="${st}">${t}</span>`;
const DEV_DARK='background:rgba(255,255,255,.12);color:#fff';

/* mapa do trajeto: desenhado à mão, só formas e linhas nas cores permitidas */
const DEV_MAP=()=>`<svg class="dev-map" viewBox="0 0 350 206" role="img" aria-label="Mapa do trajeto: do Beira-Rio até a casa da mãe, no Menino Deus. Tu tá na metade do caminho.">
<rect width="350" height="206" fill="#FFF7F4"/>
<g fill="#EDEDED">
 <rect x="150" y="-10" width="64" height="44" rx="8"/><rect x="224" y="-10" width="56" height="44" rx="8"/><rect x="290" y="-10" width="70" height="44" rx="8"/>
 <rect x="150" y="46" width="64" height="40" rx="8"/><rect x="224" y="46" width="56" height="40" rx="8"/><rect x="290" y="46" width="70" height="40" rx="8"/>
 <rect x="150" y="98" width="64" height="40" rx="8"/><rect x="224" y="98" width="56" height="40" rx="8"/><rect x="290" y="98" width="70" height="40" rx="8"/>
 <rect x="150" y="150" width="64" height="66" rx="8"/><rect x="224" y="150" width="56" height="66" rx="8"/><rect x="290" y="150" width="70" height="66" rx="8"/>
</g>
<path d="M-10 0 C40 40 70 110 120 216 L-10 216 Z" fill="#FCE3E3"/>
<g fill="none" stroke="#EEDCDC" stroke-width="2" stroke-linecap="round"><path d="M6 40c6-4 12 4 18 0"/><path d="M10 74c8-5 16 5 24 0"/><path d="M18 126c8-5 16 5 24 0"/></g>
<text x="12" y="104" font-family="Montserrat" font-weight="700" font-size="9" fill="#575756" letter-spacing=".08em">GUAÍBA</text>
<path d="M130 -10 L140 216" stroke="#fff" stroke-width="12"/>
<text x="134" y="8" font-family="Montserrat" font-weight="600" font-size="8.5" fill="#575756" transform="rotate(87.5 134 8)">Av. Padre Cacique</text>
<g transform="translate(60 150)"><ellipse rx="44" ry="30" fill="#992132"/><ellipse rx="27" ry="16" fill="#B61918"/><rect x="-17" y="-9" width="34" height="18" rx="3" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/><line x1="0" y1="-9" x2="0" y2="9" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/></g>
<rect x="30" y="186" width="60" height="18" rx="9" fill="#fff"/><text x="60" y="198.5" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9" fill="#4D0F1A">Beira-Rio</text>
<path d="M98 140 L137 140 L137 92 L219 92" fill="none" stroke="#E30513" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M219 92 L285 92 L285 40" fill="none" stroke="#E30513" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 10"/>
<circle cx="219" cy="92" r="18" fill="#E30513" opacity=".14"/><circle cx="219" cy="92" r="8.5" fill="#E30513" stroke="#fff" stroke-width="3"/>
<g transform="translate(285 34)"><circle r="15" fill="#992132" stroke="#fff" stroke-width="3"/><path d="M-6 1l6-5 6 5v6h-12z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>
<rect x="196" y="58" width="84" height="20" rx="10" fill="#fff"/><text x="238" y="71.5" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9.5" fill="#4D0F1A">Casa da mãe</text>
<rect x="190" y="108" width="58" height="20" rx="10" fill="#E30513"/><text x="219" y="121.5" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="9.5" fill="#fff">Tu tá aqui</text>
</svg>`;

/* mapa do estádio na central: setores em bordô, pedido novo em destaque */
const DEV_STAD=()=>`<svg class="dev-stad" viewBox="0 0 310 118" role="img" aria-label="Mapa do Beira-Rio: pedido novo no Inferior Norte, cadeira A-14; um caso em atendimento no Superior Sul.">
<rect x="4" y="4" width="302" height="110" rx="55" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/>
<rect x="70" y="12" width="170" height="20" rx="10" fill="rgba(255,255,255,.16)"/>
<rect x="70" y="86" width="170" height="20" rx="10" fill="rgba(255,255,255,.16)"/>
<rect x="22" y="34" width="38" height="50" rx="16" fill="rgba(255,255,255,.16)"/>
<rect x="250" y="34" width="38" height="50" rx="16" fill="rgba(255,255,255,.16)"/>
<rect x="72" y="38" width="166" height="42" rx="8" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.4"/><line x1="155" y1="38" x2="155" y2="80" stroke="rgba(255,255,255,.3)" stroke-width="1.4"/><circle cx="155" cy="59" r="9" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.4"/>
<text x="155" y="26" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="8.5" fill="rgba(255,255,255,.8)">INF. NORTE</text>
<text x="155" y="100" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="8.5" fill="rgba(255,255,255,.8)">SUP. SUL</text>
<circle cx="112" cy="22" r="14" fill="#FF4A52" opacity=".25"/><circle cx="112" cy="22" r="7" fill="#FF4A52" stroke="#fff" stroke-width="2.5"/>
<circle cx="214" cy="96" r="6" fill="#fff"/>
</svg>`;

/* G01 · Colorada Segura */
HF.G01=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
${TT('Colorada','Segura','top:122px')}
<p class="dev-sub" style="top:212px">Ajuda discreta, do portão até em casa.</p>
<div class="sos dev-sos" role="button" tabindex="0" aria-label="Preciso de ajuda agora. Manda setor Inferior Norte, portão 7, cadeira A-14 e tua localização pra central." style="top:244px">
 <div class="row" style="gap:16px"><span class="dev-sosi">${i('shield')}</span><b class="dev-sost">Preciso de ajuda agora</b></div>
 <div class="col" style="gap:8px">${DEV_LBL('Vai junto, num toque')}
 <div class="dev-sent"><span>Inf. Norte</span><span>Portão 7</span><span>Cadeira A-14</span><span class="ok">${i('pin','s')}Localização</span></div></div>
</div>
${SHEET(484,`<div class="col" style="padding:30px 22px 0;gap:14px">
${TOG('Modo silencioso','Sem som e sem vibrar. A central só te escreve.',false)}
<div class="g3" style="gap:10px">${[['chat','Relatar'],['pin','Pontos seguros'],['home','Volta segura']].map(([ic,t])=>`<div class="tile r">${i(ic)}<span>${t}</span></div>`).join('')}</div>
<div class="dev-190" role="button" tabindex="0" aria-label="Ligar 190"><span class="dev-190i">${i('phone')}</span><div class="col grow"><b class="ln" style="font-size:14px">Em perigo imediato, liga 190</b><span class="pa">Polícia Militar, 24 horas</span></div><span class="chv">${i('chev','s')}</span></div>
</div>`)}${HI(1)}</div>`;

/* G02 · Ajuda a caminho */
HF.G02=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(`<span class="stepw">Pedido SEG-0092</span>`)}
<div class="row" role="status" aria-live="polite" style="position:absolute;left:20px;right:20px;top:122px;gap:14px;color:#fff">${OKC(56)}<div class="col"><b style="font:800 26px/1.08 Montserrat;letter-spacing:-.03em">A equipe tá indo</b><span style="font:600 14px Montserrat;opacity:.92">Setor Inf. Norte · A-14</span></div></div>
<div class="card wcard col" style="position:absolute;left:20px;right:20px;top:206px;padding:16px 18px;gap:12px">
 <div class="row" style="gap:12px"><span class="oic" style="background:var(--rose)">${i('users')}</span><div class="col grow"><b class="ln" style="font-size:14px">2 seguranças, de colete</b><span class="pa">Colete Colorada Segura</span></div><div class="col ac"><b class="price" style="font-size:24px">3 min</b><span class="pa" style="font-size:11px">pra chegar</span></div></div>
 <div class="dev-steps"><span class="on">Recebido</span><span class="on">A caminho</span><span>Contigo</span></div>
</div>
${SHEET(366,`<div class="col" style="padding:30px 22px 0;gap:12px">
<div class="col" style="gap:2px"><h3 class="tw" style="font-size:18px">Conversa com a central</h3><span class="pa">Só tu e a central veem. Ninguém por perto ouve.</span></div>
<div class="dev-chat" role="log" aria-live="polite">
 <div class="dev-bub in">Oi, Mariana. Recebemos teu pedido. A equipe já tá indo até a A-14.<small>Central · 19:42</small></div>
 <div class="dev-bub out">Tô no corredor, perto do bar Norte 1.<small>19:43</small></div>
 <div class="dev-bub in">Fica onde tu tá. Chegam em 3 minutos.<small>Central · 19:43</small></div>
</div>
<div class="dev-inp"><span class="grow">Escreve pra central</span><span class="dev-send" aria-label="Enviar mensagem">${i('arrow','s')}</span></div>
<div class="row" style="gap:10px">${BTN2('Cancelar pedido','flex:1;height:52px')}${BTN('Ligar 190','phone','flex:1;height:52px')}</div>
</div>`)}${HI(1)}</div>`;

/* G03 · Relato */
HF.G03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">${i('lock','s')}&nbsp;Sigiloso</span>`)}
${TT('Fazer','relato','top:122px')}
${SHEET(226,`<div class="col" style="padding:34px 22px 0;gap:8px">
${DEV_LBL('Isso aconteceu')}
<div class="row" style="gap:8px" role="radiogroup" aria-label="Isso aconteceu"><div class="opt on" role="radio" aria-checked="true" style="flex:1"><span class="radio"></span><b class="ln" style="font-size:14px">Comigo</b></div><div class="opt" role="radio" aria-checked="false" style="flex:1"><span class="radio off"></span><b class="ln" style="font-size:14px">Testemunha</b></div></div>
${DEV_LBL('Onde foi','margin-top:8px')}
<div class="row" style="gap:8px;flex-wrap:wrap">${[['No estádio',1],['No entorno',0],['No caminho',0],['Na internet',0]].map(([t,on])=>`<span class="chip ${on?'on':''}">${on?i('check','s'):''}${t}</span>`).join('')}</div>
<div class="dev-ta"><small>O que aconteceu</small><p>Na fila do bar Norte 1, um homem ficou me encostando e não parou quando eu pedi.</p><span class="dev-att">${i('cam','s')}Anexar foto</span></div>
${TOG('Enviar anônimo','Teu nome não aparece pra ninguém do clube',true)}
${BTN('Enviar relato','shield','width:100%;margin-top:6px')}
<p class="pa tc">Tu recebe um protocolo SEG pra acompanhar o caso.</p>
</div>`)}${HI(1)}</div>`;

/* G04 · Volta segura */
HF.G04=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Compartilhando</span>`)}
${TT('Volta','segura','top:122px')}
<div class="dev-mapc" style="top:220px">${DEV_MAP()}</div>
${SHEET(458,`<div class="col" style="padding:30px 22px 0;gap:10px">
<div class="row" style="gap:12px"><span class="oic" style="background:var(--rose)">${i('home')}</span><div class="col grow"><b class="ln">Casa da mãe · Menino Deus</b><span class="pa">Chega em 12 min · faltam 800 m</span></div></div>
${DEV_LBL('Quem acompanha teu trajeto','margin-top:6px')}
<div class="col">${[['L','Lúcia Costa','Mãe · recebe tua localização'],['B','Bia Souza','Amiga · recebe tua localização']].map(([l,n,s])=>`<div class="lr">${DEV_INI(l)}<div class="col grow"><b class="ln" style="font-size:14px">${n}</b><span class="pa">${s}</span></div><span class="chk on">${i('check','s')}</span></div>`).join('')}</div>
${BTN('Cheguei bem','check','width:100%;margin-top:6px')}
</div>`)}${HI(1)}</div>`;

/* O04 · Central de segurança (celular do segurança) */
HF.O04=()=>`<div class="scr" style="background:#4D0F1A">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;color:#fff">${RB('back',DEV_DARK)}<div class="col ac"><b style="font:800 18px Montserrat">Central Colorada Segura</b><span style="font:500 12.5px Montserrat;opacity:.85">Beira-Rio · Segurança Renata</span></div>${RB('bell',DEV_DARK)}</div>
<div class="dev-alert" role="alert" style="top:130px">
 <div class="row sp"><span class="tag wh"><i></i>1 pedido agora</span><b style="font:700 14px Montserrat">há 1 min</b></div>
 <b style="font:800 22px/1.1 Montserrat;letter-spacing:-.02em">Inf. Norte · A-14</b>
 <div class="col" style="gap:4px"><span class="dev-al">${i('door','s')}Portão 7 · perto do bar Norte 1</span><span class="dev-al">${i('user','s')}Aberto pela Mariana C., pelo app</span></div>
 ${WB('Atender pedido','check','width:100%;height:52px')}
</div>
<div class="dev-stadc" style="top:358px">${DEV_STAD()}<div class="row" style="gap:14px;justify-content:center;margin-top:6px"><span class="dev-leg"><i style="background:#FF4A52"></i>Novo</span><span class="dev-leg"><i style="background:#fff"></i>Em atendimento</span></div></div>
<div class="row sp" style="position:absolute;left:20px;right:20px;top:540px;color:#fff"><b style="font:800 16px Montserrat">Casos de hoje</b><span style="font:600 12.5px Montserrat;opacity:.8">6 min em média</span></div>
<div class="col" style="position:absolute;left:20px;right:20px;top:572px;gap:8px">${[['SEG-0091','Sup. Sul','Abriu: Jorge, do portão 3','Em atendimento',1],['SEG-0090','Entorno','Abriu: torcedor anônimo','Encerrado',0],['SEG-0088','Cadeira','Abriu: câmera da central','Encerrado',0]].map(([c,l,w,s,on])=>`<div class="dev-orow"><div class="col grow"><b>${c} · ${l}</b><span>${w}</span></div><span class="dev-st ${on?'on':''}">${s}</span></div>`).join('')}</div>
${HI()}</div>`;


})();
/* ===== Inter+ · tela pronta · Onda 2 ===== */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;

/* ---- design.js ---- */
/* ---- Design · Loja (L01, L02) ---- */

/* ícones lineares que faltam no conjunto (mesmo traço de 2) */
const DS_IP={mug:'M5 7h10v8a5 5 0 0 1-5 5h0a5 5 0 0 1-5-5z M15 9h1.5a3 3 0 0 1 0 6H15 M8.5 2.5c-.8 1 .8 1.5 0 2.5 M12 2.5c-.8 1 .8 1.5 0 2.5',
 cap:'M3 14a8 7 0 0 1 16 0 M3 14h16 M19 14c2 0 3 .7 3 1.5S21 17 19 17H8 M11 5.5v1'};
const DS_I=(n,c='')=>DS_IP[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${DS_IP[n]}"/></svg>`:i(n,c);

/* selo de produto oficial (escudo com check, sem marca) */
const DS_SELO=(st='')=>`<span class="ds-selo" style="${st}" aria-label="Produto oficial">${i('safe')}</span>`;

/* item licenciado: ícone num disco rosa + selo, nome e preço */
const DS_LIC=(ic,t,p)=>`<div class="ds-lic"><span class="ds-lici">${DS_I(ic)}${DS_SELO()}</span><div class="col"><b>${t}</b><span>${p}</span></div></div>`;

/* L01 · Loja — tela 13 aprovada + aba Licenciados + prateleira de licenciados com selo */
HF.L01=()=>S.loja()
 .replace('>Casa<','>Licenciados<')
 .replace('<div class="rel" style="position:absolute;left:20px;top:236px;width:286px;height:440px;','<div class="rel ds-hero" style="position:absolute;left:20px;top:232px;width:286px;height:368px;')
 .replace('left:50%;top:64px;width:208px;margin-left:-104px;','left:50%;top:58px;width:164px;margin-left:-82px;')
 .replace('left:318px;top:256px;width:200px;height:400px;','left:318px;top:252px;width:200px;height:328px;')
 .replace('left:16px;top:90px;width:180px','left:18px;top:64px;width:164px')
 .replace('<nav class="menu">',`<div class="row sp" style="position:absolute;left:20px;right:20px;top:616px"><b class="ds-h">Licenciados</b><span class="ds-legend">${DS_SELO()}Selo oficial</span></div>
<div class="row ds-lics" style="position:absolute;left:20px;top:652px;width:520px">${DS_LIC('mug','Caneca','R$ 59')}${DS_LIC('cap','Boné','R$ 129')}${DS_LIC('ball','Bola','R$ 199')}</div>
<nav class="menu">`);

/* L02 · Produto — tela 14 aprovada + personalização nome e número com prévia */
HF.L02=()=>S.produto()
 .replace(/<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">[\s\S]*?<\/div><\/div>/,
  `<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back')}${TAG('Prévia','wh')}<div class="row" style="gap:10px">${RB('heart')}${RB('bag')}</div></div>`)
 .replace('left:50%;top:132px;margin-left:-118px','left:50%;top:124px;margin-left:-118px')
 .replace(/<div class="sheet"[\s\S]*$/,SHEET(452,`<div class="col" style="padding:30px 22px 0;gap:0">
<div class="row sp" style="align-items:flex-end"><div class="col" style="gap:6px"><b class="ln" style="font-size:17px">Camisa I 2026</b><span class="ds-socio">${i('star','s')}Sócio paga R$ 337</span></div>
<div class="col" style="align-items:flex-end"><s class="pa" style="font-size:13px">R$ 429</s><b class="price" style="font-size:34px">R$ 389</b></div></div>
<div class="row sp ds-lab"><b class="ln" style="font-size:14px">Tamanho</b><span class="lnk" style="font-size:13px">Tabela de medidas</span></div>
<div class="row sp">${['P','M','G','GG','XG'].map(s=>`<span class="size ${s==='G'?'on':''}">${s}</span>`).join('')}</div>
<div class="row sp ds-lab"><b class="ln" style="font-size:14px">Nome e número</b><b class="ln" style="font-size:14px;color:#992132">+ R$ 40</b></div>
<div class="row" style="gap:10px">${FLD('Nome · até 12 letras','MARIANA<i class="ds-caret"></i>','','flex:1').replace('class="fld"','class="fld ds-fon"')}${FLD('Número','10','','width:96px;flex:none')}</div>
${BTN('Comprar R$ 389','bag','width:100%;margin-top:16px')}</div>`)+HI(1)+'</div>');


/* ---- ux.js ---- */
/* helpers do UX (Rodada 4): etiqueta de situação, opção de entrega, linha de pedido */
const UX_SIT=(t,v)=>`<span class="ux-st ${v}">${v==='on'?'<i></i>':v==='tr'?i('check'):i('arrowur')}${t}</span>`;
const UX_ENT=(on,t,s,r,extra='')=>`<div class="opt ${on?'on':''} ${extra?'ux-ox':''}"><div class="row" style="gap:12px;width:100%"><span class="radio ${on?'':'off'}"></span><div class="col grow"><b class="ln" style="font-size:14.5px">${t}</b><span class="pa">${s}</span></div><b class="ln" style="font-size:14px;color:#992132">${r}</b></div>${extra}</div>`;
const UX_PED=(k,th,t,s,st)=>`<div class="ux-or" data-k="${k}">${th}<div class="col grow" style="min-width:0"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s}</span><div style="margin-top:6px">${st}</div></div><span class="chv">${i('chev','s')}</span></div>`;
const UX_TH=(f)=>`<span class="ux-ot">${IMG(f,'','')}</span>`;
const UX_THI=(ic)=>`<span class="ux-ot ic">${i(ic)}</span>`;

/* L03 · Carrinho — Rodada 4 (ajuste do Mestre): sacola com 3 produtos */
const UX_CI=(f,alt,t,sub,pr,q)=>`<div class="ux-ci"><span class="ux-th">${IMG(f,'',alt)}</span>
<div class="col grow" style="min-width:0;gap:1px"><b class="ln">${t}</b><span class="pa">${sub}</span><b class="price">${pr}</b></div>
<div class="ux-qty" role="group" aria-label="Quantidade de ${t}"><span aria-label="Tirar um">${i('x','s')}</span><b>${q}</b><span aria-label="Mais um">${i('plus','s')}</span></div></div>`;
HF.L03=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(`<div class="row" style="gap:12px">${RB('back')}<div class="col" style="color:#fff"><b style="font:800 24px Montserrat;letter-spacing:-.03em">Tua sacola</b><span style="font:600 13px Montserrat;opacity:.92">3 produtos · frete grátis</span></div></div>`)}${R.star('right:30px;top:72px',24)}
<div class="ux-cl" style="top:128px">
${UX_CI('costas.webp','Camisa I 2026 de costas, MARIANA 10','Camisa I 2026','MARIANA 10 · G','R$ 389',1)}
${UX_CI('camisa_away.webp','Camisa II 2026 branca','Camisa II 2026','Tamanho M','R$ 349',1)}
${UX_CI('camisa_home.webp','Camisa I 2026 infantil','Camisa I Infantil','Tamanho 10','R$ 249',1)}
</div>
${SHEET(418,`<div class="col" style="padding:28px 22px 0;gap:10px"><h3 class="tw" style="font-size:20px">Como tu quer receber?</h3>
${UX_ENT(1,'Entregar em casa','Rua das Flores, 120<br>Chega sexta, 12/12','Grátis')}
${UX_ENT(0,'Retirar no Beira-Rio','No jogo de dom, 29/11 · Portão 7','Grátis')}
<div class="row" style="gap:10px;margin-top:2px"><div class="fld grow"><div class="col grow"><small>Cupom de desconto</small><b class="ux-ph">Digita o código</b></div><span class="fic">${i('tag','s')}</span></div>${BTN2('Aplicar','width:112px;height:58px')}</div></div>
<div class="ux-bar"><div class="col"><span class="pa">3 produtos</span><b class="price" style="font-size:24px">R$ 987</b></div>${BTN('Ir pro pagamento · R$ 987','','flex:1;margin-left:14px')}</div>`)}${HI(1)}</div>`;

/* L04 · Pedido a caminho — tela 15 aprovada + pontos em pílula e atalho pros pedidos.
   Rodada 4 (ajuste do Mestre): os 3 produtos flutuando, diminuindo pra trás (profundidade), a partir da posição da camisa da tela 15. */
const UX_FLOAT=`<div class="ux-fl" aria-label="Teus 3 produtos: Camisa I 2026 MARIANA 10, Camisa II 2026 e Camisa I Infantil">
<span class="ux-f3">${IMG('camisa_home.webp','','')}</span><span class="ux-f2">${IMG('camisa_away.webp','','')}</span><span class="ux-f1">${IMG('costas.webp','','')}</span></div>`;
HF.L04=()=>S.pedido()
 .replace(/<div class="abs" style="right:-30px;top:82px">[\s\S]*?(?=<div class="sheet")/,UX_FLOAT)
 .replace('<span style="font:500 13px Montserrat;opacity:.85">Nº 102.587 · +30 pontos</span>','<span style="font:600 14px Montserrat;opacity:.92">Pedido Nº 102.587</span><span class="pill gr" style="align-self:flex-start">+30 pontos</span>')
 .replace('>Hoje, 19:42<','>Hoje, 19:42 · R$ 987 no Pix<')
 .replace('style="top:330px;"','style="top:356px;"')
 .replace('<div style="padding:36px 22px 0" class="col gap10"><h3 class="tw" style="font-size:22px">Acompanhamento</h3>','<div style="padding:32px 22px 0" class="col gap10"><div class="row sp"><h3 class="tw" style="font-size:22px">Acompanhamento</h3>'+'<span class="ux-st on"><i></i>Confirmado</span></div>')
 .replace('frete grátis</span></div></div>',`frete grátis</span></div></div>
<div class="row" style="gap:10px;margin-top:4px">${BTN2('Ver meus pedidos','flex:1;height:52px')}<span class="ux-hlp">${i('chat','s')}<span>Ajuda</span></span></div>
<p class="pa tc" style="margin-top:2px">A gente te avisa no celular a cada passo.</p>`);

/* L05 · Meus pedidos (loja e bar juntos) */
HF.L05=()=>`<div class="scr">${BLOBS(2)}${SB()}${TT('Meus','pedidos','top:64px')}${RB('bag','position:absolute;right:20px;top:72px')}
${SHEET(176,`<div class="col" style="padding:32px 20px 0;gap:10px">
<div class="row" style="gap:8px">${[['Tudo','4'],['Loja','3'],['Bar','1']].map(([t,n],k)=>`<span class="chip ${k?'':'on'}" style="height:44px">${t}<em class="ux-n">${n}</em></span>`).join('')}</div>
<span class="ux-sec">Em andamento</span>
${UX_PED('084',UX_THI('food'),'Senha 084 · Bar Norte 1','3 itens · R$ 42 · hoje',UX_SIT('Preparando · vai na A-14','on'))}
${UX_PED('102587',UX_TH('costas.webp'),'Nº 102.587 · Loja','3 camisas · R$ 987',UX_SIT('A caminho · chega 12/12','on'))}
<span class="ux-sec">Anteriores</span>
${UX_PED('101233',UX_TH('camisa_away.webp'),'Nº 101.233 · Loja','Camisa II 2026 · R$ 349 · 18/10',UX_SIT('Entregue em casa','tr'))}
${UX_PED('99870',UX_TH('camisa_home.webp'),'Nº 99.870 · Loja','Camisa I 2026 · R$ 297 sócio · 27/09',UX_SIT('Retirado no Beira-Rio','tr'))}
</div>`)}${MENU('Loja')}${HI()}</div>`;


/* ---- ui.js ---- */
/* ---- UI · Bares (D06) e Cardápio do bar (D07) · prefixo UI_ ---- */
/* ícones de lanche no mesmo traço dos outros (linear, 2 pt, pontas redondas). Sem foto de comida. */
const UI_P={xis:'M4 11a8 6 0 0 1 16 0z M3 14.5h18 M5 17.5h14l-1 2.5H6z',cup:'M6 8h12 M7 8l1.2 12h7.6L17 8 M12 8l1.5-5H17',pop:'M6 10h12l-1.6 10H7.6z M10 10l.4 10 M14 10l-.4 10 M7 10a2.5 2.5 0 0 1 3-3.4 2.6 2.6 0 0 1 4 0A2.5 2.5 0 0 1 17 10',agua:'M10 3h4v3l2 3v12H8V9l2-3z M8 13h8',dog:'M3 13a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 M5 12c2-1 3 1 5 0s3 1 5 0 3 1 4 0 M4 13c0-2 2-3 4-3h8c2 0 4 1 4 3',min:'M5 12h14'};
const UI_I=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${UI_P[n]}"/></svg>`;
/* quantidade: − n + (alvos de 44 pt) ou só o + quando ainda não tá na sacola */
const UI_QTY=(n,nome)=>n?`<div class="ui-qty" role="group" aria-label="${nome}: ${n} na sacola"><span aria-label="Tirar um">${UI_I('min','s')}</span><b>${n}</b><span aria-label="Pôr mais um">${i('plus','s')}</span></div>`:`<span class="ui-add" aria-label="Pôr ${nome} na sacola">${i('plus','s')}</span>`;
/* bar na lista: ícone, nome, distância e espera em minutos à direita */
const UI_BAR=(n,s,min,tag='')=>`<div class="lrow ui-bc"><span class="oic">${i('food')}</span><div class="col grow" style="gap:2px"><b class="ln">${n}</b><span class="pa">${s}</span>${tag}</div><div class="ui-wt"><span>uns</span><b>${min}</b><span>de espera</span></div><span class="chv">${i('chev','s')}</span></div>`;

/* D06 · Bares */
HF.D06=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Inf. Norte · A-14</span>`)}
${TT('Pede sem','fila','top:122px')}${R.star('right:40px;top:150px',26)}${R.burst('right:92px;top:176px',30)}
${SHEET(236,`<div class="col" style="padding:34px 22px 0;gap:10px">
<h3 class="tw" style="font-size:18px">Como tu quer receber?</h3>
<div class="row" style="gap:10px">${[['pin','Na cadeira','Levam na A-14',1],['ticket','Com senha','Retira no balcão',0]].map(([ic,a,b,on])=>`<div class="opt ui-dl ${on?'on':''}"><span class="radio ${on?'':'off'}"></span><div class="col grow"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div></div>`).join('')}</div>
<span class="ui-lbl" style="margin-top:12px">No teu setor · Inferior Norte</span>
${UI_BAR('Bar Norte 1','60 m · Portão 7','5 min')}
${UI_BAR('Bar Norte 2','140 m · Portão 8','12 min')}
<span class="ui-lbl" style="margin-top:12px">Perto de ti</span>
${UI_BAR('Quiosque Gigante','220 m · Corredor Norte','3 min')}
<div class="hint" style="margin-top:6px">${i('clock','s')}<span>Pedido do app tem balcão próprio. Tu não pega a fila do caixa.</span></div>
</div>`)}${HI(1)}</div>`;

/* D07 · Cardápio do bar */
HF.D07=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(`<div class="row" style="gap:12px">${RB('back')}<div class="col" style="color:#fff"><b style="font:800 20px Montserrat;letter-spacing:-.02em">Bar Norte 1</b><span style="font:600 13px Montserrat;opacity:.92">uns 5 min de espera · entrega na A-14</span></div></div>`)}
<div class="row" style="position:absolute;left:20px;right:20px;top:128px;gap:8px">${['Combos','Lanches','Bebidas'].map((t,k)=>`<span class="chip ui-cat ${k?'onr':'onw'}">${t}</span>`).join('')}</div>
${SHEET(196,`<div class="col" style="padding:30px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Combos</h3><span class="pa">Arrasta pro lado</span></div>
<div class="ui-cbs">
<div class="ui-cb on"><div class="row" style="gap:12px"><span class="ui-cbi">${UI_I('xis')}${UI_I('cup')}</span><div class="col" style="gap:1px"><b class="ln">Combo Colorado</b><span class="pa">Xis e refri 350 ml</span></div></div><div class="row sp"><b class="ui-pr">R$ 28</b>${UI_QTY(1,'Combo Colorado')}</div></div>
<div class="ui-cb"><div class="row" style="gap:12px"><span class="ui-cbi">${UI_I('dog')}${UI_I('pop')}</span><div class="col" style="gap:1px"><b class="ln">Combo Família</b><span class="pa">2 cachorros, 2 refris</span></div></div><div class="row sp"><b class="ui-pr">R$ 64</b>${UI_QTY(0,'Combo Família')}</div></div>
</div>
<h3 class="tw" style="font-size:18px;margin-top:8px">Lanches e bebidas</h3>
<div class="col">${[['pop','Pipoca','R$ 8',1],['agua','Água 500 ml','R$ 6',1],['dog','Cachorro-quente','R$ 16',0]].map(([ic,n,p,q])=>`<div class="ui-it"><span class="oic ${q?'':'ui-off2'}">${UI_I(ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${n}</b><b class="ui-ip">${p}</b></div>${UI_QTY(q,n)}</div>`).join('')}</div>
<div class="ui-lim">${AV('av_pedro.jpg',40)}<div class="col grow"><b class="ln" style="font-size:14px">Pedro também pede pelo app</b><span class="pa">Sobram R$ 32 de R$ 50 nesta semana</span></div><span class="chv">${i('chev','s')}</span></div>
</div>
<div class="ui-bag"><div class="row sp ui-pay"><span class="row" style="gap:8px">${i('wallet','s')}<span>Saldo Inter+ · R$ 42,00</span></span><span class="lnk ui-tr">Trocar</span></div>
<div class="row" style="gap:16px"><div class="col" style="flex:none"><span class="pa">Sacola · 3 itens</span><b class="price" style="font-size:26px">R$ 42</b></div>${BTN('Pagar R$ 42','lock','flex:1')}</div></div>`)}${HI(1)}</div>`;


/* ---- writer.js ---- */
/* ---- UX Writer · peças da D08 (prefixo WR_) ---- */
/* andamento em passos com nome: ok = feito, on = agora, '' = ainda não (sem porcentagem) */
const WR_STEPS=(arr)=>`<div class="wr-tl" role="list">${arr.map(([t,s,st])=>`<div class="wr-ts ${st}" role="listitem"><i>${st==='ok'?i('check'):''}</i><div class="col" style="gap:2px"><b>${t}${st==='on'?'<em class="wr-now">agora</em>':''}</b><span>${s}</span></div></div>`).join('')}</div>`;

/* D08 · Pedido do bar */
HF.D08=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Bar Norte 1</span>`)}
<div class="row" style="position:absolute;left:20px;right:20px;top:124px;gap:12px;color:#fff">${OKC(44)}<div class="col" style="gap:2px"><b style="font:800 26px/1.05 Montserrat;letter-spacing:-.03em">Pedido feito!</b><b style="font:700 14px Montserrat">3 itens · R$ 42 · pago às 19:38</b></div></div>
${R.burst('right:22px;top:118px',20)}${R.star('right:30px;top:162px',20)}
<div class="wr-senha" style="top:196px" aria-label="Tua senha: zero oito quatro"><span class="wr-sl">Tua senha</span><b class="wr-sn">084</b><span class="wr-sc">${i('user')}Mostra pra quem entregar na A-14</span></div>
${SHEET(402,`<div class="col" style="padding:32px 22px 0;gap:14px"><h3 class="tw" style="font-size:22px">Andamento</h3>
${WR_STEPS([
 ['Recebido','19:38 · o Bar Norte 1 já tem teu pedido','ok'],
 ['Preparando','O bar tá montando teu pedido','on'],
 ['Saiu pra entrega','A gente te avisa quando sair do bar',''],
 ['Entregue na A-14','Inf. Norte · previsão 19:55','']
])}
<div class="hint">${i('pin','s')}<span>Vai sair do lugar? Retira no bar com a senha.</span></div>
${BTN2('Ver meus pedidos','width:100%')}</div>`)}${HI(1)}</div>`;


/* ---- dev.js ---- */
/* ===== Dev · Bar e loja · fila do operador (O03) =====
   Mesmo visual de operação de O01 e O04: fundo bordô, botões redondos translúcidos, linhas em branco a 8%.
   Feito pra mão ocupada e luz forte: senha em número grande, um toque grande por pedido,
   abas com contagem, modo de entrega com ícone + texto (nunca só cor) e desfazer depois de cada toque. */
const DEV_QD='background:rgba(255,255,255,.12);color:#fff';
/* modo de entrega: cadeira (pin) ou retirada no balcão com senha (sacola) */
const DEV_QMODE=(cad,lugar)=>cad
 ?`<span class="dev-qmode">${i('pin','s')}Na cadeira · ${lugar}</span>`
 :`<span class="dev-qmode r">${i('bag','s')}Retirada com senha</span>`;
/* pedido compacto: senha grande, modo, itens e o botão de avançar (alvo de 52 px) */
const DEV_QROW=(sen,cad,lugar,itens,tempo)=>`<div class="dev-qrow" role="listitem" aria-label="Senha ${sen}, ${cad?'entregar na cadeira '+lugar:'retirada no balcão'}, ${itens}, ${tempo}">
 <div class="dev-qsn"><small>Senha</small><b>${sen}</b></div>
 <div class="col grow" style="gap:4px;min-width:0">${DEV_QMODE(cad,lugar)}<span class="dev-qsub">${itens} · ${tempo}</span></div>
 <span class="dev-qgo" role="button" tabindex="0" aria-label="Preparar senha ${sen}">${i('arrow')}</span></div>`;

/* O03 · Bar e loja · fila */
HF.O03=()=>`<div class="scr" style="background:#4D0F1A">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;color:#fff">${RB('back',DEV_QD)}
 <div class="col ac dev-qpt" role="button" tabindex="0" aria-label="Trocar ponto de venda. Agora: Bar Norte 1"><b>Bar Norte 1<span class="dev-qdn">${i('chev','s')}</span></b><span>12 pedidos · espera de 6 min</span></div>
 <span class="rbtn" role="button" aria-label="Pausar pedidos novos" style="${DEV_QD}">${i('pause')}</span></div>
<div class="dev-qtabs" role="tablist" aria-label="Fila de pedidos" style="top:124px">${[['Recebidos',4,1],['Preparando',5,0],['Saiu pra entrega',3,0]].map(([t,n,on])=>`<span role="tab" aria-selected="${on?'true':'false'}" class="${on?'on':''}">${t}<i>${n}</i></span>`).join('')}</div>
<div class="dev-qcard" role="list" aria-label="Pedidos recebidos" style="top:192px">
 <div role="listitem" class="col" style="gap:12px">
 <div class="row sp" style="align-items:flex-start"><div class="dev-qsn w"><small>Senha</small><b>084</b></div>
  <div class="col" style="align-items:flex-end;gap:6px">${DEV_QMODE(1,'A-14')}<span class="dev-qt">${i('clock','s')}há 4 min</span></div></div>
 <ul class="dev-qit"><li><b>1</b>Combo Colorado (xis e refri)</li><li><b>1</b>Pipoca</li><li><b>1</b>Água 500 ml</li></ul>
 <div class="row sp dev-qpay"><span>Mariana C. · Inf. Norte</span><b>${i('check','s')}Pago · R$ 42</b></div>
 ${BTN('Começar a preparar','arrow','width:100%')}
 </div></div>
<div class="col" role="list" aria-label="Outros pedidos recebidos" style="position:absolute;left:20px;right:20px;top:516px;gap:10px">
${DEV_QROW('085',0,'','1 xis, 1 refri','3 min')}
${DEV_QROW('086',1,'B-02','2 águas, 1 pipoca','2 min')}
${DEV_QROW('087',0,'','1 cachorro-quente','agora')}
</div>
<div class="dev-qsnack" role="status" aria-live="polite" style="top:754px"><span class="okc" style="width:30px;height:30px">${i('check')}</span><span class="grow" aria-label="Senha 081 entregue na cadeira B-07">Senha 081 entregue</span><b role="button" tabindex="0">Desfazer</b></div>
${HI()}</div>`;


/* ---- motion.js ---- */
/* ---- Motion · Estacionamento (D04, D05) ---- */

/* ícone de moto no mesmo traço dos ícones do app (linear, 2 pt, pontas redondas) */
const MO_MOTO=(c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M5.5 16.5l3.5-6h5.5l4 6 M14.5 10.5l-1.8-4H10 M9 10.5H6"/></svg>`;

/* placa do perfil (faixa no bordô dos tokens) */
const MO_PLATE=(t='IHU-2B19',st='')=>`<span class="mo-plate" style="${st}"><small>BRASIL</small><b>${t}</b></span>`;

/* opção de vaga: ícone, nome, detalhe, preço e radio */
const MO_SPOT=(ic,a,b,p,on)=>`<div class="opt mo-spot ${on?'on':''}"><span class="oic">${ic}</span><div class="col grow"><b class="ln" style="font-size:14.5px">${a}</b><span class="pa">${b}</span></div><b class="mo-pr">${p}</b><span class="radio ${on?'':'off'}"></span></div>`;

/* D04 · Estacionamento */
HF.D04=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Dom · 29/11 · 18h30</span>`)}
${TT('Tua vaga','no Beira-Rio','top:122px')}
<span class="mo-sign" aria-hidden="true">${i('parking')}</span>${R.star('right:22px;top:120px',22)}
<div class="card wcard row mo-game"><span class="row" style="gap:8px">${CREST(34)}${MIN(30)}</span><div class="col grow"><b class="ln">Inter x Minuano</b><span class="pa">Estacionamento abre às 15h30</span></div></div>
${SHEET(318,`<div class="col" style="padding:30px 22px 0;gap:10px">
<h3 class="tw" style="font-size:20px">Onde tu vai estacionar?</h3>
${MO_SPOT(i('parking'),'Estacionamento A','Coberto · 200 m do portão','R$ 40',1)}
${MO_SPOT(i('parking'),'Estacionamento B','Aberto · 600 m do portão','R$ 30',0)}
${MO_SPOT(MO_MOTO(),'Moto','Junto do A · coberto','R$ 15',0)}
<div class="fld mo-pfld"><div class="col grow"><small>Placa do teu perfil</small>${MO_PLATE()}</div><span class="lnk" style="font-size:13.5px">Trocar</span></div>
${BTN('Reservar vaga · R$ 40','car','width:100%;margin-top:6px')}
<p class="pa tc" style="margin-top:2px">Cobra no Cartão •••• 4321. Tu entra pelo QR.</p></div>`)}${HI(1)}</div>`;

/* D05 · Vaga reservada — Rodada 4 (ajuste do Mestre): mesmo jeito do ingresso aberto (J08) */
HF.D05=()=>`<div class="scr">${BLOBS(1)}${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:56px">${RB('back')}${CREST(60)}${RB('sun')}</div>
<b class="abs tc" style="left:0;right:0;top:126px;font:700 14px Montserrat;color:#fff;opacity:.92">Estacionamento · Inter x Minuano</b>
<div class="ux-route abs" style="left:0;right:0;top:158px;font-size:34px">Estac. A${i('arrow')}Portão 7</div>
<b class="abs tc" style="left:0;right:0;top:206px;font:700 14px Montserrat;color:#fff;opacity:.92">Coberto · 200 m do portão · Beira-Rio</b>
<div class="ux-qrc" style="top:246px"><div class="rel" style="width:210px;height:210px">${QR(210,'#4D0F1A','#fff')}<span class="abs mo-qp">${i('parking')}</span></div></div>
<div class="ux-qrtab" style="top:494px">${i('qr')}<span>Mostra na cancela</span></div>
<div class="ux-kv2" style="top:556px">${[['Abre às','29/11 · 15h30'],['Vaga até','1h após o jogo'],['Placa','IHU-2B19'],['Pago','R$ 40 · Cartão']].map(([a,b],k)=>`<div class="${k%2?'r':''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="col ac" style="position:absolute;left:20px;right:20px;top:686px;gap:12px;color:#fff">${WB('Como chegar','mapi','width:100%;height:52px')}
<span class="ux-pillw">${i('globe')}Funciona sem internet</span></div>${HI()}</div>`;


})();

/* ===== Inter+ · tela pronta · Onda 3 ===== */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;

/* ---- design.js ---- */
/* ==== Design · Rodada 5 · Loja (L01, L02 · versão B aprovada) e Prêmios (P03, P04) · prefixo DS5_ ==== */

/* chips de categoria sobre o vermelho (mesma peça do cardápio do bar, D07) */

/* topo da página do produto (o mesmo da L02) e a folha da L02 sem mudança */
const DS5_PTOP=`<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back')}${TAG('Prévia','wh')}<div class="row" style="gap:10px">${RB('heart')}${RB('bag')}</div></div>`;
const DS5_PSHEET=()=>{const m=/<div class="sheet"[\s\S]*$/.exec(DS5_L02A());return m?m[0]:''};
const DS5_COSTAS=(w,st='')=>IMG('costas.webp',`width:${w}px;display:block;transform:rotate(4deg);${st}`,'Camisa I 2026 de costas, MARIANA 10');

/* L01 · Loja — Rodada 5 (versão B aprovada): categorias em chips sobre o vermelho, numa linha que rola pro lado */
const DS5_L01A=HF.L01,DS5_L02A=HF.L02;
HF.L01=()=>DS5_L01A();

/* L02 · Produto — Rodada 5 (versão B aprovada): estúdio rosa. A camisa fica num cartão claro, o mesmo rosa do cartão da loja */
HF.L02=()=>`<div class="scr">${BLOBS(1)}${SB()}${DS5_PTOP}
<div class="ds5-studio" style="top:124px;height:312px"><span class="ds5-sg">INTER</span><i class="ds5-floor"></i>
<div class="abs" style="left:50%;top:10px;margin-left:-112px">${DS5_COSTAS(224,'filter:drop-shadow(0 12px 14px rgba(153,33,50,.28))')}</div></div>
${R.burst('left:4px;top:156px',-20)}${R.star('right:10px;top:134px',22)}${R.crack('right:6px;top:300px')}
${DS5_PSHEET()}</div>`;

/* ---- Prêmios ---- */
const DS5_PR=[['bola.jpg','Bola do jogo autografada','Bola autografada',1300,'Já dá pra trocar'],['familia.jpg','Foto no gramado com a família','Foto no gramado',2200,'Faltam 900'],['autografada.jpg','Camisa autografada pelo elenco','Camisa assinada',3000,'Faltam 1.700'],['vestiario.jpg','Visita ao vestiário','Visita ao vestiário',5000,'Faltam 3.700']];
const DS5_N=n=>n.toLocaleString('pt-BR');

/* P03 · Prêmios — tela 11 aprovada: chips no lugar das abas, ordem pelo que tá mais perto, "faltam X" em cada prêmio, menu Mais */
HF.P03=()=>S.premios()
 .replace(/<div class="g2"[\s\S]*?(?=<i class="hind)/,`<div class="g2" style="position:absolute;left:20px;right:20px;top:232px;gap:12px">${DS5_PR.map(([f,alt,a,p,s],k)=>`<div class="pcard ${k?'':'pc'}"><div class="rel" style="height:124px;border-radius:22px;overflow:hidden">${IMG(f,'width:100%;height:100%;object-fit:cover',alt)}${k?'':`<span class="abs" style="left:8px;top:8px">${TAG('Liberado','ok')}</span>`}</div><b class="ln" style="margin-top:10px">${a}</b><b style="font:800 18px Montserrat;color:#992132">${DS5_N(p)} pts</b><span class="ds5-falta ${k?'':'ok'}">${s}</span></div>`).join('')}</div>${MENU('Mais')}`);

/* P04 · Troca do prêmio — tela 12 aprovada: voltar, o que vem junto e o saldo depois da troca */
HF.P04=()=>S.troca()
 .replace(/<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">[\s\S]*?<\/div><\/div>/,
  `<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back')}${TAG('Certificado nº 0427','wh')}${RB('share')}</div>`)
 .replace('left:50%;top:118px;margin-left:-155px;width:310px;height:310px','left:50%;top:124px;margin-left:-146px;width:292px;height:292px')
 .replace("left:14px;top:140px","left:14px;top:150px").replace("right:30px;top:390px","right:28px;top:372px").replace("left:30px;top:380px","left:26px;top:364px")
 .replace(/<div class="sheet"[\s\S]*$/,SHEET(442,`<div class="col ac tc" style="padding:32px 22px 0;gap:4px"><s class="pa" style="font-size:14px">3.000 pts</s><b class="price" style="font-size:42px">1.300 pts</b><b class="ln" style="font-size:17px">Bola do jogo autografada</b>
<span class="ds5-lbl">Vem junto</span>
<div class="row jc" style="gap:8px">${[['Elenco 2026','star'],['Caixa','gift'],['Certificado','safe']].map(([t,ic])=>`<span class="chip ds5-inc">${i(ic)}${t}</span>`).join('')}</div>
<div class="ds5-saldo"><span>Teu saldo depois</span><b>0 pts</b><span>Retira na loja do Beira-Rio</span></div>
${BTN('Trocar 1.300 pontos','gift','width:100%')}</div>`)+HI(1)+'</div>');

/* ---- ux.js ---- */
/* ===== UX · Rodada 5 · Pontos, missões e bolão ===== */
const UX5_PTS=(t,ok)=>`<span class="ux5-pts ${ok?'ok':''}">${t}</span>`;
const UX5_HD=(t,r='')=>`<div class="ux5-hd"><h3 class="tw" style="font-size:18px">${t}</h3>${r}</div>`;
const UX5_MS=(ic,t,s,pts,stp='',done=false,k='')=>`<div class="ux5-ms ${done?'done':''}" data-k="${k}"><span class="oic sm">${i(ic,'s')}</span><div class="col grow" style="min-width:0"><b class="ln">${t}</b><span class="pa">${s}</span>${stp}</div>${done?UX5_PTS('Feita','ok'):UX5_PTS(pts)}</div>`;
const UX5_STP=arr=>`<div class="ux5-stp">${arr.map(([t,ok])=>`<span class="${ok?'ok':''}">${ok?i('check'):''}${t}</span>`).join('')}</div>`;
const UX5_RK=(n,f,t,s,ac,me=false)=>`<div class="ux5-rk ${me?'me':''}"><span class="ux5-n">${n}º</span>${AV(f,42)}<div class="col grow"><b class="ln" style="font-size:14.5px">${t}</b><span class="pa">${s}</span></div><b class="ux5-ac">${ac}<small>acertos</small></b></div>`;

/* P01 · Meus pontos — tela 10 aprovada + nível e próximo prêmio */
HF.P01=()=>S.pontos()
 .replace('<i></i>Nível 4 · Colorado raiz</span>','<i></i>Nível 4 · Colorado raiz</span><span class="ux5-lv">Faltam 200 pro nível 5</span>')
 .replace('class="sheet" style="top:272px;','class="sheet" style="top:282px;')
 .replace('<div class="rcard" style="flex-direction:row;gap:14px;align-items:center">','<div class="rcard ux5-lib" style="flex-direction:row;gap:14px;align-items:center">')
 .replace('<h3 class="tw" style="font-size:18px;margin-top:6px">Como tu ganhou</h3>',
  `<div class="ux5-nx">${AV('familia.jpg',48)}<div class="col grow"><b class="ln" style="font-size:14px">Foto no gramado</b><span class="pa">Próximo · 2.200 pts</span></div>${UX5_PTS('faltam 900')}</div>
<div style="margin-top:8px">${UX5_HD('Como tu ganhou',`<span class="lnk">Missões${i('chev')}</span>`)}</div>`)
 .replace(/<div class="hrow"><span class="oic sm">(?:(?!<div class="hrow">).)*?Check-in · jogo anterior(?:(?!<div class="hrow">).)*?<\/div>(?=<div class="hrow">)/s,'');

/* P02 · Missões e ranking */
HF.P02=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>1.300 pts</span>`)}
${TT('Missões','da semana','top:122px')}
${CATR(['Missões','Ranking','Selos'],'Missões','top:224px')}
${SHEET(284,`<div class="col" style="padding:32px 22px 0;gap:10px">
${UX5_HD('Pra fazer até domingo',`<span class="pa">renovam na segunda</span>`)}
${UX5_MS('ticket','Vá ao Beira-Rio','Check-in em 2 jogos em casa','+150',UX5_STP([['29/11',1],['13/12',0]]),false,'jogo')}
${UX5_MS('vote','Palpiteiro','Rodada 38 · fecha sáb, 23h','+30','',false,'bolao')}
${UX5_MS('users','Leve a família','Check-in junto com o Pedro','+40','',true)}
<div class="ux5-quiz" style="margin-top:4px"><span class="ux5-qi">${i('star')}</span><div class="col grow"><b class="ln" style="color:#992132">Mestre da história</b><span class="pa">Quiz do Inter · 5 perguntas · +40</span></div></div>
${BTN('Responder o quiz','bolt','width:100%;margin-top:2px')}</div>`)}${HI(1)}</div>`;

/* P08 · Bolão (gratuito) */
HF.P08=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Grátis</span>`)}
${TT('Bolão','colorado','top:122px')}
<div class="ux5-game" style="top:222px"><div class="row sp">${TAG('Rodada 38','w2')}<span class="pa" style="font-weight:700;color:#4D0F1A">Dom · 06/12 · 16h</span></div>
<div class="ux5-mt"><div class="row"><b>Minuano</b>${MIN(40)}</div><span class="ux5-x">x</span><div class="row">${CREST(40)}<b>Inter</b></div></div>
<span class="pa tc" style="margin-top:-2px">Fora de casa · palpite fecha sáb, 23h</span>
${BTN('Palpitar','vote','width:100%;height:52px')}</div>
${SHEET(462,`<div class="col" style="padding:32px 20px 0;gap:10px">
${UX5_HD('Ranking da temporada')}
${CROW(['Amigos','Santa Rosa','Geral'],'Amigos','','ux5-chips')}
<div class="col" style="gap:2px">${UX5_RK(1,'av_carlos.jpg','Carlos Costa','Teu pai',24)}${UX5_RK(2,'av_mariana.jpg','Tu','Mariana',21,true)}${UX5_RK(3,'av_pedro.jpg','Pedro Costa','Teu filho',19)}</div>
<div class="hint ux5-hint">${i('shield','s')}<span>Bolão grátis. Vale selo e lugar no ranking, sem prêmio em dinheiro.</span></div></div>`)}${HI(1)}</div>`;

/* ---- ui.js ---- */
/* ---- UI · Leilões (P05, P06, P07) · prefixo UI5_ ---- */
/* contagem regressiva em caixinhas (mesma peça da tela 03), v = '' (rosa sobre branco) ou 'w' (branca sobre vermelho) */
const UI5_CD=(v='')=>`<div class="ui5-cd ${v}" aria-label="Termina em 1 dia, 2 horas e 14 minutos">${[['01','dia'],['02','h'],['14','min']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
/* lote na grade: foto, nome, apoio, lance atual e tempo */
const UI5_LOT=(f,alt,t,s,lance,tempo,tag='')=>`<div class="pc ui5-lot"><div class="ui5-lph">${IMG(f,'',alt)}${tag}</div>
<b class="ln ui5-lt">${t}</b><span class="pa ui5-ls">${s}</span>
<div class="row sp ui5-lb"><b class="ui5-lv">${lance}</b><span class="ui5-tm">${i('clock','s')}${tempo}</span></div></div>`;
/* P05 · Leilões */
HF.P05=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Sócio dá lance 24 h antes</span>`)}
${TT('Leilões','oficiais','top:122px')}${R.star('right:34px;top:136px',26)}${R.burst('right:84px;top:160px',40)}
${CATR(['Todos','Camisas','Bolas','Experiências'],'Todos','top:222px')}
${SHEET(292,`<div class="col" style="padding:32px 20px 0;gap:12px">
<div class="row sp"><h3 class="tw" style="font-size:20px">Termina antes</h3><span class="pa">Itens usados em jogo</span></div>
<div class="pc ui5-hero"><div class="ui5-hph">${IMG('autografada.jpg','','Camisa I usada no jogo e autografada pelo elenco')}</div>
<div class="col grow" style="gap:4px;padding:4px 0"><span class="ui5-end">${i('clock','s')}Termina em 1d 02h</span>
<b class="ln" style="font-size:17px;margin-top:4px">Camisa do gol</b><span class="pa">Usada em 29/11 e autografada pelo elenco</span>
<span class="pa" style="margin-top:auto">Lance atual · 12 lances</span><b class="price" style="font-size:26px">R$ 1.600</b></div></div>
<h3 class="tw" style="font-size:20px;margin-top:6px">Outros leilões</h3>
<div class="g2" style="gap:12px">
${UI5_LOT('bola.jpg','Bola do jogo autografada, com certificado','Bola do jogo','Autografada, com certificado','R$ 980','3d 05h')}
${UI5_LOT('tunel.jpg','Time saindo do túnel do Beira-Rio','Entrar com o time','Saída do túnel no próximo jogo','R$ 2.300','5d 10h',`<span class="ui5-soc">${i('star','s')}Só sócio até 1/12</span>`)}
</div></div>`)}${HI(1)}</div>`;

/* P06 · Leilão (lance) */
HF.P06=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back')+`<span class="tag wh"><i></i>Leilão oficial</span>`,`<div class="row" style="gap:10px">${RB('share','',1)}${RB('heart','',1)}</div>`)}
<div class="ui5-pola" style="top:126px">${IMG('autografada.jpg','','Camisa I usada no jogo de 29/11, autografada pelo elenco')}<span>${i('ball','s')}Usada no jogo de 29/11</span></div>
${R.burst('left:22px;top:150px',-20)}${R.star('right:36px;top:146px',28)}${R.arc('right:16px;top:300px',40)}${R.ast('left:30px;top:300px')}
${SHEET(388,`<div class="col" style="padding:30px 22px 0;gap:12px">
<div class="row sp" style="align-items:flex-end"><div class="col"><h3 class="tw" style="font-size:22px">Camisa do gol</h3><span class="pa">Camisa I 2026 · autografada pelo elenco</span></div><span class="pa" style="text-align:right">12 lances</span></div>
<div class="ui5-bid"><div class="col"><span class="pa">Lance atual</span><b class="price" style="font-size:28px">R$ 1.600</b><span class="pa" style="font-size:11.5px">Sobe de R$ 50 em R$ 50</span></div>
<div class="col" style="align-items:flex-end;gap:6px"><span class="pa">Termina em</span>${UI5_CD()}</div></div>
<div class="row" style="gap:8px" role="radiogroup" aria-label="Valor do teu lance">${['R$ 1.650','R$ 1.700','R$ 1.800'].map((t,k)=>`<span class="chip ui5-bc ${k?'':'on'}" role="radio" aria-checked="${k?'false':'true'}">${t}</span>`).join('')}</div>
<div class="hint ui5-hint">${i('clock','s')}<span>Lance nos 2 minutos finais estende o tempo. Quem vence paga em até 48 h.</span></div>
${BTN('Dar lance R$ 1.650','hammer','width:100%')}
<span class="lnk ui5-cert">${i('safe','s')}<span>Certificado público de autenticidade</span></span></div>`)}${HI(1)}</div>`;

/* P07 · Certificado de autenticidade (página pública) */
HF.P07=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back')+`<span class="tag wh"><i></i>Página pública</span>`,RB('share'))}
<div class="row" style="position:absolute;left:20px;right:20px;top:128px;gap:14px;color:#fff">${OKC(60)}<div class="col" style="gap:2px"><b style="font:800 28px/1.05 Montserrat;letter-spacing:-.03em">Item autêntico</b><b style="font:700 15px Montserrat">Certificado nº 0612</b></div></div>
${R.burst('right:16px;top:132px',30)}${R.star('right:40px;top:180px',20)}
${SHEET(222,`<div class="col" style="padding:32px 22px 0;gap:14px">
<div class="row" style="gap:14px"><span class="ui5-ith">${IMG('autografada.jpg','','Camisa I usada no jogo de 29/11, autografada pelo elenco')}</span><div class="col grow" style="gap:4px"><b class="ln" style="font-size:17px">Camisa do gol</b><span class="pa">Camisa I 2026, usada em campo e autografada pelo elenco</span></div></div>
<div class="ui5-kv">${[['Jogo','Inter x Minuano'],['Data','Dom, 29/11/2026'],['Atleta','Camisa 9 · titular'],['Momento','Gol da vitória'],['Autógrafos','23 atletas'],['Emitido por','SC Internacional']].map(([a,b],k)=>`<div class="${k%2?'r':''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="ui5-path" aria-label="Caminho do item">${[['Usada em campo','29/11'],['Conferida pelo clube','30/11'],['Em leilão no Inter+','até 1/12']].map(([a,b],k)=>`<div class="${k<2?'ok':'on'}"><i>${k<2?i('check'):''}</i><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<div class="ui5-seal">${QR(56,'#4D0F1A','#fff')}<p>Qualquer pessoa confere: é só apontar a câmera pro lacre da camisa ou digitar o código 0612.</p></div>
${BTN('Ver o leilão','hammer','width:100%')}</div>`)}${HI(1)}</div>`;


/* ---- writer.js ---- */
/* ===== UX Writer · Rodada 5 · Prefeito colorado (prefixo WR5_) ===== */
const WR5_P={crown:'M4 19h16 M4 19L3 8l5 4 4-7 4 7 5-4-1 11',mural:'M4 5h16v11H4z M8 20h8 M12 16v4 M8 9h8 M8 12h5',minus:'M5 12h14',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 7.5v.5'};
const WR5_I=(n,c='')=>WR5_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${WR5_P[n]}"/></svg>`:i(n,c);
const WR5_INI=(t,s=40,v='')=>`<span class="wr5-ini ${v}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.36)}px" aria-hidden="true">${t}</span>`;
const WR5_TAGS=`<span class="tag wh"><i></i>Título simbólico</span>`;
/* linha de cidade: [chave, iniciais|'', cidade, quem, valor, legenda, protegida?] */
const WR5_CITY=([k,ini,c,who,v,s,lk])=>`<div class="wr5-city" data-k="${k}">${ini?WR5_INI(ini,40):`<span class="wr5-ini e" style="width:40px;height:40px">${WR5_I('crown','s')}</span>`}<div class="col grow" style="gap:2px"><b class="ln">${c}</b><span class="pa">${who}</span></div><div class="wr5-rt"><b class="wr5-v ${lk?'lk':''}">${lk?i('lock','s'):''}${v}</b><span class="wr5-s">${s}</span></div><span class="chv">${i('chev','s')}</span></div>`;
const WR5_MINE=(btn)=>`<div class="wr5-mine" data-k="sr"><div class="row" style="gap:12px">${WR5_INI('RT',46,'w')}<div class="col grow" style="gap:2px"><b class="ln" style="font-size:17px">Santa Rosa</b><span class="pa">Prefeito Rogério T. · R$ 200</span></div><span class="wr5-st free"><i></i>Livre</span></div>
<div class="row sp" style="gap:14px"><div class="col" style="flex:none"><span class="pa">Pra assumir</span><b class="price" style="font-size:26px">R$ 220</b></div>${btn}</div></div>`;

/* P09 · Prefeito da cidade · Rodada 5 (versão B aprovada): explica antes de listar */
HF.P09=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),WR5_TAGS)}
${TT('Prefeito','colorado','top:122px')}${R.star('right:40px;top:132px',28)}${R.burst('right:92px;top:150px',-20)}
<div class="wr5-howt" style="top:222px">Como funciona<span>Não é cargo de verdade</span></div>
<div class="wr5-how" style="top:250px">${[['Oferece mais que o prefeito atual'],['Teu nome vai pro mural'],['24 h sem ninguém te tirar']].map(([t],k)=>`<div><span class="n">${k+1}</span><b>${t}</b></div>`).join('')}</div>
${SHEET(370,`<div class="col" style="padding:30px 22px 0;gap:12px">
<h3 class="tw" style="font-size:18px">Tua cidade</h3>
${WR5_MINE(BTN('Ver Santa Rosa','','flex:1;height:52px'))}
<div class="row sp" style="margin-top:6px"><h3 class="tw" style="font-size:18px">Outras cidades</h3><span class="lnk" style="font-size:13px;display:inline-flex;align-items:center;gap:6px">${i('search','s')}Buscar</span></div>
<div class="col">${[['poa','BM','Porto Alegre','Prefeita: Bia M.','12 h','protegida',1],['cx','DK','Caxias do Sul','Prefeito: Davi K.','R$ 165','pra assumir',0],['pel','','Pelotas','Ninguém assumiu ainda','R$ 140','pra estrear',0]].map(WR5_CITY).join('')}</div>
</div>`)}${HI(1)}</div>`;

/* P10 · Assumir a prefeitura · Rodada 5 (versão B aprovada): prévia do mural primeiro */
HF.P10=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">Prévia do teu mural</span>`)}
<div class="wr5-post" style="top:118px">
<span class="wr5-lbl">${WR5_I('mural','s')}Mural de Santa Rosa</span>
<div class="row" style="gap:14px">${AV('av_mariana.jpg',58,'border:4px solid #FCE3E3')}<div class="col" style="gap:3px"><span class="wr5-k">Prefeita colorada</span><b class="wr5-n">Mariana C.</b><span class="pa">Sócia Vermelha desde 2009</span></div></div>
<p class="wr5-q">“Vermelha desde 2009!”</p>
<div class="wr5-prot">${i('lock','s')}Protegida até amanhã, 19h42</div></div>
${R.star('right:14px;top:104px',26)}${R.ast('right:22px;top:318px')}
<span class="wr5-frl" style="top:342px">Escolhe a frase</span>
<div class="wr5-fr" style="top:368px">${['Vermelha desde 2009!','Daqui pro Beira-Rio!','É tudo Inter, tchê!'].map((t,k)=>`<span class="chip ${k?'onr':'onw'}">${k?'':i('check','s')}${t}</span>`).join('')}</div>
${SHEET(424,`<div class="col" style="padding:28px 22px 0;gap:12px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Quanto tu paga?</h3><span class="pa">Atual: R$ 200</span></div>
<div class="wr5-vals">${[['R$ 220','mínimo','R$ 242',1],['R$ 250','','R$ 275',0],['R$ 300','','R$ 330',0]].map(([v,s,n,on])=>`<div class="opt wr5-val ${on?'on':''}"><div class="row sp" style="width:100%"><span>${s||'&nbsp;'}</span><span class="radio ${on?'':'off'}"></span></div><b>${v}</b><em>Pra te tirar:<br><b>${n}</b></em></div>`).join('')}</div>
<div class="wr5-deal"><div class="y"><h4>Tu leva</h4><p>${i('check')}Nome e frase no mural</p><p>${i('check')}24 h sem ninguém te tirar</p></div><div class="n"><h4>Não vem junto</h4><p>${i('x')}Cargo de verdade</p><p>${i('x')}Dinheiro de volta se outro assumir</p></div></div>
${BTN('Assumir por R$ 220','','width:100%')}
<p class="pa tc" style="margin-top:-4px">Na próxima tela, tu paga com Pix copia e cola.</p>
</div>`)}${HI(1)}</div>`;


/* ---- dev.js ---- */
/* ===== Dev · Rodada 5 · Indique e parceiros (P11, P12) ===== */
/* ícones próprios (lineares, traço 2, mesmo estilo dos outros) */
const DEV5_P={
 sim:'M7 3h7l4 4v14H7z M10 11h5v6h-5z M12.5 11v6',
 plane:'M3 13.5l18-7-5.5 14-3.5-6z M12 14.5l4.5-4.5',
 link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
 send:'M4 12l16-8-5 16-3-6z M12 14l8-10',
 coins:'M9 5c3.3 0 6 1.1 6 2.5S12.3 10 9 10 3 8.9 3 7.5 5.7 5 9 5z M3 7.5v4C3 12.9 5.7 14 9 14s6-1.1 6-2.5v-4 M9 14v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4c0-1.4-2.7-2.5-6-2.5'
};
const DEV5_I=(n,c='')=>DEV5_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${DEV5_P[n]}"/></svg>`:i(n,c);
/* iniciais de quem foi indicado (não temos foto dessas pessoas) */
const DEV5_INI=(t,on)=>`<span class="dev5-ini ${on?'on':''}" aria-hidden="true">${t}</span>`;
/* QR do convite no jeito do ingresso aberto (J08) */
const DEV5_QR=(top,s=200)=>`<div class="ux-qrc" style="top:${top}px;width:${s+40}px;margin-left:-${(s+40)/2}px" role="img" aria-label="QR do teu convite, código MARIANA10"><div class="rel" style="width:${s}px;height:${s}px">${QR(s,'#4D0F1A','#fff')}<span class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;padding:5px;border-radius:12px">${CREST(40)}</span></div></div>`;
/* oferta de parceiro fictício: ícone no lugar da marca */
const DEV5_OF=(ic,bg,n,o,p)=>`<div class="pcard dev5-of" role="link" aria-label="${n}: ${o}, ${p}"><div class="dev5-ofb" style="background:${bg}"><span class="dev5-ofi">${DEV5_I(ic)}</span></div><b class="ln dev5-ofn">${n}</b><span class="pa dev5-ofo">${o}</span><b class="dev5-ofp">${p}</b></div>`;

/* P11 · Indique e ganhe */
HF.P11=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'))}
${TT('Indique','e ganhe','top:118px')}${R.star('right:34px;top:126px',30)}${R.burst('left:28px;top:300px',-30)}
${DEV5_QR(214,196)}
<div class="ux-qrtab" style="top:450px;width:200px;margin-left:-100px">${DEV5_I('link')}<span>Código <b>MARIANA10</b></span></div>
<div class="row jc" style="position:absolute;left:0;right:0;top:506px"><span class="ux-pillw">${i('gift')}R$ 8 por mês por amigo sócio</span></div>
${SHEET(560,`<div class="col" style="padding:30px 22px 0;gap:14px">
<div class="row" style="gap:10px">${BTN('Copiar link','copy','flex:1.15')}${BTN2('Compartilhar','flex:1')}</div>
<div class="col"><div class="row sp"><h3 class="tw" style="font-size:18px">Teus indicados</h3><span class="pa">1 sócio · 1 a caminho</span></div>
<div class="dev5-ind dev5-on">${DEV5_INI('RS',1)}<div class="col grow"><b class="ln" style="font-size:14px">Rafael Souza</b><span class="pa">Sócio · faltam 11 meses</span></div><b class="ln" style="font-size:14px;color:#992132">+R$ 8/mês</b></div>
<div class="dev5-ind">${DEV5_INI('JM')}<div class="col grow"><b class="ln" style="font-size:14px">Júlia Martins</b><span class="pa">Fez o cadastro, falta virar sócia</span></div><span class="lnk dev5-lnk">Lembrar</span></div></div>
</div>`)}${HI(1)}</div>`;

/* P12 · Parceiros */
HF.P12=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh dev5-pts"><i></i>1.300 pts</span>`)}
${TT('Ofertas','pra colorados','top:118px')}
${CATR(['Tudo','Chip','Seguro','Cartão','Viagem'],'Tudo','top:216px')}
${SHEET(282,`<div class="col" style="padding:30px 20px 0;gap:12px">
<p class="pa" style="font-size:13px;margin:0 2px">Contratou pelo app, ganhou ponto. E uma parte fica com o Inter.</p>
<div class="g2" style="gap:12px">
${DEV5_OF('sim','#FCE3E3','Conecta Sul','Chip com 20 GB por R$&nbsp;39,90','+300 pts')}
${DEV5_OF('shield','#FFF7F4','Seguro Pampa','Seguro do carro com cotação na hora','+500 pts')}
${DEV5_OF('card','#EEDCDC','Cartão Raiz','Sem anuidade no primeiro ano','2 pts por real')}
${DEV5_OF('plane','#EDEDED','Rota Gaúcha','Pacotes pros jogos fora de casa','+200 pts')}
</div>
<div class="dev5-ban">${DEV5_INI(i('users'),1)}<div class="col grow"><b class="ln" style="font-size:14px">Indica um amigo</b><span class="pa">R$ 8 por mês se ele virar sócio</span></div><span class="chv">${i('chev','s')}</span></div>
</div>`)}${HI(1)}</div>`;

/* ---- motion.js ---- */
/* ---- Motion · Rodada 5 · Escolinha e tour (F06, A02) · prefixo MO5_ ----
   Nada animado nesta entrega. Como cada tela entraria está na motion.decision.json. */

/* chips de assunto sobre o vermelho (como HF.D07): o ativo em branco */
const MO5_CH=(arr,on)=>`<div class="mo5-chips">${arr.map(t=>`<span class="chip mo5-ch ${t===on?'onw':'onr'}">${t}</span>`).join('')}</div>`;
/* barra fixa na base da folha: resumo à esquerda, ação principal à direita */
const MO5_BAR=(l,b)=>`<div class="mo5-bar"><div class="col" style="flex:none;gap:1px">${l}</div>${b}</div>`;
/* quantidade: − n + (alvos de 44 pt) */
const MO5_MIN=`<svg class="i s" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>`;
const MO5_QTY=(n,nome)=>`<div class="mo5-qty" role="group" aria-label="${nome}: ${n}"><span class="${n?'':'off'}" aria-label="Tirar um">${MO5_MIN}</span><b>${n}</b><span aria-label="Pôr mais um">${i('plus','s')}</span></div>`;
/* bloco de data (dia + mês), como na lista de jogos */
const MO5_DT=(d,m)=>`<div class="mo5-dt"><b>${d}</b><span>${m}</span></div>`;

/* F06 · Escolinhas */
HF.F06=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Sub-9 · Santa Rosa</span>`)}
${TT('Escolinha','do Pedro','top:122px')}${AV('av_pedro.jpg',76,'position:absolute;right:22px;top:124px;border:4px solid #fff')}${R.star('right:100px;top:118px',22)}
${MO5_CH(['Aulas','Frequência','Avaliação','Fotos'],'Aulas')}
${SHEET(292,`<div class="col" style="padding:32px 22px 0;gap:12px">
<div class="rcard mo5-turma"><span class="oic">${i('ball')}</span><div class="col grow"><b class="ln" style="font-size:14.5px">Sub-9 · terças e quintas, 18h</b><span class="pa">Prof. Leandro · Campo 2 da unidade</span></div></div>
<div class="g3 mo5-st">
<div class="mo5-sti">${i('check','s')}<b>11 de 12</b><span>aulas em novembro</span></div>
<div class="mo5-sti">${i('star','s')}<b>8,5</b><span>nota do prof. em 20/11</span></div>
<div class="mo5-sti">${i('img','s')}<b>12</b><span>fotos novas da turma</span></div>
</div>
<div class="row sp" style="margin-top:6px"><h3 class="tw" style="font-size:18px">Próximas aulas</h3><span class="pa">Leva caneleira e água</span></div>
<div class="mo5-al">${MO5_DT('01','DEZ')}<div class="col grow"><b class="ln" style="font-size:14px">Amanhã, terça · 18h</b><span class="pa">Passe e domínio</span></div><span class="mo5-lk">Avisar falta</span></div>
<div class="mo5-al">${MO5_DT('03','DEZ')}<div class="col grow"><b class="ln" style="font-size:14px">Quinta · 18h</b><span class="pa">Jogo-treino com a Sub-10</span></div><span class="chv">${i('chev','s')}</span></div>
</div>
${MO5_BAR(`<span class="pa">Mensalidade</span><b class="ln" style="font-size:14px">vence 10/12</b>`,BTN('Pagar R$ 160 com Pix','pix','flex:1;margin-left:14px'))}`)}${HI(1)}</div>`;

/* A02 · Tour do Beira-Rio */
HF.A02=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),RB('share'))}
${TT('Tour do','Beira-Rio','top:122px')}${R.star('right:40px;top:146px',26)}${R.arc('right:76px;top:172px',-10)}
<div class="mo5-ph1">${IMG('vestiario.jpg','','Vestiário do Beira-Rio com as camisas penduradas')}<span class="tag wh">${i('clock','s')}1h30 · troféus, vestiário e gramado</span></div>
${SHEET(366,`<div class="col" style="padding:32px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Escolhe o dia</h3><span class="pa">Dezembro</span></div>
<div class="g4 mo5-days">${[['Sáb','12','14 vagas','on'],['Dom','13','Dia de jogo','off'],['Seg','14','30 vagas',''],['Ter','15','30 vagas','']].map(([a,b,c,v])=>`<div class="mo5-day ${v}"><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('')}</div>
<div class="row mo5-hrs">${[['10h',''],['14h','on'],['16h','']].map(([t,v])=>`<span class="chip ${v} mo5-hr">${t}</span>`).join('')}</div>
<h3 class="tw" style="font-size:18px;margin-top:6px">Quantos vão</h3>
<div class="mo5-tp"><div class="col grow"><b class="ln" style="font-size:14px">Sócio · meia</b><span class="pa">Tu e o Carlos</span></div><b class="mo5-pr">R$ 25</b>${MO5_QTY(2,'Sócio')}</div>
<div class="mo5-tp"><div class="col grow"><b class="ln" style="font-size:14px">Inteira</b><span class="pa">Quem não é sócio</span></div><b class="mo5-pr">R$ 50</b>${MO5_QTY(0,'Inteira')}</div>
</div>
${MO5_BAR(`<span class="pa">Sáb 12/12 · 14h</span><b class="ln" style="font-size:14px">2 meias</b>`,BTN('Pagar R$ 50 com Pix','pix','flex:1;margin-left:14px'))}`)}${HI(1)}</div>`;

})();


/* ===== Inter+ · tela pronta · Onda 4 ===== */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;

/* ---- design.js ---- */
/* ==== Design · Rodada 6 · Inter TV e notícias (N01, N02, N04, N05) · prefixo DS6_ ==== */

/* ícones lineares que faltam no conjunto (mesmo traço de 2 pt) */
const DS6_P={
 head:'M4 15v-3a8 8 0 0 1 16 0v3 M4 15a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2z M20 15a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2z',
 rew:'M3 12a9 9 0 1 0 2.6-6.4 M3 4v5h5',
 vol:'M4 9h4l5-4v14l-5-4H4z M16.5 8.5a5 5 0 0 1 0 7 M19 6a8.5 8.5 0 0 1 0 12',
 moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'
};
const DS6_I=(n,c='')=>DS6_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${DS6_P[n]}"/></svg>`:i(n,c);

/* chips de categoria: sobre o vermelho (mesma peça da Loja e do cardápio) e na folha branca */

/* selo de conteúdo exclusivo de sócio (Mariana é sócia, então abre) */
const DS6_SX=(v='')=>`<span class="ds6-sx ${v}">${i('star')}Sócio</span>`;

/* vídeo da prateleira */
const DS6_VC=(f,t,d,sx=false)=>`<div class="col ds6-vc sh"><div class="ds6-th">${IMG(f,'',t)}${sx?DS6_SX():''}<span class="ds6-dur">${d}</span></div><b class="ds6-vt">${t}</b></div>`;

/* faixa do Rádio Inter+ (tocador pequeno, leva pro N02) */
const DS6_RAD=`<div class="ds6-rad rcard"><span class="oic">${DS6_I('head')}</span><div class="col grow" style="min-width:0"><b class="ln" style="font-size:14px">Rádio Inter+ · Pré-jogo</b><span class="pa">Segue com a tela bloqueada</span></div><span class="ds6-pl" aria-label="Ouvir o Rádio Inter+">${i('play')}</span></div>`;

/* N01 · Inter TV — tela 16 aprovada + chip Rádio, faixa do Rádio Inter+ e vídeo exclusivo de sócio */
HF.N01=()=>S.tv()
 .replace('top:170px;height:210px;border-radius:30px;overflow:hidden">','top:166px;height:194px;border-radius:30px;overflow:hidden" data-k="live">')
 .replace(`<span class="abs" style="left:14px;top:14px">${TAG('Ao vivo','rd')}</span>`,`<span class="abs row" style="left:14px;right:14px;top:14px;justify-content:space-between">${TAG('Ao vivo','rd')}${TAG('3.214 assistindo','wh')}</span>`)
 .replace(/<div class="sheet"[\s\S]*?(?=<nav class="menu")/,SHEET(384,`<div class="col" style="padding:30px 22px 0;gap:14px">
<div class="col"><h3 class="tw" style="font-size:22px">Bastidores: a preparação</h3><span class="pa">Começou às 17h50 · até a entrada em campo</span></div>
${CROW(['Entrevistas','Base','Gols','Rádio','Sócio'],'Entrevistas','margin-right:-22px')}
<div class="ds6-shelf">${DS6_VC('coletiva.jpg','Coletiva pós-treino','18:24')}${DS6_VC('vestiario.jpg','Papo de vestiário','09:12',true)}${DS6_VC('estadio.jpg','A semana no CT','12:40')}</div>
${DS6_RAD}</div>`));

/* N02 · Ao vivo / Rádio — tocador grande. O mesmo lugar serve TV e rádio (chips), e o rádio segue com a tela bloqueada */
HF.N02=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back')+`<div class="col ac" style="color:#fff"><b style="font:800 18px Montserrat">Ao vivo</b><span style="font:600 12.5px Montserrat;opacity:.92">Inter x Minuano · hoje</span></div>`,RB('share'))}
${CATR(['TV ao vivo','Rádio Inter+'],'Rádio Inter+','top:126px')}
<div class="ds6-cover" style="top:190px;width:214px;height:214px;margin-left:-107px">${IMG('estadio.jpg','','Beira-Rio lotado, capa da Jornada Colorada')}<span class="abs" style="left:12px;top:12px">${TAG('Ao vivo','rd','height:28px;padding:0 11px')}</span></div>
${R.burst('left:30px;top:212px',-20)}${R.star('right:42px;top:204px',26)}${R.arc('right:18px;top:350px',30)}
${SHEET(432,`<div class="col" style="padding:32px 22px 0;gap:14px">
<div class="col ac tc"><h3 class="tw" style="font-size:22px">Jornada Colorada · pré-jogo</h3><span class="pa">Narração de Beto Vargas · comentários de Lu Prado</span></div>
<div class="ds6-live"><span class="ds6-ao"><i></i>Ao vivo</span><div class="pbar"><i style="width:100%"></i></div><span class="pa" style="flex:none">desde 17h</span></div>
<div class="row" style="justify-content:space-evenly;align-items:flex-start;margin-top:2px">
<span class="ds6-ctl"><span class="ds6-rb">${DS6_I('rew')}</span>Voltar 30 s</span>
<span class="ds6-ctl"><span class="ds6-pl lg" aria-label="Pausar">${i('pause')}</span></span>
<span class="ds6-ctl"><span class="ds6-rb">${DS6_I('moon')}</span>Desligar em…</span></div>
<div class="col" style="margin-top:2px">${TOG('Tocar com a tela bloqueada','A rádio continua tocando com a tela bloqueada',true)}${TOG('Avisar no gol','Mesmo com o som baixo',true)}</div>
</div>`)}${HI(1)}</div>`;

/* N04 · Notícias — destaque "primeiro no app", categorias em chips sobre o vermelho e exclusivas de sócio */
HF.N04=()=>`<div class="scr">${BLOBS(1)}${SB()}${TT('Notícias','primeiro aqui','top:64px')}${RB('search','position:absolute;right:20px;top:72px')}
${CATR(['Tudo','Masculino','Gurias','Sócio','Base'],'Tudo','top:166px')}
${SHEET(230,`<div class="col" style="padding:28px 22px 0;gap:10px">
<div class="col sh ds6-top" style="gap:8px"><div class="ds6-hero ph-img">${IMG('fachada_noite.jpg','','Fachada do Beira-Rio à noite com o letreiro SC INTERNACIONAL')}<span class="abs" style="left:12px;top:12px">${TAG('Primeiro no app','wh')}</span></div>
<p class="ds6-hl">Treino aberto no Beira-Rio no sábado</p><span class="pa" style="margin-top:-4px">Redação Inter+ · há 2 min</span></div>
<div class="col" style="margin-top:4px">${[
 ['vestiario.jpg','','Escalação sai às 17h30: acompanha aqui antes de todo mundo','Masculino · há 40 min','first'],
 ['','ball','Gurias jogam a semifinal do Gauchão em casa','Gurias · há 1 h',''],
 ['coletiva.jpg','','O técnico explica o plano pro jogo de domingo','Sócio · há 3 h','sx']
].map(([f,ic,t,m,b])=>`<div class="rw ds6-rw"><span class="ds6-tn">${f?IMG(f,'',''):i(ic)}</span><div class="col grow" style="min-width:0"><b class="ds6-rt">${t}</b><div class="ds6-meta"><span class="pa">${m}</span>${b==='sx'?DS6_SX('r'):b==='first'?`<span class="ds6-sx r">${i('bolt')}Primeiro</span>`:''}</div></div></div>`).join('')}</div>
</div>`)}${MENU('Inter TV')}${HI()}</div>`;

/* N05 · Notícia — tela 18 aprovada: foto de 200, quando/onde/entrada à mão e uma ação (gerar o ingresso grátis) */
HF.N05=()=>S.noticia()
 .replace('top:128px;height:230px','top:126px;height:200px')
 .replace(/<div class="sheet"[\s\S]*$/,SHEET(350,`<div style="padding:34px 24px 0" class="col gap10"><h3 class="tw" style="font-size:24px">Treino aberto no Beira-Rio no sábado</h3><span class="pa">Redação Inter+ · há 2 min</span>
<p class="pb">O Beira-Rio abre as portas para o treino de sábado, às 10h. A entrada é gratuita e liberada pelo Inter+: é só gerar o ingresso no app e fazer o check-in no portão 7.</p><p class="pb">Quem fizer o check-in ganha 50 pontos, que valem na troca por prêmios.</p>
<div class="ds6-kv"><div><span>Quando</span><b>Sáb · 10h</b></div><div><span>Onde</span><b>Portão 7</b></div><div><span>Entrada</span><b>Grátis</b></div></div>
${BTN('Gerar meu ingresso','ticket','width:100%;margin-top:4px')}</div>`)+HI(1)+'</div>');


/* ---- ux.js ---- */
/* ===== UX · Atendimento e avisos (Rodada 6) ===== */
const UX6_P={clip:'M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4L15 7',
 headset:'M4 15v-3a8 8 0 0 1 16 0v3 M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5z M20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z',
 redo:'M4.5 12a7.5 7.5 0 1 0 2.2-5.3 M4 4v5h5',alert:'M12 9v4 M12 16.5v.2 M10.3 4.3L2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z',
 doc:'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6',x:'M7 7l10 10 M17 7L7 17',ear:'M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0 M10 9a2 2 0 0 1 4 0',
 thumb:'M7 11v9H4v-9z M7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.2 20H7',mid:'M5 12h14',down:'M7 13V4H4v9z M7 13l4 7a2 2 0 0 0 3-2l-1-4h5.5a2 2 0 0 0 2-2.4l-1.3-6A2 2 0 0 0 17.2 4H7'};
const UX6_I=(n,c='')=>UX6_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${UX6_P[n]}"/></svg>`:i(n,c);
const UX6_HD=(t,r='')=>`<div class="ux6-hd"><h3 class="tw">${t}</h3>${r}</div>`;
const UX6_TT=(a,b,st)=>`<div class="tt ux6-tt" style="${st}"><span class="tl">${a}</span><span class="tb">${b}</span></div>`;
/* notificação: ícone, título, texto, hora, nova?, ação curta, chave */
const UX6_NT=(ic,t,s,tm,nw,act,k)=>`<div class="ux6-nt ${nw?'new':''}" data-k="${k}" role="link" tabindex="0"><span class="oic sm">${UX6_I(ic,'s')}</span><div class="col grow" style="min-width:0"><b class="ln">${t}</b><span class="pa">${s}</span>${act?`<span class="ux6-act">${act}</span>`:''}</div><span class="ux6-tm">${nw?'<i aria-label="nova"></i>':''}${tm}</span></div>`;
/* chamado: código, título, situação, tipo de situação */
const UX6_CK=(k,ic,cd,t,st,v)=>`<div class="ux6-ck" data-k="${k}" role="link" tabindex="0"><span class="oic sm">${UX6_I(ic,'s')}</span><div class="col grow" style="min-width:0"><span class="ux6-cd">${cd}</span><b class="ln">${t}</b><span class="ux6-st ${v}"><i></i>${st}</span></div><span class="chv">${i('chev','s')}</span></div>`;

/* I05 · Notificações */
HF.I05=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),RB('gear'))}
${TT('Tuas','notificações','top:122px')}
${CATR(['Todas','Jogos','Ingressos','Loja','Atendimento'],'Todas','top:220px')}
${SHEET(292,`<div class="col" style="padding:30px 22px 0;gap:4px">
${UX6_HD('Hoje',`<span class="lnk">Marcar como lidas</span>`)}
<div class="ux6-nl">
${UX6_NT('ticket','Vendas abrem amanhã, 10h','Minuano x Inter · sáb 06/12 · fora','19:10',1,'','j')}
${UX6_NT('truck','Teu pedido saiu pra entrega','Nº 102.587 · chega até sexta','14:22',1,'','l')}
${UX6_NT('news','Treino aberto no sábado','Beira-Rio, 10h · livre com o app','09:05',0,'','n')}
</div>
${UX6_HD('Esta semana')}
<div class="ux6-nl">
${UX6_NT('chat','A Ouvidoria te respondeu','OUV-2026-0153 · fila no portão 7','ontem',1,`${i('star','s')}Avaliar até 08/12`,'o')}
${UX6_NT('star','+50 pontos do check-in','Inter x Minuano · dom 29/11','dom',0,'','p')}
${UX6_NT('card','Mensalidade de novembro','R$ 79,90 · vence 05/12','seg',0,'','s')}
</div></div>`)}${HI(1)}</div>`;

/* A03 · Atendimento (A: canal primeiro, com plantão de jogo no topo) */
HF.A03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">${i('clock','s')}&nbsp;Seg a sáb, 9h às 21h</span>`)}
${TT('Como a gente','te ajuda?','top:122px')}
<div class="ux6-pl" style="top:222px">
 <div class="row" style="gap:14px"><span class="ux6-pli">${UX6_I('headset')}</span><div class="col grow"><span class="ux6-live"><i></i>ABERTO ATÉ 1 H DEPOIS DO APITO</span><b class="ln" style="font-size:17px">Plantão de jogo</b><span class="pa">Resposta em até 5 minutos</span></div></div>
 ${BTN('Falar com o plantão','chat','width:100%;height:52px')}
</div>
${SHEET(390,`<div class="col" style="padding:30px 22px 0;gap:12px">
${UX6_HD('Outros jeitos de falar')}
<div class="g3" style="gap:8px">${[['doc','Chamado','Até 2 dias úteis','ch'],['ear','Ouvidoria','Se não resolveu','ou'],['phone','Ligar','0800 600 1909','tel']].map(([ic,t,s,k])=>`<div class="ux6-ch" data-k="${k}" role="link" tabindex="0"><span class="ux6-chi">${UX6_I(ic)}</span><b>${t}</b><span>${s}</span></div>`).join('')}</div>
${UX6_HD('Meus chamados',`<span class="lnk">Ver todos</span>`)}
<div class="col">
${UX6_CK('ouv','ear','OUV-2026-0153','Fila no portão 7','Respondida · avalia até 08/12','ok')}
${UX6_CK('ch','doc','CH-48211','Reembolso do estacionamento','Em análise · resposta até sex 04/12','wt')}
</div></div>`)}${HI(1)}</div>`;

/* A04 · Nova manifestação na Ouvidoria (A: tudo numa folha) */
HF.A04=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="stepw">${i('lock','s')}&nbsp;Só a Ouvidoria lê</span>`)}
${TT('Fala com a','Ouvidoria','top:122px')}
${SHEET(222,`<div class="col" style="padding:30px 22px 0;gap:8px">
<span class="ux6-lbl">O que tu quer registrar</span>
<div class="ux6-ty" role="radiogroup" aria-label="Tipo de manifestação">${[['Reclamação',1],['Sugestão',0],['Elogio',0],['Denúncia',0]].map(([t,on])=>`<div class="opt ${on?'on':''}" role="radio" aria-checked="${!!on}"><span class="radio ${on?'':'off'}"></span><b class="ln">${t}</b></div>`).join('')}</div>
<div class="ux6-ta" style="margin-top:6px"><small>Conta o que aconteceu</small><p>No jogo de 22/11 a fila do portão 7 levou 40 minutos. Duas catracas não liam o QR e ninguém avisava a fila.</p><span class="ux6-cnt">118 de 2.000</span></div>
<div class="ux6-att" style="margin-top:4px"><span class="ux6-file">${UX6_I('img')}fila_portao7.jpg<span class="ux6-rm" role="button" aria-label="Tirar anexo">${UX6_I('x','s')}</span></span><span class="ux6-add">${UX6_I('clip')}Anexar</span></div>
<div class="ux6-err" role="alert">${UX6_I('alert')}<span>O vídeo passou de 10 MB e não foi. Manda um trecho menor ou um print da tela.</span></div>
${TOG('Enviar anônimo','Teu nome não vai pra área citada. Tu acompanha pelo protocolo.',false)}
${BTN('Enviar manifestação','arrow','width:100%;margin-top:6px')}
<p class="pa tc">Protocolo OUV na hora · resposta em até 10 dias úteis</p>
</div>`)}${HI(1)}</div>`;

/* A05 · Protocolo da Ouvidoria */
HF.A05=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),RB('share'))}
${UX6_TT('Protocolo','OUV-2026-0153','top:122px')}
<div class="ux6-pc" style="top:214px">
 <div class="row sp" style="gap:10px"><b class="ln" style="font-size:14px">Respondida em 6 dias úteis</b><span class="ux6-st ok" style="margin-top:0"><i></i>No prazo</span></div>
 <div class="ux6-tl" role="img" aria-label="Recebida em 23/11, em análise desde 24/11, respondida em 01/12"><div><b>Recebida</b><span>23/11</span></div><div><b>Em análise</b><span>24/11</span></div><div><b>Respondida</b><span>01/12</span></div></div>
</div>
${SHEET(340,`<div class="col" style="padding:30px 22px 0;gap:12px">
${UX6_HD('A conversa',`<span class="pa">Reclamação · Portão 7</span>`)}
<div class="ux6-chat" role="log">
 <div class="ux6-bub out">No jogo de 22/11, a fila do portão 7 levou 40 minutos.<small>Tu · 23/11</small></div>
 <div class="ux6-bub in">Oi, Mariana. Tu tem razão: dois leitores do portão 7 falharam. Já foram trocados e, no jogo de 13/12, o portão abre com mais duas catracas.<small>Juliana · Ouvidoria · 01/12</small></div>
</div>
<span class="ux6-lbl" style="margin-top:2px">A resposta resolveu?</span>
<div class="ux6-rate" role="radiogroup" aria-label="A resposta resolveu?">${[['thumb','Resolveu',1],['mid','Em parte',0],['down','Não resolveu',0]].map(([ic,t,on])=>`<div class="opt ${on?'on':''}" role="radio" aria-checked="${!!on}">${UX6_I(ic,'s')}<b class="ln">${t}</b></div>`).join('')}</div>
<div class="row" style="gap:10px;margin-top:2px">${BTN2('Reabrir','flex:none;width:118px;height:54px')}${BTN('Avaliar resposta','star','flex:1;height:54px')}</div>
<p class="pa tc">Dá pra reabrir até 08/12 · faltam 6 dias</p>
</div>`)}${HI(1)}</div>`;


/* ---- ui.js ---- */
/* ===== UI · Rodada 6 · Gurias e elenco (N06, N07, N08, N09) · prefixo UI6_ =====
   Não há foto de atleta nem de jogadora: cada pessoa aparece como a camisa dela (silhueta em traço, com o número),
   nome inventado e posição. Fotos só do estádio, do túnel e da fachada. */

/* ícones que faltam no conjunto (mesmo traço de 2 pt, nunca preenchidos) */
const UI6_P={download:'M12 4v11 M7 10l5 5 5-5 M5 20h14',mobile:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M11 18h2',
 monitor:'M3 5h18v11H3z M8 20h8 M12 16v4',bellr:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4'};
const UI6_I=(n,c='')=>UI6_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${UI6_P[n]}"/></svg>`:i(n,c);

/* camisa em traço com o número (no lugar da foto) · v='' rosa sobre branco, 'w' branca sobre vermelho */
const UI6_SHP='M22 9l-9 4-8 10 7 7 5-4v28h30V26l5 4 7-7-8-10-9-4c-1.6 3.6-5.4 6-10 6s-8.4-2.4-10-6z';
const UI6_SH=(n,s=52,v='')=>`<span class="ui6-sh ${v}" style="width:${s}px;height:${s}px" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="${UI6_SHP}"/><text x="32" y="46" text-anchor="middle">${n}</text></svg></span>`;
/* camisa grande, de costas, com nome e número (topo da ficha da atleta) */
const UI6_BIG=(nome,n,st='')=>`<svg class="ui6-big" viewBox="0 0 64 64" style="${st}" role="img" aria-label="Camisa ${n} de ${nome}"><path d="M22 9l-9 4-8 10 7 7 5-4v28h30V26l5 4 7-7-8-10-9-4c-2 1.6-5.6 2.4-10 2.4s-8-.8-10-2.4z"/><text class="nm" x="32" y="24.5" text-anchor="middle">${nome}</text><text class="nb" x="32" y="47" text-anchor="middle">${n}</text></svg>`;

/* botão seguir (redondo, 44 pt): + quando não segue, ✓ quando segue */
const UI6_FW=(on)=>`<span class="ui6-fw ${on?'on':''}" role="button" aria-pressed="${on}" aria-label="${on?'Seguindo':'Seguir'}">${i(on?'check':'plus','s')}</span>`;
/* cartão de atleta: camisa, seguir, nome e posição */
const UI6_PC=([n,nome,pos,on],st='')=>`<div class="ui6-pc" style="${st}"><div class="row sp">${UI6_SH(n,52)}${UI6_FW(on)}</div><b class="ln">${nome}</b><span class="pa">${pos}</span></div>`;
/* título de bloco na folha */
const UI6_HD=(t,r='')=>`<div class="ui6-hd"><h3 class="tw">${t}</h3>${r}</div>`;
/* chips de categoria sobre o vermelho (mesma peça aprovada na Loja e no cardápio: branco = escolhido) */
/* disco com iniciais (torcedor sem foto) */
const UI6_INI=(t,s=30)=>`<span class="ui6-ini" style="width:${s}px;height:${s}px" aria-hidden="true">${t}</span>`;

/* dados fictícios · Gurias Coloradas 2026 (nomes inventados) */
const UI6_GK=[['1','Lívia Schardong','Goleira · 27 anos',0],['12','Paola Ritter','Goleira · 22 anos',0]];
const UI6_DF=[['2','Nanda Kerber','Lateral · 24 anos',0],['4','Raquel Seibel','Zagueira · 26 anos',1],['3','Jé Bortolon','Zagueira · 29 anos',0],['6','Tati Fagundes','Lateral · 21 anos',0]];
const UI6_SHELF=[['10','Manu Ramires','Meia',0],['9','Tuca Pilau','Atacante',1],['1','Lívia Schardong','Goleira',0]];
const UI6_STACK=`<span class="ui6-stk">${AV('av_carlos.jpg',30,'border:2px solid #fff')}${UI6_INI('JL')}${UI6_INI('RS')}</span>`;

/* N06 · Gurias Coloradas — A: o próximo jogo em cima, apoio e elenco na folha */
HF.N06=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Futebol feminino</span>`)}
${TT('Gurias','Coloradas','top:122px')}${R.star('right:34px;top:140px',26)}${R.burst('right:76px;top:168px',30)}
<div class="card wcard ui6-game" style="position:absolute;left:20px;right:20px;top:222px">
<div class="row sp">${TAG('Gauchão Feminino')}<span class="pa">Semifinal · ida</span></div>
<div class="row" style="gap:14px;margin-top:14px">${CREST(44)}<span class="vsb" style="font-size:15px">x</span>${MIN(44)}<div class="col" style="margin-left:4px;gap:2px"><b class="dp">Sáb · 05/12 · 16h</b><span class="pa">Beira-Rio</span></div></div>
<div class="row sp" style="margin-top:16px;gap:14px"><div class="col" style="flex:none"><span class="pa" style="font-size:11px">inteira</span><b class="price" style="font-size:26px">R$ 20</b><span class="pa" style="font-size:11px">sócio entra grátis</span></div>${BTN('Ingressos','ticket','flex:1;height:52px')}</div></div>
${SHEET(450,`<div class="col" style="padding:32px 20px 0;gap:14px">
<div class="ui6-camp"><div class="row" style="gap:12px"><span class="oic">${i('heart')}</span><div class="col grow"><b class="ln">Sócio apoia as Gurias</b><span class="pa">Contribuição avulsa pro futebol feminino</span></div></div>
<div class="row sp" style="gap:10px;margin-top:12px"><div class="row" style="gap:8px;min-width:0">${UI6_STACK}<span class="ui6-cnt"><b>1.842</b> já apoiaram<br>faltam 158 pra meta</span></div>${WB('Apoiar','','height:44px;padding:0 18px;font-size:14px')}</div></div>
${UI6_HD('Elenco',`<span class="lnk ui6-more">Ver elenco${i('chev','s')}</span>`)}
<div class="ui6-shelf">${UI6_SHELF.map(p=>UI6_PC(p,'width:142px')).join('')}</div></div>`)}${HI(1)}</div>`;

/* N07 · Elenco — A: grade por posição, camisa com número e seguir em cada cartão */
HF.N07=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),RB('search'))}
${TT('Elenco','2026','top:122px')}${R.star('right:40px;top:140px',24)}${R.burst('right:92px;top:150px',30)}
${CATR(['Masculino','Gurias','Base'],'Gurias','top:220px')}
${SHEET(290,`<div class="col" style="padding:30px 20px 0;gap:10px">
${UI6_HD('Goleiras',`<span class="pa">2 atletas</span>`)}
<div class="g2" style="gap:10px">${UI6_GK.map(p=>UI6_PC(p)).join('')}</div>
<div style="height:4px"></div>
${UI6_HD('Defesa',`<span class="pa">6 atletas</span>`)}
<div class="g2" style="gap:10px">${UI6_DF.map(p=>UI6_PC(p)).join('')}</div></div>`)}${HI(1)}</div>`;

/* N08 · Atleta — camisa de costas no lugar da foto, números da temporada, ficha e seguir */
HF.N08=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<div class="row" style="gap:10px"><span class="tag wh"><i></i>Gurias · camisa 10</span>${RB('share','',1)}</div>`)}
${UI6_BIG('RAMIRES','10','position:absolute;left:50%;top:104px;width:236px;height:236px;margin-left:-118px')}
${R.burst('left:30px;top:150px',-20)}${R.star('right:40px;top:130px',28)}${R.ast('right:34px;top:282px')}
${SHEET(366,`<div class="col" style="padding:30px 22px 0;gap:14px">
<div class="row sp" style="align-items:flex-end;gap:10px"><div class="col"><h3 class="tw" style="font-size:26px">Manu Ramires</h3><span class="pa">Meia · 25 anos · Ijuí, RS</span></div><div class="col" style="align-items:flex-end;flex:none"><b class="ln" style="color:#992132">4.210</b><span class="pa">seguem</span></div></div>
<div class="ui6-st" aria-label="Temporada 2026">${[['28','jogos'],['9','gols'],['4','assist.']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<div class="ui6-kv">${[['Posição','Meia'],['Pé','Esquerdo'],['Altura','1,64 m'],['Nascimento','14/03/2001'],['No Inter desde','2022'],['Próximo jogo','Sáb 05/12']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="hint ui6-hint">${UI6_I('bellr','s')}<span>Seguindo, tu recebe aviso de gol, escalação e entrevista dela.</span></div>
${BTN('Seguir a Manu','plus','width:100%')}</div>`)}${HI(1)}</div>`;

/* N09 · Papéis de parede — exclusivos de sócio, celular e computador, prévia com o relógio da tela de bloqueio */
const UI6_WPS=[
 ['img','aerea_v.jpg','Pôr do sol no Gigante','Beira-Rio visto de cima no pôr do sol',0],
 ['img','tunel.jpg','Saída do túnel','Time saindo do túnel do Beira-Rio',1],
 ['g1','','Rabisco colorado','',0],
 ['img','fachada_noite.jpg','Gigante à noite','Fachada do Beira-Rio à noite',0],
 ['g2','','Desde 1909','',0],
 ['img','estadio.jpg','Bandeirão','Beira-Rio lotado com o bandeirão',0]];
const UI6_WP=([t,f,nome,alt,on])=>`<div class="ui6-wp ${on?'on':''}" role="radio" aria-checked="${!!on}" aria-label="${nome}">
${t==='img'?IMG(f,'',alt):t==='g1'?`<div class="ui6-g1"><i></i><i></i><span>INTER</span>${R.star('right:12px;top:66px',20)}${R.burst('left:6px;top:96px',-20)}</div>`:`<div class="ui6-g2"><b>19</b><b>09</b>${R.star('right:14px;bottom:46px',18)}</div>`}
<span class="ui6-clk">19:42</span><span class="ui6-wn">${nome}</span>${on?`<span class="chk on">${i('check','s')}</span>`:''}</div>`;
HF.N09=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Exclusivo de sócio</span>`)}
${TT('Papéis','de parede','top:122px')}${R.star('right:40px;top:132px',26)}
${CATR(['Celular','Computador'],'Celular','top:220px')}
${SHEET(288,`<div class="col" style="padding:30px 20px 0;gap:12px">
${UI6_HD('Novos de dezembro',`<span class="pa">6 papéis</span>`)}
<div class="g3 ui6-wpg" role="radiogroup" aria-label="Papéis de parede">${UI6_WPS.map(UI6_WP).join('')}</div>
<div class="btn" style="width:100%;margin-top:2px">${UI6_I('download')}<span>Baixar pro celular</span></div></div>`)}${HI(1)}</div>`;


/* ---- writer.js ---- */
/* ===== UX Writer · Rodada 6 · Clube e eleições (A01, S08, N03) · prefixo WR6_ ===== */

/* ícones próprios (lineares, traço 2, mesmo estilo dos outros) */
const WR6_P={
 doc:'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6',
 help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.3-1.2.9-1.2 1.6v.4 M12 16.8v.4',
 down:'M12 4v11 M7 10l5 5 5-5 M5 20h14',
 book:'M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5z M5 20.5A2.5 2.5 0 0 0 7.5 23H19 M9 8h6'
};
const WR6_I=(n,c='')=>WR6_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${WR6_P[n]}"/></svg>`:i(n,c);

/* categorias em chips sobre o vermelho (mesmo jeito aprovado na Loja e no cardápio) */

/* benefício: o que é + onde usar */
const WR6_BEN=(k,ic,t,s)=>`<div class="lr wr6-ben" data-k="${k}"><span class="wr6-bi">${WR6_I(ic)}</span><div class="col grow" style="gap:2px"><b class="ln" style="font-size:14.5px">${t}</b><span class="pa">${s}</span></div><span class="chv">${i('chev','s')}</span></div>`;

/* documento pra baixar */
const WR6_DOC=(k,t,s)=>`<div class="wr6-doc" data-k="${k}" role="link" aria-label="${t}, ${s}, baixar"><span class="wr6-di">${WR6_I('doc')}</span><div class="col grow" style="gap:2px;min-width:0"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s}</span></div></div>`;

/* calendário em passos com nome (sem porcentagem): ok = feito, on = o próximo, '' = ainda não */
const WR6_STEPS=(arr)=>`<div class="wr6-tl" role="list">${arr.map(([t,s,st,due])=>`<div class="wr6-ts ${st}" role="listitem"><i>${st==='ok'?i('check'):''}</i><div class="col grow" style="gap:2px"><b>${t}${due?`<em class="wr6-due">${due}</em>`:''}</b><span>${s}</span></div></div>`).join('')}</div>`;

/* notificação da tela de bloqueio */
const WR6_NT=(k,hora,t,s,extra='')=>`<div class="wr6-nt" data-k="${k}" role="link"><div class="row" style="gap:8px"><span class="wr6-app">${CREST(20)}</span><b class="wr6-nh">Inter+ · ${hora}</b></div><b class="ln wr6-ntt">${t}</b>${extra}<span class="wr6-nb">${s}</span></div>`;
const WR6_LOCK=(dia,corpo)=>S.notif()
 .replace('quarta-feira, 9 de dezembro',dia)
 .replace(/<div class="notif"[\s\S]*?(?=<div class="row sp" style="position:absolute;left:44px)/,corpo);

/* A01 · Clube — Rodada 6 (A aprovada com ajuste): categorias em chips, cada benefício diz onde usar, e o campo de busca que veio da B */
HF.A01=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),TAG('Sócia Vermelha','wh'))}
${TT('Teu clube,','por dentro','top:122px')}${R.star('right:34px;top:140px',26)}
<div class="row wr6-sr" style="top:220px" role="search"><div class="srch">${i('search','s')}<span>Estatuto, voto, tour, sócio…</span></div></div>
${CATR(['Benefícios','Documentos','Dúvidas'],'Benefícios','top:288px')}
${SHEET(352,`<div class="col" style="padding:32px 22px 0;gap:10px">
<div class="row sp" style="align-items:flex-end"><h3 class="tw" style="font-size:18px">O que tu tem e onde usa</h3><span class="pa">Plano Vermelho</span></div>
<div class="col">
${WR6_BEN('ing','ticket','Prioridade no ingresso','Tu compra 48 h antes do público')}
${WR6_BEN('loja','tag','15% na loja','O desconto já aparece no preço')}
${WR6_BEN('tour','mapi','Tour do Beira-Rio a R$ 25','Metade do preço da inteira')}
${WR6_BEN('voto','vote','Voto nas eleições','Liberado: tu é sócia desde 2009')}
${WR6_BEN('tv','tv','Inter TV completa','Bastidores e entrevistas só pra sócio')}
</div>
<div class="hint wr6-hint">${i('chat','s')}<span>Benefício não funcionou? <b>Fala com a gente</b></span></div>
</div>`)}${HI(1)}</div>`;

/* S08 · Eleições — Rodada 6 (ajuste do Mestre): arrumação da B (contagem grande, cartão de quem vota, chapas lado a lado)
   com o calendário da A dentro do cartão */
HF.S08=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),TAG('Eleições 2026','wh'))}
${TT('Faltam','10 dias','top:114px')}<span class="wr6-sub" style="top:200px">pra votação, no sábado 12/12</span>${R.burst('right:26px;top:118px',20)}
<div class="wr6-vc" style="top:232px"><div class="row" style="gap:12px">${OKC(40)}<div class="col grow" style="gap:2px"><b class="ln" style="font-size:16px">Tu tá apta a votar</b><span class="pa">Sócia desde 2009 · nº 1.209.384</span></div></div>
<div class="wr6-vcl"></div>
<div class="wr6-cal">${WR6_STEPS([
 ['Inscrição das chapas','Encerrada em 06/11 · 2 chapas','ok'],
 ['Debate','Foi em 26/11 · a reprise tá na Inter TV','ok'],
 ['Votação','Sáb, 12/12 · das 9h às 17h · Beira-Rio','on','faltam 10 dias'],
 ['Resultado','No mesmo dia, depois da apuração','']
])}</div></div>
${SHEET(518,`<div class="col" style="padding:28px 20px 0;gap:10px">
<div class="row sp" style="align-items:flex-end"><h3 class="tw" style="font-size:18px">Quem concorre</h3><span class="pa">Na ordem de inscrição</span></div>
<div class="g2" style="gap:10px">${[['1','Inter de Todos','Helena Vargas'],['2','Gigante Sempre','Otávio Brum']].map(([n,t,p])=>`<div class="wr6-ch" data-k="c${n}"><span class="wr6-chn">Chapa ${n}</span><b class="ln" style="font-size:14.5px">${t}</b><span class="pa">Presidente: ${p}</span></div>`).join('')}</div>
<div class="wr6-chips">${[['doc','Edital'],['book','Regulamento'],['tv','Debate']].map(([ic,t])=>`<span class="chip wr6-dc">${WR6_I(ic,'s')}${t}</span>`).join('')}</div>
${BTN('Me lembrar no dia 12','bell','width:100%;height:52px')}
</div>`)}${HI(1)}</div>`;

/* N03 · Notificação — tela 17 aprovada com os avisos de dia de jogo: gol, escalação e abertura de vendas */
HF.N03=()=>WR6_LOCK('domingo, 29 de novembro',`<div class="wr6-nts" style="top:250px">
${WR6_NT('gol','agora','Gol do Inter!','Aos 12 do segundo tempo. Acompanha o resto no Modo Jogo.',`<div class="wr6-score">${CREST(26)}<b>Inter</b><b class="wr6-pl">2 x 0</b><b>Minuano</b>${MIN(26)}</div>`)}
${WR6_NT('esc','17:30','Escalação confirmada','Os 11 que começam contra o Minuano já tão no guia do jogo.')}
${WR6_NT('ven','10:00','Vendas abertas pro dia 13/12','Inter x Minuano no Beira-Rio. Sócio compra primeiro; o público geral, a partir de quinta.')}
</div>`);


/* ---- dev.js ---- */
/* Rodada 6: Perfil e comunidade (U01, U03, U04) foi rejeitada pelo Mestre, com pedido de proposta nova no jeito de rede social.
   As telas voltam pro rascunho até a Rodada 7. */


/* ---- motion.js ---- */
/* ---- Motion · Rodada 6 · Modo Jogo e guia (D03, J11, J12) · prefixo MO6_ ----
   Nada animado nesta entrega. Como cada tela entraria está na motion.decision.json. */

/* ícones extras no mesmo traço do app (linear, 2 pt, pontas redondas) */
const MO6_P={
 bus:'M6 3h12a2 2 0 0 1 2 2v12H4V5a2 2 0 0 1 2-2z M4 11h16 M7 20v-3 M17 20v-3 M8 14h.01 M16 14h.01',
 door:'M6 3h12v18H6z M14 12h1',
 minus:'M5 12h14'
};
const MO6_I=(n,c='')=>MO6_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${MO6_P[n]}"/></svg>`:i(n,c);

/* ícone dentro do mapa (traço branco, 24 → 16 px) */
const MO6_PIN=(n,cx,cy,r=14,fill='#992132')=>{const P={food:'M4 11h16 M5 11a7 7 0 0 1 14 0 M4 15h16l-1 4H5z',wc:'M7 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M17 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M5 10h4v5H8v5H6v-5H5z M15 10h4l1 6h-2v4h-2v-4h-2z',door:MO6_P.door}[n];const s=(r*1.15)/24;
 return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><g transform="translate(${cx-12*s} ${cy-12*s}) scale(${s})" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${P}"/></g>`};

/* campo de futebol (proporção real 1,6 : 1) com as linhas brancas */
const MO6_PITCH=(x,y,w)=>{const h=w/1.6,a=w*.16,b=h*.44,c=w*.06,d=h*.22;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#2E8B57"/><g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"><rect x="${x+5}" y="${y+5}" width="${w-10}" height="${h-10}" rx="2"/><line x1="${x+w/2}" y1="${y+5}" x2="${x+w/2}" y2="${y+h-5}"/><circle cx="${x+w/2}" cy="${y+h/2}" r="${h*.15}"/><rect x="${x+5}" y="${y+(h-b)/2}" width="${a}" height="${b}"/><rect x="${x+w-5-a}" y="${y+(h-b)/2}" width="${a}" height="${b}"/><rect x="${x+5}" y="${y+(h-d)/2}" width="${c}" height="${d}"/><rect x="${x+w-5-c}" y="${y+(h-d)/2}" width="${c}" height="${d}"/></g>`};

const MO6_HZ=`<defs><pattern id="mo6hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#FFF7F4"/><line x1="0" y1="0" x2="0" y2="8" stroke="#EEDCDC" stroke-width="3"/></pattern></defs>`;
const MO6_T=(x,y,t,fill,sz=9,rot='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${sz}" fill="${fill}" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}>${t}</text>`;

/* mapa compacto do teu setor (A): campo 112 × 70 */
const MO6_MAPS=()=>`<svg viewBox="0 0 320 146" style="width:100%;display:block" role="img" aria-label="Mapa do Beira-Rio: tu no Inferior Norte, cadeira A-14, bar à esquerda e banheiro à direita">${MO6_HZ}
<rect x="70" y="4" width="180" height="36" rx="14" fill="#E30513"/>${MO6_T(124,26,'INFERIOR NORTE','#fff',9.5)}
<circle cx="200" cy="22" r="10" fill="#fff"/><circle cx="200" cy="22" r="4.5" fill="#E30513"/>${MO6_T(228,26,'A-14','#fff',9.5)}
${MO6_PIN('food',38,22)}${MO6_PIN('wc',282,22)}
<rect x="22" y="48" width="74" height="70" rx="18" fill="#FCE3E3"/>${MO6_T(59,87,'CADEIRA','#992132',8.5)}
<rect x="224" y="48" width="74" height="70" rx="18" fill="url(#mo6hz)" stroke="#EEDCDC" stroke-width="1.5"/>${MO6_T(261,87,'VISITANTE','#575756',8)}
${MO6_PITCH(104,48,112)}
<rect x="70" y="124" width="180" height="20" rx="10" fill="#FCE3E3"/>${MO6_T(160,137.5,'SUPERIOR SUL','#992132',8.5)}</svg>`;

/* mapa grande do teu setor (B): campo 176 × 110, caminho até o bar */
const MO6_MAPB=()=>`<svg viewBox="0 0 320 236" style="width:100%;display:block" role="img" aria-label="Mapa do Beira-Rio: tu no Inferior Norte, cadeira A-14; o Bar Norte 1 fica a 60 metros à esquerda e o banheiro a 40 metros à direita">${MO6_HZ}
<rect x="58" y="16" width="204" height="44" rx="18" fill="#E30513"/>${MO6_T(116,42,'INFERIOR NORTE','#fff',10)}
<circle cx="204" cy="38" r="12" fill="#fff"/><circle cx="204" cy="38" r="5.5" fill="#E30513"/>${MO6_T(236,42,'A-14','#fff',10)}
${MO6_PIN('food',32,30,17)}${MO6_T(32,64,'60 m','#992132',10)}
${MO6_PIN('wc',288,30,17)}${MO6_T(288,64,'40 m','#992132',10)}
<rect x="10" y="74" width="54" height="110" rx="20" fill="#FCE3E3"/>${MO6_T(37,129,'CADEIRA','#992132',8.5,-90)}
<rect x="256" y="74" width="54" height="110" rx="20" fill="url(#mo6hz)" stroke="#EEDCDC" stroke-width="1.5"/>${MO6_T(283,129,'VISITANTE','#575756',8.5,90)}
${MO6_PITCH(72,74,176)}
<rect x="58" y="192" width="204" height="34" rx="16" fill="#FCE3E3"/>${MO6_T(160,213,'SUPERIOR SUL','#992132',9.5)}</svg>`;

/* chips sobre o vermelho (mesma peça da loja e do cardápio): o ativo em branco */

/* placar ao vivo (Inter sempre à esquerda) */
const MO6_SCORE=(top)=>`<div class="mo6-score" style="top:${top}px" role="group" aria-label="Inter 1, Minuano 0, 32 minutos do primeiro tempo">
<div class="mo6-tm">${CREST(44)}<b>Inter</b></div>
<div class="mo6-mid"><b class="mo6-pl">1<span>x</span>0</b>${TAG('Ao vivo · 32′','rd')}</div>
<div class="mo6-tm">${MIN(44)}<b>Minuano</b></div>
<div class="mo6-ev">${i('ball','s')}<span>27′ · Gol do Inter, Tiago Lemos (9)</span></div></div>`;

/* linha de lista com ícone próprio */
const MO6_ROW=(ic,t,s,r='')=>`<div class="lr mo6-lr"><span class="oic sm">${MO6_I(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s}</span></div>${r}<span class="chv">${i('chev','s')}</span></div>`;

/* jogador em círculo: iniciais + número da camisa (sem foto) */
const MO6_PP=(ini,n,nome,on=false)=>`<div class="mo6-pc ${on?'on':''}"><span class="mo6-pp" aria-hidden="true">${ini}<small>${n}</small></span><b>${nome}</b></div>`;

/* ===================================================================== */

/* D03 · Modo Jogo — Rodada 6 (A aprovada com ajuste): placar em cima; o mapa do setor no tamanho da B, com bar e banheiro;
   craque do jogo; e embaixo, fixos, Pedir no bar e o Rádio Inter+ */
HF.D03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Inf. Norte · A-14</span>`)}
${MO6_SCORE(116)}
${CATR(['Agora','Escalação','Mapa'],'Agora','top:284px')}
${SHEET(344,`<div class="col" style="padding:26px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Perto de ti</h3><span class="pa">Saída pelo Portão 7</span></div>
<div class="mo6-map">${MO6_MAPB()}</div>
<div class="mo6-cq"><span class="oic">${i('star')}</span><div class="col grow"><b class="ln" style="font-size:14px">Vota no craque do jogo</b><span class="pa">Abre no intervalo · faltam 13 min</span></div><span class="chv">${i('chev','s')}</span></div>
</div>
<div class="mo6-dock">${BTN('Pedir no bar','food','flex:1')}<span class="btn mo6-rad" role="button" aria-label="Ouvir o Rádio Inter+ ao vivo">${i('radio')}<span>Rádio</span><i class="mo6-dot" aria-hidden="true"></i></span></div>`)}${HI(1)}</div>`;

/* J11 · Guia do jogo */
const MO6_DOT=(x,y,n,inter)=>`<circle cx="${x}" cy="${y}" r="11.5" fill="${inter?'#E30513':'#fff'}" stroke="#fff" stroke-width="2"/>${MO6_T(x,y+3.6,n,inter?'#fff':'#992132',10)}`;
const MO6_XI=()=>{const w=320,h=200,x0=0,y0=0;
 const inter=[[16,100,1],[52,30,2],[52,77,4],[52,123,3],[52,170,6],[94,52,5],[94,100,8],[94,148,10],[138,40,7],[138,100,9],[138,160,11]];
 const min=[[304,100,1],[268,30,2],[268,77,3],[268,123,4],[268,170,6],[228,30,7],[228,77,5],[228,123,8],[228,170,11],[186,77,9],[186,123,10]];
 return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;display:block" role="img" aria-label="Prováveis escalações no campo: Inter no 4-3-3 à esquerda, Minuano no 4-4-2 à direita">${MO6_PITCH(x0,y0,w)}${inter.map(([x,y,n])=>MO6_DOT(x,y,n,1)).join('')}${min.map(([x,y,n])=>MO6_DOT(x,y,n,0)).join('')}</svg>`};

HF.J11=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(`<div class="row" style="gap:12px">${RB('back')}<div class="col" style="color:#fff"><b style="font:800 20px Montserrat;letter-spacing:-.02em">Guia do jogo</b><span style="font:600 13px Montserrat;opacity:.92">Inter x Minuano · Dom 29/11 · 18h30</span></div></div>`)}
${CATR(['Antes','Ao vivo','Depois'],'Antes','top:128px')}
${SHEET(196,`<div class="col" style="padding:28px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Histórico do confronto</h3><span class="pa">20 jogos</span></div>
<div class="g3" style="gap:10px">${[['12','vitórias do Inter',1],['5','empates',0],['3','vitórias do Minuano',0]].map(([a,b,on])=>`<div class="mo6-st ${on?'on':''}"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<div class="row sp" style="margin-top:8px"><h3 class="tw" style="font-size:18px">Prováveis escalações</h3><span class="pa">sai às 17h30</span></div>
<div class="mo6-xi">${MO6_XI()}<div class="row sp mo6-leg"><span><i class="r"></i>Inter · 4-3-3</span><span><i></i>Minuano · 4-4-2</span></div></div>
<h3 class="tw" style="font-size:18px;margin-top:6px">Como chegar</h3>
<div class="col">${MO6_ROW('car','Estacionamento A · tua vaga','Abre 15h30 · 200 m do Portão 7')}${MO6_ROW('bus','Ônibus até o Beira-Rio','Desce a 300 m do Portão 7')}</div>
</div>`)}${HI(1)}</div>`;

/* J12 · Palpite e craque */
const MO6_STP=(n,nome)=>`<div class="mo6-stp" role="group" aria-label="Gols do ${nome}: ${n}"><span aria-label="Tirar um gol">${MO6_I('minus','s')}</span><b>${n}</b><span aria-label="Pôr mais um gol">${i('plus','s')}</span></div>`;
HF.J12=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Acertou, +30 pontos</span>`)}
${TT('Teu','palpite','top:122px')}${R.star('right:36px;top:150px',24)}${R.burst('right:84px;top:118px',20)}
<div class="mo6-pal" style="top:224px">
<span class="pa tc" style="font-weight:600">Dom · 29/11 · 18h30 · fecha no apito inicial</span>
<div class="mo6-pg"><div class="mo6-pt">${CREST(44)}<b>Inter</b>${MO6_STP(2,'Inter')}</div><span class="mo6-x">x</span><div class="mo6-pt">${MIN(44)}<b>Minuano</b>${MO6_STP(1,'Minuano')}</div></div></div>
${SHEET(440,`<div class="col" style="padding:28px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Ou escolhe rápido</h3><span class="pa">2 toques e pronto</span></div>
<div class="row" style="gap:8px">${['1 x 0','2 x 0','2 x 1','3 x 1'].map(t=>`<span class="chip mo6-qk ${t==='2 x 1'?'on':''}">${t}</span>`).join('')}</div>
<div class="row sp" style="margin-top:10px"><h3 class="tw" style="font-size:18px">Craque do jogo</h3><span class="mo6-lock">${i('lock','s')}<span>Abre no apito final</span></span></div>
<div class="mo6-pps">${MO6_PP('TL',9,'Tiago')}${MO6_PP('DR',10,'Davi')}${MO6_PP('CB',5,'Caio')}${MO6_PP('LV',4,'Léo')}${MO6_PP('JF',7,'Juca')}</div>
${BTN('Confirmar palpite 2 x 1','vote','width:100%;margin-top:6px')}</div>`)}${HI(1)}</div>`;


})();

/* ===== Inter+ · tela pronta · Rodada 7 · Perfil e comunidade no jeito do Instagram (A + ajuste: grade em 4:5 e foto aberta na proporção real) ===== */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;

/* ícones lineares que faltam (traço de 2 pt, nunca preenchidos) */
const DS7_P={
 userplus:'M15 20c0-3-2.7-5.5-6-5.5S3 17 3 20 M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M19 8v6 M16 11h6',
 bookmark:'M6 3h12v18l-6-4-6 4z',
 award:'M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12z M8.5 14l-1.5 7 5-3 5 3-1.5-7',
 more:'M5 12h.01 M12 12h.01 M19 12h.01'
};
const DS7_I=(n,c='')=>DS7_P[n]?`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${DS7_P[n]}"/></svg>`:i(n,c);
/* quem vê: ícone e nome (o mesmo pra todas as telas) */
const DS7_VIS={pub:['globe','Todo mundo'],ami:['users','Amigos'],eu:['lock','Só eu'],mod:['clock','Em análise']};
/* iniciais de outros torcedores (não temos foto deles) */
const DS7_INI=(t,s=40,v='')=>`<span class="ds7-ini ${v}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.34)}px" aria-hidden="true">${t}</span>`;
/* avatar com anel (memória nova pra ver) */
const DS7_RING=(inner,s,v='')=>`<span class="ds7-ring ${v}" style="width:${s}px;height:${s}px">${inner}</span>`;

/* ============ A · no jeito do Instagram ============ */

/* foto da grade quadrada: foto + selo de quem vê no canto de baixo */
const DS7_SQ=(f,alt,v,ano)=>{const [ic,t]=DS7_VIS[v];return `<div class="ds7-sq ${v==='mod'?'mod':''}" role="img" aria-label="${alt}, ${ano}. Quem vê: ${t}">${IMG(f,'',alt)}<span class="ds7-vis">${i(ic)}</span>${v==='mod'?`<span class="ds7-modt">${i('clock','s')}Em análise</span>`:''}</div>`};
/* destaque (bolinha com anel) */
const DS7_HL=(inner,t,novo=false)=>`<div class="ds7-hl">${DS7_RING(inner,64,novo?'new':'')}<span>${t}</span></div>`;

/* U01 · Meu perfil (A) */
HF.U01=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<div class="row" style="gap:10px">${RB('plus')}${RB('menu')}</div>`)}
<div class="ds7-who" style="top:118px">${DS7_RING(AV('av_mariana.jpg',76,'border:3px solid #fff'),88,'w')}<div class="col" style="gap:3px;min-width:0"><b class="ds7-nm">Mariana Costa</b><span class="ds7-hd">${i('lock','s')}@mariana.colorada</span></div></div>
${SHEET(228,`<div class="col" style="padding:28px 22px 0;gap:12px">
<div class="ds7-nums">${[['38','memórias'],['126','amigos'],['142','jogos']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
<p class="ds7-bio">De Santa Rosa pro Beira-Rio, com a família toda. Sócia Vermelha desde 2009.</p>
<div class="row" style="gap:8px">${BTN2('Editar perfil','flex:1;height:44px;font-size:14px')}${BTN2('Compartilhar','flex:1;height:44px;font-size:14px')}<span class="rbtn sm ds7-sq44" aria-label="Achar torcedores">${DS7_I('userplus','s')}</span></div>
<div class="ds7-hls">${DS7_HL(IMG('estadio.jpg','','Beira-Rio lotado'),'Beira-Rio',true)}${DS7_HL(IMG('familia.jpg','','Família Costa no gramado'),'Família')}${DS7_HL(IMG('bola.jpg','','Bola autografada'),'Itens raros')}${DS7_HL(`<span class="ds7-hlv">${DS7_I('award')}</span>`,'Selos')}${DS7_HL(`<span class="ds7-hlv">${i('plus')}</span>`,'Novo')}</div>
<div class="ds7-tabs" role="tablist" aria-label="Minha história"><span class="on" role="tab" aria-selected="true" aria-label="Memórias">${i('grid')}</span><span role="tab" aria-selected="false" aria-label="Itens raros">${i('star')}</span><span role="tab" aria-selected="false" aria-label="Selos">${DS7_I('award')}</span></div>
<div class="ds7-grid">
${DS7_SQ('estadio.jpg','Beira-Rio lotado com bandeirão','mod','2026')}
${DS7_SQ('familia.jpg','Família Costa no gramado','ami','2025')}
${DS7_SQ('fachada_noite.jpg','Fachada do Beira-Rio à noite','pub','2024')}
${DS7_SQ('vestiario.jpg','Vestiário no tour do Beira-Rio','ami','2024')}
${DS7_SQ('tunel.jpg','Time saindo do túnel','pub','2023')}
${DS7_SQ('aerea_v.jpg','Beira-Rio visto de cima','eu','2019')}
</div></div>`)}${HI(1)}</div>`;

/* U03 · Nova memória (A): foto grande, legenda e marcações, quem vê no fim */
const DS7_ROW=(ic,t,v)=>`<div class="lr ds7-row"><span class="ds7-ri">${ic}</span><b class="ln grow" style="font-size:14.5px">${t}</b><span class="pa" style="font-weight:600;color:#992132">${v}</span><span class="chv">${i('chev','s')}</span></div>`;
HF.U03=()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('x'),`<span class="ds7-pub" role="button">Publicar</span>`)}
<b class="ds7-ttl" style="top:70px">Nova memória</b>
<div class="ds7-ph" style="top:126px">${IMG('familia.jpg','','Foto escolhida: família Costa no gramado do Beira-Rio')}</div>
<div class="ds7-thumbs" style="top:336px">${[['familia.jpg',1],['estadio.jpg',0],['tunel.jpg',0]].map(([f,on])=>`<span class="${on?'on':''}">${IMG(f,'','')}</span>`).join('')}<span class="ds7-add">${i('img')}</span></div>
${SHEET(404,`<div class="col" style="padding:28px 22px 0;gap:6px">
<div class="ds7-cap">${AV('av_mariana.jpg',40)}<p>Primeira vez da família toda no gramado. O vô Carlos chorou no hino.<span class="ds7-car"></span></p></div>
<div class="col">
${DS7_ROW(i('ticket','s'),'Marcar o jogo','Inter x Minuano · 2025')}
${DS7_ROW(i('users','s'),'Marcar pessoas','Carlos e Pedro')}
${DS7_ROW(i('pin','s'),'Lugar','Beira-Rio')}
</div>
<span class="ds7-lbl" style="margin-top:6px">Quem vê</span>
<div class="ds7-seg" role="radiogroup" aria-label="Quem vê">${[['ami','on'],['eu',''],['pub','dis']].map(([v,st])=>{const [ic,t]=DS7_VIS[v];return `<span class="${st}" role="radio" aria-checked="${st==='on'}" ${st==='dis'?'aria-disabled="true"':''}>${i(st==='dis'?'lock':ic,'s')}${t}</span>`}).join('')}</div>
<p class="pa" style="margin:2px 2px 0">Tem criança na foto, então ela nunca fica pra todo mundo. O Inter+ confere antes de aparecer.</p>
</div>`)}${HI(1)}</div>`;

/* U04 · Torcedores (A): sugestões pra seguir e a grade de memórias públicas do teu consulado */
const DS7_SUG=(av,n,s,on=false)=>`<div class="ds7-sug">${av}<b class="ln">${n}</b><span class="pa">${s}</span><span class="ds7-fo ${on?'on':''}" role="button" aria-pressed="${on}">${on?'Seguindo':'Seguir'}</span></div>`;
HF.U04=()=>`<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Santa Rosa</span>`)}
${TT('Torcedores','colorados','top:116px')}
<div class="ds7-sr" style="top:206px" role="search">${i('search','s')}<span>Buscar por nome ou @</span></div>
${SHEET(278,`<div class="col" style="padding:28px 0 0;gap:12px">
<div class="row sp" style="padding:0 22px"><h3 class="tw" style="font-size:18px">Sugestões pra ti</h3><span class="lnk" style="font-size:13px">Ver todas</span></div>
<div class="ds7-sugs">
${DS7_SUG(DS7_RING(AV('av_carlos.jpg',58),66,'new'),'Carlos Costa','Teu pai',true)}
${DS7_SUG(DS7_RING(DS7_INI('RS',58),66,'new'),'Rafael Souza','Tu indicou ele')}
${DS7_SUG(DS7_RING(DS7_INI(i('users'),58,'c'),66),'Consulado SR','214 sócios')}
</div>
<div class="row sp" style="padding:0 22px;margin-top:2px"><h3 class="tw" style="font-size:18px">Memórias de Santa Rosa</h3><span class="pa">só as públicas</span></div>
<div class="ds7-exp">
<span class="big">${IMG('aerea_v.jpg','','Beira-Rio visto de cima, memória do Rafael')}<i>${DS7_INI('RS',26)}</i></span>
<span>${IMG('tunel.jpg','','Saída do túnel, memória da Júlia')}<i>${DS7_INI('JM',26)}</i></span>
<span>${IMG('bola.jpg','','Bola autografada, memória do consulado')}<i>${DS7_INI(i('users','s'),26,'c')}</i></span>
<span>${IMG('fachada_noite.jpg','','Beira-Rio à noite, memória do Rafael')}<i>${DS7_INI('RS',26)}</i></span>
<span>${IMG('coletiva.jpg','','Sala de imprensa no tour, memória da Júlia')}<i>${DS7_INI('JM',26)}</i></span>
</div>
</div>`)}${HI(1)}</div>`;

/* U05 · Ver memória (ajuste da Rodada 7): na grade a foto é cortada em 4:5;
   aberta, aparece inteira, na proporção real e com 100% da largura da tela */
const DS7_POST=(f,alt,v,txt,tags,ano)=>{const [ic,t]=DS7_VIS[v];return `<article class="ds7-post">
<div class="ds7-by">${AV('av_mariana.jpg',40)}<div class="col grow" style="gap:1px;min-width:0"><b>@mariana.colorada</b><span class="pa">${ano}</span></div><span class="ds7-pill">${i(ic)}${t}</span></div>
<img class="ds7-photo${v==='mod'?' mod':''}" src="img/${f}" alt="${alt}">
<div class="ds7-acts"><span role="button" aria-label="Compartilhar">${i('share')}</span><span role="button" aria-label="Guardar">${DS7_I('bookmark')}</span><span class="r" role="button" aria-label="Mais opções">${DS7_I('more')}</span></div>
${txt?`<p class="ds7-txt"><b>mariana.colorada</b> ${txt}</p>`:''}
${tags?`<div class="ds7-tags">${tags}</div>`:''}
</article>`};
HF.U05=()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
<b class="ds7-ttl" style="top:70px">Memórias</b>
${SHEET(124,`<div class="col" style="padding:24px 22px 0;gap:14px">
${DS7_POST('familia.jpg','Família Costa no gramado do Beira-Rio, foto inteira','ami','Primeira vez da família toda no gramado. O vô Carlos chorou no hino.',[['ticket','Inter x Minuano · 2025'],['users','Carlos e Pedro'],['pin','Beira-Rio']].map(([ic,t])=>`<span>${i(ic)}${t}</span>`).join(''),'Beira-Rio · 2025')}
<div class="ds7-sep"></div>
${DS7_POST('tunel.jpg','Time saindo do túnel, foto inteira','pub','','','Beira-Rio · 2023')}
</div>`)}${HI(1)}</div>`;

})();

/* Renderizador lo-fi das telas do Inter+ (390 × 844). Leve direção Família Colorada:
   topo rosado = área vermelha do app, folha branca curva, botões bordô, menu em pílula. */
window.WF=(function(){
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bars=(n,w=[92,78,60,84,70])=>Array.from({length:n},(_,k)=>`<i class="ln" style="width:${w[k%w.length]}%"></i>`).join('');
const X=(h,label,cls='')=>`<div class="ph-img ${cls}" style="height:${h}px"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100"/></svg>${label?`<span>${esc(label)}</span>`:''}</div>`;
const crest=(s=34,t='')=>`<span class="cr" style="width:${s}px;height:${s}px">${esc(t)}</span>`;
const ic=(s=22)=>`<span class="ic" style="width:${s}px;height:${s}px"></span>`;
const B={
 t:(a,b)=>`<div class="t"><span class="tl">${esc(a)}</span><span class="tb">${esc(b)}</span></div>`,
 hdr:(t,r)=>`<div class="hdr"><span class="rb">‹</span><b>${esc(t)}</b>${r?`<span class="rb">${esc(r)}</span>`:'<span class="rb ghost"></span>'}</div>`,
 hdr3:(a,b)=>`<div class="hdr"><span class="rb">‹</span><b></b><span class="rb">${esc(a)}</span><span class="rb">${esc(b)}</span></div>`,
 hdrx:(t,r)=>`<div class="hdr"><span class="rb">×</span><b>${esc(t)}</b>${r?`<span class="rb">${esc(r)}</span>`:'<span class="rb ghost"></span>'}</div>`,
 av:(a,b,r)=>`<div class="avr"><span class="avc"></span><div class="col grow"><b>${esc(a)}</b><small>${esc(b||'')}</small></div>${r?r.split(' ').map(x=>`<span class="rb sm">${esc(x)}</span>`).join(''):''}</div>`,
 h:(t,r)=>`<div class="h"><b>${esc(t)}</b>${r?`<small>${esc(r)}</small>`:''}</div>`,
 p:(n)=>`<div class="pp">${bars(+n||2)}</div>`,
 tx:(t)=>`<p class="tx">${esc(t)}</p>`,
 img:(h,l)=>X(+h||160,l),
 card:(h,l,s)=>`<div class="card" style="height:${+h||90}px"><b>${esc(l||'')}</b>${s?`<small>${esc(s)}</small>`:''}</div>`,
 banner:(l,s)=>`<div class="banner">${ic(28)}<div class="col grow"><b>${esc(l)}</b>${s?`<small>${esc(s)}</small>`:bars(1,[60])}</div><span class="chev">›</span></div>`,
 game:(btn,meta)=>`<div class="game"><div class="row sp"><span class="tg">${esc(meta||'Vendas abertas')}</span><span class="ic sm"></span></div><div class="vs">${crest(44,'SCI')}<b>VS</b>${crest(44,'MIN')}</div><div class="tc">${bars(2,[60,46])}</div>${btn?`<div class="btn">${esc(btn)}</div>`:''}</div>`,
 rows:(n,l,sub)=>`<div class="rows">${Array.from({length:+n||3},(_,k)=>`<div class="rw"><span class="avc sm"></span><div class="col grow">${l?`<b>${esc(l.split(',')[k]||l.split(',')[0])}</b>`:bars(1,[70])}${sub?`<small>${esc(sub.split(',')[k]||'')}</small>`:bars(1,[45])}</div><span class="chev">›</span></div>`).join('')}</div>`,
 opts:(n,sel,l)=>`<div class="opts">${Array.from({length:+n||3},(_,k)=>`<div class="op ${k==(+sel||0)?'on':''}"><span class="rd"></span><div class="col grow">${l?`<b>${esc(l.split(',')[k]||'')}</b>`:bars(1,[66])}${bars(1,[40])}</div><span class="pr"></span></div>`).join('')}</div>`,
 chk:(n,l,on)=>`<div class="opts">${Array.from({length:+n||3},(_,k)=>`<div class="op ${String(on||'1,1,0,1').split(',')[k]==='1'?'on':''}"><span class="avc sm"></span><div class="col grow">${l?`<b>${esc(l.split(',')[k]||'')}</b>`:bars(1,[60])}${bars(1,[40])}</div><span class="ck"></span></div>`).join('')}</div>`,
 btn:(t)=>`<div class="btn">${esc(t)}</div>`,
 btn2:(t)=>`<div class="btn s2">${esc(t)}</div>`,
 btns2:(a,b)=>`<div class="row gap"><div class="btn s2 grow">${esc(a)}</div><div class="btn s2 grow">${esc(b)}</div></div>`,
 btns:(a,b)=>`<div class="row gap"><div class="btn s2 grow">${esc(a)}</div><div class="btn grow">${esc(b)}</div></div>`,
 tabs:(...a)=>`<div class="tabs">${a.map((x,k)=>`<span class="${k?'':'on'}">${esc(x)}</span>`).join('')}</div>`,
 chips:(...a)=>`<div class="chips">${a.map((x,k)=>`<span class="${k?'':'on'}">${esc(x)}</span>`).join('')}</div>`,
 grid:(c,n,l,cls)=>{const L=(l||'').split(',');return `<div class="grid" style="grid-template-columns:repeat(${+c||3},1fr)">${Array.from({length:+n||6},(_,k)=>`<div class="tile ${cls||''}">${ic(24)}<span>${esc(L[k]||'')}</span></div>`).join('')}</div>`},
 photos:(c,n,h)=>`<div class="grid" style="grid-template-columns:repeat(${+c||2},1fr)">${Array.from({length:+n||4},()=>`<div class="pc">${X(+h||100,'')}${bars(2,[80,40])}</div>`).join('')}</div>`,
 in:(l,v)=>`<div class="in"><small>${esc(l)}</small><div>${v?esc(v):''}</div></div>`,
 kv:(n)=>`<div class="kv">${Array.from({length:+n||6},()=>`<div>${bars(1,[50])}<i class="ln b" style="width:70%"></i></div>`).join('')}</div>`,
 qr:(s,l)=>`<div class="qrw"><div class="qr" style="width:${+s||180}px;height:${+s||180}px">${crest(36)}</div>${l?`<small>${esc(l)}</small>`:''}<div class="pbar"><i style="width:62%"></i></div></div>`,
 ticket:(l)=>`<div class="tk"><div class="tkh"><div class="row gap">${crest(30)}<b>${esc(l||'Inter x Minuano')}</b>${crest(30)}</div>${bars(1,[52])}</div><div class="kv3">${['Portão','Setor','Cadeira'].map(x=>`<div><small>${x}</small><i class="ln b" style="width:64%"></i></div>`).join('')}</div><div class="perf"></div><div class="stub"><span class="qr mini"></span><div class="col grow">${bars(2,[70,46])}</div></div></div>`,
 tl:(l)=>`<div class="tline">${l.split(',').map((x,k)=>`<div class="ts ${k?'':'on'}"><span class="dt"></span><div class="col"><b>${esc(x)}</b>${bars(1,[40])}</div></div>`).join('')}</div>`,
 stat:(...a)=>`<div class="stat">${a.map(x=>`<div><b>${esc(x)}</b>${bars(1,[60])}</div>`).join('')}</div>`,
 tog:(l,on)=>`<div class="tog"><span class="grow">${esc(l)}</span><span class="sw ${on==='0'?'':'on'}"></span></div>`,
 prog:(l,p)=>{const m=/(\d+)\D+(\d+)/.exec(l)||[0,1,3];const c=+m[1],n=+m[2];return `<div class="prog"><div class="row sp"><small>${esc(l)}</small></div><div class="row" style="gap:6px">${Array.from({length:n},(_,k)=>`<div class="pbar" style="flex:1"><i style="width:${k<c?100:0}%"></i></div>`).join('')}</div></div>`},
 price:(v,l)=>`<div class="price"><div class="col">${l?`<small>${esc(l)}</small>`:''}<b>${esc(v)}</b></div></div>`,
 total:(v,b)=>`<div class="total"><div class="col"><small>Total</small><b>${esc(v)}</b></div><div class="btn">${esc(b)}</div></div>`,
 map:(h)=>`<div class="smap" style="height:${+h||170}px"><span class="s n on">Inf. Norte</span><span class="s s2">Sup. Sul</span><span class="s w">Cadeira</span><span class="s e x">Visitante</span><span class="field"></span></div>`,
 sp:(h)=>`<div style="height:${+h||12}px"></div>`,
 shelf:(n,h,l)=>`<div class="shelf">${Array.from({length:+n||3},(_,k)=>`<div class="sh">${X(+h||90,(l||'').split(',')[k]||'')}${bars(2,[85,50])}</div>`).join('')}</div>`,
 cnt:()=>`<div class="cnt">${['dias','h','min'].map(x=>`<div><b>00</b><small>${x}</small></div>`).join('')}</div>`,
 ok:(t,s)=>`<div class="okb"><span class="okc">✓</span><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</div>`,
 bad:(t,s)=>`<div class="okb bad"><span class="okc">!</span><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</div>`,
 sos:(t)=>`<div class="sos"><span>${esc(t)}</span></div>`,
 cam:(t)=>`<div class="cam"><span class="vf"></span><small>${esc(t||'Aponte para o QR')}</small></div>`,
 chart:(h)=>`<div class="chart" style="height:${+h||110}px">${[40,65,52,80,70,92,60].map(v=>`<i style="height:${v}%"></i>`).join('')}</div>`,
 note:(t)=>`<div class="inote">${esc(t)}</div>`,
 lock:()=>`<div class="lock">${X(844,'Foto do Beira-Rio','bg')}<div class="lk"><small>quarta-feira, 9 de dezembro</small><b>19:42</b></div><div class="nt">${crest(30)}<div class="col grow"><b>Inter+ · agora</b>${bars(2,[90,70])}</div></div><div class="nt dim">${crest(30)}<div class="col grow">${bars(2,[80,60])}</div></div></div>`,
 home:()=>`<div class="home">${Array.from({length:16},(_,k)=>`<span class="app ${k===5?'me':''}">${k===5?'Inter+':''}</span>`).join('')}<div class="qa"><b>Inter+</b>${['Abrir ingresso de hoje','Carteirinha','Pedir no bar','Minha vaga'].map(x=>`<span>${x}</span>`).join('')}</div></div>`,
 crestc:(t)=>`<div class="crestc">${crest(64,'SCI')}<small>${esc(t)}</small></div>`,
 route:(a,b,s)=>`<div class="route"><b>${esc(a)} <span>→</span> ${esc(b)}</b>${s?`<small>${esc(s)}</small>`:''}</div>`,
 qrc:(t)=>`<div class="qrc"><div class="qrcard"><div class="qr" style="width:190px;height:190px">${crest(34)}</div></div><div class="qrtab">${esc(t)}</div></div>`,
 kv2:(l)=>`<div class="kv2">${l.split(',').map((x,k)=>{const [a,b]=x.split(':');return `<div class="${k%2?'r':''}"><small>${esc(a)}</small><b>${esc(b)}</b></div>`}).join('')}</div>`,
 dots:(n)=>`<div class="dots">${Array.from({length:+n||3},(_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</div>`,
 kb:()=>`<div class="kbd">${Array.from({length:12},(_,k)=>`<span>${k<9?k+1:k===10?0:''}</span>`).join('')}</div>`,
 seg:(...a)=>`<div class="seg">${a.map((x,k)=>`<span class="${k?'':'on'}">${esc(x)}</span>`).join('')}</div>`,
 cart:(n)=>`<div class="rows">${Array.from({length:+n||2},()=>`<div class="rw">${X(56,'')}<div class="col grow">${bars(2,[70,40])}</div><span class="qty">− 1 +</span></div>`).join('')}</div>`,
 bid:(v,t)=>`<div class="bid"><div class="col"><small>Lance atual</small><b>${esc(v)}</b></div><div class="col ar"><small>Termina em</small><b>${esc(t)}</b></div></div>`,
 chat:(n)=>`<div class="chat">${Array.from({length:+n||3},(_,k)=>`<div class="bub ${k%2?'me':''}">${bars(2,[90,60])}</div>`).join('')}</div>`,
};
function blk(s){const [k,...a]=s.split('|');const f=B[k];return f?f(...a):`<div class="inote">?${esc(s)}</div>`}
const MENU=['Início','Jogos','Loja','Inter TV','Mais'];
function screen(sc){
 if(sc.mode==='lock') return `<div class="scr lockm">${B.lock()}<div class="hind w"></div></div>`;
 const top=(sc.top||[]).map(blk).join(''), body=(sc.body||[]).map(blk).join('');
 const MI=sc.menuItems||MENU;
 const menu=sc.menu?`<nav class="menu ${sc.labels?'lb':''}">${MI.map(m=>`<span class="${m===sc.menu?'on':''} ${m===sc.center?'ctr':''}"><i></i>${m===sc.menu||m===sc.center||sc.labels?`<em>${m}</em>`:''}</span>`).join('')}</nav>`:'';
 const cls=sc.mode==='full'?'full':sc.mode==='white'?'white':'';
 return `<div class="scr ${cls} ${sc.menu?'hasmenu':''}" style="${sc.h?'height:'+sc.h+'px':''}"><div class="sb"><b>19:42</b><span>▮▮▮ 5G ▭</span></div>${top?`<div class="top">${top}</div>`:''}${body?`<div class="sheet ${top?'':'flat'}">${body}</div>`:''}${menu}${sc.drawer?`<div class="dim"></div><div class="drawer"><span class="grab"></span>${sc.drawer.map(blk).join('')}</div>`:''}<div class="hind ${sc.menu||sc.mode==='full'?'':'d'}"></div></div>`;
}
function desk(sc){
 return `<div class="desk"><aside>${crest(36)}${['Painel','Jogos','Check-ins','Sócios','Vendas','Conteúdo','Missões','Leilões','Prefeitos','Parceiros','Ouvidoria','Segurança'].map((x,k)=>`<span class="${k?'':'on'}">${x}</span>`).join('')}</aside><main>${(sc.body||[]).map(blk).join('')}</main></div>`;
}
return {screen,desk,blk};
})();

/* Inventário da nova versão do Inter+ · fontes: apresentação InterTech (nov/2026), protótipo fechado inter.teliga.ai e as 19 telas da Família Colorada.
   s: fc = já desenhada na Família Colorada · mel = existe no protótipo fechado e muda · nova = não existe no fechado
   f: N = recurso de celular simulado no protótipo · I = depende da equipe de integração · L = regra legal · S = segurança */
window.MODS=[
 ['ent','Entrada e conta',0],['ini','Início e navegação',0],['ing','Jogos e ingressos',1],['dia','Dia de jogo',1],
 ['soc','Sócio',1],['fam','Família Colorada',1],['car','Carteira e pagamentos',0],['loj','Loja',2],
 ['pts','Pontos, prêmios e novas receitas',3],['con','Conteúdo e Inter TV',4],['com','Perfil e comunidade',4],
 ['clu','Clube e atendimento',4],['seg','Colorada Segura',1],['est','Estados do app',0],['ope','Operação do clube',0]
];
window.SCREENS=[
/* ---------- Entrada e conta ---------- */
{id:'E01',n:'Abertura',r:'/entrar (antes do login)',m:'ent',o:0,s:'fc',d:'Tela 01 aprovada. Casal recortado, "O Inter sempre contigo" e Começar.',top:['sp|20','img|330|Casal com a Camisa I + rabiscos'],body:['h|O Inter sempre contigo','p|2','sp|8','btn|Começar','btn2|Já tenho conta']},
{id:'E02',n:'Entrar',r:'/entrar',m:'ent',o:0,s:'mel',d:'Mesmo formulário do fechado, no visual novo. Entrar com Google/Apple e biometria nas próximas vezes.',f:['N','I'],top:['hdr|Entrar'],body:['in|E-mail ou CPF','in|Senha','tx|Esqueci minha senha','btn|Entrar','btn2|Entrar com Google','btn2|Entrar com Apple','tx|Na próxima vez, entra com a digital']},
{id:'E03',n:'Cadastro · teus dados',r:'/cadastro',m:'ent',o:0,s:'mel',d:'Cadastro em 3 passos curtos com indicador de etapas (dados, contato, senha). Pergunta o gênero: Masculino, Feminino, Outros ou Não informar (pedido do Mestre, 02/12).',f:['I','L'],top:['hdr|Criar conta','prog|Passo 1 de 3|33%'],body:['in|Nome completo','in|CPF','in|Data de nascimento','in|Cidade','chips|Masculino|Feminino|Outros|Não informar','tog|Sou sócio do Inter','btn|Continuar']},
{id:'E07',n:'Cadastro · contato e senha',r:'/cadastro',m:'ent',o:0,s:'nova',d:'Passo 2 do cadastro: e-mail, celular e senha, com as regras da senha marcando enquanto a pessoa digita.',f:['I'],top:['hdr|Criar conta','prog|Passo 2 de 3|66%'],body:['in|E-mail','in|Celular','in|Senha','in|Confirmar senha','tx|8 caracteres · um número · as duas iguais','btn|Continuar']},
{id:'E04',n:'Cadastro · privacidade',r:'/cadastro',m:'ent',o:0,s:'mel',d:'Consentimentos LGPD por finalidade, um a um, desligados por padrão.',f:['L'],top:['hdr|Criar conta','prog|Passo 3 de 3|100%'],body:['h|Tu escolhe o que recebe','tog|Notícias e avisos de jogo|1','tog|Ofertas da loja e parceiros|0','tog|Usar minha localização no estádio|0','tx|Termos de uso e Política de privacidade','btn|Criar conta']},
{id:'E05',n:'Boas-vindas e interesses',r:'nova',m:'ent',o:0,s:'nova',d:'Novo: escolher Masculino/Gurias/Base, cidade (Prefeito) e ligar notificações em um passo.',f:['N'],top:['t|Bem-vindo,|colorado!'],body:['h|O que tu quer acompanhar?','chips|Masculino|Gurias|Base|Inter TV','in|Tua cidade','tog|Avisar gol, escalação e vendas|1','btn|Ir pro Inter+']},
{id:'E06',n:'Recuperar senha',r:'/recuperar-senha',m:'ent',o:0,s:'mel',d:'Código de 6 dígitos no e-mail ou SMS, teclado numérico.',top:['hdr|Recuperar senha'],body:['tx|Mandamos um código pro teu e-mail','in|Código de 6 dígitos','kb|','btn|Confirmar']},
/* ---------- Início e navegação ---------- */
{id:'I01',n:'Início',r:'/',m:'ini',o:0,s:'fc',r1:1,d:'Tela 02 aprovada, enxuta (Rodada 1, d2). Botão de carteira ao lado da busca (Rodada 1, d3).',top:['av|Oi, Mariana|Bom te ver de novo|▣ ⌕','t|Próximo jogo|Inter x Minuano'],body:['game|Comprar ingresso','banner|1.250 pontos|Faltam 50 pra bola do jogo','grid|4|4|Ingresso,Check-in,Prêmios,Loja','banner|Gurias Coloradas|Próximo jogo · Gauchão Feminino','h|Inter TV','shelf|3|70'],menu:'Início'},
{id:'I02',n:'Início · dia de jogo',r:'/ (no dia do jogo)',m:'ini',o:1,s:'nova',r1:1,d:'Aprovado na Rodada 1 (d2 C). Ajuste: ingresso com mais respiro, só portão, setor e cadeira; o guia do jogo sai daqui e fica nos atalhos.',f:['N'],top:['av|Hoje tem Inter!|Portões abrem 16h30|▣ ⌕','t|Faltam|2h 14min'],body:['sp|6','ticket|Inter x Minuano','sp|6','grid|3|3|Abrir QR,Minha vaga,Pedir no bar'],menu:'Início'},
{id:'I06',n:'Minha carteira (janela)',r:'/ (botão de carteira)',m:'ini',o:1,s:'nova',r1:1,d:'Aprovado na Rodada 1 (d3 B): o botão no topo do Início abre ingresso de hoje, carteirinha e vaga numa janela.',f:['N'],top:['av|Oi, Mariana|Bom te ver de novo|▣ ⌕','t|Próximo jogo|Inter x Minuano'],body:['game|Comprar ingresso'],menu:'Início',drawer:['h|Minha carteira','tabs|Ingresso de hoje|Carteirinha|Vaga','ticket|Inter x Minuano','btn|Abrir QR']},
{id:'I03',n:'Mais',r:'/mais',m:'ini',o:0,s:'fc',d:'Tela 19 aprovada (12 atalhos) + lista completa por grupos abaixo, como no fechado.',top:['t|Tudo do Inter|num lugar só'],body:['grid|3|6|Ingresso,Check-in,Prêmios,Loja,Inter TV,Notícias','h|Sócio e família','rows|3|Sócio,Carteirinha,Família','h|Compras','rows|2|Carteira,Meus pedidos'],menu:'Mais'},
{id:'I04',n:'Busca',r:'nova',m:'ini',o:0,s:'nova',d:'Novo: busca única (jogos, notícias, produtos, atletas, serviços).',top:['hdr|Buscar'],body:['in|Buscar no Inter+','chips|Tudo|Jogos|Loja|Notícias|Atletas','h|Buscas recentes','rows|3','h|Serviços','grid|3|3|Bar,Vaga,Ouvidoria']},
{id:'I05',n:'Notificações',r:'/notificacoes',m:'ini',o:4,s:'mel',d:'Agrupadas por hoje/semana, com filtro e ajustes de alerta.',f:['N'],top:['hdr|Notificações|⚙'],body:['chips|Todas|Jogos|Ingressos|Loja','h|Hoje','rows|3','h|Esta semana','rows|3']},
/* ---------- Jogos e ingressos ---------- */
{id:'J01',n:'Jogos',r:'/jogos',m:'ing',o:1,s:'fc',d:'Tela 03 aprovada. Calendário masculino, Gurias e base, com janela de venda por plano.',top:['t|Explore|Os próximos jogos'],body:['tabs|Todos|Masculino|Gurias|Base','game|Ingressos|Vendas abertas','cnt|','rows|2|06 DEZ · Minuano x Inter,13 DEZ · Inter x Minuano'],menu:'Jogos'},
{id:'J02',n:'Jogo',r:'/jogos/:id',m:'ing',o:1,s:'mel',d:'Detalhe do jogo: venda por plano (sócio primeiro), palpite, guia e como chegar.',f:['I'],top:['hdr|Inter x Minuano|♡','img|150|Beira-Rio'],body:['h|Venda de ingressos','opts|3|0|Sócio Vermelho · aberta,Sócio Branco · amanhã,Torcedor · sexta','btn|Escolher setor','banner|Palpite do jogo|Acerta o placar e ganha pontos']},
{id:'J03',n:'Setor e quem vai',r:'/jogos/:id (compra)',m:'ing',o:1,s:'mel',r1:1,d:'Aprovado na Rodada 1 (d4 B): junta as telas 04 e 05 aprovadas. Setor em chips com preço, família logo abaixo, total sempre à vista.',f:['I','L'],top:['hdr|Inter x Minuano','map|150'],body:['h|Setor','chips|Inf. Norte R$ 60|Sup. Sul R$ 40|Cadeira R$ 120','h|Quem vai contigo','chk|4|Mariana · inteira,Pedro · meia,Ana · meia,Carlos · meia|1,1,0,1','tx|+ Adicionar convidado','total|R$ 120|Pagar']},
{id:'J05',n:'Pagamento (janela)',r:'/jogos/:id (compra)',m:'ing',o:1,s:'mel',r1:1,d:'Aprovado na Rodada 1 (d4 B): o pagamento sobe numa janela por cima, sem trocar de tela. Pix, cartão salvo, saldo, Apple Pay e Google Pay.',f:['I','N'],top:['hdr|Inter x Minuano','map|150'],body:['h|Setor','chips|Inf. Norte R$ 60|Sup. Sul R$ 40','p|3'],drawer:['h|Pagar R$ 120','opts|4|1|Pix,Cartão •••• 4321,Saldo Inter+,Apple Pay / Google Pay','btn|Pagar R$ 120']},
{id:'J06',n:'Ingresso na carteira',r:'/ingressos (após compra)',m:'ing',o:1,s:'fc',d:'Tela 07 aprovada. Pilha de ingressos + adicionar à Apple/Google Wallet.',f:['N'],top:['ok|Tudo certo!|3 ingressos na tua carteira','ticket|Inter x Minuano'],body:['btn|Abrir QR','btns2|Adicionar à Wallet|Compartilhar'],menu:'Jogos'},
{id:'J07',n:'Meus ingressos',r:'/ingressos',m:'ing',o:1,s:'mel',d:'Lista por jogo (próximos e passados), com status: ativo, transferido, à venda.',top:['t|Meus|ingressos'],body:['tabs|Próximos|Passados','ticket|Inter x Minuano','rows|2|13 DEZ · Inter x Minuano,Gauchão · estreia'],menu:'Jogos'},
{id:'J08',n:'Ingresso aberto (QR no portão)',r:'/ingressos/:id',m:'ing',o:1,s:'fc',r1:1,d:'Pedido do Mestre (30/11): mais perto da proposta Fogo. Escudo no topo, "Portão 7 → A-14" grande, QR num cartão branco com a aba "muda em 0:24", horários, nome e 1 de 3. QR muda a cada 30 s, brilho no máximo, funciona sem internet.',f:['N','I'],mode:'full',top:['hdr3|☆|↺','crestc|Brasileirão · Inter x Minuano','route|Portão 7|A-14|Inferior Norte · Beira-Rio','qrc|QR code · muda em 0:24','kv2|Abertura dos portões:29/11 16h30,Início do jogo:29/11 18h30,Nome:Mariana Costa,Ingresso:1 de 3','dots|3']},
{id:'J09',n:'Transferir ingresso',r:'/ingressos/:id',m:'ing',o:1,s:'mel',d:'Passar pra um amigo pelo CPF ou contato; ele recebe no app.',f:['I'],top:['hdr|Transferir ingresso'],body:['ticket|Inter x Minuano','in|CPF ou e-mail do colorado','tx|Ele recebe na carteira dele. Não dá pra desfazer depois do aceite.','btn|Transferir']},
{id:'J10',n:'Revenda oficial',r:'/ingressos/:id',m:'ing',o:1,s:'mel',d:'Revender pelo clube, crédito na carteira quando vender.',f:['I','L'],top:['hdr|Revender pelo clube'],body:['card|70|Cadeira A-14 · Inferior Norte','price|R$ 60|Tu recebe se vender','tl|Anunciado,Vendido,Crédito na carteira','btn|Colocar à venda']},
{id:'J11',n:'Guia do jogo',r:'/jogos/:id/guia',m:'ing',o:4,s:'mel',d:'Antes, ao vivo e depois: histórico, escalações, arbitragem, como chegar, resumo.',top:['hdr|Guia do jogo','tabs|Antes|Ao vivo|Depois'],body:['h|Histórico do confronto','stat|12 V|5 E|3 D','h|Prováveis escalações','card|120|Campo com os 11','h|Como chegar','rows|2|Ônibus,Estacionamento']},
{id:'J12',n:'Palpite e craque',r:'/bolao, /modo-jogo',m:'ing',o:4,s:'mel',d:'Palpite em 2 toques antes; craque do jogo depois do apito.',top:['hdr|Palpite','game||Inter x Minuano'],body:['h|Teu placar','stat|2|×|1','h|Craque do jogo','grid|3|6||round','btn|Confirmar palpite']},
/* ---------- Dia de jogo ---------- */
{id:'D01',n:'Check-in do sócio',r:'/ingressos, /socio',m:'dia',o:1,s:'mel',d:'Sócio confirma presença ou libera o lugar pra outro colorado.',f:['I'],top:['t|Vai no jogo?|Confirma tua presença'],body:['game||Inter x Minuano','btn|Vou no jogo','btn2|Não vou, liberar meu lugar','tx|Liberar o lugar dá pontos e ajuda outro colorado']},
{id:'D02',n:'Check-in feito + Modo Jogo',r:'/modo-jogo',m:'dia',o:1,s:'fc',d:'Tela 09 aprovada. Liga sozinho quando o portão lê o QR.',f:['N','I'],top:['ok|Check-in feito!|+50 pontos · Portão 7 · 17:52'],body:['tog|Modo Jogo|1','grid|2|4|Teu lugar A-14,Bar 60 m,Escalação 17h30,Banheiro 40 m']},
{id:'D03',n:'Modo Jogo',r:'/modo-jogo',m:'dia',o:4,s:'mel',d:'Placar ao vivo, votação, mapa do teu setor, bares e banheiros perto, transmissão.',f:['N'],top:['hdr|Modo Jogo','stat|Inter 1|32′|0 Minuano'],body:['tabs|Agora|Escalação|Mapa','card|110|Mapa do teu setor','grid|3|3|Pedir no bar,Banheiro,Rádio','banner|Vota no craque|Abre no intervalo']},
{id:'D04',n:'Estacionamento',r:'/estacionamento',m:'dia',o:2,s:'mel',d:'Reservar vaga com a placa do perfil antes de sair de casa.',f:['I'],top:['t|Tua vaga|no Beira-Rio'],body:['game||Inter x Minuano','opts|3|0|Estacionamento A · R$ 40,Estacionamento B · R$ 30,Moto · R$ 15','in|Placa|IHU-2B19','btn|Reservar R$ 40']},
{id:'D05',n:'Vaga reservada',r:'/estacionamento',m:'dia',o:2,s:'mel',d:'QR de acesso, rota até a vaga e horário de abertura.',f:['N'],mode:'full',top:['hdr|Minha vaga','qr|170|Mostra na cancela','card|80|Estacionamento A · Placa IHU-2B19','btn|Como chegar']},
{id:'D06',n:'Bares',r:'/bar',m:'dia',o:2,s:'mel',d:'Bares do teu setor primeiro, com tempo de espera.',f:['I'],top:['t|Pede sem|fila'],body:['seg|Receber na cadeira|Retirar com senha','rows|3|Bar Norte 1,Bar Norte 2,Quiosque Gigante|5 min,12 min,3 min']},
{id:'D07',n:'Cardápio do bar',r:'/bar/pontos/:id',m:'dia',o:2,s:'mel',d:'Combos no topo, limite do dependente aparece se for filho.',top:['hdr|Bar Norte 1','chips|Combos|Lanches|Bebidas'],body:['cart|3','total|R$ 42|Pagar R$ 42']},
{id:'D08',n:'Pedido do bar',r:'/bar/pedidos/:id',m:'dia',o:2,s:'mel',d:'Senha grande, status e entrega na cadeira.',f:['N'],top:['ok|Pedido feito|Senha 084'],body:['tl|Recebido,Preparando,Saiu pra entrega,Entregue na A-14','btn2|Ver pedido']},
/* ---------- Sócio ---------- */
{id:'S01',n:'Sócio',r:'/socio',m:'soc',o:1,s:'mel',d:'Plano, situação das mensalidades, benefícios usados e atalho da carteirinha.',f:['I'],top:['t|Sócio|Vermelho'],body:['card|90|Carteirinha · Mariana Costa','banner|2 mensalidades em aberto|R$ 159,80','h|Teus benefícios','grid|3|6|Prioridade,Desconto loja,Tour meia,Eleições,Check-in,Inter TV']},
{id:'S02',n:'Planos lado a lado',r:'/socio/planos',m:'soc',o:1,s:'mel',d:'Comparação clara, 3 planos e tabela de benefícios.',top:['t|Seja|sócio'],body:['seg|Mensal|Anual','opts|3|1|Branco,Vermelho,Campeão do Mundo','h|O que muda','kv|6','btn|Quero ser sócio']},
{id:'S03',n:'Adesão',r:'/socio/planos (adesão)',m:'soc',o:1,s:'mel',d:'Em 3 passos: plano, dados/dependentes, pagamento com débito automático.',f:['I'],top:['hdr|Adesão','prog|Passo 3 de 3|100%'],body:['card|64|Plano Vermelho · R$ 79,90/mês','opts|3|0|Débito automático,Pix todo mês,Cartão','tog|Lembrete 3 dias antes|1','total|R$ 79,90|Confirmar adesão']},
{id:'S04',n:'Carteirinha digital',r:'/socio/carteirinha',m:'soc',o:1,s:'mel',d:'QR rotativo, na Wallet e na tela de bloqueio.',f:['N'],mode:'full',top:['hdr|Carteirinha','card|200|Carteirinha Vermelha · foto · nº','qr|140|Muda a cada 30 s','btns2|Adicionar à Wallet|Compartilhar']},
{id:'S05',n:'Mensalidades',r:'/socio, /carteira',m:'soc',o:1,s:'mel',d:'Histórico, comprovantes e pagar atrasadas em lote.',f:['I'],top:['hdr|Mensalidades'],body:['banner|2 em aberto|R$ 159,80','chk|3|Outubro,Novembro,Setembro · pago|1,1,0','total|R$ 159,80|Pagar com Pix']},
{id:'S06',n:'Trocar de plano',r:'/socio/planos',m:'soc',o:1,s:'mel',d:'Valor proporcional mostrado antes de confirmar.',top:['hdr|Trocar de plano'],body:['opts|3|2|Branco,Vermelho · atual,Campeão do Mundo','card|80|Diferença proporcional deste mês: R$ 22,40','btn|Trocar plano']},
{id:'S07',n:'Cancelar (com oferta)',r:'/socio/cancelar',m:'soc',o:1,s:'mel',d:'Motivo + oferta de retenção antes de sair; cancelar sempre possível (CDC).',f:['L'],top:['hdr|Cancelar plano'],body:['h|Por que tu quer sair?','opts|4|0|Preço,Não vou aos jogos,Mudei de cidade,Outro','banner|Fica 3 meses com 50%|Oferta pra ti','btn|Aceitar oferta','btn2|Continuar cancelamento']},
{id:'S08',n:'Eleições',r:'/socio/eleicoes',m:'soc',o:4,s:'mel',d:'Calendário, direito a voto e documentos.',top:['t|Eleições|do Inter'],body:['banner|Tu pode votar|Sócio há mais de 1 ano','tl|Inscrição de chapas,Debate,Votação,Resultado','rows|2|Edital,Regulamento']},
/* ---------- Família ---------- */
{id:'F01',n:'Família',r:'/familia',m:'fam',o:1,s:'mel',d:'Grupo familiar com status de cada um (sócio, idade, acesso próprio).',top:['t|Minha|família','img|110|Família no gramado'],body:['rows|4|Mariana · titular,Pedro · 9 anos,Ana · 5 anos,Carlos · 64 anos|Sócia Vermelha,Acesso próprio,Sem CPF,Sócio Branco','btn|Adicionar pessoa']},
{id:'F02',n:'Adicionar dependente',r:'/familia',m:'fam',o:1,s:'mel',d:'Bebê entra só com nome e data de nascimento, sem CPF.',f:['L'],top:['hdr|Adicionar à família'],body:['seg|Filho(a)|Pai/mãe|Outro','in|Nome','in|Data de nascimento','tog|Tem CPF?|0','btn|Adicionar']},
{id:'F03',n:'Sócio desde o berço',r:'/socio/certificado/:id',m:'fam',o:1,s:'mel',d:'Certificado pra compartilhar nas redes.',f:['N'],mode:'full',top:['sp|20','card|360|Certificado "Sócio desde o berço" · nome · data','btns|Salvar imagem|Compartilhar']},
{id:'F04',n:'Limites do dependente',r:'/familia',m:'fam',o:1,s:'mel',d:'Limite por semana no bar e na loja, o que pode comprar e aviso aos pais.',top:['hdr|Pedro · limites'],body:['prog|Gasto da semana|R$ 18 de R$ 50','in|Limite semanal|R$ 50','tog|Pode pedir no bar|1','tog|Pode comprar na loja|0','tog|Me avisar a cada compra|1','btn|Salvar']},
{id:'F05',n:'Acesso próprio (7+)',r:'/familia',m:'fam',o:1,s:'mel',d:'Código ou QR pra criança entrar no próprio celular com permissões dos pais.',f:['N','L'],top:['hdr|Acesso do Pedro'],body:['qr|160|Lê no celular do Pedro','tx|Ele vê ingressos, pontos e conteúdo. Pagamentos ficam com os teus limites.','btn2|Mandar código por mensagem']},
{id:'F06',n:'Escolinhas',r:'/escolinhas',m:'fam',o:3,s:'mel',d:'Matrícula, turmas, frequência, avaliações e fotos das aulas.',f:['I'],top:['t|Escolinha|do Pedro'],body:['tabs|Aulas|Frequência|Avaliação|Fotos','card|80|Sub-9 · terças e quintas, 18h','stat|92%|8,5|12'],menu:'Mais'},
/* ---------- Carteira ---------- */
{id:'C01',n:'Carteira',r:'/carteira',m:'car',o:0,s:'mel',d:'Saldo, contas do clube abertas e meios de pagamento num lugar só.',f:['I'],top:['t|Carteira|R$ 80,00'],body:['btns|Adicionar saldo|Pagar contas','h|Contas em aberto','rows|2|Mensalidade nov,Escolinha nov','h|Movimentações','rows|3']},
{id:'C02',n:'Adicionar saldo (Pix)',r:'/carteira',m:'car',o:0,s:'mel',d:'Valores rápidos e Pix copia e cola.',f:['I'],top:['hdr|Adicionar saldo'],body:['chips|R$ 20|R$ 50|R$ 100|Outro','qr|150|Pix · expira em 10 min','btn|Copiar código Pix']},
{id:'C03',n:'Cartões e pagamento em lote',r:'/carteira',m:'car',o:0,s:'mel',d:'Cartões salvos e pagar várias contas juntas com comprovante.',f:['I'],top:['hdr|Pagar contas'],body:['chk|3|Mensalidade nov,Escolinha nov,Tour 12/12|1,1,0','h|Pagar com','opts|2|0|Cartão •••• 4321,Pix','total|R$ 239|Pagar tudo']},
/* ---------- Loja ---------- */
{id:'L01',n:'Loja',r:'/loja',m:'loj',o:2,s:'fc',d:'Tela 13 aprovada + categorias em chips sobre o vermelho (Rodada 5). Lançamentos, licenciados com selo, preço de sócio.',f:['I'],top:['t|Explore|O manto novo'],body:['chips|Todos|Camisas|Treino|Infantil|Licenciados','shelf|2|190|Camisa I 2026,Camisa II 2026','h|Licenciados','shelf|3|80'],menu:'Loja'},
{id:'L02',n:'Produto',r:'/loja/produtos/:id',m:'loj',o:2,s:'fc',d:'Tela 14 aprovada: camisa num estúdio rosa (Rodada 5) + personalização nome e número com prévia.',top:['hdr|Camisa I 2026|♡','img|220|Camisa de costas MARIANA 10'],body:['price|R$ 389|Sócio paga R$ 349','chips|P|M|G|GG|XG','in|Nome e número|MARIANA 10','btn|Comprar R$ 389']},
{id:'L03',n:'Carrinho',r:'/loja/carrinho',m:'loj',o:2,s:'mel',d:'Frete por CEP ou retirada no estádio no dia do jogo; cupom.',f:['I'],top:['hdr|Sacola'],body:['cart|3','seg|Entregar|Retirar no Beira-Rio','in|CEP|98780-000','in|Cupom','total|R$ 987|Ir pro pagamento · R$ 987']},
{id:'L04',n:'Pedido a caminho',r:'/loja/pedidos/:id',m:'loj',o:2,s:'fc',d:'Tela 15 aprovada.',top:['ok|Pedido feito!|Nº 102.587 · +30 pontos'],body:['tl|Pedido confirmado,Separado,A caminho,Entregue','card|60|Rua das Flores, 120 · Santa Rosa']},
{id:'L05',n:'Meus pedidos',r:'/loja/pedidos',m:'loj',o:2,s:'mel',d:'Pedidos da loja e do bar juntos, com filtro.',top:['t|Meus|pedidos'],body:['chips|Tudo|Loja|Bar','rows|4|Nº 102.587,Senha 084 · bar,Nº 101.233,Nº 99.870|A caminho,Entregue,Entregue,Retirado'],menu:'Loja'},
/* ---------- Pontos e novas receitas ---------- */
{id:'P01',n:'Meus pontos',r:'/conquistas',m:'pts',o:3,s:'fc',d:'Tela 10 aprovada. Nível, histórico e o próximo prêmio.',top:['t|Meus pontos|1.300'],body:['card|80|Bola do jogo · liberada','h|Como tu ganhou','rows|3|Check-in,Missão,Cadastro'],menu:'Mais'},
{id:'P02',n:'Missões e ranking',r:'/conquistas',m:'pts',o:3,s:'mel',d:'Missões da semana, quiz e ranking geral, cidade e amigos.',top:['t|Missões|da semana'],body:['tabs|Missões|Ranking|Selos','rows|3|Vá ao Beira-Rio,Mestre da história,Palpiteiro|+150 pts,+40 pts,+30 pts','banner|Quiz da história|5 perguntas · +40']},
{id:'P03',n:'Prêmios',r:'/conquistas (recompensas)',m:'pts',o:3,s:'fc',d:'Tela 11 aprovada. Por pontos, leilões e sorteios.',f:['L'],top:['t|Ponto vira|prêmio'],body:['tabs|Por pontos|Leilões|Sorteios','photos|2|4|90']},
{id:'P04',n:'Troca do prêmio',r:'/conquistas (troca)',m:'pts',o:3,s:'fc',d:'Tela 12 aprovada.',top:['img|250|Bola autografada'],body:['price|1.300 pts|de 3.000','chips|Elenco 2026|Caixa|Certificado','btn|Trocar 1.300 pontos']},
{id:'P05',n:'Leilões',r:'/leiloes',m:'pts',o:3,s:'mel',d:'Artigos de jogo autenticados; sócio com acesso antecipado.',f:['L'],top:['t|Leilões|oficiais'],body:['photos|2|4|100']},
{id:'P06',n:'Leilão',r:'/leiloes/:id',m:'pts',o:3,s:'mel',d:'Lance nos 2 minutos finais estende o tempo; quem vence paga em 48 h.',f:['L'],top:['hdr|Camisa do gol|♡','img|200|Camisa autografada'],body:['bid|R$ 1.600|1d 02h','chips|R$ 1.650|R$ 1.700|R$ 1.800','btn|Dar lance R$ 1.650','tx|Certificado público de autenticidade']},
{id:'P07',n:'Certificado de autenticidade',r:'/autenticidade/:codigo',m:'pts',o:3,s:'mel',d:'Página pública: item ligado ao jogo, atleta e momento.',top:['hdr|Autenticidade'],body:['ok|Item autêntico|Cód. 0427','img|140|Foto do item','kv|6']},
{id:'P08',n:'Bolão',r:'/bolao',m:'pts',o:3,s:'mel',d:'Gratuito; prêmios só após autorização legal.',f:['L'],top:['t|Bolão|colorado'],body:['game|Palpitar|Rodada 38','tabs|Jogo|Mês|Temporada|Cidade|Amigos','rows|3']},
{id:'P09',n:'Prefeito da cidade',r:'/prefeitos',m:'pts',o:3,s:'mel',d:'Como funciona em 3 passos, a tua cidade em destaque e as outras com o prefeito atual, a proteção e o valor pra assumir.',f:['L','I'],top:['t|Prefeito|colorado'],body:['in|Buscar cidade','rows|4|Porto Alegre,Santa Rosa,Caxias do Sul,Pelotas|Protegido 12h,Disponível,R$ 220,R$ 140']},
{id:'P10',n:'Assumir a prefeitura',r:'/prefeitos/:slug',m:'pts',o:3,s:'mel',d:'Prévia do teu mural, frases prontas, três valores (cada um diz quanto o próximo paga pra te tirar), o que tu leva e o que não vem junto.',f:['L'],top:['hdr|Santa Rosa','img|150|Mural da cidade'],body:['stat|R$ 200|24 h|+10%','in|Tua oferta|R$ 220','btn|Assumir por R$ 220']},
{id:'P11',n:'Indique e ganhe',r:'/indique',m:'pts',o:3,s:'mel',d:'Link e QR pessoal; crédito de 10 a 20% por 12 meses.',f:['N'],top:['t|Indique|e ganhe'],body:['qr|130|Teu convite','btns|Copiar link|Compartilhar','h|Teus indicados','rows|2']},
{id:'P12',n:'Parceiros',r:'/parceiros',m:'pts',o:3,s:'mel',d:'Ofertas de parceiros que rendem pontos e uma parte pro clube; categorias em chips iguais aos da Loja.',f:['I'],top:['t|Ofertas|pra colorados'],body:['chips|Tudo|Chip|Seguro|Cartão','photos|2|4|80']},
/* ---------- Conteúdo ---------- */
{id:'N01',n:'Inter TV',r:'/videos',m:'con',o:4,s:'fc',d:'Tela 16 aprovada + Rádio Inter+ e conteúdo exclusivo de sócio.',top:['t|Inter TV|Ao vivo agora','img|190|Time saindo do túnel'],body:['chips|Entrevistas|Base|Gols|Rádio','shelf|2|100|Coletiva,Vestiário'],menu:'Inter TV'},
{id:'N02',n:'Ao vivo / Rádio',r:'/ao-vivo, /videos/:id',m:'con',o:4,s:'mel',d:'Player com rádio em segundo plano e tela bloqueada.',f:['N'],top:['hdr|Rádio Inter+','img|220|Capa da jornada'],body:['prog|Ao vivo|100%','stat|◁◁|❚❚|▷▷','tx|Continua tocando com a tela bloqueada']},
{id:'N03',n:'Notificação',r:'push do celular',m:'con',o:4,s:'fc',d:'Tela 17 aprovada. Gol, escalação, abertura de vendas.',f:['N'],mode:'lock'},
{id:'N04',n:'Notícias',r:'/noticias',m:'con',o:4,s:'mel',d:'Selo "primeiro no app" e exclusivas de sócio.',top:['t|Notícias|primeiro aqui'],body:['chips|Tudo|Masculino|Gurias|Sócio','img|150|Destaque','rows|3'],menu:'Inter TV'},
{id:'N05',n:'Notícia',r:'/noticias/:id',m:'con',o:4,s:'fc',d:'Tela 18 aprovada.',top:['hdr|Primeiro no app|⤴','img|200|Fachada à noite com o letreiro'],body:['h|Treino aberto no Beira-Rio no sábado','p|5']},
{id:'N06',n:'Gurias Coloradas',r:'/feminino',m:'con',o:4,s:'mel',d:'Casa própria do feminino: jogos, elenco, campanha de apoio.',top:['t|Gurias|Coloradas'],body:['game|Ingressos|Gauchão Feminino','banner|Sócio apoia as Gurias|Contribuição avulsa','h|Elenco','shelf|3|90']},
{id:'N07',n:'Elenco',r:'/atletas',m:'con',o:4,s:'mel',d:'Masculino, feminino e base, com seguir atleta.',top:['t|Elenco|2026'],body:['tabs|Masculino|Gurias|Base','photos|3|6|90']},
{id:'N08',n:'Atleta',r:'/atletas/:id',m:'con',o:4,s:'mel',d:'Ficha, estatísticas e botão seguir.',top:['hdr|Atleta|♡','img|200|Foto do atleta'],body:['stat|28 jogos|9 gols|4 assist.','btn|Seguir','kv|6']},
{id:'N09',n:'Papéis de parede',r:'/wallpapers',m:'con',o:4,s:'mel',d:'Exclusivos, pra celular e computador.',f:['N'],top:['t|Papéis|de parede'],body:['photos|3|6|130']},
/* ---------- Perfil e comunidade ---------- */
{id:'U01',n:'Meu perfil · Minha história',r:'/perfil',m:'com',o:4,s:'mel',d:'Fotos, memórias e itens raros, com privacidade por foto.',top:['av|Mariana Costa|Sócia desde 2009|⚙','stat|142 jogos|38 fotos|3 selos'],body:['tabs|Fotos|Itens raros|Selos','photos|3|6|90']},
{id:'U02',n:'Dados e privacidade',r:'/perfil/editar',m:'com',o:0,s:'mel',d:'Dados, veículos, senha e consentimentos LGPD; baixar e apagar meus dados.',f:['L'],top:['hdr|Dados e privacidade'],body:['rows|4|Meus dados,Veículos,Senha e biometria,Consentimentos','tog|Perfil público|0','btn2|Baixar meus dados','tx|Excluir minha conta']},
{id:'U03',n:'Nova memória',r:'/perfil/fotos/nova',m:'com',o:4,s:'mel',d:'Foto ou item raro com ano, origem e história; passa por moderação.',top:['hdr|Nova memória'],body:['img|170|Escolher foto','in|Jogo ou ano','in|A história','seg|Pública|Amigos|Só eu','btn|Publicar']},
{id:'U04',n:'Torcedores',r:'/torcedores',m:'com',o:4,s:'mel',d:'Encontrar e seguir colorados.',top:['t|Torcedores|colorados'],body:['in|Buscar torcedor','rows|4']},
{id:'U05',n:'Ver memória',r:'nova',m:'com',o:4,s:'nova',d:'A memória aberta: foto inteira, na proporção real e com toda a largura da tela (na grade ela aparece cortada em 4:5).',top:['hdr|Memórias'],body:['img|220|Foto inteira','tx|Legenda','chips|Jogo|Pessoas|Lugar']},
/* ---------- Clube e atendimento ---------- */
{id:'A01',n:'Clube',r:'/clube',m:'clu',o:4,s:'mel',d:'Benefícios, documentos, estatuto e perguntas frequentes.',top:['t|O clube|Inter'],body:['tabs|Benefícios|Documentos|Dúvidas','rows|4']},
{id:'A02',n:'Tour do Beira-Rio',r:'/tour',m:'clu',o:3,s:'mel',d:'Datas, meia pra sócio e compra direta.',f:['I'],top:['t|Tour do|Beira-Rio','img|150|Museu e estádio'],body:['chips|Sáb 12|Dom 13|Seg 14','opts|2|0|Inteira · R$ 50,Sócio · R$ 25','btn|Comprar tour']},
{id:'A03',n:'Atendimento',r:'/atendimento',m:'clu',o:4,s:'mel',d:'Canais, plantão em dia de jogo e meus chamados.',top:['t|Como|a gente ajuda?'],body:['banner|Plantão de jogo aberto|Até 1h depois do apito','grid|3|3|Chat,Chamado,Ouvidoria','h|Meus chamados','rows|2']},
{id:'A04',n:'Nova manifestação',r:'/atendimento/ouvidoria/nova',m:'clu',o:4,s:'mel',d:'Tipo, relato, anexo e opção anônima; protocolo OUV.',f:['L'],top:['hdr|Ouvidoria'],body:['chips|Reclamação|Sugestão|Elogio|Denúncia','in|Conta o que aconteceu','in|Anexo','tog|Enviar anônimo|0','btn|Enviar']},
{id:'A05',n:'Protocolo',r:'/atendimento/ouvidoria/:protocolo',m:'clu',o:4,s:'mel',d:'Prazo, resposta, avaliação e reabrir em até 7 dias.',top:['hdr|OUV-2026-0153'],body:['tl|Recebida,Em análise,Respondida','chat|3','btns|Reabrir|Avaliar']},
/* ---------- Colorada Segura ---------- */
{id:'G01',n:'Colorada Segura',r:'/segura',m:'seg',o:1,s:'mel',d:'Um toque manda setor, portão, cadeira e localização. Modo silencioso.',f:['S','N'],mode:'full',top:['hdr|Colorada Segura','sos|Preciso de ajuda agora','tog|Modo silencioso|0','grid|3|3|Relatar,Pontos seguros,Volta segura','tx|Em perigo imediato, liga 190']},
{id:'G02',n:'Ajuda a caminho',r:'/segura',m:'seg',o:1,s:'mel',d:'Confirmação discreta, equipe a caminho, chat com a central.',f:['S'],top:['ok|A equipe tá indo|Setor Inf. Norte · A-14'],body:['chat|3','btns|Cancelar pedido|Ligar 190']},
{id:'G03',n:'Relato',r:'/segura/relatar',m:'seg',o:1,s:'mel',d:'Anônimo ou testemunha, onde aconteceu, protocolo SEG.',f:['S','L'],top:['hdr|Fazer relato'],body:['seg|Comigo|Testemunha','chips|No estádio|No entorno|No caminho|Na internet','in|O que aconteceu','tog|Anônimo|1','btn|Enviar relato']},
{id:'G04',n:'Volta segura',r:'/segura (volta)',m:'seg',o:1,s:'mel',d:'Compartilha o trajeto com pessoas de confiança até chegar em casa.',f:['S','N'],top:['hdr|Volta segura','img|200|Mapa do trajeto'],body:['rows|2|Mãe,Ana|Recebe tua localização,Recebe tua localização','btn|Cheguei bem']},
/* ---------- Estados ---------- */
{id:'X01',n:'Carregando',r:'todas',m:'est',o:0,s:'nova',d:'Esqueleto das telas no lugar de "Abrindo o Inter+...".',top:['t|…|…'],body:['card|120|','p|3','card|80|'],menu:'Início'},
{id:'X02',n:'Lista vazia',r:'todas',m:'est',o:0,s:'nova',d:'Vazio com motivo e próximo passo ("Ainda sem ingressos · Ver jogos").',top:['t|Meus|ingressos'],body:['sp|40','img|120|Ilustração leve','h|Ainda sem ingressos','tx|Quando tu comprar, eles aparecem aqui.','btn|Ver próximos jogos'],menu:'Jogos'},
{id:'X03',n:'Sem internet',r:'todas',m:'est',o:0,s:'nova',d:'Aviso fixo; ingresso, carteirinha e vaga continuam abrindo.',f:['N'],top:['banner|Tu tá sem internet|Ingresso e carteirinha funcionam assim mesmo'],body:['ticket|Inter x Minuano','btn|Abrir QR']},
{id:'X04',n:'Erro no pagamento',r:'compras',m:'est',o:0,s:'nova',d:'O que aconteceu, o que fazer e nada cobrado.',f:['I'],top:['bad|Pagamento não passou|Nada foi cobrado'],body:['tx|O banco recusou o cartão •••• 4321. Tenta outro cartão ou Pix.','btn|Pagar com Pix','btn2|Trocar cartão']},
{id:'X05',n:'Instalar o app',r:'/mais (Instalar app)',m:'est',o:0,s:'mel',d:'Instalação pela loja (Apple/Google) ou atalho na tela inicial.',f:['N'],top:['t|Inter+|no teu celular'],body:['img|160|Celular com o ícone','rows|2|App Store,Google Play','tx|Ou adiciona à tela inicial']},
/* ---------- Operação ---------- */
{id:'O01',n:'Portão · leitura',r:'/portao',m:'ope',o:0,s:'mel',d:'Operador lê o QR pela câmera; contagem de entradas do portão.',f:['N','I'],mode:'full',top:['hdr|Portão 7','cam|Aponte pro QR','stat|1.284 entradas|+38 por min']},
{id:'O02',n:'Portão · resultado',r:'/portao',m:'ope',o:0,s:'mel',d:'Verde ou vermelho em tela cheia, motivo e próximo.',f:['I'],top:['ok|Liberado|Mariana Costa · Inteira · A-14'],body:['card|70|Ingresso 1 de 3 · Portão 7','btn|Ler próximo']},
{id:'O03',n:'Bar e loja · fila',r:'/operador',m:'ope',o:2,s:'mel',d:'Fila de pedidos com avanço de status e entrega na cadeira.',top:['t|Bar Norte 1|12 pedidos'],body:['tabs|Novos|Preparando|Prontos','rows|4|Senha 084,Senha 085,Senha 086,Senha 087|A-14 · cadeira,Retirada,B-02 · cadeira,Retirada']},
{id:'O04',n:'Central de segurança',r:'/seguranca',m:'ope',o:1,s:'mel',d:'Pedidos de ajuda ao vivo com local; registra quem abriu cada caso.',f:['S'],top:['t|Central|Colorada Segura'],body:['banner|1 pedido agora|Inf. Norte · A-14 · há 1 min','rows|3|SEG-0091,SEG-0090,SEG-0088|Em atendimento,Encerrado,Encerrado']},
{id:'O05',n:'Painel do clube',r:'/admin',m:'ope',o:0,s:'mel',wide:true,d:'Vendas, sócios e presença em tempo real; gestão de conteúdo e novas receitas.',body:['h|Inter x Minuano · hoje','stat|38.412 check-ins|R$ 1,2 mi|126.947 sócios','chart|140','h|Últimas vendas','rows|3']},
/* ---------- Onda 5 · telas que faltam (02/12, pedido do Mestre: o que hoje é janelinha ou aviso e precisa de tela própria) ---------- */
{id:'E08',n:'Nova senha',r:'/redefinir-senha',m:'ent',o:5,s:'nova',d:'Depois do código (E06), a pessoa cria a senha nova. Hoje o app só avisa "entra com a senha nova".',top:['hdr|Nova senha'],body:['in|Senha nova','in|Repete a senha','tx|8 caracteres · um número · as duas iguais','btn|Salvar e entrar']},
{id:'L06',n:'Pagamento da loja',r:'/loja/carrinho',m:'loj',o:5,s:'nova',d:'Escolher como pagar a sacola (Pix, cartão, saldo) antes do Pedido feito. Hoje a sacola paga direto no Pix.',top:['hdr|Como tu quer pagar?'],body:['opts|Pix copia e cola|Cartão •••• 4321|Saldo Inter+','kv|Produtos|R$ 987','kv|Entrega|Grátis','total|R$ 987','btn|Pagar R$ 987']},
{id:'L07',n:'Acompanhar entrega',r:'/loja/pedidos/:id',m:'loj',o:5,s:'nova',d:'Rastreio do pedido da loja, passo a passo, com previsão. Hoje é um aviso.',top:['hdr|Pedido Nº 102.587'],body:['tl|Confirmado|Separado|A caminho|Entregue','kv|Previsão|Sexta, 12/12','kv|Endereço|Rua das Flores, 120','btn2|Falar com a loja']},
{id:'C04',n:'Comprovante',r:'/carteira/:id',m:'car',o:5,s:'nova',d:'Comprovante de qualquer pagamento (carteira, mensalidade, bar, loja), com compartilhar. Hoje abre numa janelinha.',top:['hdr|Comprovante'],body:['ok|Pago','price|R$ 79,90','kv|Quando|05/10 · débito','kv|Autenticação|A8F3-22C1-90BE','btn|Compartilhar comprovante']},
{id:'C05',n:'Cartões e Pix',r:'/carteira/ajustes',m:'car',o:5,s:'nova',d:'Formas de pagamento salvas: cartões, chave Pix, débito automático e qual é a principal. Hoje a engrenagem da carteira leva pra Dados e privacidade.',top:['hdr|Cartões e Pix'],body:['rows|3|Cartão •••• 4321,Débito automático,Pix|Principal,Conta •••• 0815,Copia e cola','btn2|Adicionar cartão']},
{id:'S09',n:'Histórico do sócio',r:'/socio/pagamentos',m:'soc',o:5,s:'nova',d:'Todas as mensalidades pagas e em aberto, com comprovante. Hoje é uma janelinha no S05.',top:['hdr|Pagamentos do plano'],body:['rows|5|Novembro,Outubro,Setembro,Agosto,Julho|Em aberto,Venceu 05/11,Pago,Pago,Pago']},
{id:'S10',n:'Chapa',r:'/socio/eleicoes/:chapa',m:'soc',o:5,s:'nova',d:'Propostas, quem é quem e o debate de cada chapa das eleições. Hoje é uma janelinha.',top:['hdr|Chapa 1 · Inter de Todos'],body:['av|Helena Vargas · presidente','rows|3|Proposta 1,Proposta 2,Proposta 3','btn2|Ver o debate na Inter TV']},
{id:'F07',n:'Pessoa da família',r:'/familia/:id',m:'fam',o:5,s:'nova',d:'Ficha de cada pessoa (Ana, Carlos, quem chegar): plano, meia-entrada, acesso, documento. Hoje é uma janelinha.',top:['hdr|Carlos · 64 anos'],body:['av|Sócio Branco desde 1998','kv|Ingresso|Meia-entrada 60+','kv|Celular|Tem o Inter+','btn2|Ver o perfil dele']},
{id:'F08',n:'Escolinha · frequência e avaliação',r:'/escolinhas/:id',m:'fam',o:5,s:'nova',d:'Frequência do mês, nota do professor e fotos da turma, nas abas da Escolinha. Hoje cada aba abre uma janelinha.',top:['hdr|Escolinha do Pedro'],body:['chips|Aulas|Frequência|Avaliação|Fotos','rows|4|03/11,05/11,10/11,12/11|Presente,Presente,Presente,Faltou']},
{id:'U06',n:'Perfil de outro torcedor',r:'/torcedores/:id',m:'com',o:5,s:'nova',d:'Perfil de quem tu segue (ou não): memórias públicas em grade 4:5, seguir, jogos em comum. Hoje é uma janelinha.',top:['hdr|Rafael Souza'],body:['av|@rafa.colorado · Santa Rosa','btn|Seguir','grid|6']},
{id:'U07',n:'Memória de outro torcedor',r:'/torcedores/:id/memorias/:m',m:'com',o:5,s:'nova',d:'A memória de outra pessoa aberta inteira, no jeito da U05, com curtir e guardar. Hoje abre só a foto.',top:['hdr|Memórias'],body:['img|300|Foto inteira','tx|@rafa.colorado · Beira-Rio · 2024','btns|Curtir|Guardar']},
{id:'U08',n:'Editar perfil',r:'/perfil/editar',m:'com',o:5,s:'nova',d:'Foto, nome, @, apresentação e quem vê o perfil. Hoje avisa que não dá pra editar.',top:['hdr|Editar perfil'],body:['av|Trocar foto','in|Nome','in|@usuario','in|Apresentação','tog|Perfil fechado|1','btn|Salvar']},
{id:'U09',n:'Meus dados',r:'/perfil/dados',m:'com',o:5,s:'nova',d:'Nome, CPF, e-mail, celular, endereço e gênero, com edição. Hoje é uma janelinha em Dados e privacidade.',top:['hdr|Meus dados'],body:['in|Nome completo','in|CPF','in|E-mail','in|Celular','in|Gênero','in|Endereço','btn|Salvar']},
{id:'U10',n:'Senha e biometria',r:'/perfil/seguranca',m:'com',o:5,s:'nova',d:'Trocar a senha, ligar a digital ou o rosto, ver os aparelhos conectados.',top:['hdr|Senha e biometria'],body:['tog|Entrar com a digital ou o rosto|1','btn2|Trocar a senha','h|Aparelhos','rows|2|Este celular,Computador · Porto Alegre|Agora,Há 3 dias']},
{id:'U11',n:'Consentimentos e veículos',r:'/perfil/consentimentos',m:'com',o:5,s:'nova',d:'Os 3 consentimentos (notícias, ofertas, localização) e os veículos do estacionamento numa tela só, com histórico de quando mudou.',top:['hdr|Consentimentos'],body:['tog|Notícias e avisos de jogo|1','tog|Ofertas da loja e de parceiros|0','tog|Minha localização no estádio|0','h|Veículos','rows|1|IHU-2B19|Principal']},
{id:'I07',n:'Ajustes de notificação',r:'/notificacoes/ajustes',m:'ini',o:5,s:'nova',d:'O que avisa e quando, com os textos já aprovados na r6-d4 ("Gol do Inter", "Escalação", "Vendas abertas", "Eleições do clube"). Hoje a engrenagem leva pra Dados e privacidade.',top:['hdr|Ajustes de notificação'],body:['tog|Gol do Inter|1','tog|Escalação|1','tog|Vendas abertas|1','tog|Eleições do clube|0','tx|Nada novo por aqui. Quando tiver gol, escalação ou venda aberta, tu fica sabendo primeiro.']},
{id:'I08',n:'Resultados da busca',r:'/busca?q=',m:'ini',o:5,s:'nova',d:'Resultados por tipo (jogos, loja, notícias, atletas, serviços) e "nada encontrado". Hoje a busca só lista telas do app.',top:['hdr|“camisa”'],body:['chips|Tudo|Loja|Notícias|Atletas','rows|4|Camisa I 2026,Camisa II 2026,Camisa I Infantil,Notícia: camisa nova|Loja,Loja,Loja,Notícias']},
{id:'P13',n:'Quiz do Inter',r:'/conquistas/quiz',m:'pts',o:5,s:'nova',d:'5 perguntas, uma por tela, com acerto e erro na hora e o resultado em pontos. Hoje é uma janelinha.',top:['hdr|Pergunta 1 de 5'],body:['prog|1 de 5|20%','h|Em que ano o Inter foi fundado?','opts|1909|1919|1903','btn|Responder']},
{id:'P14',n:'Ranking e selos',r:'/conquistas/ranking',m:'pts',o:5,s:'nova',d:'Ranking da semana (amigos, cidade, geral) e os selos ganhos, nas abas das Missões. Hoje cada aba abre uma janelinha.',top:['hdr|Ranking da semana'],body:['chips|Amigos|Santa Rosa|Geral','rows|4|1º Carlos Costa,2º Tu,3º Rafael Souza,4º Júlia Martins|620 pts,610 pts,410 pts,380 pts']},
{id:'P15',n:'Meus lances',r:'/leiloes/meus',m:'pts',o:5,s:'nova',d:'Os leilões em que tu deu lance, quem tá ganhando, quanto falta, e os outros lotes abertos. Hoje os outros lotes abrem uma janelinha.',top:['hdr|Meus lances'],body:['rows|3|Camisa do gol,Bola do jogo,Chuteira autografada|Teu lance é o maior,Passaram teu lance,Termina amanhã']},
{id:'P16',n:'Palpite do bolão',r:'/bolao/:jogo',m:'pts',o:5,s:'nova',d:'Palpite da rodada do bolão (placar e craque) numa tela própria, no jeito do Teu palpite (J12). Hoje é uma janelinha.',top:['hdr|Rodada 38'],body:['game|Minuano x Inter','chips|1 x 0|2 x 1|1 x 1|0 x 1','btn|Confirmar palpite']},
{id:'P17',n:'Prefeito de outra cidade',r:'/prefeitos/:cidade',m:'pts',o:5,s:'nova',d:'O mural das outras cidades (Porto Alegre, Caxias, Pelotas…). Hoje só Santa Rosa abre.',top:['hdr|Porto Alegre'],body:['card|Prefeita: Bia M.|Protegida por 12 h','btn|Oferecer mais']},
{id:'P18',n:'Oferta do parceiro',r:'/parceiros/:slug',m:'pts',o:5,s:'nova',d:'Detalhe da oferta de cada parceiro, regras e como ativar. Hoje é uma janelinha.',top:['hdr|Conecta Sul'],body:['img|140|Logo do parceiro','tx|Chip com 20 GB por R$ 39,90','kv|Pontos|+300','btn|Ativar oferta']},
{id:'A06',n:'Chat do plantão',r:'/atendimento/plantao',m:'clu',o:5,s:'nova',d:'Conversa com o plantão de jogo, com protocolo. Hoje é uma janelinha de chat.',top:['hdr|Plantão de jogo'],body:['chat|5','in|Escreve tua mensagem']},
{id:'A07',n:'Meus chamados',r:'/atendimento/chamados',m:'clu',o:5,s:'nova',d:'Todos os chamados e manifestações, com situação e prazo. Hoje é uma janelinha.',top:['hdr|Meus chamados'],body:['rows|3|OUV-2026-0153,CHA-4821,CHA-3307|Respondida,Aberto,Resolvido']},
{id:'A08',n:'Documentos e dúvidas',r:'/clube/documentos',m:'clu',o:5,s:'nova',d:'Estatuto, regulamentos, balanço e perguntas frequentes, nas abas do Clube. Hoje cada aba abre uma janelinha.',top:['hdr|Documentos do clube'],body:['chips|Documentos|Dúvidas','rows|3|Estatuto social,Regulamento das eleições,Balanço 2025|PDF · 2,1 MB,PDF · 640 KB,PDF · 3,4 MB']},
{id:'O06',n:'Portão · digitar código',r:'/portao/codigo',m:'ope',o:5,s:'nova',d:'Quando o QR não lê: o operador digita o código do ingresso e confere. Hoje é uma janelinha.',top:['hdr|Digitar código'],body:['in|Código do ingresso','kb|','btn|Conferir']},
];
window.FLOWS=[
 ['Criar conta','E01,E03,E07,E04,E05'],
 ['Comprar ingresso pra família','I01,J01,J02,J03,J05,J06'],
 ['Entrar no estádio','I02,I06,J08,O01,O02,D02,D03'],
 ['Pedir no bar com limite do filho','D03,D06,D07,F04,D08'],
 ['Virar sócio','S02,S03,S04'],
 ['Pagar mensalidade atrasada','S01,S05,C03'],
 ['Ponto vira prêmio','P01,P03,P04'],
 ['Loja com retirada no estádio','L01,L02,L03,L04'],
 ['Pedir ajuda no estádio','G01,G02,O04'],
];

/* Navegação do protótipo: [texto do elemento ou @seletor, tela de destino]. 'back' volta uma tela. */
window.GLOBAL_LINKS=[
 ['@.menu span:nth-child(1)','I01'],['@.menu span:nth-child(2)','J01'],['@.menu span:nth-child(3)','L01'],['@.menu span:nth-child(4)','N01'],['@.menu span:nth-child(5)','I03'],
 ['@[data-ic=back]','back'],['@[data-ic=x]','back'],['‹','back'],['×','back'],
 ['@[data-ic=search]','I04'],['@[data-ic=wallet]','I06'],['⌕','I04'],['▣','I06']
];
window.LINKS={
 E01:[['Começar','E03'],['Já tenho conta','E02']],
 E02:[['Entrar','I01'],['Esqueci minha senha','E06'],['Criar conta','E03'],['Google','I01'],['Apple','I01']],
 E03:[['Continuar','E07']], E07:[['Continuar','E04']], E04:[['Criar conta','E05']], E05:[['Ir pro Inter+','I01']], E06:[['Confirmar','E02']],
 I01:[['Comprar ingresso','J02'],['Ingresso','J07'],['Check-in','D01'],['Prêmios','P03'],['Loja','L01'],['1.250 pontos','P01'],['Gurias Coloradas','N06'],['@.av','U01'],['@.avc','U01']],
 I02:[['Abrir QR','J08'],['Minha vaga','D05'],['Pedir no bar','D06']],
 I06:[['Abrir QR','J08']],
 I03:[['Ingresso','J07'],['Check-in','D01'],['Prêmios','P03'],['Loja','L01'],['Inter TV','N01'],['Notícias','N04'],['Sócio','S01'],['Família','F01'],['Bolão','P08'],['Leilões','P05'],['Estacionar','D04'],['Colorada Segura','G01'],['Carteirinha','S04'],['Carteira','C01'],['Meus pedidos','L05']],
 I04:[['Pedir no bar','D06'],['Minha vaga','D05'],['Ouvidoria','A03'],['Colorada Segura','G01'],['Carteirinha','S04'],['Tour','A02'],['Inter x Minuano','J02'],['Camisa I 2026','L02'],['Bar','D06'],['Vaga','D05']],
 I05:[],
 C01:[['Adicionar saldo','C02'],['Pagar contas','C03']], C02:[['Copiar código Pix','C01']], C03:[['Pagar tudo','C01']],
 X02:[['Ver próximos jogos','J01']], X03:[['Abrir QR','J08']], X04:[['Pagar R$ 120 com Pix','J06'],['Pagar com Pix','J06'],['Trocar cartão','J05']],
 O01:[['@.camv','O02'],['@.cam','O02']], O02:[['Ler próximo','O01']],
 J01:[['Ingressos','J02'],['13 DEZ · Inter x Minuano','J02']], J02:[['Escolher setor','J03'],['Palpite do jogo','J12']],
 J03:[['Pagar','J05']], J05:[['Pagar R$ 120','J06']], J06:[['Abrir QR','J08'],['Adicionar à Wallet','S04']],
 J07:[['Inter x Minuano','J08'],['@.tk','J08']], J08:[], J09:[['Transferir','J07']], J10:[['Colocar à venda','J07']],
 D01:[['Vou no jogo','J08'],['Não vou, liberar meu lugar','J10']], D02:[['Teu lugar A-14','D03'],['Bar 60 m','D06']], D03:[['Pedir no bar','D06']],
 D04:[['Reservar vaga · R$ 40','D05']], D06:[['Bar Norte 1','D07'],['Bar Norte 2','D07'],['Quiosque Gigante','D07']], D07:[['Pagar R$ 42','D08']],
 S01:[['Carteirinha · Mariana Costa','S04'],['@.ui-ban','S05'],['@.ui-tile:nth-child(4)','S08']], S02:[['Quero ser sócio','S03']], S03:[['Confirmar adesão','S04']],
 S05:[['Pagar com Pix','C02']], S06:[['Trocar plano','S01']], S07:[['Aceitar oferta','S01'],['Continuar cancelamento','S01']],
 F01:[['Adicionar pessoa','F02'],['Pedro · 9 anos','F04'],['Ana · 5 anos','F03']], F02:[['Adicionar','F01']], F04:[['Salvar','F01']],
 L01:[['@.sh','L02']], L02:[['Comprar R$ 389','L03']], L03:[['Ir pro pagamento · R$ 987','L04']], L05:[['Nº 102.587','L04']],
 P01:[['Check-in','P02'],['Missão','P02']], P02:[], P03:[['@.pc','P04']], P04:[['Trocar 1.300 pontos','P01']],
 P05:[['@.pc','P06']], P06:[['Dar lance R$ 1.650','P05']], P08:[['Palpitar','J12']], P09:[['Santa Rosa','P10'],['Porto Alegre','P10']], P10:[['Assumir por R$ 220','P09']],
 N01:[['@.sh','N02']], N04:[['@.rw','N05'],['@.ph-img','N05']], N06:[['Ingressos','J02']],
 A03:[['Ouvidoria','A04'],['Chamado','A04']], A04:[['Enviar','A05']],
 G01:[['@.sos','G02'],['Relatar','G03'],['Volta segura','G04']], G03:[['Enviar relato','G01']], G04:[['Cheguei bem','G01']],
 U01:[['@.rb.sm','U02']], X01:[], X05:[]
};
/* Rodada 3 · navegação das telas da Onda 1 */
Object.assign(window.LINKS,{"J01": [["Ingressos", "J02"], ["13 DEZ · Inter x Minuano", "J02"], ["Inter x Minuano", "J02"]], "J02": [["Escolher setor", "J03"], ["Palpite do jogo", "J12"], ["Como chegar", "D04"]], "J06": [["Abrir QR", "J08"], ["Adicionar à Wallet", "S04"], ["@[data-ic=users]", "F01"]], "G02": [["Cancelar pedido", "G01"]], "G01": [["@.sos", "G02"], ["Relatar", "G03"], ["Volta segura", "G04"]], "D02": [["@.g2 .rcard:nth-child(1)", "D03"], ["@.g2 .rcard:nth-child(2)", "D06"]], "S01": [["Carteirinha · Mariana Costa", "S04"], ["@.ui-ban", "S05"], ["@.ui-tile:nth-child(4)", "S08"], ["Trocar de plano", "S06"], ["Cancelar plano", "S07"]], "S05": [["Pagar R$ 159,80 com Pix", "C02"]], "I06": [["Abrir QR", "J08"], ["Carteirinha", "S04"], ["Vaga", "D05"], ["@.ux-x", "back"]], "J07": [["Inter x Minuano", "J08"], ["@.ticket", "J08"], ["Transferir", "J09"], ["Revender", "J10"]], "J09": [["Transferir ingresso", "J07"]], "J10": [["Colocar à venda", "J07"]], "F01": [["Adicionar pessoa", "F02"], ["Pedro · 9 anos", "F04"]], "F02": [["Adicionar o Bento", "F03"]], "F04": [["Salvar limites", "F01"], ["Acesso no celular dele", "F05"]]});
/* Rodada 4 · navegação das telas da Onda 2 */
Object.assign(window.LINKS,{"L01": [["@.ds-hero", "L02"], ["Camisa I 2026", "L02"], ["@[data-ic=search]", "I04"]], "L02": [["Comprar R$ 389", "L03"], ["@[data-ic=bag]", "L03"]], "L03": [["Ir pro pagamento · R$ 987", "L04"], ["@.ux-th", "L02"], ["Camisa I 2026", "L02"]], "L04": [["Ver meus pedidos", "L05"], ["@.ux-hlp", "A03"]], "L05": [["@.ux-or[data-k=\"102587\"]", "L04"], ["Nº 102.587", "L04"], ["Nº 102.587 · Loja", "L04"], ["@.ux-or[data-k=\"084\"]", "D08"], ["Senha 084 · Bar Norte 1", "D08"], ["@.ux-or[data-k=\"101233\"]", "L04"], ["@.ux-or[data-k=\"99870\"]", "L04"], ["@[data-ic=bag]", "L03"]], "D06": [["Bar Norte 1", "D07"], ["Bar Norte 2", "D07"], ["Quiosque Gigante", "D07"]], "D07": [["Pagar R$ 42", "D08"], ["@.ui-lim", "F04"]], "D08": [["Ver meus pedidos", "L05"], ["Bar Norte 1", "D07"]], "O03": [["Começar a preparar", "D08"]], "D04": [["Reservar vaga · R$ 40", "D05"], ["Trocar", "U02"]], "D05": [["Como chegar", "J11"]]});
/* Rodada 5 · navegação das telas da Onda 3 */
Object.assign(window.LINKS,{"P03": [["@.pc", "P04"], ["Leilões", "P05"], ["1.300 pts", "P01"]], "P04": [["Trocar 1.300 pontos", "P01"], ["Certificado nº 0427", "P07"]], "P01": [["Check-in", "P02"], ["Missão", "P02"], ["Missões", "P02"], ["Missão da semana", "P02"], ["@.ux5-lib", "P04"], ["@.ux5-nx", "P03"]], "P02": [["@.ux5-ms[data-k=jogo]", "J01"], ["@.ux5-ms[data-k=bolao]", "P08"], ["1.300 pts", "P01"]], "P08": [["Palpitar", "J12"]], "P05": [["@.pc", "P06"]], "P06": [["Dar lance R$ 1.650", "P05"], ["Certificado público de autenticidade", "P07"]], "P07": [["Ver o leilão", "P06"]], "P09": [["Ver Santa Rosa", "P10"], ["Santa Rosa", "P10"], ["@.wr5-mine", "P10"], ["@.wr5-city[data-k=\"poa\"]", "P10"], ["@.wr5-city[data-k=\"cx\"]", "P10"], ["@.wr5-city[data-k=\"pel\"]", "P10"]], "P10": [["Assumir por R$ 220", "P09"]], "P11": [["@.dev5-ind.dev5-on", "C01"]], "P12": [["@.dev5-pts", "P01"], ["@.dev5-ban", "P11"]], "F06": [["Pagar R$ 160 com Pix", "C03"], ["@.av", "F04"]], "A02": [["Pagar R$ 50 com Pix", "C02"]], "L01": [["@.ds-hero", "L02"], ["Camisa I 2026", "L02"], ["@[data-ic=search]", "I04"]], "L02": [["Comprar R$ 389", "L03"], ["@[data-ic=bag]", "L03"]]});
/* Rodada 6 · navegação das telas da Onda 4 */
Object.assign(window.LINKS,{"N01": [["@[data-k=live]", "N02"], ["@.sh", "N02"], ["Rádio", "N02"], ["@.ds6-rad", "N02"], ["Rádio Inter+ · Pré-jogo", "N02"]], "N02": [["TV ao vivo", "N01"]], "N04": [["@.rw", "N05"], ["@.ph-img", "N05"], ["@.ds6-top", "N05"], ["Gurias", "N06"], ["@[data-ic=search]", "I04"]], "N05": [["Gerar meu ingresso", "J07"]], "I05": [["@[data-ic=gear]", "U02"], ["@.ux6-nt[data-k=j]", "J02"], ["@.ux6-nt[data-k=l]", "L04"], ["@.ux6-nt[data-k=n]", "N05"], ["Avaliar até 08/12", "A05"], ["@.ux6-nt[data-k=o]", "A05"], ["@.ux6-nt[data-k=p]", "P01"], ["@.ux6-nt[data-k=s]", "S05"]], "A03": [["Ouvidoria", "A04"], ["Chamado", "A04"], ["@.ux6-ch[data-k=ou]", "A04"], ["@.ux6-ch[data-k=ch]", "A04"], ["@.ux6-ck[data-k=ouv]", "A05"], ["Fila no portão 7", "A05"]], "A04": [["Enviar", "A05"], ["Enviar manifestação", "A05"]], "A05": [["Avaliar resposta", "A03"], ["Reabrir", "A04"]], "N06": [["Ingressos", "J02"], ["Apoiar", "C02"], ["Ver elenco", "N07"], ["@.ui6-pc", "N08"]], "N07": [["@.ui6-pc", "N08"]], "N08": [["@.ui6-kv div:last-child", "N06"]], "N09": [], "A01": [["@.wr6-ben[data-k=ing]", "J01"], ["@.wr6-ben[data-k=loja]", "L01"], ["@.wr6-ben[data-k=tour]", "A02"], ["@.wr6-ben[data-k=voto]", "S08"], ["@.wr6-ben[data-k=tv]", "N01"], ["@.wr6-hint", "A03"], ["Sócia Vermelha", "S01"], ["@.wr6-sr .srch", "I04"]], "S08": [["@.wr6-ts:nth-child(2)", "N01"], ["@.wr6-dc:nth-child(3)", "N01"], ["@.wr6-vc>.row", "S04"], ["Me lembrar no dia 12", "I05"]], "N03": [["@.wr6-nt[data-k=gol]", "D03"], ["@.wr6-nt[data-k=esc]", "J11"], ["@.wr6-nt[data-k=ven]", "J02"]], "D03": [["Pedir no bar", "D06"], ["@.mo6-rad", "N02"], ["@.mo6-cq", "J12"], ["Escalação", "J11"], ["@.mo6-score", "J11"]], "J11": [["Ao vivo", "D03"], ["Estacionamento A · tua vaga", "D05"]], "J12": [["Confirmar palpite 2 x 1", "P08"]]});
/* Rodada 7 · navegação de Perfil e comunidade (A aprovada; U05 = ver memória) */
Object.assign(window.LINKS,{"U01": [["@.ds7-sq44", "U04"], ["Editar perfil", "U02"], ["@[data-ic=plus]", "U03"], ["@.ds7-hl:last-child", "U03"], ["@[data-ic=menu]", "U02"], ["@.ds7-sq", "U05"]], "U03": [["@.ds7-pub", "U01"]], "U04": [["@.ds7-sug:first-child", "F01"], ["@.ds7-sug:nth-child(3)", "P09"], ["@.ds7-sr", "I04"]], "U05": [["@.ds7-by", "U01"]]});
/* Rodada 7 · versões B e C entram no índice com o nome da tela base */
(function(){const S=window.SCREENS;Object.keys(window.HF||{}).forEach(k=>{const m=/^([A-Z]\d\d)([bc])$/.exec(k);if(!m||S.some(x=>x.id===k))return;const b=S.find(x=>x.id===m[1]);if(!b)return;S.splice(S.indexOf(b)+(m[2]==='b'?1:2),0,Object.assign({},b,{id:k,n:b.n+' · versão '+m[2].toUpperCase(),d:'Alternativa da Rodada 7 pra '+b.id+'. '+b.d}))})})();

