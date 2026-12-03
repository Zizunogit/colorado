/* ===== Inter+ · app navegável =====
   Casca do app: trocas de tela, dados salvos no aparelho e integrações simuladas.
   As telas continuam vindo de HF.<id>() (common.js); aqui só entra o comportamento.
   Tudo que dependeria de integração (pagamento, Pix, login, pedidos, ingresso) é simulado em API.* */
(function(){
'use strict';
const SC=window.SCREENS,byId=Object.fromEntries(SC.map(s=>[s.id,s])),HF=window.HF,I=FC.H.i;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const brl0=v=>Number.isInteger(+v)?'R$ '+Number(v).toLocaleString('pt-BR'):brl(v);
const num=v=>Number(v).toLocaleString('pt-BR');
const hhmm=(d=new Date())=>d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const ddmm=(d=new Date())=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- dados salvos no aparelho ---------- */
const KEY='interplus.app.v1';
const SEED=()=>({v:1,logged:false,
 user:{nome:'Mariana Costa',email:'mariana.costa@email.com',cidade:'Santa Rosa, RS'},
 saldo:80,pts:1250,
 contas:[
  {id:'m10',ic:'user',t:'Mensalidade · outubro',s:'Venceu 05/11',v:79.9,k:'men'},
  {id:'m11',ic:'user',t:'Mensalidade · novembro',s:'Vence 05/12',v:79.9,k:'men'},
  {id:'esc',ic:'ball',t:'Escolinha do Pedro · nov',s:'Vence 10/12',v:160,k:'esc'}],
 movs:[
  {ic:'pix',t:'Saldo adicionado',s:'Pix · hoje',v:50},
  {ic:'food',t:'Bar Norte 1',s:'Senha 084 · 22/11',v:-42},
  {ic:'ticket',t:'Ingressos Inter x Minuano',s:'3 ingressos · 20/11',v:-120}],
 ingressos:3,
 cart:[
  {id:'c1',img:'costas.webp',t:'Camisa I 2026',sub:'MARIANA 10 · G',p:389,q:1},
  {id:'c2',img:'camisa_away.webp',t:'Camisa II 2026',sub:'Tamanho M',p:349,q:1},
  {id:'c3',img:'camisa_home.webp',t:'Camisa I Infantil',sub:'Tamanho 10',p:249,q:1}],
 cupom:null,
 pedidos:[],          /* pedidos feitos nesta versão (loja e bar) */
 bar:null,            /* último pedido do bar: {senha,itens,total,at} */
 barItens:{'Combo Colorado':1,'Combo Família':0,'Pipoca':1,'Água 500 ml':1,'Cachorro-quente':0},
 compra:null,         /* compra de ingresso em andamento */
 mem:[],              /* memórias publicadas pelo torcedor */
 memAberta:null,
 adversario:'cor',      /* adversário dos jogos: 'cor' = Corinthians (demonstração), 'min' = Minuano FC (oficial) */
 form:{},tog:{}});
let st;
try{st=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){st=null}
if(!st||st.v!==1)st=SEED();
if(!st.adversario)st.adversario='cor';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){/* sem espaço ou bloqueado: segue só nesta sessão */}};

/* ---------- integrações simuladas ---------- */
const API={
 entrar:()=>wait(700).then(()=>({ok:true})),
 pagar:(valor,meio)=>wait(1100).then(()=>{
  if(meio==='saldo'&&st.saldo<valor-1e-9)return {ok:false,msg:'Saldo insuficiente. Adiciona saldo ou escolhe outro jeito de pagar.'};
  if(meio==='saldo')st.saldo=+(st.saldo-valor).toFixed(2);
  return {ok:true,id:String(Math.floor(100000+Math.random()*899999))}}),
 pixRecebido:(valor)=>wait(3500).then(()=>({ok:true,valor})),
 publicar:()=>wait(900).then(()=>({ok:true}))
};
const mov=(ic,t,s,v)=>{st.movs.unshift({ic,t,s,v});st.movs=st.movs.slice(0,12)};
const ganhar=(p,motivo)=>{st.pts+=p;save();setTimeout(()=>push('+'+p+' pontos',motivo),900)};

/* ---------- adversário dos jogos (demonstração pra diretoria) ----------
   O oficial é o Minuano FC (fictício). Na demonstração, troca o nome em todo o app e usa o escudo que o Mestre enviou (img/sccp.png). */
const BADGE='img/sccp.png';   /* escudo enviado pelo Mestre (02/12) só pra demonstração à diretoria */
const advOn=()=>st.adversario==='cor';
const advTxt=t=>advOn()&&t?String(t).replace(/\bMinuano FC\b/g,'Corinthians').replace(/\bMinuano\b/g,'Corinthians'):t;
function adversario(root){if(!advOn()||!root)return;walk(root,advTxt);
 root.querySelectorAll('[aria-label],[alt],[title],[placeholder]').forEach(x=>['aria-label','alt','title','placeholder'].forEach(a=>{const v=x.getAttribute(a);if(v&&v.includes('Minuano'))x.setAttribute(a,advTxt(v))}));
 root.querySelectorAll('img[src*="minuano"]').forEach(im=>{im.src=BADGE;im.alt='Corinthians';im.style.objectFit='contain'})}

/* ---------- tamanho da tela ---------- */
const vp=$('#vp'),ph=$('#ph');
const mobile=()=>matchMedia('(max-width:560px),(pointer:coarse) and (max-width:900px)').matches;
function fit(){
 const mb=mobile();document.body.classList.toggle('mb',mb);document.body.classList.toggle('dk',!mb);
 let k,H;
 if(mb){const W=innerWidth,Hv=innerHeight;k=W/390;H=Math.round(Hv/k)}
 else{k=Math.min(1,(innerHeight-40)/844,(innerWidth-40)/390);H=844}
 document.documentElement.style.setProperty('--k',k.toFixed(4));
 document.documentElement.style.setProperty('--H',H);
 if(cur){const e=[...vp.children].pop();layout(e)}
}

/* ---------- aviso curto e aviso que desce ---------- */
let tt;function toast(m){m=advTxt(m);const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)}
let pt,pushGo=null;function push(t,s,go){t=advTxt(t);s=advTxt(s);const e=$('#push');e.innerHTML=`<img src="img/escudo.png" alt=""><div><b>${esc(t)}</b><span>${esc(s||'')}</span></div>`;pushGo=go||null;e.classList.add('on');clearTimeout(pt);pt=setTimeout(()=>e.classList.remove('on'),4200)}
$('#push').addEventListener('click',()=>{$('#push').classList.remove('on');if(pushGo)nav(pushGo)});

/* ---------- baixar arquivo (no Claude, pelo recurso de downloads; fora dele, link comum) ---------- */
let dlNs;
async function baixar(filename,data){
 try{if(window.claude&&window.claude.use){if(dlNs===undefined)dlNs=await window.claude.use('downloads');
   if(dlNs){try{await dlNs.save({filename,data});toast('Arquivo salvo.');return true}catch(e){const c=e&&e.code;toast(c==='declined'?'Download cancelado.':c==='host_unavailable'?'Esse app não salva arquivos. Abre no navegador pra baixar.':'Não deu pra baixar agora.');return false}}}}catch(e){}
 const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();toast('Arquivo baixado.');return true}

/* ---------- janela que sobe (opções, detalhes, confirmação) ---------- */
const ov=$('#ov');let sheetOn=false,sheetHist=false;
function sheet(o){
 closeSheet(true);
 ov.innerHTML=`<div class="ap-dimx"></div><div class="ap-sheet" role="dialog" aria-modal="true" aria-label="${esc(o.t)}"><i class="ap-grab"></i><div class="ap-sh"><div class="grow"><h3>${esc(o.t)}</h3>${o.s?`<p>${esc(o.s)}</p>`:''}</div><button class="ap-x" aria-label="Fechar">${I('x')}</button></div><div class="ap-sb">${o.body||''}</div>${o.acts&&o.acts.length?`<div class="ap-acts">${o.acts.map((a,k)=>`<div class="btn ${a.kind==='sec'?'s2':''}" role="button" tabindex="0" data-k="${k}">${a.ic?I(a.ic):''}<span>${esc(a.t)}</span></div>`).join('')}</div>`:''}</div>`;
 adversario(ov);ov.hidden=false;sheetOn=true;
 const root=ov.querySelector('.ap-sheet');
 if(!calm()){ov.querySelector('.ap-dimx').animate([{opacity:0},{opacity:1}],{duration:220});root.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:320,easing:EZ})}
 const close=()=>closeSheet();
 ov.querySelector('.ap-dimx').onclick=close;ov.querySelector('.ap-x').onclick=close;
 $$('.ap-acts .btn',ov).forEach(b=>{const a=o.acts[+b.dataset.k];const run=()=>{if(b.classList.contains('busy'))return;const r=a.fn?a.fn(close,root,b):close();if(r===undefined&&!a.keep)close()};b.onclick=run;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run()}}});
 if(o.open)o.open(root,close);
 const sb=root.querySelector('.ap-sb');requestAnimationFrame(()=>{if(sb.scrollHeight>sb.clientHeight+4)fadeV(sb)});
 if(!sheetHist){history.pushState({ap:1,sheet:1},'',location.hash);sheetHist=true}
 setTimeout(()=>{const f=root.querySelector('textarea,input,.ap-row,.btn');if(f&&!mobile())f.focus({preventScroll:true})},60);
 return {root,close};
}
function closeSheet(now){
 if(!sheetOn)return;sheetOn=false;
 const fin=()=>{if(!sheetOn){ov.hidden=true;ov.innerHTML=''}};
 if(sheetHist&&!now){sheetHist=false;history.back()}
 if(now||calm()){fin();return}
 const root=ov.querySelector('.ap-sheet'),dim=ov.querySelector('.ap-dimx');
 if(dim)dim.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
 if(root){const a=root.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:240,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});a.onfinish=fin}else fin();
}
function confirmar(t,s,ok,fn,o={}){return sheet({t,s,body:o.body||'',acts:[{t:ok,ic:o.ic,fn:(c,r,b)=>{fn(c,r,b);return o.keep?false:undefined},keep:o.keep},{t:o.no||'Agora não',kind:'sec'}]})}
function share(txt,url){const link=url||'https://inter.plus/c/MARIANA10';
 if(navigator.share){navigator.share({title:'Inter+',text:txt,url:link}).catch(()=>{});return}
 try{navigator.clipboard.writeText(txt+' '+link)}catch(e){}toast('Link copiado. É só colar onde tu quiser mandar.')}

/* ---------- navegação ---------- */
let cur=null,stack=[];
const ROOTS=['I01','J01','L01','N01','I03'];
function nav(t,o={}){
 if(t==='back'){back();return}
 if(!byId[t]||!HF[t])return;
 let mode=o.mode||'push';
 if(cur&&/^E0/.test(cur)&&!/^E0/.test(t)){st.logged=true;save();o.root=true;mode='fade'}
 if(sheetOn&&(o.root||o.replace||o.menu)){sheetHist=false}
 if(o.root||ROOTS.includes(t)&&o.menu){stack=[];history.replaceState({ap:1},'','#'+t);if(!o.mode)mode=o.menu?'tab':'fade'}
 else if(o.replace){history.replaceState({ap:1},'','#'+t);if(!o.mode)mode='fade'}
 else{if(cur)stack.push(cur);if(sheetHist){sheetHist=false;history.replaceState({ap:1},'','#'+t)}else history.pushState({ap:1},'','#'+t)}
 if(t===cur&&mode==='tab')return;
 cur=t;show(t,mode)}
function back(){if(stack.length)history.back();else if(cur!=='I01'&&st.logged)nav('I01',{root:true})}
addEventListener('popstate',()=>{if(sheetHist){sheetHist=false;closeSheet(false);return}if(sheetOn){closeSheet(true)}if(!stack.length)return;cur=stack.pop();show(cur,'pop')});
/* redesenha a tela atual com os dados novos, sem animar */
function refresh(){if(!cur)return;const y=(vp.querySelector('.scrl')||{}).scrollTop||0;show(cur,'none');const sc=vp.querySelector('.scrl');if(sc)sc.scrollTop=y}

/* ---------- movimento ---------- */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const EZ='cubic-bezier(.2,.8,.2,1)';
const modalOf=el=>el&&el.querySelector('.ux-jan,.ds-win2,.ap-sheet');
function animate(old,el,mode){
 if(!old||mode==='none'||calm()){if(old&&old!==el)old.remove();return}
 old.style.pointerEvents='none';
 const done=(a,x)=>{a.onfinish=()=>x.remove();a.oncancel=()=>x.remove()};
 const win=modalOf(el),owin=modalOf(old);
 if(mode==='push'&&win){ /* janela que sobe por cima da tela */
  old.remove();const dim=el.querySelector('.ux-dim,.ds-dim');
  if(dim)dim.animate([{opacity:0},{opacity:1}],{duration:260,easing:'linear'});
  win.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:340,easing:EZ});return}
 if(mode==='pop'&&owin){ /* janela que desce e some */
  vp.appendChild(old);const dim=old.querySelector('.ux-dim,.ds-dim');
  if(dim)dim.animate([{opacity:1},{opacity:0}],{duration:240,easing:'linear',fill:'forwards'});
  done(owin.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:260,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}),old);return}
 if(mode==='push'){
  el.animate([{transform:'translateX(100%)'},{transform:'none'}],{duration:340,easing:EZ});
  done(old.animate([{transform:'none',opacity:1},{transform:'translateX(-28%)',opacity:.6}],{duration:340,easing:EZ,fill:'forwards'}),old);return}
 if(mode==='pop'){
  vp.appendChild(old);
  el.animate([{transform:'translateX(-28%)',opacity:.6},{transform:'none',opacity:1}],{duration:320,easing:EZ});
  done(old.animate([{transform:'none'},{transform:'translateX(100%)'}],{duration:320,easing:EZ,fill:'forwards'}),old);return}
 if(mode==='tab'){
  el.animate([{opacity:0},{opacity:1}],{duration:180,easing:'linear'});
  done(old.animate([{opacity:1},{opacity:0}],{duration:180,easing:'linear',fill:'forwards'}),old);return}
 /* fade: troca depois de pagar, entrar no app */
 el.animate([{opacity:0,transform:'scale(1.03)'},{opacity:1,transform:'none'}],{duration:300,easing:EZ});
 done(old.animate([{opacity:1},{opacity:0}],{duration:220,easing:'linear',fill:'forwards'}),old);
}
/* entrada dos detalhes: ✓ de sucesso, folha e listas */
function entrance(el,mode){
 if(calm()||mode==='none')return;
 $$('.okc',el).forEach((o,k)=>o.animate([{transform:'scale(.4)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:520,delay:120+k*60,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'backwards'}));
 if(mode==='push'||mode==='fade'||mode==='tab'){const sh=el.querySelector('.scr>.sheet:not(.ds-win2)');const sc=sh&&sh.querySelector(':scope>.scrl');
  if(sc)[...sc.firstElementChild?sc.firstElementChild.children:[]].slice(0,7).forEach((c,k)=>c.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:360,delay:90+k*40,easing:EZ,fill:'backwards'}))}
}

function show(id,mode='push'){
 if(sheetOn){sheetHist=false;closeSheet(true)}
 const s=byId[id],el=document.createElement('div'),old=vp.firstElementChild&&[...vp.children].pop();
 el.className='hfz';el.dataset.id=id;
 try{el.innerHTML=HF[id]()}catch(err){console.error(err);el.innerHTML=`<div class="scr"></div>`}
 [...vp.children].forEach(c=>{if(c!==old)c.remove()});
 vp.appendChild(el);vp.scrollTop=0;
 vp.classList.toggle('wide',!!s.wide);
 enhance(el,id);
 (CTRL[id]||[]).forEach(f=>{try{f(el)}catch(err){console.error(id,err)}});
 layout(el);fades(el);adversario(el);
 animate(old,el,mode);entrance(el,mode);
 document.title='Inter+ · '+advTxt(s.n);
}

/* ---------- fade no que é cortado ---------- */
const FT=26;
function fadeV(sc){const up=()=>{const t=sc.scrollTop>2?FT:0,b=sc.scrollHeight-sc.clientHeight-sc.scrollTop>2?FT+8:0;sc.style.setProperty('--ft',t+'px');sc.style.setProperty('--fb',b+'px')};sc.classList.add('ap-fv');sc.addEventListener('scroll',up,{passive:true});up();new ResizeObserver(up).observe(sc)}
function fadeH(sc){const up=()=>{const l=sc.scrollLeft>2?FT:0,r=sc.scrollWidth-sc.clientWidth-sc.scrollLeft>2?FT+10:0;sc.style.setProperty('--fl',l+'px');sc.style.setProperty('--fr',r+'px')};sc.classList.add('ap-fh');sc.addEventListener('scroll',up,{passive:true});up();new ResizeObserver(up).observe(sc);
 /* no computador: arrastar com o mouse e a rodinha também rolam pro lado */
 let x0=null,s0=0,moved=0;
 sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;x0=e.clientX;s0=sc.scrollLeft;moved=0});
 sc.addEventListener('pointermove',e=>{if(x0===null)return;const z=sc.getBoundingClientRect().width/sc.offsetWidth||1;const d=(e.clientX-x0)/z;if(Math.abs(d)>4&&!moved){moved=1;sc.style.scrollSnapType='none';sc.style.cursor='grabbing';try{sc.setPointerCapture(e.pointerId)}catch(_){}}if(moved)sc.scrollLeft=s0-d});
 const fim=()=>{if(x0===null)return;x0=null;sc.style.cursor='grab';if(moved){sc.dataset.drag=1;setTimeout(()=>{delete sc.dataset.drag;sc.style.scrollSnapType=''},60)}};sc.addEventListener('pointerup',fim);sc.addEventListener('pointercancel',fim);
 sc.addEventListener('click',e=>{if(sc.dataset.drag){e.stopPropagation();e.preventDefault()}},true);
 sc.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&sc.scrollWidth>sc.clientWidth+2){const before=sc.scrollLeft;sc.scrollLeft+=e.deltaY;if(sc.scrollLeft!==before)e.preventDefault()}},{passive:false});
 sc.style.cursor='grab';
}
function fades(el){
 const scr=el.querySelector('.scr');if(!scr)return;
 requestAnimationFrame(()=>{
  /* tudo que rola por dentro */
  $$('*',scr).forEach(x=>{if(x.classList.contains('ap-fv')||x.classList.contains('ap-fh'))return;const cs=getComputedStyle(x);
   if(/auto|scroll/.test(cs.overflowY)&&x.scrollHeight>x.clientHeight+4)fadeV(x);
   /* só fileiras (chips, cartões lado a lado) viram rolagem lateral; caixa que corta enfeite (texto fantasma, foto) fica como está */
   const fila=/flex/.test(cs.display)&&cs.flexDirection==='row'&&x.children.length>=2&&cs.flexWrap!=='wrap';
   if(fila&&x.scrollWidth>x.clientWidth+6&&x.clientWidth>60&&x!==scr&&!x.classList.contains('scrl')&&!x.classList.contains('sheet')){
    if(cs.overflowX==='hidden'||/auto|scroll/.test(cs.overflowX)){x.style.overflowX='auto';x.style.overscrollBehaviorX='contain';fadeH(x)}}});
  /* fileira que passa da borda da tela vira rolagem lateral (sem fade, pedido do Mestre) */
  const R=scr.getBoundingClientRect(),z=parseFloat(getComputedStyle(vp).zoom)||1,W=R.width;
  const cand=[...scr.children].concat($$('.scrl>*>*',scr),$$('.scr>*>*',el).filter(x=>/flex/.test(getComputedStyle(x).display)));
  cand.forEach(x=>{if(x.matches('.blobs,.sheet,.menu,.hind,.sb,.scrl,.ap-fh')||x.closest('.ap-fh'))return;const r=x.getBoundingClientRect();if(!r.width)return;
   const over=(r.right-R.right),under=(R.left-r.left);
   const cs=getComputedStyle(x),row=/flex/.test(cs.display)&&cs.flexDirection==='row'&&x.children.length>=2&&cs.flexWrap!=='wrap';
   if(over>2&&r.left<R.right&&row&&!x.classList.contains('ap-fh')){const sc_=R.width/390;x.style.width=((R.right-r.left)/sc_)+'px';x.style.right='auto';x.style.maxWidth='none';x.style.overflowX='auto';x.style.overflowY='hidden';x.style.paddingRight='20px';x.style.scrollPaddingLeft='0';x.style.overscrollBehaviorX='contain';[...x.children].forEach(c=>c.style.flexShrink='0');fadeH(x);return}});
 });
}

/* a folha branca rola por dentro; telas sem folha rolam inteiras quando não cabem */
function layout(el){
 if(!el)return;
 const s=byId[el.dataset.id],scr=el.querySelector('.scr');vp.classList.remove('tall');el.style.zoom='';
 if(s&&s.wide){el.style.zoom=(390/Math.max(1,el.scrollWidth)).toFixed(4);vp.classList.add('tall');return}
 if(!scr)return;
 const H=+getComputedStyle(document.documentElement).getPropertyValue('--H');
 const sheets=$$(':scope>.sheet',scr);
 /* tela mais baixa que o desenho (844): a folha sobe por cima das fotos, sem cobrir textos e botões */
 if(sheets.length===1&&H<844){const sh=sheets[0];if(sh.dataset.t0===undefined)sh.dataset.t0=sh.offsetTop;const t0=+sh.dataset.t0;let cb=0;
  [...scr.children].forEach(k=>{if(k===sh||k.matches('.blobs,.menu,.hind,.sb,svg,.ds-dim,.ux-dim,.ds-win2,.ux-jan'))return;const top=k.offsetTop,h=k.offsetHeight;if(!h||top>=t0)return;
   const onlyImg=k.tagName==='IMG'||(!k.textContent.trim()&&k.querySelector('img')&&!k.querySelector('.btn,.rbtn'));
   const decor=!k.textContent.trim()&&!k.querySelector('img')&&!k.matches('.rbtn,.btn,[data-go]');
   if(decor)return;cb=Math.max(cb,onlyImg?top+h*.5:top+h)});
  const lift=Math.max(0,Math.min(844-H,t0-cb-14));sh.style.top=(t0-lift)+'px'}
 sheets.forEach(sh=>{
  let sc=sh.querySelector(':scope>.scrl');
  if(!sc){const flow=[...sh.children].filter(k=>!/absolute|fixed/.test(getComputedStyle(k).position));if(!flow.length)return;
   sc=document.createElement('div');sc.className='scrl';flow.forEach(k=>sc.appendChild(k));const pd=document.createElement('div');pd.className='pad';sc.appendChild(pd);sh.insertBefore(sc,sh.firstChild)}
  let B=0;[...sh.children].forEach(a=>{if(a!==sc&&getComputedStyle(a).position==='absolute'&&parseFloat(getComputedStyle(a).bottom)<=1)B=Math.max(B,a.offsetHeight)});
  const menu=scr.querySelector(':scope>.menu');if(menu)B=Math.max(B,sh.offsetTop+sh.offsetHeight-menu.offsetTop+12);
  sc.lastElementChild.style.height=(B+(B?6:0))+'px';
 });
 if(!sheets.length){
  let mb=0;[...scr.children].forEach(k=>{if(k.matches('.blobs,.menu,.hind,.sb,svg'))return;const r=k.offsetTop+k.offsetHeight;mb=Math.max(mb,r)});
  const menu=scr.querySelector(':scope>.menu');const lim=menu?menu.offsetTop:H;
  if(mb>lim+2&&H<844)vp.classList.add('tall');
 }
 /* tela que rola inteira: o menu de baixo fica parado */
 const mn=$('#mn');mn.replaceChildren();
 const menu=scr.querySelector(':scope>.menu');
 if(vp.classList.contains('tall')&&menu){mn.appendChild(menu);mn.hidden=false}else mn.hidden=true;
}

/* ---------- comportamento comum a todas as telas ---------- */
const CLICK='.btn,.lnk,.tile,.short,.lr,.rw,.op,.tk,.ticket,.lrow,.banner,.game,.pcard,.rcard,.rbtn,.rb,.pc,.sh,.sos,.card';
const SEL='.chip,.opt,.size,.ds-sec,.ds7-seg>span,.tabs>span,.ds7-tabs>span,.seg>span,.pseg>span';
function findText(root,t){let hit=null;root.querySelectorAll('span,b,div,p,em,small').forEach(el=>{if(hit||el.children.length>2)return;const tx=el.textContent.replace(/\s+/g,' ').trim();if(tx===t){const c=el.closest(CLICK+','+SEL);hit=c&&root.contains(c)?c:el}});return hit?[hit]:[]}
function bindLinks(el,id){
 const links=(window.LINKS[id]||[]).concat(window.GLOBAL_LINKS);
 for(const [k,t] of links){const els=k[0]==='@'?$$(k.slice(1),el):findText(el,k);
  els.forEach(x=>{if(x.dataset.go||x.dataset.act)return;if(t!=='back'&&!byId[t])return;x.dataset.go=t;if(k.startsWith('@.menu'))x.dataset.menu=1;x.setAttribute('role',x.closest('.menu')?'tab':'link');x.tabIndex=0;
   if(!x.getAttribute('aria-label'))x.setAttribute('aria-label',(x.textContent.trim()||x.title||'Ir')+(t==='back'?'':''))})}
 $$('.menu span',el).forEach(s=>{if(!s.getAttribute('aria-label'))s.setAttribute('aria-label',s.title||'')});
}
const fkey=(id,l)=>id+'|'+l;
/* máscaras de apresentação: o torcedor digita só números e o campo arruma */
const dig=v=>String(v||'').replace(/\D/g,'');
const pat=(p)=>v=>{const d=dig(v);let o='',j=0;for(const c of p){if(j>=d.length)break;if(c==='0')o+=d[j++];else o+=c}return o};
const MK={
 cpf:{f:pat('000.000.000-00'),max:14},
 data:{f:pat('00/00/0000'),max:10},
 cel:{f:v=>{const d=dig(v).slice(0,11);return d.length>10?pat('(00) 00000-0000')(d):pat('(00) 0000-0000')(d)},max:15},
 cep:{f:pat('00000-000'),max:9},
 cartao:{f:pat('0000 0000 0000 0000'),max:19},
 val:{f:pat('00/00'),max:5},
 reais:{f:v=>{const d=dig(v).replace(/^0+(?=\d)/,'').slice(0,6);return d?'R$ '+Number(d).toLocaleString('pt-BR'):''},max:12},
 cpfOuEmail:{f:v=>/[a-z@_]/i.test(v)||!v?String(v):pat('000.000.000-00')(v),max:80},
 placa:{f:v=>{const c=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,7);return c.length>3?c.slice(0,3)+'-'+c.slice(3):c},max:8,an:1}
};
function maskFor(L){
 if(/e-mail/.test(L)&&/cpf/.test(L))return MK.cpfOuEmail;
 if(/^cpf/.test(L))return MK.cpf;
 if(/nascimento|^data/.test(L))return MK.data;
 if(/celular|telefone/.test(L))return MK.cel;
 if(/^cep/.test(L))return MK.cep;
 if(/número do cartão|^cartão/.test(L))return MK.cartao;
 if(/validade/.test(L))return MK.val;
 if(/limite|valor/.test(L))return MK.reais;
 if(/placa/.test(L))return MK.placa;
 return null}
/* aplica a máscara sem jogar o cursor pro fim quando a pessoa corrige no meio */
function applyMask(inp,mk){const f=mk.f,re=mk.an?/[A-Za-z0-9]/:/\d/,pos=inp.selectionStart??inp.value.length,before=inp.value.slice(0,pos),nd=[...before].filter(c=>re.test(c)).length,txt=!mk.an&&/[a-z@]/i.test(before);
 const nv=f(inp.value);if(nv===inp.value)return;inp.value=nv;
 if(txt||document.activeElement!==inp)return;let c=0,i=0;while(i<nv.length&&c<nd){if(re.test(nv[i]))c++;i++}
 try{inp.setSelectionRange(i,i)}catch(e){}}
function fields(el,id){
 $$('.fld',el).forEach(f=>{
  const sm=f.querySelector('small'),b=f.querySelector('b');if(!sm||!b||f.querySelector('input'))return;
  const l=sm.textContent.trim(),sample=b.textContent.replace(/\s+/g,' ').trim(),inp=document.createElement('input');
  inp.className='ap-in';inp.placeholder=sample||'';inp.setAttribute('aria-label',l);
  const L=l.toLowerCase();
  if(/senha/.test(L)){inp.type='password';inp.autocomplete=/nova|confirm/.test(L)?'new-password':'current-password'}
  else if(/e-mail/.test(L)){inp.type=/cpf/.test(L)?'text':'email';inp.autocomplete=/receber/.test(L)?'off':'username';inp.autocapitalize='off'}
  else if(/cpf|celular|telefone|cep|nascimento|^data|número|numero|cartão|validade|cvv|limite|valor/.test(L)){inp.inputMode='numeric'}
  if(/celular|telefone/.test(L))inp.type='tel';
  if(/placa/.test(L)){inp.autocapitalize='characters';inp.spellcheck=false;inp.style.textAlign='center';inp.style.letterSpacing='.08em'}
  if(/nascimento/.test(L)&&id!=='F02')inp.autocomplete='bday';
  const m=l.match(/até (\d+)/);if(m)inp.maxLength=+m[1];
  const k=fkey(id,l),mk=maskFor(L);if(mk&&mk.max)inp.maxLength=mk.max;
  inp.value=mk?mk.f(st.form[k]??''):(st.form[k]??'');
  const isPw=inp.type==='password';if(isPw){inp.value='';delete st.form[k]}
  inp.addEventListener('input',()=>{if(mk)applyMask(inp,mk);if(isPw)return;st.form[k]=inp.value;save()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const btn=el.querySelector('.btn[data-go],.btn[data-act]');if(btn){e.preventDefault();btn.click()}}});
  b.replaceWith(inp);
  const eye=f.querySelector('.fic');if(eye&&inp.type==='password'){eye.setAttribute('role','button');eye.tabIndex=0;eye.setAttribute('aria-label','Mostrar a senha');eye.dataset.act='eye';eye.style.cursor='pointer';
   eye.addEventListener('click',e=>{e.stopPropagation();inp.type=inp.type==='password'?'text':'password';eye.setAttribute('aria-label',inp.type==='password'?'Mostrar a senha':'Esconder a senha')})}
 });

 /* busca: campo de verdade (a busca em si é simulada) */
 $$('.srch>span,.ds7-sr>span',el).forEach(sp=>{const box=sp.parentElement,ph=sp.textContent.trim(),inp=document.createElement('input');inp.type='search';inp.className='ap-in ap-srch';inp.placeholder=ph;inp.setAttribute('aria-label',ph);inp.enterKeyHint='search';
  const k=fkey(id,'busca');inp.value=st.form[k]||'';inp.addEventListener('input',()=>{st.form[k]=inp.value;save()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.blur();toast(inp.value.trim()?'A busca ainda é simulada nesta versão.':'Digita o que tu procura.')}});
  sp.replaceWith(inp);box.addEventListener('click',()=>inp.focus())});
 /* conversa (Colorada Segura) */
 $$('.dev-inp',el).forEach(box=>{const sp=box.querySelector('span.grow');if(!sp)return;const inp=document.createElement('input');inp.className='ap-in grow';inp.placeholder=sp.textContent.trim();inp.setAttribute('aria-label',inp.placeholder);inp.enterKeyHint='send';sp.replaceWith(inp);
  const send=()=>{const t=inp.value.trim();if(!t)return;const list=box.previousElementSibling&&box.parentElement.querySelector('.dev-bub')?box.parentElement.querySelector('.dev-bub').parentElement:null;
   if(list){list.insertAdjacentHTML('beforeend',`<div class="dev-bub out">${esc(t)}<small>${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></div>`);const sc=list.closest('.scrl');if(sc)sc.scrollTop=sc.scrollHeight}
   inp.value='';setTimeout(()=>{if(list&&document.contains(list))list.insertAdjacentHTML('beforeend',`<div class="dev-bub in">Recebido. A equipe já sabe.<small>Central · ${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></div>`)},1400)};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send()}});const b=box.querySelector('.dev-send');if(b){b.dataset.act='1';b.setAttribute('role','button');b.tabIndex=0;b.addEventListener('click',e=>{e.stopPropagation();send()})}});
 /* código de 6 números com o teclado da tela (e o do aparelho) */
 $$('.code',el).forEach(code=>{const box=[...code.children],kp=el.querySelector('.kpad');let v='';
  const draw=()=>box.forEach((b,k)=>{b.textContent=v[k]||'';b.classList.toggle('cur',k===Math.min(v.length,box.length-1)&&v.length<box.length)});
  const put=d=>{if(d==='⌫')v=v.slice(0,-1);else if(/\d/.test(d)&&v.length<box.length)v+=d;draw()};draw();code.dataset.code='';
  code.getValue=()=>v;
  if(kp)$$('span',kp).forEach(k=>{const t=k.textContent.trim();if(!t)return;k.dataset.act='1';k.setAttribute('role','button');k.tabIndex=0;k.setAttribute('aria-label',t==='⌫'?'Apagar':t);k.style.cursor='pointer';k.addEventListener('click',e=>{e.stopPropagation();put(t)})});
  const kd=e=>{if(!document.contains(code)){removeEventListener('keydown',kd);return}if(/^\d$/.test(e.key))put(e.key);else if(e.key==='Backspace'){e.preventDefault();e.stopPropagation();put('⌫')}};addEventListener('keydown',kd,true);
  code.setAttribute('role','group');code.setAttribute('aria-label','Código de 6 números')});
 $$('.tgl',el).forEach(g=>{const t=g.querySelector('.toggle');if(!t)return;const l=(g.querySelector('b')||g).textContent.trim(),k=fkey(id,l);
  if(k in st.tog)t.classList.toggle('off',!st.tog[k]);
  g.setAttribute('role','switch');g.tabIndex=0;g.setAttribute('aria-checked',!t.classList.contains('off'));g.dataset.act='tgl';
  g.addEventListener('click',e=>{e.stopPropagation();t.classList.toggle('off');const on=!t.classList.contains('off');st.tog[k]=on;save();g.setAttribute('aria-checked',on)})});
}
/* escolher uma opção num grupo (chips, opções, tamanhos, abas) */
function select(x){
 if(x.classList.contains('dis')||x.getAttribute('aria-disabled')==='true'){toast(x.closest('.ds7-seg')?'Foto com criança nunca fica pra todo mundo.':'Essa opção não está disponível.');return}
 const grp=x.parentElement;
 /* chips com ✓: vários de uma vez (grupo multi) ou o ✓ acompanha o escolhido */
 if(x.classList.contains('chip')&&grp.dataset.multi){const on=!x.classList.contains('on');x.classList.toggle('on',on);chipCheck(x,on);x.setAttribute('aria-checked',on);
  const k=grp.dataset.mk;if(k){st.form[k]=$$('.chip.on',grp).map(c=>c.textContent.trim());save()}x.dispatchEvent(new CustomEvent('ap:sel',{bubbles:true}));return}
 if(x.classList.contains('chip')&&grp.dataset.chk)$$(':scope>.chip',grp).forEach(c=>chipCheck(c,c===x));
 const chk=x.querySelector('.chk');
 if(chk){const on=!x.classList.contains('on');x.classList.toggle('on',on);chk.classList.toggle('on',on);chk.innerHTML=on?I('check','s'):'';x.setAttribute('aria-checked',on);x.dispatchEvent(new CustomEvent('ap:sel',{bubbles:true}));return}
 const p=x.parentElement,sib=[...p.children].filter(c=>c.matches(SEL));
 const pair=sib.some(c=>c.classList.contains('onw')||c.classList.contains('onr'));
 sib.forEach(c=>{const me=c===x;if(pair){c.classList.toggle('onw',me);c.classList.toggle('onr',!me)}else c.classList.toggle('on',me);
  const r=c.querySelector('.radio');if(r)r.classList.toggle('off',!me);c.setAttribute('aria-'+(c.getAttribute('role')==='tab'?'selected':'checked'),me)});
 /* opções que estão em grupos irmãos (ex.: Pix x cartão x Apple Pay em linhas diferentes) */
 if(x.classList.contains('opt')&&x.querySelector('.radio')){const box=x.closest('.col,.ds-win2,.sheet');if(box)$$('.opt',box).forEach(c=>{if(c===x||!c.querySelector('.radio'))return;if(c.parentElement!==p&&c.querySelector('.radio')){c.classList.remove('on');c.querySelector('.radio').classList.add('off')}})}
 x.dispatchEvent(new CustomEvent('ap:sel',{bubbles:true}));
}
function chipCheck(c,on){const has=c.querySelector(':scope>svg.i');if(on&&!has)c.insertAdjacentHTML('afterbegin',I('check','s'));if(!on&&has)has.remove()}
function enhance(el,id){
 fields(el,id);
 /* grupos de chips com ✓ */
 const gs=new Set($$('.chip',el).map(c=>c.parentElement));let gi=0;
 gs.forEach(g=>{const ch=$$(':scope>.chip',g);const ck=ch.filter(c=>c.querySelector(':scope>svg.i'));if(!ck.length)return;
  if(ck.length>=2){g.dataset.multi=1;g.setAttribute('role','group');const k=fkey(id,'chips'+(gi++));g.dataset.mk=k;
   if(Array.isArray(st.form[k]))ch.forEach(c=>{const on=st.form[k].includes(c.textContent.trim());c.classList.toggle('on',on);chipCheck(c,on)});
   ch.forEach(c=>{c.setAttribute('role','checkbox');c.setAttribute('aria-checked',c.classList.contains('on'))})}
  else g.dataset.chk=1});
 $$(SEL,el).forEach(x=>{if(!x.getAttribute('role'))x.setAttribute('role',x.querySelector('.chk')?'checkbox':'radio');if(x.tabIndex<0)x.tabIndex=0});
 /* textos com o nome de quem entrou */
 const pn=(st.user.nome||'').split(' ')[0];
 if(pn&&pn!=='Mariana')walk(el,t=>t.replace(/\bMariana Costa\b/g,st.user.nome).replace(/\bMariana\b/g,pn));
 bindLinks(el,id);
}
function walk(el,fn){const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const v=fn(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}}
/* troca um texto exato dentro da tela (primeira ocorrência ou todas) */
function setText(el,from,to,all){let done=false;walk(el,t=>{if(done&&!all)return t;if(t.includes(from)){done=true;return all?t.split(from).join(to):t.replace(from,to)}return t});return done}
/* liga uma ação a um elemento (ganha da navegação por texto) */
function on(x,fn){if(!x)return;x.dataset.act='1';delete x.dataset.go;x.tabIndex=0;if(!x.getAttribute('role'))x.setAttribute('role','button');x.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();fn(x,e)})}
const btnByText=(el,t)=>{const r=findText(el,t)[0];return r?r.closest('.btn,.lnk,.chip,.opt,.ds7-pub,.rbtn,.wb,span,div')||r:null};
async function busy(b,p){if(!b)return p;b.classList.add('busy');try{return await p}finally{b.classList.remove('busy')}}

function tap(e){
 if(e.target.closest('input,textarea,[data-act]'))return;
 const g=e.target.closest('[data-go]');if(g){nav(g.dataset.go,{menu:!!g.dataset.menu});return}
 const s=e.target.closest(SEL);if(s){select(s);return}
 const c=e.target.closest(CLICK);if(c)toast('Essa parte ainda é só visual nesta versão.');
}
vp.addEventListener('click',tap);$('#mn').addEventListener('click',tap);
vp.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target!==vp&&!/INPUT|TEXTAREA/.test(e.target.tagName)&&(e.target.dataset.go||e.target.dataset.act||e.target.matches(SEL))){e.preventDefault();e.target.click()}});

/* ---------- comportamento de cada tela ---------- */
const CTRL={};const ctl=(ids,f)=>ids.split(',').forEach(id=>(CTRL[id]=CTRL[id]||[]).push(f));
window.AP={st,save,nav,refresh,adversario,advTxt,baixar,fadeH,sheet,closeSheet,confirmar,share,I,calm,fadeV,toast,push,API,ctl,setText,on,btnByText,busy,brl,brl0,num,hhmm,ddmm,esc,$,$$,mov,ganhar,wait,select,
 reset(){st=SEED();Object.assign(window.AP,{st});save();location.hash='';location.reload()},get cur(){return cur}};

/* ---------- revisão do protótipo (fica dentro de Mais) ---------- */
function revisao(tab='tel'){
 const rv=$('#rv'),M=window.MODS,F=window.FLOWS;
 const telas=M.map(([k,l])=>{const it=SC.filter(s=>s.m===k);return it.length?`<h4>${esc(l)}</h4>`+it.map(s=>HF[s.id]?`<button class="it" data-id="${s.id}"><i>${s.id}</i>${esc(s.n)}</button>`:`<button class="it" disabled title="Tela nova da Onda 5, ainda em rascunho no Mapa" style="opacity:.45;cursor:default"><i>${s.id}</i>${esc(s.n)} · rascunho</button>`).join(''):''}).join('');
 const flux=F.map(([t,ids],k)=>`<div class="fl"><div class="row2"><b>${esc(t)}</b><span class="pc">${ids.split(',').length} telas</span></div><small>${ids.split(',').join(' → ')}</small><button class="gob" data-f="${k}">Começar esse fluxo</button></div>`).join('');
 const dados=`<div class="act"><p>Nesta versão, tudo que dependeria do clube ou de outra empresa é simulado: pagamento, Pix, ingresso, pedidos, login e publicação. O que tu faz fica salvo só neste aparelho.</p>
 <button data-x="adv">Adversário dos jogos: ${advOn()?'Corinthians (demonstração)':'Minuano FC (oficial)'} · trocar</button>
 <button data-x="reset">Recomeçar com os dados de exemplo</button><button class="dg" data-x="sair">Sair da conta</button></div>`;
 rv.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-label="Revisão do protótipo"><div class="hd"><div><b>Revisão do protótipo</b><small>${SC.filter(s=>HF[s.id]).length} telas prontas · ${SC.filter(s=>!HF[s.id]).length} em rascunho (Onda 5) · versão navegável. Abra qualquer tela ou siga um fluxo.</small></div><button class="x" aria-label="Fechar">×</button></div>
 <div class="tb"><button data-t="tel" aria-pressed="${tab==='tel'}">Telas</button><button data-t="flu" aria-pressed="${tab==='flu'}">Fluxos</button><button data-t="dad" aria-pressed="${tab==='dad'}">Dados</button></div>
 <div class="ls">${tab==='tel'?telas:tab==='flu'?flux:dados}</div></div>`;
 rv.classList.add('on');
}
$('#rv').addEventListener('click',e=>{
 const rv=$('#rv');if(e.target===rv||e.target.closest('.x')){rv.classList.remove('on');return}
 const t=e.target.closest('[data-t]');if(t){revisao(t.dataset.t);return}
 const it=e.target.closest('.it');if(it){rv.classList.remove('on');nav(it.dataset.id);return}
 const f=e.target.closest('[data-f]');if(f){rv.classList.remove('on');const ids=window.FLOWS[+f.dataset.f][1].split(',');nav(ids[0]);toast('Segue o fluxo tocando na tela.');return}
 const x=e.target.closest('[data-x]');if(!x)return;
 if(x.dataset.x==='adv'){st.adversario=advOn()?'min':'cor';save();revisao('dad');toast(advOn()?'Todos os jogos agora são contra o Corinthians.':'De volta ao Minuano FC, o adversário oficial.');return}
 if(x.dataset.x==='reset'){if(x.dataset.ok){window.AP.reset();return}x.dataset.ok=1;x.textContent='Toca de novo pra confirmar';return}
 if(x.dataset.x==='sair'){st.logged=false;save();rv.classList.remove('on');stack=[];nav('E01',{root:true})}
});
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#rv').classList.remove('on');closeSheet()}});
ctl('I03',el=>{const sh=el.querySelector('.sheet>div');if(!sh)return;const b=document.createElement('button');b.className='ap-rev';b.dataset.act='1';b.innerHTML=`${I('grid','s')}<span>Revisão do protótipo</span>`;b.addEventListener('click',e=>{e.stopPropagation();revisao()});sh.appendChild(b)});

/* ---------- começar ---------- */
addEventListener('resize',()=>{fit()});
window.AP.start=()=>{
 fit();
 const h=location.hash.slice(1);
 const first=st.logged?(byId[h]&&HF[h]?h:'I01'):'E01';
 cur=first;
 if(st.logged&&first!=='I01'){history.replaceState({ap:1},'','#I01');history.pushState({ap:1},'','#'+first);stack=['I01']}
 else history.replaceState({ap:1},'','#'+first);
 show(first,'none');
};
})();
