// Teste do J3 (J06 · troca de ingresso): node fonte/testes/telas_j06.js [porta=9191] [pasta=raiz do repositório]
// Sobe um servidor da pasta (se a porta estiver livre), abre a J06 logado e confere:
// arrastar com mouse e com o dedo (toque de verdade, via CDP), arrasto curto que não troca, arrasto vertical que não troca,
// pontinhos, setas do teclado, toque no ingresso abrindo o QR do mesmo ingresso, e "reduzir movimento" (troca sem animação).
const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const port=+(process.argv[2]||9191);const dir=path.resolve(process.argv[3]||path.join(__dirname,'..','..','torcedor'));
const types={'.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
let srv=null;
const sobe=()=>new Promise(r=>{srv=http.createServer((q,s)=>{let f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});s.end(d)})});srv.on('error',()=>{srv=null;r()});srv.listen(port,r)});
let ok=0,falha=0;const T=(c,m)=>{if(c){ok++;console.log('  ok  ',m)}else{falha++;console.log('  FALHA',m)}};
const estado=p=>p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();const st=el.querySelector('.tstack');const f=st&&st.querySelector('.ticket:not(.tghost):not(.j6-in)');
 const kv=f?[...f.querySelectorAll('.kv b')].map(b=>b.textContent):[];const dots=[...el.querySelectorAll('.j6-dots .dot')];
 return {id:el.dataset.id,pill:f&&f.querySelector('.tkp').textContent,cad:kv[2],tit:kv[4],nome:f&&f.querySelector('.stub b.ln').textContent,dot:dots.findIndex(d=>d.classList.contains('on')),nd:dots.length,inc:!!st&&!!st.querySelector('.j6-in'),anim:f?f.getAnimations().length:0,tf:f?f.style.transform:''}});
async function abre(b,o={}){const ctx=await b.newContext(Object.assign({viewport:{width:390,height:844},deviceScaleFactor:1},o));const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto(`http://localhost:${port}/index.html`);await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.save()});await p.reload();await p.waitForTimeout(300);
 await p.evaluate(()=>AP.nav('J06',{root:true}));await p.waitForTimeout(700);return {ctx,p,errs}}
const caixa=async p=>p.evaluate(()=>{const r=[...document.querySelector('#vp').children].pop().querySelector('.tstack .ticket:not(.tghost)').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height*.45,w:r.width}});
async function arrasta(p,dx,dy=0){const c=await caixa(p);await p.mouse.move(c.x,c.y);await p.mouse.down();await p.mouse.move(c.x+dx*.5,c.y+dy*.5,{steps:6});
 const meio=await estado(p);await p.mouse.move(c.x+dx,c.y+dy,{steps:6});await p.mouse.up();return meio}
async function dedo(p,cdp,dx,dy=0){const c=await caixa(p);const pt=(x,y)=>({touchPoints:[{x:Math.round(x),y:Math.round(y),id:1}]});
 await cdp.send('Input.dispatchTouchEvent',Object.assign({type:'touchStart'},pt(c.x,c.y)));
 for(let s=1;s<=10;s++){await cdp.send('Input.dispatchTouchEvent',Object.assign({type:'touchMove'},pt(c.x+dx*s/10,c.y+dy*s/10)));await p.waitForTimeout(16)}
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
(async()=>{await sobe();const b=await chromium.launch();
 console.log('1 · mouse, pontinhos, teclado, toque no ingresso (390 × 844)');
 {const {ctx,p,errs}=await abre(b);let s=await estado(p);
  T(s.id==='J06'&&s.pill==='1 de 3'&&s.cad==='A-14'&&s.dot===0&&s.nd===3,'abre no 1 de 3, cadeira A-14, 3 pontinhos ('+JSON.stringify(s)+')');
  const meio=await arrasta(p,-150);T(/translateX\(-/.test(meio.tf),'durante o arrasto o da frente acompanha o mouse ('+meio.tf+')');
  await p.waitForTimeout(60);s=await estado(p);T(s.inc&&s.anim>0,'soltou: o da frente sai pro lado e o de trás sobe (animação rodando)');
  await p.waitForTimeout(500);s=await estado(p);T(s.pill==='2 de 3'&&s.cad==='A-15'&&s.nome==='Pedro Costa'&&s.dot===1&&!s.inc&&s.id==='J06','depois: 2 de 3, Pedro, A-15, pontinho 2, sem abrir o QR ('+JSON.stringify(s)+')');
  await arrasta(p,150);await p.waitForTimeout(500);s=await estado(p);T(s.pill==='1 de 3'&&s.dot===0,'arrastar pra direita volta pro 1 de 3');
  await arrasta(p,-30);await p.waitForTimeout(400);s=await estado(p);T(s.pill==='1 de 3'&&!s.tf&&s.id==='J06','arrasto curto (30 px) não troca e o ingresso volta pro lugar');
  await p.evaluate(()=>[...document.querySelector('#vp').children].pop().querySelectorAll('.j6-dots .dot')[2].click());await p.waitForTimeout(500);s=await estado(p);
  T(s.pill==='3 de 3'&&s.cad==='A-16'&&s.dot===2,'tocar no 3º pontinho leva pro 3 de 3 (Carlos, A-16)');
  await p.evaluate(()=>[...document.querySelector('#vp').children].pop().querySelector('.tstack .ticket:not(.tghost)').focus());
  await p.keyboard.press('ArrowRight');await p.waitForTimeout(500);s=await estado(p);T(s.pill==='1 de 3'&&s.dot===0,'seta → dá a volta pro 1 de 3');
  await p.keyboard.press('ArrowLeft');await p.waitForTimeout(500);s=await estado(p);T(s.pill==='3 de 3','seta ← vai pro 3 de 3');
  const c=await caixa(p);await p.mouse.click(c.x,c.y);await p.waitForTimeout(700);
  const j8=await p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();const b=[...el.querySelectorAll('.ux-kv2 b')];return {id:el.dataset.id,ing:b[3]&&b[3].textContent,nome:b[2]&&b[2].textContent}});
  T(j8.id==='J08'&&j8.ing==='3 de 3'&&j8.nome==='Carlos Costa','tocar (sem arrastar) abre o QR desse mesmo ingresso ('+JSON.stringify(j8)+')');
  T(!errs.length,'sem erro de página '+JSON.stringify(errs));await ctx.close()}
 console.log('2 · dedo (toque de verdade) num celular 360 × 640');
 {const {ctx,p,errs}=await abre(b,{viewport:{width:360,height:640},deviceScaleFactor:2,hasTouch:true,isMobile:true});const cdp=await ctx.newCDPSession(p);
  await dedo(p,cdp,-160);await p.waitForTimeout(600);let s=await estado(p);T(s.pill==='2 de 3'&&s.dot===1&&s.id==='J06','deslizar o dedo pra esquerda troca pro 2 de 3 ('+JSON.stringify(s)+')');
  await dedo(p,cdp,160);await p.waitForTimeout(600);s=await estado(p);T(s.pill==='1 de 3','deslizar pra direita volta pro 1 de 3');
  await dedo(p,cdp,8,-170);await p.waitForTimeout(500);s=await estado(p);T(s.pill==='1 de 3'&&s.id==='J06','arrastar na vertical não troca de ingresso (a tela rola)');
  T(!errs.length,'sem erro de página '+JSON.stringify(errs));await ctx.close()}
 console.log('3 · reduzir movimento');
 {const {ctx,p,errs}=await abre(b,{reducedMotion:'reduce'});
  await arrasta(p,-150);await p.waitForTimeout(30);let s=await estado(p);T(s.pill==='2 de 3'&&!s.inc&&s.anim===0&&!s.tf,'troca na hora, sem cartão subindo nem animação ('+JSON.stringify(s)+')');
  await p.keyboard.press('ArrowRight');await p.waitForTimeout(30);s=await estado(p);T(s.pill==='3 de 3'&&s.anim===0,'seta também troca sem animação');
  T(!errs.length,'sem erro de página '+JSON.stringify(errs));await ctx.close()}
 console.log('4 · conta com 1 ingresso: sem pilha atrás, sem pontinhos, sem troca');
 {const {ctx,p,errs}=await abre(b);await p.evaluate(()=>{AP.st.ingressos=1;AP.save();AP.refresh()});await p.waitForTimeout(500);
  const g=await p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();return {gh:[...el.querySelectorAll('.tghost')].filter(x=>x.offsetParent).length,dots:!el.querySelector('.j6-dots').hidden}});
  await arrasta(p,-150);await p.waitForTimeout(400);const s=await estado(p);T(g.gh===0&&!g.dots&&s.pill==='1 de 1','1 de 1, sem ingressos de trás e sem pontinhos ('+JSON.stringify(g)+' '+JSON.stringify(s)+')');
  T(!errs.length,'sem erro de página '+JSON.stringify(errs));await ctx.close()}
 await b.close();if(srv)srv.close();console.log(`\n${ok} ok, ${falha} falha(s)`);process.exit(falha?1:0)})();
