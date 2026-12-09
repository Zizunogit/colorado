// B1 · botão principal sempre no mesmo lugar. node fonte/testes/base_cta.js [porta=9186] [pasta=raiz do repositório] [--todas]
// Para cada fluxo (passos em sequência), abre cada passo, mede a posição Y do botão principal (distância da base da tela até a
// base do botão, em px do desenho) sem rolar, e confere que é igual em todos os passos (tolerância 1 px) e que o botão está
// inteiro na tela. Tamanhos: 390×844, 360×640, 360×520, 820×1180.
// --todas: lista também a posição do botão principal em todas as telas que têm um (inventário).
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const args=process.argv.slice(2).filter(a=>!a.startsWith('--')),todas=process.argv.includes('--todas');
const port=+(args[0]||9186),root=path.resolve(args[1]||path.join(__dirname,'..','..','torcedor'));
const types={'.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(port);
/* fluxos: [nome, conta nova?, passos]. Cada passo é o ID da tela. */
const FLUXOS=[
 ['Entrar',0,['E02','E06','E08']],
 ['Cadastro',1,['E03','E07','E04','E05']],
 ['Entrar e cadastro (base igual)',1,['E02','E03','E07','E04']],
 ['Pagamento (janela → cartão → banco)',0,['J05','C06','C07','C08']],
 ['Checkout da loja',0,['L02','L03','L06']],
 ['Compra de ingresso',0,['J03','J13','J05','C06']],
 ['Adesão de sócio',0,['S02','S03']],
 ['Família',0,['F01','F02']],
 ['Atendimento',0,['A04','A05']],
 ['Saldo',0,['C02','C03']],
 ['Bar e vaga',0,['D07','D04']],
];
const VPS=[[390,844,''],[360,640,'m'],[360,520,'lw'],[820,1180,'tv']];
/* botão principal: o da barra fixa embaixo (se tiver); se não, o último botão cheio da folha */
const mede=()=>{
 const el=[...document.querySelector('#vp').children].pop(),ph=document.querySelector('#ph').getBoundingClientRect();
 const z=ph.height/(+getComputedStyle(document.documentElement).getPropertyValue('--H')||844);
 const vis=x=>{const r=x.getBoundingClientRect();if(!r.width||!r.height)return false;for(let a=x;a&&a!==el;a=a.parentElement){const cs=getComputedStyle(a);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<.05)return false}return true};
 const win=el.querySelector('.ux-jan,.ds-win2');const box=win||el.querySelector('.scr>.sheet')||el.querySelector('.scr');if(!box)return null;
 const bar=[...(win?box:el).querySelectorAll('.ap-cta,.ux-bar,.ds-bar,.ui-bag,.ux12-bar,.ui13-bar,.pg-ft')].filter(vis).pop();
 const btns=[...(bar||box).querySelectorAll('.btn')].filter(x=>vis(x)&&!x.closest('.menu'));if(!btns.length)return null;
 const cheios=btns.filter(x=>!x.classList.contains('s2')),b=(cheios.length?cheios:btns).pop(),r=b.getBoundingClientRect();
 return {txt:b.textContent.trim().replace(/\s+/g,' ').slice(0,24),onde:bar?(bar.className.split(' ')[0]):'folha',daBase:Math.round((ph.bottom-r.bottom)/z),inteiro:r.top>=ph.top-1&&r.bottom<=ph.bottom+1}};
(async()=>{const b=await chromium.launch();let falhas=0,total=0;const errsAll=[];
for(const [W,H,nm] of VPS){
 const mob=!!nm;const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:mob,isMobile:mob,reducedMotion:'reduce'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 const U=`http://localhost:${port}/index.html`;
 const fresh=async novo=>{await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(n=>{if(n)AP.contaNova({logged:true});AP.st.logged=true;AP.save()},novo);await p.reload();await p.waitForTimeout(400)};
 const abre=async id=>{await p.evaluate(id=>AP.nav(id,{root:true}),id);await p.waitForTimeout(350);return p.evaluate(mede)};
 console.log(`== ${W}×${H}`);
 for(const [nome,novo,ids] of FLUXOS){await fresh(novo);const ms=[];for(const id of ids)ms.push([id,await abre(id)]);
  const ys=ms.filter(([,m])=>m).map(([,m])=>m.daBase);const ok=ms.every(([,m])=>m&&m.inteiro)&&Math.max(...ys)-Math.min(...ys)<=1;total++;if(!ok)falhas++;
  console.log(`${ok?'  ok    ':'  FALHOU'} ${nome}: `+ms.map(([id,m])=>m?`${id} ${m.daBase}${m.inteiro?'':'(cortado)'} [${m.onde}]`:`${id} sem botão`).join(' · '))}
 if(todas){await fresh(false);const ids=await p.evaluate(()=>SCREENS.filter(s=>HF[s.id]&&!s.wide).map(s=>s.id));const l=[];
  for(const id of ids){const m=await abre(id);if(m)l.push(`${id}:${m.daBase}${m.inteiro?'':'✗'}[${m.onde}]"${m.txt}"`)}console.log('  todas: '+l.join('  '))}
 if(errs.length)errsAll.push(W+'×'+H+': '+errs.join(' | '));
 await ctx.close()}
console.log('erros de página:',errsAll.length?errsAll.join('\n'):'nenhum');
console.log(falhas?`FALHOU: ${falhas} de ${total}`:`OK: ${total} de ${total}`);
await b.close();srv.close();process.exit(falhas?1:0)})();
