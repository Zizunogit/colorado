/* ===== Inter+ · app navegável =====
   Casca do app: trocas de tela, dados salvos no aparelho e integrações simuladas.
   As telas continuam vindo de HF.<id>() (common.js); aqui só entra o comportamento.
   Tudo que dependeria de integração (pagamento, Pix, login, pedidos, ingresso) é simulado em API.* */
(function(){
'use strict';
/* v1.18 · dois apps do mesmo código: o do torcedor (Inter+) e o de operação (Inter+ Operação, window.APP_OP=1 no build_op.py).
   Cada um só enxerga as próprias telas (módulo 'ope' = operação) e guarda os dados numa chave própria. */
const OP=!!window.APP_OP;
const SC=window.SCREENS.filter(s=>OP?s.m==='ope':s.m!=='ope'),byId=Object.fromEntries(SC.map(s=>[s.id,s])),HF=window.HF,I=FC.H.i;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const brl0=v=>Number.isInteger(+v)?'R$ '+Number(v).toLocaleString('pt-BR'):brl(v);
const num=v=>Number(v).toLocaleString('pt-BR');
const hhmm=(d=new Date())=>d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const ddmm=(d=new Date())=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- dados salvos no aparelho ---------- */
const KEY=OP?'interplus.operacao.v1':'interplus.app.v1';
/* conta de exemplo: Eduardo Costa (Edu), Sócio Vermelho desde 2009; a família é a Mariana (esposa), o Pedro, a Ana e o Carlos (pai) */
const SEED=()=>({v:2,logged:false,
 user:{nome:'Eduardo Costa',email:'eduardo.costa@email.com',cidade:'Santa Rosa, RS',genero:'Masculino'},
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
  {id:'c1',img:'costas_edu.webp',t:'Camisa I 2026',sub:'EDU 10 · G',p:389,q:1},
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
/* conta nova (pedido do Mestre, 03/12): quem passa pelo cadastro entra numa conta em estado de primeiro acesso.
   Os dados vêm do que a pessoa digitou (sem nome: "Torcedor"); sem foto (iniciais), sem saldo, pontos, ingressos,
   pedidos, memórias, família, sócio ou notificações. A marca é st.novo; as telas leem isso em src/novo.js. */
const slug=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.+|\.+$/g,'');
function SEED_NOVO(c={}){
 const nome=String(c.nome||'').replace(/\s+/g,' ').trim()||'Torcedor',p=nome.split(' ');
 const ar='@'+(slug(p.length>1?p[0]+'.'+p[p.length-1]:p[0])||'torcedor');
 const form={};Object.entries(c.form||{}).forEach(([k,v])=>{if(/^E0[2-7]\|/.test(k))form[k]=v});
 form['U09|Nome completo']=nome;form['U09|E-mail']=c.email||'';form['U09|Celular']=c.cel||'';form['U09|Data de nascimento']=c.nasc||'';form['U09|CEP']='';form['U09|Rua e número']='';form['U09|Cidade']='';
 return {v:2,logged:false,novo:true,
  user:{nome,email:c.email||'',cidade:'',genero:c.genero||'',celular:c.cel||''},
  perfil:{nome,arroba:ar,bio:'',vis:'ami'},foto:'none',interesses:Array.isArray(c.interesses)?c.interesses:['Inter TV','Loja'],
  saldo:0,pts:0,contas:[],movs:[],ingressos:0,cart:[],cupom:null,pedidos:[],bar:null,
  barItens:{'Combo Colorado':0,'Combo Família':0,'Pipoca':0,'Água 500 ml':0,'Cachorro-quente':0},
  compra:null,mem:[],memAberta:null,adversario:c.adversario||'cor',form,tog:Object.assign({},c.tog||{}),
  socio:{plano:null,valor:0,ativo:false},familia:[],limitePedro:0,gastoPedro:0,lidas:true,amigos:0,jogos:0,
  palpite:{i:2,m:1,craque:null,ok:false},lance:null,prefeito:null,apoioGurias:false,bolao:null,vaga:null,tour:null,
  fav:{},lembretes:{},segue:{},guardado:{},wallet:{},tv:{},memMarc:{},ofertas:{},missoes:{quiz:false},chamados:[],relatos:[],tkVenda:0,tkTransf:0};
}
let st;
try{st=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){st=null}
/* dados salvos da versão anterior (usuária principal Mariana): volta pros dados de exemplo do Edu, sem deslogar */
if(st&&st.v===1){const l=st.logged,a=st.adversario;st=SEED();st.logged=!!l;if(a)st.adversario=a}
if(!st||st.v!==2)st=SEED();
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
const advTxt=t=>advOn()&&t?String(t).replace(/Minuano( FC)?/g,'Corinthians'):t;  /* v1.14 · C1: sem \b, pega também o texto colado ("MinuanoJogos" nos rótulos de leitor de tela) */
function adversario(root){if(!advOn()||!root)return;walk(root,advTxt);
 root.querySelectorAll('[aria-label],[alt],[title],[placeholder]').forEach(x=>['aria-label','alt','title','placeholder'].forEach(a=>{const v=x.getAttribute(a);if(v&&v.includes('Minuano'))x.setAttribute(a,advTxt(v))}));
 root.querySelectorAll('img[src*="minuano"]').forEach(im=>{im.src=BADGE;im.alt='Corinthians';im.style.objectFit='contain'})}
/* v1.14 · C1: o que entra ou muda depois de a tela abrir (busca, chat, aviso que atualiza, rótulo posto depois) também troca */
const advImg=im=>{if(/minuano/.test(im.getAttribute('src')||'')){im.src=BADGE;im.alt='Corinthians';im.style.objectFit='contain'}};
new MutationObserver(ms=>{if(!advOn())return;ms.forEach(m=>{const t=m.target;
 if(m.type==='characterData'){if(t.nodeValue.includes('Minuano'))t.nodeValue=advTxt(t.nodeValue);return}
 if(m.type==='attributes'){if(m.attributeName==='src'){if(t.tagName==='IMG')advImg(t)}else{const v=t.getAttribute(m.attributeName);if(v&&v.includes('Minuano'))t.setAttribute(m.attributeName,advTxt(v))}return}
 m.addedNodes.forEach(n=>{if(n.nodeType===3){if(n.nodeValue.includes('Minuano'))n.nodeValue=advTxt(n.nodeValue)}else if(n.nodeType===1){adversario(n);if(n.tagName==='IMG')advImg(n);['aria-label','alt','title','placeholder'].forEach(a=>{const v=n.getAttribute(a);if(v&&v.includes('Minuano'))n.setAttribute(a,advTxt(v))})}})})})
 .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt','title','placeholder','src']});

/* ---------- tamanho da tela ----------
   Rodada 11 · d2 (B, aprovada com ajuste): três aparelhos — celular, tablet (toque com lado menor ≥ 600) e computador.
   Tablet em pé: o vermelho e a folha vão de ponta a ponta e o conteúdo fica numa faixa no meio, com escala limitada (até 1,3).
   Tablet deitado: 2 colunas (topo vermelho à esquerda, folha branca à direita). Celular e computador como antes.
   Ajuste do Mestre: as formas arredondadas do fundo (bolhas e a curva da folha) crescem na proporção, sem esticar (app.css). */
const vp=$('#vp'),ph=$('#ph');
function aparelho(){const W=innerWidth,Hv=innerHeight,toque=matchMedia('(pointer:coarse)').matches;
 if(toque&&Math.min(W,Hv)>=600)return 'tab';
 if(matchMedia('(max-width:560px),(pointer:coarse) and (max-width:900px)').matches)return 'cel';
 return 'pc'}
const mobile=()=>aparelho()!=='pc';
/* altura da área segura no alto (entalhe/relógio do aparelho), em px da tela; 0 no navegador comum */
let _sat;function safeTop(){if(!_sat){_sat=document.createElement('div');_sat.style.cssText='position:fixed;top:0;left:0;width:0;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none';document.body.appendChild(_sat)}return _sat.getBoundingClientRect().height||0}
const KB_PE=1.3,KB_DEITA=1.12;  /* escala máxima no tablet em pé e deitado */
function fit(){
 const ap=aparelho(),mb=ap!=='pc',W=innerWidth,Hv=innerHeight,deitado=W>Hv,B=document.body.classList;
 B.toggle('mb',mb);B.toggle('dk',!mb);B.toggle('tab',ap==='tab');B.toggle('deitado',ap==='tab'&&deitado);
 let k,H,Wu=390,sbo=0;
 if(ap==='cel'){k=W/390;H=Math.round(Hv/k)}
 else if(ap==='tab'){k=deitado?Math.min(KB_DEITA,Hv/640):Math.min(KB_PE,W/390);Wu=+(W/k).toFixed(2);H=+(Hv/k).toFixed(2)}
 else{k=Math.min(1,(innerHeight-40)/844,(innerWidth-40)/390);H=844}
 /* v1.16.3 · no aparelho de verdade o relógio e a bateria são do próprio aparelho: a faixa de 47 px que o desenho
    guarda pra barra de status simulada sobe pra fora da tela, deixando 20 px acima dos botões do topo (a margem
    das laterais); com entalhe (app instalado), desconta a área segura do aparelho */
 if(mb){sbo=Math.max(0,Math.round(38-safeTop()/k));H=+(H+sbo).toFixed(2)}
 B.toggle('wd',Wu>390);
 const R=document.documentElement.style;
 R.setProperty('--k',k.toFixed(4));R.setProperty('--H',H);R.setProperty('--sbo',sbo);R.setProperty('--Wu',Wu);R.setProperty('--ox',((Wu-390)/2).toFixed(1));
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
   if(dlNs){try{await dlNs.save({filename,data});toast('Arquivo salvo.');return true}catch(e){const c=e&&e.code;toast(c==='declined'?'Download cancelado.':c==='host_unavailable'?'Esse app não salva arquivos. Abre no navegador pra baixar.':'Não deu pra baixar agora. Tenta de novo ou abre pelo site do clube.');return false}}}}catch(e){}
 const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();toast('Arquivo baixado.');return true}

/* ---------- janela que sobe (opções, detalhes, confirmação) ---------- */
const ov=$('#ov');let sheetOn=false,sheetHist=false,sheetPop=false;  /* sheetPop: o voltar do histórico que a própria janela pediu ao fechar (não volta a tela; correção da v1.7) */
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
 requestAnimationFrame(()=>r16Liga(root));  /* Rodada 16 · d1 B */
 if(!sheetHist){history.pushState({ap:1,sheet:1},'',location.hash);sheetHist=true}
 setTimeout(()=>{const f=root.querySelector('textarea,input,.ap-row,.btn');if(f&&!mobile())f.focus({preventScroll:true})},60);
 return {root,close};
}
function closeSheet(now){
 if(!sheetOn)return;sheetOn=false;
 const fin=()=>{if(!sheetOn){ov.hidden=true;ov.innerHTML=''}};
 if(sheetHist&&!now){sheetHist=false;sheetPop=true;history.back()}
 if(now||calm()){fin();return}
 const root=ov.querySelector('.ap-sheet'),dim=ov.querySelector('.ap-dimx');
 if(dim)dim.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
 if(root){const a=root.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:240,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});a.onfinish=fin}else fin();
}
function confirmar(t,s,ok,fn,o={}){return sheet({t,s,body:o.body||'',acts:[{t:ok,ic:o.ic,fn:(c,r,b)=>{fn(c,r,b);return o.keep?false:undefined},keep:o.keep},{t:o.no||'Agora não',kind:'sec'}]})}
function share(txt,url){const link=url||'https://inter.plus/c/EDU10';txt=advTxt(txt);
 if(navigator.share){navigator.share({title:'Inter+',text:txt,url:link}).catch(()=>{});return}
 try{navigator.clipboard.writeText(txt+' '+link)}catch(e){}toast('Link copiado. É só colar onde tu quiser mandar.')}

/* ---------- navegação ---------- */
let cur=null,stack=[];
const ROOTS=['I01','J01','L01','N01','I03'];
function nav(t,o={}){
 if(t==='back'){back();return}
 if(window.AP&&AP.guarda){const g=AP.guarda(t);if(g&&g!==t){if(g===cur)return;t=g}}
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
addEventListener('popstate',()=>{if(sheetPop){sheetPop=false;return}if(sheetHist){sheetHist=false;closeSheet(false);return}if(sheetOn){closeSheet(true)}if(!stack.length)return;cur=stack.pop();show(cur,'pop')});
/* redesenha a tela atual com os dados novos, sem animar */
function refresh(){if(!cur)return;const y=(vp.querySelector('.scrl')||{}).scrollTop||0,yv=vp.scrollTop;show(cur,'none');const sc=vp.querySelector('.scrl');if(sc)sc.scrollTop=y;if(yv&&vp.classList.contains('mo11-rola'))vp.scrollTop=yv}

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
 vp.appendChild(el);vp.scrollTop=0;t1Sobe(el);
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
  const Rs=scr.getBoundingClientRect(),R=document.body.classList.contains('wd')?el.getBoundingClientRect():Rs,z=parseFloat(getComputedStyle(vp).zoom)||1,W=R.width;  /* no tablet a borda é a da tela inteira, não a da coluna do desenho */
  const cand=[...scr.children].concat($$('.scrl>*>*',scr),$$('.scr>*>*',el).filter(x=>/flex/.test(getComputedStyle(x).display)));
  cand.forEach(x=>{if(x.matches('.blobs,.sheet,.menu,.hind,.sb,.scrl,.ap-fh')||x.closest('.ap-fh'))return;const r=x.getBoundingClientRect();if(!r.width)return;
   const over=(r.right-R.right),under=(R.left-r.left);
   const cs=getComputedStyle(x),row=/flex/.test(cs.display)&&cs.flexDirection==='row'&&x.children.length>=2&&cs.flexWrap!=='wrap';
   if(over>2&&r.left<R.right&&row&&!x.classList.contains('ap-fh')){const sc_=Rs.width/390;x.style.width=((R.right-r.left)/sc_)+'px';x.style.right='auto';x.style.maxWidth='none';x.style.overflowX='auto';x.style.overflowY='hidden';x.style.paddingRight='20px';x.style.scrollPaddingLeft='0';x.style.overscrollBehaviorX='contain';[...x.children].forEach(c=>c.style.flexShrink='0');fadeH(x);return}});
 });
}

/* a folha branca rola por dentro; telas sem folha rolam inteiras quando não cabem.
   Rodada 11 · d1 (C): quando a folha tem mais conteúdo que cabe, a tela inteira rola e a folha sobe por cima do topo (mo11Rola).
   Rodada 11 · d2 (B): celular alto e tablet (a folha desce; tablet deitado em 2 colunas). */
function layout(el){
 if(!el)return;
 const s=byId[el.dataset.id],scr=el.querySelector('.scr');mo11Undo(el);vp.classList.remove('tall','mo11-rola');el.style.zoom='';
 el.classList.remove('dev11-2c');['--ox','--H','width'].forEach(p=>el.style.removeProperty(p));
 dev12Undo(el);
 if(el._mn&&scr&&!scr.contains(el._mn))scr.appendChild(el._mn);
 if(s&&s.wide){const Wu=+getComputedStyle(document.documentElement).getPropertyValue('--Wu')||390;el.style.zoom=(Wu/Math.max(1,el.scrollWidth)).toFixed(4);vp.classList.add('tall');return}
 if(!scr)return;
 let H=+getComputedStyle(document.documentElement).getPropertyValue('--H');
 const sheets=$$(':scope>.sheet',scr),Bs=document.body.classList,deita=Bs.contains('tab')&&Bs.contains('deitado');
 /* tablet deitado, tela sem folha (Início): a tela inteira cabe na altura, sem rolar */
 /* Rodada 12 · d2 (B): tablet deitado, tela sem folha → 2 colunas sem zoom; se não couber, volta pro zoom */
 const tab=Bs.contains('tab'),dob=tab&&deita&&!sheets.length&&H<844&&dev12Dobra(el,scr,H);
 if(deita&&!sheets.length&&H<844&&!dob){
  const Wu=+getComputedStyle(document.documentElement).getPropertyValue('--Wu'),z=H/844;
  el.style.zoom=z.toFixed(4);el.style.width=(Wu/z).toFixed(2)+'px';el.style.setProperty('--ox',((Wu/z-390)/2).toFixed(1));el.style.setProperty('--H',844);H=844}
 /* volta tudo ao desenho antes de arrumar de novo (girar o tablet, trocar de tamanho) */
 sheets.forEach(sh=>{if(sh.dataset.st0===undefined)sh.dataset.st0=sh.getAttribute('style')||'';else sh.setAttribute('style',sh.dataset.st0)});
 $$(':scope>[data-dy]',scr).forEach(k=>{k.style.translate='';delete k.dataset.dy});
 const two=deita&&sheets.length===1;
 /* peças do topo (fora da folha) que acompanham a altura; as presas embaixo (menu, barras) ficam onde estão */
 const topo=(t0)=>{
  /* enfeites em svg (estrela, brilho) não têm offsetTop: mede pela caixa na tela */
  const sk=()=>{const r=scr.getBoundingClientRect();return [r,r.height/(scr.offsetHeight||1)]};
  const Y=k=>{if(k.offsetTop!==undefined)return k.offsetTop;const [r,z]=sk();return (k.getBoundingClientRect().top-r.top)/z};
  const HH=k=>{if(k.offsetHeight!==undefined)return k.offsetHeight;const [,z]=sk();return k.getBoundingClientRect().height/z};
  const ks=[...scr.children].filter(k=>!sheets.includes(k)&&!k.matches('.blobs,.menu,.hind,.sb,.ds-dim,.ux-dim,.ds-win2,.ux-jan')&&HH(k));
  const y=ks.map(Y),h0=scr.style.height;scr.style.height='844px';const y844=ks.map(Y);scr.style.height=h0;
  return ks.map((k,j)=>({k,top:y844[j],bot:y844[j]+HH(k),presa:Math.abs(y[j]-y844[j])>1})).filter(o=>!o.presa&&o.top>=100&&o.top<t0)};
 /* foto grande que começa no alto (Rádio, jogo ao vivo): o topo é uma peça só e não se separa */
 const fotoTopo=()=>[...scr.children].some(k=>!sheets.includes(k)&&!k.matches('.blobs,.menu,.hind,.sb,svg')&&k.offsetTop<100&&k.offsetHeight>150);
 const mexe=(o,dy)=>{if(!dy)return;o.k.style.translate=`0 ${dy}px`;o.k.dataset.dy=1};
 if(two){
  /* tablet deitado: o topo vermelho numa coluna à esquerda e a folha branca à direita, de cima a baixo */
  const sh=sheets[0],Wu=+getComputedStyle(document.documentElement).getPropertyValue('--Wu'),L=Math.round(Wu*.42),mx=Math.max(0,(L-390)/2);
  el.classList.add('dev11-2c');el.style.setProperty('--ox',mx);
  if(sh.dataset.t0===undefined)sh.dataset.t0=sh.offsetTop;const t0=+sh.dataset.t0;
  const pw=Wu-L,pad=Math.max(0,(pw-540)/2);
  Object.assign(sh.style,{top:'-1px',bottom:'-1px',height:'auto',left:(L-mx)+'px',right:(-(Wu-390-mx)-2)+'px',borderRadius:'40px 0 0 40px'});
  sh.style.setProperty('--dv-px',pad+'px');
  /* o conteúdo do topo fica no meio da altura da coluna */
  const ps=fotoTopo()?[]:topo(t0);if(ps.length){const a=Math.min(...ps.map(o=>o.top)),z=Math.max(...ps.map(o=>Math.min(o.bot,t0)));const dy=Math.max(0,Math.round(100+(H-100-(z-a))/2-a));const cap=Math.max(0,H-24-Math.max(...ps.map(o=>o.bot)));ps.forEach(o=>mexe(o,Math.min(dy,cap)))}
 }
 /* tela mais baixa que o desenho (844): a folha sobe por cima das fotos, sem cobrir textos e botões */
 else if(sheets.length===1&&H<844){const sh=sheets[0];if(sh.dataset.t0===undefined)sh.dataset.t0=sh.offsetTop;const t0=+sh.dataset.t0;let cb=0;
  [...scr.children].forEach(k=>{if(k===sh||k.matches('.blobs,.menu,.hind,.sb,svg,.ds-dim,.ux-dim,.ds-win2,.ux-jan'))return;const top=k.offsetTop,h=k.offsetHeight;if(!h||top>=t0)return;
   const onlyImg=k.tagName==='IMG'||(!k.textContent.trim()&&k.querySelector('img')&&!k.querySelector('.btn,.rbtn'));
   const decor=!k.textContent.trim()&&!k.querySelector('img')&&!k.matches('.rbtn,.btn,[data-go]');
   if(decor)return;cb=Math.max(cb,onlyImg?top+h*.5:top+h)});
  const lift=Math.max(0,Math.min(844-H,t0-cb-14));sh.style.top=(t0-lift)+'px'}
 /* tela mais alta que o desenho (celular alto, tablet): a folha desce e guarda a altura do desenho (os botões ficam mais perto do polegar);
    o que está no topo vermelho desce metade, pra ficar no meio do espaço; o que encosta na folha desce junto com ela */
 else if(sheets.length===1&&H>844){const sh=sheets[0];if(sh.dataset.t0===undefined)sh.dataset.t0=sh.offsetTop;const t0=+sh.dataset.t0,extra=H-844;
  /* folha presa embaixo com altura própria (Rádio N02, Rodada 9): fica como está, inteira */
  const h0=scr.style.height;scr.style.height='844px';const t844=sh.offsetTop;scr.style.height=h0;
  if(Math.abs(t844-sh.offsetTop)<=1&&!fotoTopo()){
  sh.style.top=(t0+extra)+'px';topo(t0).forEach(o=>mexe(o,o.bot>t0-4?extra:Math.round(extra/2)))}}
 /* tela sem folha mais alta que o desenho: o bloco do meio desce um pouco, sem deixar o vazio todo em cima do menu */
 else if(!sheets.length&&H>844){const dy=Math.round(Math.min(120,(H-844)/2));topo(844).forEach(o=>mexe(o,dy))}
 if(tab&&sheets.length===1)dev12Folha(el,scr,sheets[0],H,two,deita);
 sheets.forEach(sh=>{
  let sc=sh.querySelector(':scope>.scrl');
  if(!sc){const flow=[...sh.children].filter(k=>!/absolute|fixed/.test(getComputedStyle(k).position));if(!flow.length)return;
   sc=document.createElement('div');sc.className='scrl';flow.forEach(k=>sc.appendChild(k));const pd=document.createElement('div');pd.className='pad';sc.appendChild(pd);sh.insertBefore(sc,sh.firstChild)}
  ctaDoca(el,sc);
  let B=0;[...sh.children].forEach(a=>{if(a!==sc&&getComputedStyle(a).position==='absolute'&&parseFloat(getComputedStyle(a).bottom)<=1)B=Math.max(B,a.offsetHeight)});
  if(B)B+=10;  /* B1: respiro entre o fim do conteúdo e a linha da barra (eram 6 px) */
  const menu=scr.querySelector(':scope>.menu');if(menu&&!two)B=Math.max(B,sh.offsetTop+sh.offsetHeight-menu.offsetTop+12);
  sc.lastElementChild.style.height=(B+(B?6:0))+'px';
  ctaBase(el,sc,B);ctaCorta(sh,sc);
 });
 /* Rodada 11 · d1: no tablet a folha já cabe na largura e na altura; a rolagem com a faixa fina vale pro celular e pro computador */
 if(!two&&!Bs.contains('wd'))mo11Rola(el,scr,sheets,H);
 /* B1: campo que ganha foco (teclado, aviso de obrigatório) para acima da barra do botão, não embaixo dela */
 const fxb=modalOf(el)?null:el.querySelector('.ap-cta,.ux-bar,.ds-bar,.ui-bag,.ui13-bar,.ux12-bar');
 vp.style.scrollPaddingBottom=fxb&&vp.classList.contains('mo11-rola')?fxb.offsetHeight+'px':'';
 if(fxb&&!vp.classList.contains('mo11-rola')){const sc=fxb.parentElement.querySelector(':scope>.scrl');if(sc)sc.style.scrollPaddingBottom=fxb.offsetHeight+'px'}
 if(!sheets.length&&!dob){
  let mb=0;[...scr.children].forEach(k=>{if(k.matches('.blobs,.menu,.hind,.sb,svg'))return;const r=k.offsetTop+k.offsetHeight;mb=Math.max(mb,r)});
  const menu=scr.querySelector(':scope>.menu');const lim=menu?menu.offsetTop:H;
  if(mb>lim+2&&H<844)vp.classList.add('tall');
 }
 /* tela que rola inteira: o menu de baixo fica parado */
 const mn=$('#mn');mn.replaceChildren();
 const menu=scr.querySelector(':scope>.menu');
 if((vp.classList.contains('tall')||vp.classList.contains('mo11-rola'))&&menu&&!modalOf(el)){el._mn=menu;mn.appendChild(menu);mn.hidden=false}else mn.hidden=true;
 r16Liga(el);  /* Rodada 16 · d1 B */
}

/* ---------- lista de escolha no visual do app (pedido direto do Mestre, 03/12: "o design do drop down nem foi trabalhado") ----------
   O <select> fica escondido só pra guardar o valor (e o "obrigatório"); o campo vira um botão que abre a lista do app logo
   embaixo (ou em cima, se não couber): cartão branco, cantos de 20, opções de 48 px, a escolhida em rosa com ✓.
   Teclado: Enter/Espaço/↓ abre, ↑↓ andam, Enter escolhe, Esc fecha. Fecha tocando fora. Sem animação com "reduzir movimento". */
function ddLista(sel){
 if(sel.dataset.dd)return;sel.dataset.dd=1;
 const f=sel.closest('.fld'),col=sel.parentElement,ph=(sel.querySelector('option[value=""]')||{}).textContent||'Escolhe uma opção';
 const v=document.createElement('b');v.className='ap-dd-v';col.insertBefore(v,sel);
 sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');sel.classList.add('ap-dd-sel');
 f.classList.add('ap-dd');f.tabIndex=0;f.setAttribute('role','combobox');f.setAttribute('aria-haspopup','listbox');f.setAttribute('aria-expanded','false');
 const lab=(f.querySelector('small')||{}).textContent||'';f.setAttribute('aria-label',lab);f.dataset.act='dd';
 const opts=()=>[...sel.options].filter(o=>o.value!==''||!o.disabled);
 const pinta=()=>{const o=sel.selectedOptions[0];const ok=o&&!(o.value===''&&o.disabled);v.textContent=ok?o.textContent:ph;v.classList.toggle('vazio',!ok);f.setAttribute('aria-label',lab+(ok?': '+o.textContent:''))};pinta();
 sel.addEventListener('change',pinta);
 /* quem muda o valor por código (os fluxos põem o gênero salvo) também atualiza o que aparece */
 const VD=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
 Object.defineProperty(sel,'value',{configurable:true,get(){return VD.get.call(sel)},set(x){VD.set.call(sel,x);pinta()}});
 let ls=null,cur=-1;
 const fecha=(foco)=>{if(!ls)return;const x=ls;ls=null;f.classList.remove('on');f.setAttribute('aria-expanded','false');document.removeEventListener('pointerdown',fora,true);
  if(calm())x.remove();else{const a=x.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateY(${x.classList.contains('cima')?6:-6}px)`}],{duration:140,easing:'ease-in'});a.onfinish=()=>x.remove()}
  if(foco)f.focus({preventScroll:true})};
 const fora=e=>{if(ls&&!ls.contains(e.target)&&!f.contains(e.target))fecha()};
 const marca=k=>{const it=$$('[role=option]',ls);cur=Math.max(0,Math.min(it.length-1,k));it.forEach((x,j)=>x.classList.toggle('foco',j===cur));if(it[cur]){f.setAttribute('aria-activedescendant',it[cur].id);it[cur].scrollIntoView({block:'nearest'})}};
 const escolhe=k=>{const o=opts()[k];if(!o)return;sel.value=o.value||o.textContent;sel.dispatchEvent(new Event('change',{bubbles:true}));fecha(true)};
 const abre=()=>{if(ls)return;const os=opts(),now=sel.value;
  ls=document.createElement('div');ls.className='ap-dd-ls';ls.setAttribute('role','listbox');ls.setAttribute('aria-label',lab);ls.id='dd'+Math.random().toString(36).slice(2,7);
  ls.innerHTML=os.map((o,k)=>{const on=(o.value||o.textContent)===now;return `<div class="ap-dd-op${on?' on':''}" role="option" id="${ls.id}-${k}" aria-selected="${on}" data-k="${k}"><span>${esc(o.textContent)}</span>${on?I('check','s'):''}</div>`}).join('');
  f.appendChild(ls);f.classList.add('on');f.setAttribute('aria-expanded','true');f.setAttribute('aria-controls',ls.id);
  /* abre pra cima se embaixo não couber na parte visível da folha */
  const box=vp.classList.contains('mo11-rola')?vp:f.closest('.scrl')||vp,br=box.getBoundingClientRect(),fr=f.getBoundingClientRect(),lr=ls.getBoundingClientRect();
  /* B1: a barra do botão presa embaixo cobre o fim da folha: a lista conta só até o alto dela */
  const fxb=[...(f.closest('.hfz')||document).querySelectorAll('.ap-cta,.ux-bar,.ds-bar,.ui-bag,.ui13-bar')].pop(),bb=fxb?Math.min(br.bottom,fxb.getBoundingClientRect().top):br.bottom;
  if(fr.bottom+lr.height+8>bb&&fr.top-lr.height-8>br.top)ls.classList.add('cima');
  else if(fr.bottom+lr.height+8>bb)box.scrollBy({top:fr.bottom+lr.height+16-bb,behavior:calm()?'auto':'smooth'});
  if(!calm())ls.animate([{opacity:0,transform:`translateY(${ls.classList.contains('cima')?6:-6}px)`},{opacity:1,transform:'none'}],{duration:180,easing:EZ});
  marca(Math.max(0,os.findIndex(o=>(o.value||o.textContent)===now)));
  ls.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();const op=e.target.closest('[role=option]');if(op)escolhe(+op.dataset.k)});
  ls.addEventListener('pointermove',e=>{const op=e.target.closest('[role=option]');if(op&&+op.dataset.k!==cur)marca(+op.dataset.k)});
  setTimeout(()=>document.addEventListener('pointerdown',fora,true),0)};
 f.addEventListener('click',e=>{if(ls&&ls.contains(e.target))return;e.preventDefault();e.stopPropagation();ls?fecha(true):abre()});
 f.addEventListener('keydown',e=>{const n=ls?$$('[role=option]',ls).length:0;
  if(!ls&&['Enter',' ','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();e.stopPropagation();abre();return}
  if(!ls)return;
  if(e.key==='ArrowDown'){e.preventDefault();marca(cur+1)}else if(e.key==='ArrowUp'){e.preventDefault();marca(cur-1)}
  else if(e.key==='Home'){e.preventDefault();marca(0)}else if(e.key==='End'){e.preventDefault();marca(n-1)}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();escolhe(cur)}
  else if(e.key==='Escape'||e.key==='Tab'){if(e.key==='Escape'){e.preventDefault();e.stopPropagation()}fecha(e.key==='Escape')}},true);
 /* quem chamava sel.focus() (aviso de obrigatório) foca o campo */
 sel.focus=(o)=>f.focus(o);
}

/* ---------- botão principal na base da folha (pedido direto do Mestre, 03/12: "os botões não ficaram alinhados na base;
   esse espaço branco fica péssimo em tela mais comprida") ----------
   Quando o conteúdo da folha cabe e termina num botão (Continuar, Criar conta, Pagar…), um espaçador empurra o grupo de
   botões do fim pra base da folha, com o mesmo respiro das barras fixas (30 px; 16 px quando tem menu embaixo).
   Não mexe: tela com barra fixa (.ux-bar/.ds-bar), estado vazio (o botão fica junto da mensagem) e folha que rola. */
const CTA_SEL='.btn,.btn2,.wb';
const CTA_FORA=['X02'];
function ctaBase(el,sc,B){
 $$('.ap-ctasp',sc).forEach(x=>x.remove());
 const id=el.dataset.id,sh=sc.parentElement;
 if(CTA_FORA.includes(id)||(byId[id]&&byId[id].m==='est'))return;
 if(sh.querySelector('.ux-bar,.ds-bar,.ux-jan,.ds-win2,.nv-vz,.ap-cta')||el.querySelector('.ux-jan,.ds-win2'))return;
 const vis=x=>x.offsetParent&&x.getBoundingClientRect().height>0;
 const btns=$$(CTA_SEL,sc).filter(vis);if(!btns.length)return;
 const last=btns[btns.length-1],lr=last.getBoundingClientRect();
 /* nada visível depois do último botão (fora o espaço reservado do fim) */
 if($$('*',sc).some(x=>!x.classList.contains('pad')&&!last.contains(x)&&!x.contains(last)&&vis(x)&&x.getBoundingClientRect().top>lr.bottom-1))return;
 const z=(sc.getBoundingClientRect().height/(sc.offsetHeight||1))||1;
 if(sc.scrollHeight>sc.clientHeight+2)return;
 /* o grupo do fim: sobe do botão até ficar num bloco que empilha na vertical, e junta os blocos só de botões logo antes dele */
 const vert=p=>{const cs=getComputedStyle(p);return !/flex/.test(cs.display)||/column/.test(cs.flexDirection)};
 let X=last;while(X.parentElement&&X.parentElement!==sc&&!vert(X.parentElement))X=X.parentElement;
 const soBotao=k=>{if(!k||!vis(k)||k.classList.contains('ap-ctasp'))return false;if(k.matches(CTA_SEL))return true;const bs=$$(CTA_SEL,k);if(!bs.length)return false;
  let t=k.textContent;bs.forEach(b=>{t=t.replace(b.textContent,'')});return !t.trim()};
 while(soBotao(X.previousElementSibling))X=X.previousElementSibling;
 const sp=document.createElement('div');sp.className='ap-ctasp';sp.setAttribute('aria-hidden','true');sp.style.cssText='height:0;flex:none';
 X.parentElement.insertBefore(sp,X);
 /* mede de novo quando o conteúdo muda (aviso que aparece, regra da senha, lista que abre): o botão segue na base sem fazer a folha rolar à toa */
 const ajusta=()=>{if(!sp.isConnected)return;sp.style.height='0px';
  const pad=sc.querySelector(':scope>.pad'),padH=pad?pad.offsetHeight:0,z=(sc.getBoundingClientRect().height/(sc.offsetHeight||1))||1;
  const bottom=sc.getBoundingClientRect().top+sc.clientHeight*z-padH*z,lb=last.getBoundingClientRect().bottom+sc.scrollTop*z;
  let h=Math.round((bottom-lb)/z-(B?16:30));if(h<12)h=0;sp.style.height=h+'px';
  const over=sc.scrollHeight-sc.clientHeight;if(over>0&&h)sp.style.height=Math.max(0,h-over)+'px';};
 ajusta();
 if(sc._ctaRO)sc._ctaRO.disconnect();
 let pend=0;sc._ctaRO=new ResizeObserver(()=>{if(pend)return;pend=requestAnimationFrame(()=>{pend=0;ajusta()})});
 [...X.parentElement.children].forEach(k=>{if(k!==sp)sc._ctaRO.observe(k)});
}

/* ---------- v1.14 · B1 · botão principal sempre no mesmo lugar (pedido direto do Mestre, 04/12: "CTAs e outros conteúdos
   alinhados à base para evitar o vai e vem de posição") ----------
   O ctaBase acima só empurrava o botão pra base quando o conteúdo cabia; em celular baixo (ou passo com mais campos) o botão
   ia junto com o conteúdo e mudava de altura de um passo pro outro (E03 → E07 → E04 → E05), ou ficava fora da tela.
   Agora, quando a folha termina num grupo com botão principal (cheio, não o rosa), o grupo sai da rolagem e vai pra uma
   barra presa na base da folha (.ap-cta), como as barras de pagar (.ux-bar): base do botão sempre a 30 px da base da tela,
   em qualquer tamanho e em todos os passos. O conteúdo rola por cima dela; quando passa por baixo, aparece a linha de cima.
   Não mexe: tela com menu embaixo (fica com o ctaBase), tela com barra própria, janela, estado vazio e as telas de estado. */
function ctaDoca(el,sc){
 const id=el.dataset.id,sh=sc.parentElement;
 if(sh.querySelector(':scope>.ap-cta'))return;
 if(CTA_FORA.includes(id)||(byId[id]&&byId[id].m==='est'))return;
 if(sh.querySelector('.ux-bar,.ds-bar,.ui-bag,.ui13-bar,.ux12-bar,.ux-jan,.ds-win2,.nv-vz')||el.querySelector('.ux-jan,.ds-win2,.scr>.menu'))return;
 const vis=x=>x.offsetParent&&x.getBoundingClientRect().height>0;
 const btns=$$(CTA_SEL,sc).filter(vis);if(!btns.length)return;
 const last=btns[btns.length-1],lr=last.getBoundingClientRect();
 /* o mesmo grupo do fim que o ctaBase empurra (o botão e os blocos só de botões logo antes dele) */
 const vert=p=>{const cs=getComputedStyle(p);return !/flex/.test(cs.display)||/column/.test(cs.flexDirection)};
 let X=last;while(X.parentElement&&X.parentElement!==sc&&!vert(X.parentElement))X=X.parentElement;
 /* nota curta logo depois do botão ("Na próxima tela, tu escolhe como pagar.", "Tu cancela quando quiser"): vai junto, em cima do botão */
 const notas=[];for(let n=X.nextElementSibling;n&&n.matches('p.pa,.pa.tc')&&!n.querySelector('[data-go],[data-act],.lnk,.btn')&&n.offsetHeight<64;n=n.nextElementSibling)notas.push(n);
 if($$('*',sc).some(x=>!x.classList.contains('pad')&&!last.contains(x)&&!x.contains(last)&&!notas.some(n=>n===x||n.contains(x))&&vis(x)&&x.getBoundingClientRect().top>lr.bottom-1))return;
 const soBotao=k=>{if(!k||!vis(k))return false;if(k.matches(CTA_SEL))return true;const bs=$$(CTA_SEL,k);if(!bs.length)return false;
  let t=k.textContent;bs.forEach(b=>{t=t.replace(b.textContent,'')});return !t.trim()};
 const grupo=[X];while(soBotao(grupo[0].previousElementSibling))grupo.unshift(grupo[0].previousElementSibling);
 /* só botão principal (cheio) vai pra barra; grupo só de botões rosa (Trocar/Cancelar plano) fica no fim do conteúdo */
 if(!grupo.some(k=>(k.matches('.btn')?[k]:$$('.btn',k)).some(b=>!b.classList.contains('s2')&&vis(b))))return;
 /* recuo dos lados igual ao do conteúdo (soma o recuo das caixas entre o grupo e a rolagem) */
 let L=0,R=0;for(let a=X;a&&a!==sc;a=a.parentElement){const cs=getComputedStyle(a);L+=parseFloat(cs.marginLeft)||0;R+=parseFloat(cs.marginRight)||0;if(a!==X){L+=parseFloat(cs.paddingLeft)||0;R+=parseFloat(cs.paddingRight)||0}}
 const gap=parseFloat(getComputedStyle(X.parentElement).rowGap)||10;
 const d=document.createElement('div');d.className='ap-cta';d.style.setProperty('--ap-l',Math.round(L)+'px');d.style.setProperty('--ap-r',Math.round(R)+'px');d.style.gap=gap+'px';
 notas.concat(grupo).forEach(k=>{k.style.marginTop='0';k.style.marginBottom='0';d.appendChild(k)});
 sh.appendChild(d)}
/* linha em cima da barra só quando tem conteúdo passando por baixo dela */
function ctaCorta(sh,sc){const d=sh.querySelector(':scope>.ap-cta');if(!d)return;
 const up=()=>d.classList.toggle('ap-corta',sc.scrollHeight-sc.clientHeight-sc.scrollTop>2||vp.classList.contains('mo11-rola')&&vp.scrollHeight-vp.clientHeight-vp.scrollTop>2);
 up();if(!sc._ctaUp){sc._ctaUp=1;sc.addEventListener('scroll',up,{passive:true});vp.addEventListener('scroll',()=>{if(d.isConnected)up()},{passive:true})}}

/* ---------- Rodada 11 · d1 Rolagem (Motion, versão C aprovada) ----------
   Quando a folha tem mais conteúdo do que cabe, a tela inteira rola: o topo vermelho fica parado e a folha sobe por cima dele;
   quando encosta, sobra uma faixa vermelha fina com voltar, o título pequeno e os botões da direita. O título grande encolhe
   em direção à faixa (só transform/opacity, seguindo o dedo). Menu de baixo e barra de pagar ficam fixos embaixo.
   Não muda: tela sem folha, tela com mais de uma folha, tela com janela que sobe (I06, J05…), Rádio N02 (folha fixa e
   inteira, Rodada 9), tela cujo conteúdo já cabe e o tablet. */
const MO11_FIXA=['N02'];
const MO11_FX=100;   /* faixa fina: relógio (44) + linha com voltar e título (56) */
/* ---------- Rodada 12 · d2 · tablet (versão B aprovada) ----------
   Ideia central (r11-d2) levada pras outras telas: no tablet a foto é quem ganha o espaço que sobra, e nada fica numa coluna estreita com zoom.
   B · deitado em 2 colunas pra todas: tela com folha → foto ocupando a coluna da esquerda inteira (foto de fundo) ou o cartão com foto
       crescendo até a base da coluna; tela sem folha (Início, Loja) → o topo e o destaque à esquerda, o resto à direita, sem zoom.
       Em pé: a foto vai de ponta a ponta e cresce com a altura que sobra; a folha fica inteira (Rodada 9). */
const d12sv=(el,n)=>{el._d12=el._d12||[];if(!el._d12.some(a=>a[0]===n))el._d12.push([n,n.getAttribute('style')])};
function dev12Undo(el){(el._d12||[]).forEach(([n,st])=>st===null?n.removeAttribute('style'):n.setAttribute('style',st));el._d12=[];
 el.classList.remove('dev12-dob');$$('.dev12-dir',el).forEach(x=>x.classList.remove('dev12-dir'))}
/* posição de uma peça em px do desenho, medida pela caixa na tela (vale pra peça dentro de outra) */
const d12box=(scr,x)=>{const s=scr.getBoundingClientRect(),z=s.height/(scr.offsetHeight||1),r=x.getBoundingClientRect();return {top:(r.top-s.top)/z,left:(r.left-s.left)/z,w:r.width/z,h:r.height/z,bot:(r.bottom-s.top)/z,right:(r.right-s.left)/z}};
/* tela sem folha no tablet deitado: 2 colunas de 390, lado a lado, sem zoom */
function dev12Dobra(el,scr,H){
 const cs=getComputedStyle(document.documentElement),Wu=+cs.getPropertyValue('--Wu'),G=48,tot=390*2+G;
 if(Wu<tot+16)return false;
 const ox=Math.round((Wu-tot)/2);el.style.setProperty('--ox',ox);
 const menu=scr.querySelector(':scope>.menu');
 const kids=[...scr.children].filter(k=>k instanceof HTMLElement&&!k.matches('.blobs,.menu,.hind,.sb')&&k.offsetHeight);
 const tops=kids.map(k=>[k,d12box(scr,k)]).sort((a,b)=>a[1].top-b[1].top);
 const h0=tops.find(([k,b])=>b.top>=100&&b.h>150);if(!h0)return false;
 let [hero,hb]=h0;const fc=getComputedStyle(hero),dentro=[];
 if(/flex/.test(fc.display)&&fc.flexDirection==='column'&&hero.children.length>1&&hero.firstElementChild.offsetHeight>150){dentro.push(...[...hero.children].slice(1));hb=d12box(scr,hero.firstElementChild)}
 const resto=dentro.concat(tops.filter(([k,b])=>k!==hero&&b.top>=hb.bot-2).map(([k])=>k));if(!resto.length)return false;
 el.classList.add('dev12-dob');resto.forEach(k=>k.classList.add('dev12-dir'));
 const dx=390+G,r0=Math.min(...resto.map(k=>d12box(scr,k).top)),dy=Math.round(hb.top-r0);
 resto.forEach(k=>{d12sv(el,k);const b=d12box(scr,k);k.style.translate=`${dx}px ${dy}px`;
  /* fileira mais larga que a coluna (no celular rola pro lado): na coluna da direita, que tem altura, vira lista (bolinhas e peças pequenas ficam como estão) */
  const c=getComputedStyle(k);if(b.right>372&&/flex/.test(c.display)&&c.flexDirection==='row'&&k.children.length>2&&[...k.children].every(x=>x.offsetWidth>=60)){Object.assign(k.style,{width:(370-b.left)+'px',flexDirection:'column',alignItems:'stretch'});[...k.children].forEach(x=>{d12sv(el,x);x.style.width='auto'})}});
 /* topo: a fileira de ponta a ponta (avatar … botões) e o botão do canto direito vão pra borda direita das 2 colunas */
 tops.forEach(([k,b])=>{if(b.top>=130||resto.includes(k)||k===hero)return;const c=getComputedStyle(k);
  if(b.w>=330&&c.justifyContent==='space-between'){d12sv(el,k);k.style.right=(20-dx)+'px'}
  else if(b.w<=64&&b.right>=360){d12sv(el,k);k.style.translate=`${dx}px 0`}});
 /* o que passa da coluna da esquerda (o cartão espiando do carrossel) some num esfumado na borda da coluna */
 tops.forEach(([k,b])=>{if(resto.includes(k)||b.top<130)return;if(b.right>388){d12sv(el,k);const X=Math.round(390-b.left);k.style.maskImage=k.style.webkitMaskImage=`linear-gradient(90deg,#fff ${X-48}px,transparent ${X}px)`}});
 /* menu de baixo no meio das 2 colunas */
 if(menu){d12sv(el,menu);menu.style.translate=`${dx/2}px 0`}
 /* confere: tudo cabe acima do menu; se não, volta pro zoom da A */
 const lim=(menu?d12box(scr,menu).top:H)-10;
 const fundo=Math.max(...kids.filter(k=>k!==hero||!dentro.length).map(k=>d12box(scr,k).bot),dentro.length?hb.bot:0,...resto.map(k=>d12box(scr,k).bot));
 if(fundo>lim){dev12Undo(el);el.style.removeProperty('--ox');return false}
 /* o bloco do meio desce metade do que sobra acima do menu (até 48 px), pra não ficar tudo grudado no alto */
 const sob=Math.min(48,Math.round((lim-fundo)/2));
 if(sob>4)tops.forEach(([k,b])=>{if(b.top<100)return;d12sv(el,k);const t=(k.style.translate||'0px 0px').split(' ');k.style.translate=`${t[0]} ${(parseFloat(t[1]||0)+sob)}px`});
 return true}
/* a foto do alto: foto de fundo que começa no topo (Rádio) ou cartão tomado por uma foto (Jogo) */
function d12foto(scr,sh){
 const kids=[...scr.children].filter(k=>k instanceof HTMLElement&&k!==sh&&!k.matches('.blobs,.menu,.hind,.sb,.ds-dim,.ux-dim,.ds-win2,.ux-jan')&&k.offsetHeight);
 /* foto = peça do alto tomada por uma foto (não vale bloco de texto com uma foto pequena, como o título dos Meus pontos) */
 const cheia=k=>{if(k.tagName==='IMG'||getComputedStyle(k).backgroundImage.startsWith('url('))return true;const im=k.querySelector('img');return !!im&&im.offsetWidth>=.8*k.offsetWidth};
 const foto=kids.find(k=>k.offsetTop<100&&k.offsetHeight>150&&!k.querySelector('.btn,.rbtn')&&cheia(k))||null;
 /* ingresso não conta: fica com a proporção e a pilha de sempre */
 const cart=foto?null:kids.find(k=>{const im=k.querySelector('img');return k.offsetTop>=100&&k.offsetHeight>=120&&im&&im.offsetWidth>=.8*k.offsetWidth&&!k.querySelector('.btn')&&!k.matches('.tstack,.ticket')&&!k.querySelector('.ticket')})||null;
 return {kids,foto,cart}}
/* tela com folha no tablet */
function dev12Folha(el,scr,sh,H,two,deita){
 const cs=getComputedStyle(document.documentElement),Wu=+cs.getPropertyValue('--Wu');
 const {kids,foto,cart}=d12foto(scr,sh);
 const t0=+sh.dataset.t0||sh.offsetTop,shH=H-t0;
 /* peças presas em cima da folha (nome do programa, sombra): descem junto quando a foto desce até a base */
 const presas=foto?kids.filter(k=>k!==foto&&k.offsetTop>=100&&Math.abs(k.offsetTop+k.offsetHeight-t0)<=90):[];
 if(two){
  const L=Math.round(Wu*.42),mx=Math.max(0,(L-390)/2);
  if(foto){d12sv(el,foto);Object.assign(foto.style,{top:'0',bottom:'0',left:(-mx)+'px',right:'auto',width:(L+44)+'px'});
   presas.forEach(k=>{d12sv(el,k);k.style.translate=`0 ${shH-40}px`;if(k.offsetWidth>=380){k.style.left=(-mx)+'px';k.style.right='auto';k.style.width=(L+44)+'px'}})}
  /* o cartão com foto fica onde está e cresce até a base da coluna (não sobe por cima do título) */
  else if(cart){d12sv(el,cart);const t0c=cart.offsetTop;Object.assign(cart.style,{top:t0c+'px',height:(H-24-t0c)+'px',translate:''})}
  return}
 if(!deita&&H>844){
  /* em pé: a foto vai de ponta a ponta e o cartão com foto cresce com a altura que sobra */
  const ox=+cs.getPropertyValue('--ox')||0,ex=H-844;
  /* a curva da folha fica mais funda na largura do tablet (40 px × largura/390): a foto desce até embaixo dela, sem fresta vermelha nos cantos */
  const fb=Math.max(0,Math.round(shH-40*Wu/390-8)),db=parseFloat(getComputedStyle(foto||el).bottom)-fb;
  if(foto){d12sv(el,foto);Object.assign(foto.style,{left:(-ox)+'px',right:(-ox)+'px',bottom:fb+'px'});presas.forEach(k=>{if(k.offsetWidth>=380){d12sv(el,k);Object.assign(k.style,{left:(-ox)+'px',right:(-ox)+'px',translate:`0 ${db>0?db:0}px`})}})}
  else if(cart&&cart.dataset.dy){d12sv(el,cart);const h=cart.offsetHeight;Object.assign(cart.style,{left:(20-ox)+'px',right:(20-ox)+'px',height:(h+ex)+'px',translate:''})}
 }}
function mo11Undo(el){
 const m=el&&el._mo11;if(!m)return;el._mo11=null;if(m.ro)m.ro.disconnect();
 const scr=el.querySelector('.scr');scr.append(...m.order);
 $$('.mo11-top,.mo11-faixa',el).forEach(x=>x.remove());
 m.sh.style.top=m.top;m.sh.style.height=m.h;m.sh.style.removeProperty('--mo11t');
 $$('.mo11-fixo',el).forEach(x=>{x.classList.remove('mo11-fixo');x.style.translate=''});m.sh.classList.remove('mo11-bfc');
 m.order.forEach(k=>{if(k.dataset.mo11o!==undefined){k.style.transform=k.dataset.mo11o;k.style.opacity=k.dataset.mo11p;delete k.dataset.mo11o;delete k.dataset.mo11p}});
 el.classList.remove('mo11-rola','mo11-C');
}
function mo11Title(el,top){
 if(el.dataset.id==='I01')return 'Início';  /* Rodada 16 · d2 C: no Início que rola, a faixa diz só o nome da tela */
 const tt=top&&top.querySelector('.tt');if(tt)return [...tt.children].map(c=>c.textContent.trim()).filter(Boolean).join(' ');
 const t2=top&&top.querySelector('.ds7-ttl');if(t2)return t2.textContent.trim();
 return ((byId[el.dataset.id]||{}).n||'').split(' · ')[0];
}
function mo11Rola(el,scr,sheets,H){
 if(sheets.length!==1||MO11_FIXA.includes(el.dataset.id)||modalOf(el))return;
 const sh=sheets[0],sc=sh.querySelector(':scope>.scrl');if(!sc||sc.scrollHeight-sc.clientHeight<=4)return;
 const menu=scr.querySelector(':scope>.menu'),t=sh.offsetTop;
 const m=el._mo11={sh,t,top:sh.style.top,h:sh.style.height,order:[...scr.children]};
 [...sh.children].forEach(a=>{if(a!==sc&&getComputedStyle(a).position==='absolute'&&parseFloat(getComputedStyle(a).bottom)<=1)a.classList.add('mo11-fixo')});
 sc.lastElementChild.style.height=Math.max(24,menu?H-menu.offsetTop+12:0)+'px';m.sc=sc;m.pad0=sc.lastElementChild.style.height;
 sh.style.top='';sh.style.height='';sh.style.setProperty('--mo11t',t+'px');
 el.classList.add('mo11-rola','mo11-C');vp.classList.add('mo11-rola');
 /* tudo que fica acima da folha vai pra uma camada parada (a folha passa por cima) */
 const top=document.createElement('div');top.className='mo11-top';
 m.order.forEach(k=>{if(k===sh||k===menu||k.matches('.hind')||(+getComputedStyle(k).zIndex||0)>3)return;top.appendChild(k)});
 scr.insertBefore(top,scr.firstChild);
 const bk=top.querySelector('[data-ic=back],[data-ic=x]');
 const fx=document.createElement('div');fx.className='mo11-faixa';fx.setAttribute('aria-hidden','true');
 fx.innerHTML=FC.H.SB()+`<div class="mo11-fr">${bk?`<span class="rbtn" data-ic="${bk.dataset.ic}" role="button" tabindex="-1" aria-label="${bk.dataset.ic==='x'?'Fechar':'Voltar'}">${I(bk.dataset.ic)}</span>`:''}<b>${esc(advTxt(mo11Title(el,top)))}</b></div>`;
 /* o voltar e os botões da direita da faixa repassam o toque pros originais (que podem ter comportamento próprio) */
 const fb=fx.querySelector('.mo11-fr>.rbtn');if(fb)fb.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();bk.click()});
 const fr=fx.querySelector('.mo11-fr'),row=bk&&bk.parentElement;
 if(row&&row.offsetTop<MO11_FX){const dir=[...row.querySelectorAll('.rbtn')].filter(x=>x!==bk);if(dir.length){const d=document.createElement('div');d.className='mo11-dir';fr.appendChild(d);
  dir.forEach(o=>{const c=document.createElement('span');c.className=o.className;c.innerHTML=o.innerHTML;c.setAttribute('role','button');c.tabIndex=-1;c.setAttribute('aria-label',o.getAttribute('aria-label')||o.title||o.dataset.ic||'');
   c.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();o.click();c.className=o.className});d.appendChild(c)})}}
 sh.insertBefore(fx,sh.firstChild);
 /* a faixa nasce logo acima da folha e prende no alto quando a folha chega a MO11_FX */
 const cs=getComputedStyle(sh);if(cs.display==='block')sh.classList.add('mo11-bfc');
 fx.style.marginTop=-(MO11_FX+parseFloat(cs.paddingTop||0))+'px';
 const tb=top.querySelector('.tt .tb');m.fs=tb?parseFloat(getComputedStyle(tb).fontSize):0;
 mo11Paint();
 /* B1: foto que carrega depois, aviso que aparece: a barra do botão volta pro lugar */
 mo11Fixos(el,1);m.ro=new ResizeObserver(()=>{if(el._mo11===m)mo11Fixos(el,1)});m.ro.observe(sh);m.ro.observe(sc);
 setTimeout(()=>{if(el._mo11===m)mo11Fixos(el,1)},420);  /* de novo depois da troca de tela (a entrada anima com escala) */
}
/* a cada quadro da rolagem, o topo recua e a faixa aparece */
let mo11Raf=0,mo11Dedo=0;
const mo11Clamp=x=>Math.min(1,Math.max(0,x));
/* v1.14 · B1: a barra do botão (presa na folha) não passa da base da tela, nem quando a folha começa abaixo dela (celular baixo
   com cartão grande no topo: S08, L03); antes ficava cortada até a folha subir. Sobe o que falta, sem sair da folha no fim. */
function mo11Fixos(el,fim){const m=el._mo11;if(!m)return;const fx=$$(':scope>.mo11-fixo',m.sh);if(!fx.length)return;const vr=vp.getBoundingClientRect();
 fx.forEach(a=>{a.style.translate=''});
 /* folha com pouco conteúdo (mais baixa que a altura mínima dela): a barra fica no fim da folha, não logo depois do conteúdo */
 if(fim){const pad=m.sc.lastElementChild;pad.style.height=m.pad0;const g=m.sh.clientHeight-(m.sc.offsetTop+m.sc.offsetHeight+fx.reduce((t,a)=>t+a.offsetHeight,0));if(g>.5)pad.style.height=(parseFloat(m.pad0)+g).toFixed(1)+'px'}
 fx.forEach(a=>{const r=a.getBoundingClientRect(),z=r.height/(a.offsetHeight||1)||1,d=r.bottom-vr.bottom;if(d>.5)a.style.translate=`0 ${(-d/z).toFixed(1)}px`})}
function mo11Paint(){
 const el=[...vp.children].pop(),m=el&&el._mo11;if(!m||!el.classList.contains('mo11-C'))return;
 mo11Fixos(el);
 const y=vp.scrollTop,end=Math.max(1,m.t-MO11_FX);
 const q=mo11Clamp(y/end);                 /* 0 = folha no lugar; 1 = folha encostou na faixa */
 const L=Math.min(40,end),f=mo11Clamp((y-end+L)/L);   /* a faixa aparece nos últimos 40 px (menos, se a folha já começa perto do alto) */
 const top=el.querySelector('.mo11-top'),fx=el.querySelector('.mo11-faixa'),tt=top&&top.querySelector('.tt'),mv=!calm();
 if(top){
  [...top.children].forEach(k=>{if(k.matches('.blobs,.sb'))return;if(k.dataset.mo11o===undefined){k.dataset.mo11o=k.style.transform;k.dataset.mo11p=k.style.opacity}
   /* título grande: encolhe e vai pro lugar do título da faixa (ao lado do voltar) */
   if(k===tt){const sc=m.fs?Math.min(1,Math.max(.3,17/m.fs)):.5;
    const qx=mo11Clamp(q*2),qy=mo11Clamp(q*2-1); /* primeiro vai pro lado (sai de baixo do voltar), depois sobe */
    if(mv)k.style.transform=`translate(${((84-k.offsetLeft)*qx).toFixed(1)}px,${((50-k.offsetTop)*qy).toFixed(1)}px) scale(${(1-(1-sc)*q).toFixed(3)})`;
    k.style.opacity=(1-mo11Clamp(q*1.25)).toFixed(3);return}
   /* linha do voltar: sobe 12 px até o lugar do voltar da faixa e passa a vez pros da faixa */
   if(k.offsetTop<MO11_FX){if(mv)k.style.transform=`translateY(${(-12*q).toFixed(1)}px)`;k.style.opacity=(1-f).toFixed(3);return}
   /* o resto do topo (foto, cartão, nome) recua e apaga enquanto a folha cobre */
   if(mv)k.style.transform=`translateY(${(-28*q).toFixed(1)}px)`;k.style.opacity=(1-.85*q).toFixed(3)})}
 if(fx){fx.style.opacity=f.toFixed(3);const fr=fx.querySelector('.mo11-fr');if(fr)fr.style.transform=y<end?`translateY(${(-(end-y)).toFixed(1)}px)`:''; /* voltar e título já nascem no lugar final */
  const on=f>.9;fx.classList.toggle('on',on);fx.setAttribute('aria-hidden',on?'false':'true');fx.querySelectorAll('.rbtn').forEach(b=>b.tabIndex=on?0:-1)}
 r16Faixa(el,m,fx,y,end);
}
vp.addEventListener('scroll',()=>{if(!mo11Raf)mo11Raf=requestAnimationFrame(()=>{mo11Raf=0;mo11Paint()})},{passive:true});
/* soltou o dedo no meio do caminho → a folha termina de subir ou volta (rolagem suave do aparelho, ~300 ms) */
['touchstart','wheel'].forEach(e=>vp.addEventListener(e,()=>{mo11Dedo=1},{passive:true}));
vp.addEventListener('scrollend',()=>{if(!mo11Dedo)return;mo11Dedo=0;
 const el=[...vp.children].pop(),m=el&&el._mo11;if(!m||!el.classList.contains('mo11-C')||calm())return;
 const y=vp.scrollTop,end=m.t-MO11_FX;if(y>6&&y<end-6)vp.scrollTo({top:y<end/2?0:end,behavior:'smooth'})});

/* ---------- Rodada 16 · d1 B · o conteúdo some aos poucos ao rolar, sem corte seco (Motion) ----------
   Onde o conteúdo some ao rolar ("a borda"):
   · faixa  — tela que rola inteira com a faixa vermelha fina (mo11): a curva branca de 40 px sob a faixa saiu; a borda é a
              própria curva vermelha (cantos recortados na mesma curva da folha) e o conteúdo vai ficando branco numa faixa
              de 28 px logo abaixo dela (brilho branco da faixa, em app.css);
   · folha  — folha branca que rola por dentro (tablet, telas com janela, Rádio): some na curva da própria folha;
   · jan    — lista que rola dentro de uma janela ou caixa: some no alto e no pé, só do lado que ainda tem conteúdo;
   · vp     — tela sem folha que rola inteira (celular baixo): some no vermelho do alto.
   Tudo entra aos poucos nos primeiros 24 px de conteúdo escondido (--r16g de 0 a 1): parada no alto, a tela fica como antes.
   Só máscara e brilho (nada muda de tamanho nem de lugar); com "reduzir movimento" é igual: acompanha o dedo. */
const R16_G=24,r16C=x=>Math.min(1,Math.max(0,x));
let r16Raf=0;const r16Fila=new Set();
const r16Pede=sc=>{r16Fila.add(sc);if(!r16Raf)r16Raf=requestAnimationFrame(()=>{r16Raf=0;const l=[...r16Fila];r16Fila.clear();l.forEach(r16Paint)})};
/* primeira peça da folha (pra saber quando o conteúdo chega na curva vermelha) */
function r16Peca(root){
 const go=(n,d)=>{for(const k of n.children){if(!(k instanceof HTMLElement)||k.matches('.pad,.ap-cta,.mo11-fixo,.mo11-faixa,.menu,.hind,.sb,.blobs'))continue;const h=k.offsetHeight;if(!h)continue;
  if(d<4&&h>150&&k.children.length>1&&!k.matches('img,.btn,.ticket,.tk')){const r=go(k,d+1);if(r)return r}else return k}return null};
 return go(root,0)}
/* faixa (mo11): chamada a cada quadro pelo mo11Paint */
function r16Faixa(el,m,fx,y,end){if(!fx)return;
 /* o efeito começa quando a primeira peça chega a 6 px da base da faixa */
 const z=fx.getBoundingClientRect().height/(fx.offsetHeight||1)||1;if(!m.r16f||!m.r16f.isConnected)m.r16f=r16Peca(m.sc);const f0=m.r16f;
 const g=y<end-40||!f0?0:r16C(((fx.getBoundingClientRect().bottom-f0.getBoundingClientRect().top)/z+6)/R16_G);fx.style.setProperty('--r16g',g.toFixed(3));
 /* os cantos vermelhos recortados só aparecem com a folha encostada (antes, a curva da folha ainda está mais baixa) */
 fx.style.setProperty('--r16k',y>=end-1?'1':'0')}
/* liga as áreas que rolam da tela (depois de cada layout) e da janela que sobe */
function r16Liga(el){
 if(!el)return;
 const tall=vp.classList.contains('tall')&&!vp.classList.contains('mo11-rola');
 vp.classList.toggle('r16-sc',tall);if(tall)r16Sc(vp,'vp');else vp.style.removeProperty('--r16g');
 $$('*',el).forEach(x=>{if(x===vp||x.classList.contains('ap-fh'))return;const fl=x.matches('.sheet>.scrl');
  if(!fl&&!x.classList.contains('r16-sc')){const cs=getComputedStyle(x);if(!/auto|scroll/.test(cs.overflowY)||x.scrollHeight<=x.clientHeight+4)return}
  if(fl&&vp.classList.contains('mo11-rola')&&x.closest('.hfz')===[...vp.children].pop()&&getComputedStyle(x).overflowY==='visible'){x.classList.remove('r16-sc');return}
  r16Sc(x,fl&&!x.closest('.ux-jan,.ds-win2,.ap-sheet')?'folha':'jan')})}
function r16Sc(sc,kind){
 sc.classList.add('r16-sc');sc.dataset.r16t=kind;
 let cv=0;if(kind==='folha'){const r=getComputedStyle(sc.parentElement).borderTopLeftRadius.split(' ');cv=parseFloat(r[1]||r[0])||0}
 sc.style.setProperty('--r16cv',cv+'px');
 if(!sc._r16){sc._r16=1;sc.addEventListener('scroll',()=>r16Pede(sc),{passive:true})}
 r16Paint(sc)}
function r16Paint(sc){
 if(sc===vp&&!vp.classList.contains('r16-sc'))return;
 const y=sc.scrollTop;sc.style.setProperty('--r16g',r16C(y/R16_G).toFixed(3));
 if(sc.dataset.r16t==='jan')sc.style.setProperty('--r16b',r16C((sc.scrollHeight-sc.clientHeight-y)/R16_G).toFixed(3))}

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

 /* lista de escolha (gênero e o que vier): a lista do sistema (azul, cinza, fonte do aparelho) não aparece; abre a lista do app */
 $$('.fld select',el).forEach(sel=>ddLista(sel));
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
 /* textos com o nome de quem entrou: os exemplos falam do Edu (Eduardo Costa); quem tem outro nome (conta nova ou
    nome trocado em Meus dados) vê o dele. A Mariana é a esposa na família de exemplo: o nome dela nunca é trocado. */
 nomeDeQuem(el);
 bindLinks(el,id);
}
function nomeDeQuem(el){
 const nome=String(st.user.nome||'').trim();if(!nome||nome==='Eduardo Costa')return;
 const pn=nome.split(' ')[0],up=nome.toUpperCase(),em=st.user.email||'',ar=(st.perfil&&st.perfil.arroba)||'';
 walk(el,t=>{if(!/Edu|EDUARDO|edu\./.test(t))return t;
  t=t.replace(/\bEduardo Costa\b/g,nome).replace(/\bEDUARDO COSTA\b/g,up).replace(/\bEduardo\b/g,pn).replace(/\bEdu\b/g,pn);
  if(em)t=t.replace(/eduardo\.costa@email\.com/g,em);if(ar)t=t.replace(/@edu\.colorado\b/g,ar);return t})}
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
/* concordância com quem tá na conta: Masculino (o Edu, exemplo), Feminino, ou neutro (Outros / Não informar) */
const gen=(m,f,n)=>{const g=st.user&&st.user.genero;return g==='Feminino'?f:(!g||g==='Masculino')?m:(n??m)};
window.AP={st,save,nav,gen,SEED,SEED_NOVO,refresh,adversario,advTxt,baixar,fadeH,sheet,closeSheet,confirmar,share,I,calm,fadeV,toast,push,API,ctl,setText,on,btnByText,busy,brl,brl0,num,hhmm,ddmm,esc,$,$$,mov,ganhar,wait,select,
 reset(){const l=st.logged,a=st.adversario;st=SEED();st.logged=!!l;if(a)st.adversario=a;Object.assign(window.AP,{st});save();location.hash='';location.reload()},
 /* troca a conta inteira (cadastro novo, entrar com a de exemplo): todo mundo que lê AP.st passa a ver a nova */
 conta(nova){st=nova;window.AP.st=st;save()},
 contaNova(o={},recarrega){const a=st.adversario;const n=SEED_NOVO(Object.assign({adversario:a},o));n.logged=!!o.logged;window.AP.conta(n);if(recarrega){location.hash='';location.reload()}},
 get cur(){return cur}};
/* v1.11 · pagamento único: depois de pagar, o voltar da tela de sucesso leva pra tela de onde o pagamento saiu (pula janela, cartão e banco) */
window.AP.corta=id=>{const k=stack.lastIndexOf(id);if(k>=0)stack.length=k+1};

/* ---------- revisão do protótipo (fica dentro de Mais) ---------- */
/* v1.18 · fluxos de cada app: no do torcedor somem as telas de operação; no de operação, só os fluxos de operação */
const fluxos=()=>window.FLOWS.map(([t,ids])=>{const l=ids.split(',');return [t,OP?(l.every(id=>byId[id])?l:[]):l.filter(id=>byId[id])]}).filter(([,l])=>l.length>1).map(([t,l])=>[t,l.join(',')]);
function revisao(tab='tel'){
 const rv=$('#rv'),M=window.MODS,F=fluxos();
 const telas=M.map(([k,l])=>{const it=SC.filter(s=>s.m===k);return it.length?`<h4>${esc(l)}</h4>`+it.map(s=>HF[s.id]?`<button class="it" data-id="${s.id}"><i>${s.id}</i>${esc(s.n)}</button>`:`<button class="it" disabled title="Tela nova da Onda 5, ainda em rascunho no Mapa" style="opacity:.45;cursor:default"><i>${s.id}</i>${esc(s.n)} · rascunho</button>`).join(''):''}).join('');
 const flux=F.map(([t,ids],k)=>`<div class="fl"><div class="row2"><b>${esc(t)}</b><span class="pc">${ids.split(',').length} telas</span></div><small>${ids.split(',').join(' → ')}</small><button class="gob" data-f="${k}">Começar esse fluxo</button></div>`).join('');
 const dados=`<div class="act"><p>Nesta versão, tudo que dependeria do clube ou de outra empresa é simulado: pagamento, Pix, ingresso, pedidos, login e publicação. O que tu faz fica salvo só neste aparelho.</p>
 <button data-x="adv">Adversário dos jogos: ${advOn()?'Corinthians (demonstração)':'Minuano FC (oficial)'} · trocar</button>
 ${OP?'':`<button data-x="novo">${st.novo?'Recomeçar a conta nova':'Ver como conta nova'}</button>`}
 <button data-x="reset">Recomeçar com os dados de exemplo${st.novo&&!OP?' (Edu)':''}</button><button class="dg" data-x="sair">Sair da conta</button></div>`;
 rv.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-label="Revisão do protótipo"><div class="hd"><div><b>Revisão do protótipo</b><small>${SC.filter(s=>HF[s.id]).length} telas prontas · ${SC.filter(s=>!HF[s.id]).length} em rascunho (Onda 5) · versão navegável. Abra qualquer tela ou siga um fluxo.</small></div><button class="x" aria-label="Fechar">×</button></div>
 <div class="tb"><button data-t="tel" aria-pressed="${tab==='tel'}">Telas</button><button data-t="flu" aria-pressed="${tab==='flu'}">Fluxos</button><button data-t="dad" aria-pressed="${tab==='dad'}">Dados</button></div>
 <div class="ls">${tab==='tel'?telas:tab==='flu'?flux:dados}</div></div>`;
 rv.classList.add('on');
}
$('#rv').addEventListener('click',e=>{
 const rv=$('#rv');if(e.target===rv||e.target.closest('.x')){rv.classList.remove('on');return}
 const t=e.target.closest('[data-t]');if(t){revisao(t.dataset.t);return}
 const it=e.target.closest('.it');if(it){rv.classList.remove('on');nav(it.dataset.id);return}
 const f=e.target.closest('[data-f]');if(f){rv.classList.remove('on');const ids=fluxos()[+f.dataset.f][1].split(',');nav(ids[0]);toast('Segue o fluxo tocando na tela.');return}
 const x=e.target.closest('[data-x]');if(!x)return;
 if(x.dataset.x==='adv'){st.adversario=advOn()?'min':'cor';save();revisao('dad');refresh();toast(advOn()?'Todos os jogos agora são contra o Corinthians.':'De volta ao Minuano FC, o adversário oficial.');return}
 if(x.dataset.x==='novo'){window.AP.contaNova({logged:true},true);return}
 if(x.dataset.x==='reset'){if(x.dataset.ok){window.AP.reset();return}x.dataset.ok=1;x.textContent='Toca de novo pra confirmar';return}
 if(x.dataset.x==='sair'){st.logged=false;save();rv.classList.remove('on');stack=[];nav(OP?'O07':'E01',{root:true})}
});
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#rv').classList.remove('on');closeSheet()}});
/* v1.18 · no app de operação a revisão fica no fim da escolha do posto (O09) */
ctl('O09',el=>{const sh=el.querySelector('.op9-list');if(!sh)return;const b=document.createElement('button');b.className='ap-rev op9-rev';b.dataset.act='1';b.innerHTML=`${I('grid','s')}<span>Revisão do protótipo</span>`;b.addEventListener('click',e=>{e.stopPropagation();revisao()});sh.appendChild(b)});
ctl('I03',el=>{const sh=el.querySelector('.sheet>div');if(!sh)return;const b=document.createElement('button');b.className='ap-rev';b.dataset.act='1';b.innerHTML=`${I('grid','s')}<span>Revisão do protótipo</span>`;b.addEventListener('click',e=>{e.stopPropagation();revisao()});sh.appendChild(b)});

/* ---------- começar ---------- */
addEventListener('resize',()=>{fit()});
window.AP.start=()=>{
 fit();
 const h=location.hash.slice(1);
 const home=OP?'O09':'I01';
 let first=st.logged?(byId[h]&&HF[h]?h:home):(OP?'O07':'E01');
 if(st.logged&&!OP&&window.AP.guarda){const g=window.AP.guarda(first);if(g&&byId[g]&&HF[g])first=g}
 cur=first;
 if(st.logged&&first!==home){history.replaceState({ap:1},'','#'+home);history.pushState({ap:1},'','#'+first);stack=[home]}
 else history.replaceState({ap:1},'','#'+first);
 show(first,'none');
};
/* v1.14 · T1 (papel topo): o título menor ocupa menos altura (36 px: 8 px a menos que o de 40; compacto 24 px: 4 px a menos que o de 28).
   O que vem depois dele no topo (subtítulo, chips, cartões, folha) sobe junto, sem buraco: a diferença sai do top escrito na peça
   (o layout() mede a folha depois disso, então celular baixo, alto e tablet seguem certos). Ficam onde estão: o que está na altura do título
   ou acima (fileira, ✓, estrela), o indicador, o menu, a folha só sobe a borda de cima (a base é presa no bottom) e os botões soltos na base do F03 e do C04.
   Peças com o top na classe (chips do F06/F08, foto do A02, placa e cartão do D04, produtos do L04) sobem pelo top medido. */
const T1_CSS='.mo5-chips,.mo5-ph1,.mo-sign,.mo-game,.ux-fl';
/* v1.17 · título e botões redondos na mesma altura: o título para 16 px antes do primeiro botão (o resto vira reticências) */
function t1Lim(scr,tt){tt.classList.remove('t1-lim');tt.style.maxWidth='';
 const r=tt.getBoundingClientRect();if(!r.width)return;const z=r.width/(tt.offsetWidth||1);
 const bs=$$('.rbtn,.ap-pill,[class*=pill]',scr).filter(b=>!b.closest('.sheet,.menu,.tt')&&b.offsetWidth).map(b=>b.getBoundingClientRect()).filter(b=>b.left>r.left+40&&b.top<r.bottom-4&&b.bottom>r.top+4);
 if(!bs.length)return;const L=Math.min(...bs.map(b=>b.left));tt.style.maxWidth=Math.max(120,Math.floor((L-r.left)/z-16))+'px';tt.classList.add('t1-lim')}
function t1Sobe(el){
 const scr=el.querySelector(':scope>.scr');if(!scr)return;
 const tt=scr.querySelector(':scope>.tt:not(.ui13-sr),:scope>:not(.sheet)>.tt:not(.ui13-sr)');if(!tt)return;
 /* v1.17 (pedido direto): título de 30 px (60,6 de altura; o desenho original era 40 px, 80,8): o que vem depois sobe 20.
    Telas-raiz (título no top 64): o título vai pro meio da fileira de botões (centro 84 → top 54) e o resto sobe mais 10. */
 let dy=tt.classList.contains('c')?-30:20;const box=tt.parentElement===scr?tt:tt.parentElement;
 const t0=box===tt?parseFloat(tt.style.top)||0:parseFloat(box.style.top)||parseFloat(tt.style.top)||0;
 if(Math.abs(t0-64)<1){if(box===tt)tt.style.top='54px';else if(box.style.top)box.style.top='54px';else tt.style.top='54px';dy+=10}
 t1Lim(scr,tt);
 const mv=[];
 const sobe=k=>{for(;k;k=k.nextElementSibling){if(k.matches('.okt,.hind,.menu,.wr-acts,.ui10-acts,.ui10-note'))continue;
  if(!k.style.top&&k.matches(T1_CSS)){k.style.top=(parseFloat(getComputedStyle(k).top)-dy)+'px';mv.push(k);continue}
  const m=/^(-?[\d.]+)px$/.exec(k.style.top||'');if(!m||+m[1]<=t0+4)continue;k.style.top=(+m[1]-dy)+'px';mv.push(k)}};
 if(box!==tt)sobe(tt.nextElementSibling);sobe(box.nextElementSibling);
 /* v1.17 · espaço entre o título e o bloco logo abaixo: 24 px (grade de 8). Só acerta quando o bloco vem colado (menos de 32 px);
    espaço maior é de propósito (foto entre o título e a folha) e fica como está. */
 const y0=k=>(k.parentElement===scr?0:k.parentElement.offsetTop)+k.offsetTop;
 const tb=y0(tt)+tt.offsetHeight;
 const blocos=mv.filter(k=>k.offsetHeight&&y0(k)>=tb-8&&(k.matches('.sheet,.btn,.rbtn,.card')||k.textContent.trim()||k.querySelector('img')||k.tagName==='IMG'));
 if(blocos.length){const g=Math.min(...blocos.map(y0))-tb;if(g<32&&Math.abs(g-24)>.5){const ex=24-g;mv.forEach(k=>{k.style.top=(parseFloat(k.style.top)+ex)+'px'})}}}
})();
