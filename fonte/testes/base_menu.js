// B1 · menu flutuante não cobre conteúdo. node fonte/testes/base_menu.js [porta=9184] [pasta=scratch/base] [IDs separados por vírgula]
// Em cada tela com o menu flutuante (.menu da tela ou #mn), rola tudo o que rola até o fim e confere que o último
// conteúdo visível (texto, foto, botão, campo) termina acima do topo do menu. Tamanhos: 390×844, 360×640, 360×520, 820×1180.
// Também confere o mesmo com a barra do botão presa embaixo (.ap-cta, .ux-bar, .ds-bar, .ui-bag, .ui13-bar, .ux12-bar) nas telas sem menu.
// Sai com código 1 se alguma tela falhar.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const port=+(process.argv[2]||9184),root=path.resolve(process.argv[3]||path.join(__dirname,'..','..','torcedor')),only=process.argv[4];
const types={'.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(port);
const BARRA='.ap-cta,.ux-bar,.ds-bar,.ui-bag,.ui13-bar,.ux12-bar';
const VPS=[[390,844,''],[360,640,'m'],[360,520,'lw'],[820,1180,'tv']];
(async()=>{const b=await chromium.launch();let falhas=0,total=0;const errsAll=[];
for(const [W,H,nm] of VPS){
 const mob=!!nm;const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:mob,isMobile:mob,reducedMotion:'reduce'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 const U=`http://localhost:${port}/index.html`;
 await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.save()});await p.reload();await p.waitForTimeout(500);
 const ids=only?only.split(','):await p.evaluate(()=>SCREENS.filter(s=>HF[s.id]&&!s.wide).map(s=>s.id));
 const ruins=[];let comMenu=0,comBarra=0;
 for(const id of ids){
  await p.evaluate(id=>AP.nav(id,{root:true}),id);await p.waitForTimeout(300);
  if(!await p.evaluate(BARRA=>{const el=[...document.querySelector('#vp').children].pop(),mn=document.querySelector('#mn');return !!((mn&&!mn.hidden&&mn.querySelector('.menu'))||el.querySelector('.scr>.menu')||el.querySelector(BARRA))},BARRA))continue;
  /* rola tudo até o fim (a tela inteira e o que rola por dentro), duas vezes porque a rolagem de fora pode mudar a de dentro */
  for(let k=0;k<2;k++){await p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();
   [document.querySelector('#vp'),...el.querySelectorAll('*')].forEach(x=>{const cs=getComputedStyle(x);if((x.id==='vp'||/auto|scroll/.test(cs.overflowY))&&x.scrollHeight>x.clientHeight+2){x.scrollTop=x.scrollHeight;x.dispatchEvent(new Event('scroll'))}})});
   await p.waitForTimeout(150)}
  const r=await p.evaluate(BARRA=>{
   const el=[...document.querySelector('#vp').children].pop(),mn=document.querySelector('#mn');
   const barra=[...el.querySelectorAll(BARRA)].filter(x=>!x.closest('.ux-jan,.ds-win2')&&x.getBoundingClientRect().height).pop();
   const menu=(mn&&!mn.hidden&&mn.querySelector('.menu'))||el.querySelector('.scr>.menu')||barra;
   if(!menu)return null;const tipo=menu.matches('.menu')?'menu':'barra';const mr=menu.getBoundingClientRect();if(!mr.height||getComputedStyle(menu).visibility==='hidden')return null;
   /* janela por cima (I06, U13…): o menu fica coberto pelo escurecido; não é menu flutuante nessa hora */
   const hit=document.elementFromPoint(mr.left+mr.width/2,mr.top+Math.min(mr.height/2,20));if(!hit||!menu.contains(hit))return null;
   /* parte visível de um elemento: corta pelas caixas que cortam (rolagem, overflow hidden) e pela tela */
   const ph=document.querySelector('#ph').getBoundingClientRect();
   /* a tela (.scr) e a folha cortam o que passa da base, mas isso é conteúdo que não dá pra ver: conta como por baixo (não corta) */
   const vis=x=>{let r=x.getBoundingClientRect();let t=Math.max(r.top,ph.top),bt=r.bottom,l=Math.max(r.left,ph.left),rt=Math.min(r.right,ph.right);
    for(let a=x.parentElement;a&&a!==el;a=a.parentElement){if(a.matches('.scr,.sheet,.mo11-top'))continue;const cs=getComputedStyle(a);if(cs.overflowY!=='visible'||cs.overflowX!=='visible'){const q=a.getBoundingClientRect();
      if(cs.overflowY!=='visible'){t=Math.max(t,q.top);bt=Math.min(bt,q.bottom)}if(cs.overflowX!=='visible'){l=Math.max(l,q.left);rt=Math.min(rt,q.right)}}}
    return bt-t>1&&rt-l>1?{t,b:bt,l,r:rt}:null};
   const shown=x=>{for(let a=x;a&&a!==el;a=a.parentElement){const cs=getComputedStyle(a);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<.05)return false}return true};
   /* conteúdo = texto próprio, foto (não enfeite), botão, campo; fora: menu, relógio, barrinha, bolhas, faixa da rolagem, topo vermelho parado */
   const cont=[...el.querySelectorAll('*')].filter(x=>{
    if(menu.contains(x))return false;
    if(x.closest('.menu,.sb,.hind,.blobs,.mo11-faixa,.mo11-top,[aria-hidden=true],svg')&&!x.matches('svg'))return false;
    if(x.matches('svg')&&x.closest('.menu,.sb,.hind,.blobs,.mo11-faixa,.mo11-top,[aria-hidden=true]'))return false;
    const own=[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    const img=x.tagName==='IMG';
    return own||img||x.matches('.btn,.btn2,input,textarea,select,.fld,.chip,.tile,.rw,.lr')});
   let last=null,lb=-1;
   cont.forEach(x=>{if(!shown(x))return;const v=vis(x);if(!v)return;
    /* foto de fundo que vai de ponta a ponta até a base (Rádio, jogo ao vivo) e passa por trás do menu de propósito */
    if(x.tagName==='IMG'){const r=x.getBoundingClientRect();if(r.width>=ph.width*.9&&r.height>=200)return}
    if(v.r<=mr.left||v.l>=mr.right)return;
    if(v.b>lb){lb=v.b;last=x}});
   const k=ph.width/((document.querySelector('#vp').offsetWidth)||390)||1;
   if(!last)return {menuTop:mr.top,ok:true,tipo};
   const nome=(last.className&&typeof last.className==='string'?'.'+last.className.split(' ')[0]:last.tagName)+' "'+(last.textContent||last.alt||'').trim().slice(0,30)+'"';
   return {tipo,ok:lb<=mr.top+0.5,folga:Math.round((mr.top-lb)/(getComputedStyle(document.querySelector('#vp')).zoom||1)),nome}},BARRA);
  if(!r)continue;if(r.tipo==='menu')comMenu++;else comBarra++;total++;
  if(process.env.V)console.log('  ',id,r.tipo,W+'×'+H,r.folga,r.nome||'');
  if(!r.ok){falhas++;ruins.push(`${id} (${-r.folga}px por baixo d${r.tipo==='menu'?'o menu':'a barra'}: ${r.nome})`)}
 }
 console.log(`${W}×${H}: ${comMenu} telas com menu e ${comBarra} com barra do botão embaixo; ${ruins.length} com conteúdo por baixo`+(ruins.length?'\n   '+ruins.join('\n   '):''));
 if(errs.length)errsAll.push(W+'×'+H+': '+errs.join(' | '));
 await ctx.close()}
console.log('erros de página:',errsAll.length?errsAll.join('\n'):'nenhum');
console.log(falhas?`FALHOU: ${falhas} de ${total}`:`OK: ${total} de ${total}`);
await b.close();srv.close();process.exit(falhas?1:0)})();
