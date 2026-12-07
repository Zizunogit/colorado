/* ===== Inter+ · v1 de teste: tudo que dá pra tocar faz alguma coisa =====
   Peças comuns (compartilhar, favoritar, foto inteira, escolha numa lista) e o comportamento das telas
   que ainda eram só desenho. Os dados mudam em AP.st e aparecem nas outras telas. */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,btnByText,busy,brl,brl0,num,esc,$,$$,toast,push,nav,API,save,mov,ganhar,hhmm,sheet,confirmar,share,refresh}=A;
const st=()=>A.st;
const I=(n,c='')=>FC.H.i(n,c);
/* dados novos (quem já tinha dados salvos ganha os que faltam) */
const D=()=>{const s=st();
 s.fav??={};s.lembretes??={};s.segue??={};s.guardado??={};s.lidas??=false;s.vaga??=null;s.palpite??={i:2,m:1,craque:null,ok:false};
 s.tkVenda??=0;s.tkTransf??=0;s.socio??={plano:'Vermelho',valor:79.9,ativo:true};s.familia??=[];s.limitePedro??=50;s.gastoPedro??=18;
 s.missoes??={quiz:false};s.premio??=null;s.lance??=null;s.prefeito??=null;s.apoioGurias??=false;s.ofertas??={};s.lembretes??={};
 s.chamados??=[];s.relatos??=[];s.volta??={Lúcia:true,Bia:true};s.wallet??={};s.tv??={};s.bolao??=null;s.tour??=null;s.memMarc??={};s.ops??={fila:['085','086','087'],prep:[],saiu:[],lidos:1284};
 return s};
D();
const go=(el,txt,id)=>{const b=btnByText(el,txt);if(b){b.dataset.go=id;b.tabIndex=0;b.setAttribute('role','link')}return b};
const tap=(x,fn)=>{if(x)on(x,fn);return x};
const T=(el,txt,fn)=>tap(btnByText(el,txt),fn);
const rb=(el,ic)=>$$(`.rbtn[data-ic=${ic}],[data-ic=${ic}]`,el).filter(x=>!x.closest('.menu'));
const cont=(el,sel,txt)=>$$(sel,el).filter(x=>x.textContent.replace(/\s+/g,' ').includes(txt)).pop();
const row=(ic,t,s,r='',x='')=>`<button class="ap-row" ${x}>${ic?`<span class="ic">${I(ic)}</span>`:''}<span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${r?`<span class="r">${esc(r)}</span>`:''}</button>`;
const kv=a=>`<div class="ap-kv">${a.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>`;
const pop=x=>{if(!x||A.calm())return;x.classList.remove('ap-pop');void x.offsetWidth;x.classList.add('ap-pop')};
A.D=D;

/* ---------- peças comuns em todas as telas ---------- */
ctl(window.SCREENS.map(s=>s.id).join(','),(el)=>{
 const id=el.dataset.id,s=D();
 /* fechar janela tocando fora */
 $$('.ux-dim,.ds-dim',el).forEach(d=>{d.dataset.act='1';d.addEventListener('click',e=>{e.stopPropagation();nav('back')})});
 /* favoritos (pedido do Mestre, 03/12): no jogo e no leilão o coração virou sino (aviso); o coração ficou só na Loja, como lista de desejos */
 if(['I01','I06','J02','P06'].includes(id))rb(el,'heart').forEach(h=>{const jogo=id!=='P06',key=jogo?'jogo-2911':'lote-camisa',L=s.lembretes;
  h.dataset.ic='bell';h.innerHTML=I('bell');
  const pinta=()=>{const on=!!L[key];h.classList.toggle('ap-on',on);h.setAttribute('aria-pressed',on);h.setAttribute('aria-label',jogo?(on?'Desligar o aviso do jogo':'Me avisa sobre o jogo'):(on?'Parar de acompanhar o lote':'Acompanhar o lote'))};pinta();
  tap(h,()=>{L[key]=!L[key];save();pinta();pop(h);toast(L[key]?(jogo?'Pronto: tu recebe aviso na véspera e quando sair a escalação.':'Pronto: tu fica sabendo se passarem teu lance e quando faltar 1 hora.'):(jogo?'Aviso do jogo desligado.':'Tu parou de acompanhar o lote.'))})});
 if(!['L01','L02'].includes(id))rb(el,'heart').forEach((h,k)=>{const key=id+k;h.classList.toggle('ap-on',!!s.fav[key]);h.setAttribute('aria-pressed',!!s.fav[key]);h.setAttribute('aria-label',s.fav[key]?'Tirar dos favoritos':'Favoritar');
  tap(h,()=>{s.fav[key]=!s.fav[key];save();h.classList.toggle('ap-on',s.fav[key]);h.setAttribute('aria-pressed',s.fav[key]);pop(h);toast(s.fav[key]?'Salvo nos teus favoritos.':'Tirado dos favoritos.')})});
 /* compartilhar */
 rb(el,'share').forEach(h=>{if(h.dataset.act)return;h.setAttribute('aria-label','Compartilhar');tap(h,()=>share('Olha isso no Inter+: '+(document.title.replace('Inter+ · ',''))))});
 /* atalhos dos botões redondos */
 rb(el,'gear').forEach(h=>{if(!h.dataset.go)tap(h,()=>nav(id==='C01'?'U02':'U02'))});
 rb(el,'menu').forEach(h=>{if(!h.dataset.go)tap(h,()=>nav('U02'))});
 rb(el,'bell').forEach(h=>{if(!h.dataset.go)tap(h,()=>nav('I05'))});
 rb(el,'bag').forEach(h=>{if(!h.dataset.go)h.dataset.go='L03'});
 rb(el,'history').forEach(h=>tap(h,()=>historico()));
 /* fotos tocáveis abrem inteiras */
 $$('.wr-photo,.ds7-sq:not([data-act]),.ux-th',el).forEach(p=>{if(p.dataset.act||p.dataset.go||p.closest('[data-go],[data-act]'))return;const im=p.querySelector('img');if(!im)return;tap(p,()=>foto(im.getAttribute('src'),im.alt))});
});
function foto(src,alt){sheet({t:alt||'Foto',body:`<img class="ap-photo" src="${src}" alt="${esc(alt||'')}">`})}
A.foto=foto;
function historico(){const s=st();sheet({t:'Histórico de pagamentos',s:'Plano '+s.socio.plano,body:[['Setembro','Débito em 05/10','R$ 79,90'],['Agosto','Débito em 05/09','R$ 79,90'],['Julho','Débito em 05/08','R$ 79,90'],['Junho','Pix em 03/07','R$ 79,90']].map(([a,b,c])=>row('check',a+' · pago',b,c,'data-c')).join(''),open:r=>$$('[data-c]',r).forEach(b=>b.onclick=()=>comprovante(b.querySelector('b').textContent,b.querySelector('.r').textContent))})}
function comprovante(t,v){sheet({t:'Comprovante',s:t,body:`<div class="ap-center"><span class="okc" style="width:56px;height:56px">${I('check')}</span><b class="ap-big">${esc(v||'R$ 79,90')}</b><span class="pa">Pago · S.C. Internacional</span></div>`+kv([['Plano',st().socio.plano],['Titular',st().user.nome],['Autenticação','A8F3-22C1-90BE']]),acts:[{t:'Compartilhar comprovante',ic:'share',fn:()=>share('Comprovante Inter+ '+t)}]})}

/* ---------- início e carteira (atalhos que faltavam) ---------- */
ctl('I01,I06',el=>{
 const card=$$('.card,.game,.pcard',el).find(c=>/Vendas abertas/.test(c.textContent));if(card&&!card.dataset.go){card.dataset.go='J02';card.tabIndex=0;card.setAttribute('role','link')}
 $$('.rbtn.sm',el).forEach(b=>{if(!b.dataset.go&&!b.dataset.act&&b.closest('.banner,.pts,.row'))b.dataset.go='P01'});
});
ctl('I02',el=>{const t=el.querySelector('.ticket,.mo-tk');if(t&&!t.dataset.go){t.dataset.go='J08';t.tabIndex=0}
 /* v1.14 · I1: o subtítulo anda junto do título (no tablet não se separa mais); botões do topo com nome; o ingresso segue a conta */
 const s=D(),scr=el.querySelector('.scr'),tt=scr&&scr.querySelector(':scope>.tt'),sub=scr&&scr.querySelector(':scope>.tt-sub');if(tt&&sub){sub.removeAttribute('style');tt.appendChild(sub)}
 [['wallet','Minha carteira'],['search','Buscar']].forEach(([k,l])=>{const b=el.querySelector('.i2-top [data-ic='+k+']');if(b)b.setAttribute('aria-label',l)});
 if(t&&t.classList.contains('mo-tk')){const tks=TK(),n=tks.length,u=s.ultimaCompra;
  const p=t.querySelector('.tkp');if(p){p.textContent='1 de '+n;p.hidden=n<2}
  const nm=t.querySelector('.mo-stub b.ln');if(nm)nm.textContent=s.user.nome;
  if(u&&u.setor)setText(t,'Inf. Norte',u.setor,true);
  const FT={Pedro:'av_pedro.jpg',Carlos:'av_carlos.jpg',Mariana:'av_mariana.jpg',Ana:'av_ana.jpg'},fam=t.querySelector('.mo-fam'),ou=tks.slice(1,3);
  if(fam){if(!ou.length)fam.remove();else{fam.innerHTML=ou.map(x=>FT[x.n]?FC.H.AV(FT[x.n],34):`<span class="av ap-ini" style="width:34px;height:34px;font-size:12px">${esc(x.n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())}</span>`).join('');
   fam.setAttribute('role','img');fam.setAttribute('aria-label','Também vão: '+ou.map(x=>x.n).join(' e ')+(n>3?' e mais '+(n-3):''))}}
  const cad=(t.querySelectorAll('.mo-tkv b')[2]||{}).textContent||'A-14';t.setAttribute('role','link');t.setAttribute('aria-label','Abrir o QR do teu ingresso: Portão 7, cadeira '+cad)}
 if(s.novo){const v=[...el.querySelectorAll('.short')].find(x=>/Minha vaga/.test(x.textContent));
  if(v&&!s.vaga){setText(v,'Minha vaga','Estacionar');setText(v,'Placa IHU-2B19','Reservar vaga');v.dataset.go='D04';v.setAttribute('aria-label','Estacionar: reservar vaga')}
  else if(v&&s.vaga&&s.vaga.placa){setText(v,'Placa IHU-2B19','Placa '+s.vaga.placa)}}
});
ctl('I06',el=>{const win=el.querySelector('.ux-jan');if(!win)return;const t=win.querySelector('.ticket');if(t){t.dataset.go='J08';t.tabIndex=0}
 const seg=$$('.ds5-crow>.chip',win);if(seg[1])tap(seg[1],()=>nav('S04'));if(seg[2])tap(seg[2],()=>st().vaga?nav('D05'):nav('D04'))});
ctl('C01',el=>{
 /* Rodada 10: tocar numa movimentação abre o Comprovante (C04) */
 $$('.lr',el).forEach(r=>{if(r.dataset.go)return;const t=(r.querySelector('b')||{}).textContent||'',sub=(r.querySelector('.pa')||{}).textContent||'',v=(r.querySelector('b.ln:last-of-type')||{}).textContent||'';
  tap(r,()=>{const q=sub.split('·').map(x=>x.trim()),dia=q[q.length-1],d=/hoje/i.test(dia)?new Date().toLocaleDateString('pt-BR'):/^\d\d\/\d\d$/.test(dia)?dia+'/2026':dia;
   st().comp={t,v:v.replace(/^[+−-]\s*/,''),kv:[['Data',d],['Detalhe',q[0]||'—'],['Pago com',/pix/i.test(sub+t)?'Pix':'Carteira Inter+'],['Titular',st().user.nome||'Eduardo Costa']],aut:A.autentica(t+v+d)};save();nav('C04')})});
});
ctl('C02',el=>{T(el,'Mostrar QR code',()=>sheet({t:'QR do Pix',s:'Pra pagar de outro celular ou do computador',body:`<div class="ap-center"><div style="background:#fff;padding:14px;border-radius:20px">${FC.H.QR?'':''}${qr(200)}</div><span class="pa">Abre o app do banco no outro aparelho e lê este código.</span></div>`}))});
function qr(size,seed){let x=seed||Math.floor(Math.random()*1e6)+1;const R=()=>{x=(x*16807)%2147483647;return x/2147483647},n=25,c=size/n,fg='#4D0F1A';let r='';
 const f=(a,b)=>`<rect x="${a*c}" y="${b*c}" width="${7*c}" height="${7*c}" fill="${fg}"/><rect x="${(a+1)*c}" y="${(b+1)*c}" width="${5*c}" height="${5*c}" fill="#fff"/><rect x="${(a+2)*c}" y="${(b+2)*c}" width="${3*c}" height="${3*c}" fill="${fg}"/>`;
 for(let y=0;y<n;y++)for(let X=0;X<n;X++){const fin=(X<8&&y<8)||(X>16&&y<8)||(X<8&&y>16);if(!fin&&R()>.5)r+=`<rect x="${X*c}" y="${y*c}" width="${c+.25}" height="${c+.25}" fill="${fg}"/>`}
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block;background:#fff" role="img" aria-label="QR code">${r}${f(0,0)}${f(18,0)}${f(0,18)}</svg>`}
A.qr=qr;

/* ---------- jogos e ingressos ---------- */
const TK=()=>{const s=D(),n=Math.max(1,s.ingressos??3);const base=s.novo?[['Edu','Inteira · titular','A-14']]:[['Edu','Inteira · titular','A-14'],['Pedro','Meia · 9 anos','A-15'],['Carlos','Meia · 60+','A-16'],['Mariana','Inteira · esposa','A-17'],['Ana','Meia · 5 anos','A-18']];
 /* Rodada 12: a cadeira escolhida na J13 (o titular pela posição, os outros pelo nome) */
 const L=s.lugares||{},cad=(b,k)=>(k===0&&s.lugarTitular)||(k>0&&L[b[0]])||b[2];
 return Array.from({length:n},(_,k)=>{const b=base[k]||['Convidado '+(k-base.length+1),'Inteira','A-'+(14+k)];return {n:b[0],tipo:b[1],cad:cad(b,k),k}})};
const ativos=()=>Math.max(0,(st().ingressos??3)-st().tkVenda-st().tkTransf);
ctl('J01',el=>{
 $$('.game,.card,.pcard',el).forEach(c=>{if(c.dataset.go||c.closest('[data-go]'))return;const t=c.textContent;
  if(/Vendas abertas/.test(t)){c.dataset.go='J02';c.tabIndex=0;return}
  tap(c,()=>{const k='j'+t.slice(0,12);const s=D();s.lembretes[k]=!s.lembretes[k];save();toast(s.lembretes[k]?'Combinado! A gente te avisa quando abrir a venda desse jogo.':'Aviso desligado.')})});
});
ctl('J02',el=>{
 $$('.opt.ds-plan',el).forEach(o=>{if(o.classList.contains('on')||o.dataset.go)return;tap(o,()=>toast('A venda pra esse grupo ainda não abriu. Tu é Sócio Vermelho: já pode comprar.'))});
 T(el,'Como chegar',()=>nav('J11'));
});
/* lista de desejos da Loja: o coração guarda o produto (por produto, igual na vitrine e no Produto) e o chip Favoritos da Loja mostra os guardados */
A.favLoja=(h,pid)=>{const s=D(),k='p:'+pid;const pinta=()=>{const on=!!s.fav[k];h.classList.toggle('ap-on',on);h.setAttribute('aria-pressed',on);h.setAttribute('aria-label',on?'Tirar dos favoritos da Loja':'Guardar nos favoritos da Loja')};pinta();
 tap(h,()=>{s.fav[k]=!s.fav[k];save();pinta();pop(h);toast(s.fav[k]?'Guardado nos favoritos da Loja.':'Tirado dos favoritos da Loja.')})};
ctl('L02',el=>{rb(el,'heart').forEach(h=>A.favLoja(h,A.st.produto&&A.PRODUTOS&&A.PRODUTOS[A.st.produto]?A.st.produto:'cam1'))});
ctl('J03',el=>{ /* mapa do Beira-Rio: tocar no setor escolhe o setor embaixo, e o escolhido embaixo pinta o mapa (correção pedida pelo Mestre, 03/12) */
 const secs=$$('.ds-sec',el),svg=el.querySelector('.card svg');if(!svg)return;
 const M={'INFERIOR NORTE':'Inf. Norte','SUPERIOR SUL':'Sup. Sul','CADEIRA':'Cadeira','VISITANTE':''},Z=[];
 $$('text',svg).forEach(t=>{const nome=t.textContent.trim().toUpperCase().split('·')[0].trim();if(!(nome in M))return;const sh=t.previousElementSibling;if(!sh)return;Z.push({nome,alvo:M[nome],sh,t})});
 /* a Cadeira ganha o preço embaixo do nome, como os outros setores */
 const zc=Z.find(z=>z.nome==='CADEIRA');if(zc&&!svg.querySelector('.ap-cad-p')){const t2=zc.t.cloneNode();t2.setAttribute('y',+zc.t.getAttribute('y')+13);t2.textContent='R$ 120';t2.classList.add('ap-cad-p');zc.t.after(t2);zc.t2=t2}
 const pinta=()=>{const on=(secs.find(c=>c.classList.contains('on'))||{}).textContent||'';
  Z.forEach(z=>{if(!z.alvo)return;const sel=on.includes(z.alvo);z.sh.setAttribute('fill',sel?'#E30513':'#FCE3E3');[z.t,z.t2].forEach(t=>t&&t.setAttribute('fill',sel?'#fff':'#992132'));
   [z.sh,z.t,z.t2].forEach(x=>x&&x.setAttribute('aria-pressed',sel))});
  const n=Z.find(z=>z.alvo&&on.includes(z.alvo));svg.setAttribute('aria-label','Mapa do Beira-Rio'+(n?' com o setor '+n.alvo+' escolhido':''))};
 Z.forEach(z=>{[z.sh,z.t,z.t2].forEach(x=>{if(!x)return;x.style.cursor='pointer'});
  const alvo=z.sh;alvo.setAttribute('role','button');alvo.setAttribute('tabindex','0');alvo.setAttribute('aria-label',z.alvo?'Setor '+z.alvo:'Setor visitante');
  const fn=()=>{if(!z.alvo){toast('Esse setor é da torcida do Minuano.');return}const c=secs.find(c=>c.querySelector('b').textContent.trim()===z.alvo);if(c&&!c.classList.contains('on'))A.select(c);pinta()};
  [z.sh,z.t,z.t2].forEach(x=>x&&x.addEventListener('click',e=>{e.stopPropagation();fn()}));
  alvo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();fn()}})});
 $$('.card',el).forEach(c=>{c.dataset.act='1'});
 el.addEventListener('ap:sel',()=>requestAnimationFrame(pinta));pinta();
});
ctl('J06',el=>{
 rb(el,'users').forEach(b=>b.dataset.go='J09');
 $$('.tghost',el).forEach(g=>{g.dataset.go='J07';g.tabIndex=-1});
 const t=$$('.ticket:not(.tghost)',el)[0];if(t){t.dataset.go='J08';t.tabIndex=0}
 const w=btnByText(el,'Adicionar à Wallet');if(w){if(st().wallet.ingresso){w.querySelector('span:last-of-type').textContent='Na tua Wallet'}tap(w,b=>{if(st().wallet.ingresso){toast('Já tá na tua Wallet.');return}busy(b,A.wait(800)).then(()=>{st().wallet.ingresso=true;save();b.querySelector('span:last-of-type').textContent='Na tua Wallet';pop(b);toast('Ingresso salvo na Wallet do celular (simulado).')})})}
 /* v1.14 · J3: pilha de ingressos que troca com animação de cartão. Arrastar pro lado (dedo ou mouse), tocar nos pontinhos
    ou usar as setas: o da frente sai pro lado e o de trás sobe pra frente; os pontinhos acompanham. Com "reduzir movimento", só troca. */
 const stack=el.querySelector('.tstack'),dots=el.querySelector('.j6-dots');if(!stack)return;
 const tks=TK(),n=tks.length,s=st();let k=0,busy=false;stack.dataset.n=Math.min(n,3);
 const front=()=>stack.querySelector('.ticket:not(.tghost):not(.j6-in)');
 const nome=x=>x.n==='Edu'?s.user.nome:/^Convidado/.test(x.n)?x.n:x.n+' Costa';
 const fill=(tk,x)=>{const kv=$$('.kv b',tk);if(kv[2])kv[2].textContent=x.cad;if(kv[4])kv[4].textContent=x.n==='Edu'&&s.novo?s.user.nome.split(' ')[0]:x.n;if(kv[5])kv[5].textContent=x.tipo.split(' · ')[0];
  const nb=tk.querySelector('.stub b.ln');if(nb)nb.textContent=nome(x);const nr=tk.querySelector('.stub .pa');if(nr)nr.textContent='Nº 0001-2934-'+(5512+x.k);
  const p=tk.querySelector('.tkp');if(p)p.textContent=(x.k+1)+' de '+n;
  tk.setAttribute('aria-label',`Ingresso ${x.k+1} de ${n}: ${nome(x)}, cadeira ${x.cad}. Toca pra abrir o QR`+(n>1?'; setas do teclado trocam de ingresso':''))};
 const paint=()=>{if(!dots)return;dots.hidden=n<2;if(n>1){A.dotsBox(dots,n,k,true,j=>go(j,j>k?1:-1));Object.assign(dots.style,{padding:'19px 16px',margin:'-19px 0 -12px'})}};  /* faixa dos pontinhos com 45 px de altura pra tocar */
 const EZ='cubic-bezier(.2,.8,.2,1)',DUR=340,P1='translateY(8px) scale(.95)',P2='translateY(16px) scale(.9)',P3='translateY(24px) scale(.85)';  /* poses dos de trás (iguais às do css) */
 /* o de trás: cópia do da frente já com os dados do próximo, na pose do primeiro de trás */
 let pv=null;const novo=j=>{const f=front(),c=f.cloneNode(true);c.classList.add('j6-in');['data-go','tabindex','role','aria-label'].forEach(a=>c.removeAttribute(a));c.setAttribute('aria-hidden','true');
  Object.assign(c.style,{transform:P1,position:'absolute',left:'0',right:'0',top:'0'});fill(c,tks[((j%n)+n)%n]);c.dataset.j=((j%n)+n)%n;stack.insertBefore(c,f);return c};
 const go=(j,dir)=>{j=((j%n)+n)%n;const f=front();if(j===k||busy||!f)return;const x=tks[j];k=j;paint();
  if(A.calm()){fill(f,x);f.style.transform='';if(pv){pv.remove();pv=null}return}
  busy=true;stack.classList.add('j6-mv');const inc=pv&&pv.dataset.j==j?pv:novo(j);if(pv&&pv!==inc)pv.remove();pv=null;const pose=inc.style.transform||P1;
  const from=f.style.transform||'none',W=stack.offsetWidth+80;f.style.transform='';
  const out=f.animate([{transform:from,opacity:1},{transform:`translateX(${-dir*W}px) rotate(${-dir*9}deg)`,opacity:.2}],{duration:DUR,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  inc.style.transform='';inc.animate([{transform:pose},{transform:'none'}],{duration:DUR,easing:EZ,fill:'forwards'});
  const g1=stack.querySelector('.tg1'),g2=stack.querySelector('.tg2');
  if(n>2&&g1)g1.animate([{transform:P2},{transform:P1}],{duration:DUR,easing:EZ});
  if(n>2&&g2)g2.animate([{transform:P3,opacity:0},{transform:P2,opacity:1}],{duration:DUR,easing:EZ});
  out.onfinish=()=>{fill(f,x);out.cancel();inc.remove();busy=false;stack.classList.remove('j6-mv')}};
 /* arrastar: só conta quando o gesto é mais pro lado do que pra baixo (a tela segue rolando na vertical) */
 let x0=null,y0=0,dx=0,pid=null,lado=null;
 stack.addEventListener('pointerdown',e=>{if(busy||e.button>0)return;x0=e.clientX;y0=e.clientY;dx=0;pid=e.pointerId;lado=null});
 stack.addEventListener('pointermove',e=>{if(x0===null||e.pointerId!==pid)return;const z=stack.getBoundingClientRect().width/(stack.offsetWidth||1)||1;dx=(e.clientX-x0)/z;const dy=(e.clientY-y0)/z;
  if(lado===null&&(Math.abs(dx)>6||Math.abs(dy)>6)){lado=Math.abs(dx)>Math.abs(dy);if(lado){stack.classList.add('j6-mv');try{stack.setPointerCapture(pid)}catch(_){}}}
  if(!lado)return;e.preventDefault();const f=front(),v=n<2?dx*.25:dx;
  if(n>1&&Math.abs(dx)>8){const j=((k+(dx<0?1:-1))%n+n)%n;if(!pv||pv.dataset.j!=j){if(pv)pv.remove();pv=novo(j)}}if(f)f.style.transform=`translateX(${v.toFixed(1)}px) rotate(${(v*.03).toFixed(2)}deg)`});  /* só 1 ingresso: estica um pouco e volta */
 const fim=e=>{if(x0===null||e.pointerId!==pid)return;x0=null;if(!lado)return;stack.dataset.sw=1;setTimeout(()=>delete stack.dataset.sw,80);const f=front();
  if(n>1&&Math.abs(dx)>70){go(k+(dx<0?1:-1),dx<0?1:-1);if(pv){pv.remove();pv=null}}
  else if(f){const from=f.style.transform;f.style.transform='';if(!A.calm()&&from)f.animate([{transform:from},{transform:'none'}],{duration:220,easing:EZ});if(pv){pv.remove();pv=null}}
  if(!busy)stack.classList.remove('j6-mv');lado=null};
 stack.addEventListener('pointerup',fim);stack.addEventListener('pointercancel',fim);
 stack.addEventListener('click',e=>{if(stack.dataset.sw){e.stopPropagation();e.preventDefault()}},true);
 /* teclado: setas trocam (foco no ingresso ou em qualquer lugar da tela) */
 el.tabIndex=-1;el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(k+1,1)}if(e.key==='ArrowLeft'){e.preventDefault();go(k-1,-1)}});
 /* Abrir QR e o ingresso da frente abrem o QR desse mesmo ingresso */
 el.addEventListener('click',e=>{if(e.target.closest('[data-go="J08"]'))s.tkK=k},true);
 fill(front(),tks[0]);paint();
});
ctl('J07',el=>{
 const s=D();
 const tabs=$$('.ds5-catr>.chip',el);const stack=el.querySelector('.tstack');
 /* próximos x passados */
 el.addEventListener('ap:sel',e=>{const t=e.target.textContent.trim();if(!e.target.closest('.ds5-catr'))return;const past=t==='Passados';
  $$('.tstack,[aria-label^="Ingresso 1 de"],.ux-half',el).forEach(x=>x.style.display=past?'none':'');$$('.wb',el).forEach(x=>x.parentElement.style.display=past?'none':'');
  let pl=el.querySelector('.ap-past');if(past&&!pl){el.querySelector('.scr').insertAdjacentHTML('beforeend',`<div class="ap-past col" style="position:absolute;left:20px;right:20px;top:222px;gap:10px">${[['22 nov','Inter 2 x 0 Serrano','Brasileirão · 3 ingressos'],['08 nov','Inter 1 x 1 Litoral','Brasileirão · 2 ingressos'],['25 out','Inter 3 x 1 Planalto','Copa · 1 ingresso']].map(([d,t,s2])=>`<div class="ux-row" style="background:#fff;border-radius:22px;padding:14px 16px;display:flex;gap:14px;align-items:center"><b class="ln" style="font-size:13px;color:#992132;width:56px">${d}</b><div class="col grow"><b class="ln" style="font-size:14px">${t}</b><span class="pa">${s2}</span></div><span class="ux-st tr">${I('check')}Fui</span></div>`).join('')}</div>`)}
  if(pl)pl.style.display=past?'':'none';if(!past&&el.querySelector('.ap-past'))el.querySelector('.ap-past').style.display='none'});
 /* status dos ingressos do próximo jogo */
 const n=s.ingressos??3,at=ativos();
 setText(el,'1 de '+n,'1 de '+n);
 const halves=$$('.ux-half',el);
 if(halves[0]){halves[0].dataset.go='J10';halves[0].tabIndex=0}
 if(halves[1]){halves[1].dataset.go='J09';halves[1].tabIndex=0}
 if(s.tkVenda||s.tkTransf){const hint=document.createElement('div');hint.className='ux-pillw';hint.style.cssText='position:absolute;left:20px;top:192px;font:700 12px Montserrat;background:rgba(255,255,255,.18);color:#fff;padding:6px 12px;border-radius:999px';hint.textContent=`Inter x Minuano: ${at} ativos${s.tkVenda?' · '+s.tkVenda+' à venda':''}${s.tkTransf?' · '+s.tkTransf+' transferido'+(s.tkTransf>1?'s':''):''}`;el.querySelector('.scr').appendChild(hint)}
 /* carrossel dos ingressos: arrasta o da frente, bolinhas iguais às do resto do app */
 if(stack){let k=0;const tks=TK();const dots=el.querySelector('[aria-label^="Ingresso 1 de"]');const scr=el.querySelector('.scr');
  const front=()=>stack.querySelector('.ticket:not(.tghost)');
  const draw=()=>{const t=tks[k],tk=front();const nb=tk.querySelector('.stub b.ln');if(nb)nb.textContent=t.n==='Edu'?st().user.nome:t.n+' Costa';
   const pa=tk.querySelector('.stub .pa, .stub b:not(.ln)');
   $$('.kv3h b',tk).forEach((b,j)=>{if(j===2)b.textContent=t.cad});const nn=$$('*',tk).find(x=>!x.children.length&&/^\d+ de \d+$/.test(x.textContent.trim()));if(nn)nn.textContent=(k+1)+' de '+tks.length;
   if(dots)A.dotsBox(dots,tks.length,k,true,j=>go(j,j>k?1:-1))};
  const car=A.carrossel(scr,()=>[front()],()=>tks.length,d=>go(k+d,d));
  const go=(i,dir)=>{k=(i+tks.length)%tks.length;draw();car.slide(dir||1)};
  draw();el.tabIndex=-1;el.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(k+1,1);if(e.key==='ArrowLeft')go(k-1,-1)})}
});

/* ingresso aberto: carrossel de verdade (arrasta, bolinhas, setas do teclado) e brilho máximo em tela branca */
let qrTimer=null;
function carrossel(scr,parts,n,onGo){ /* arrastar move as peças junto com o dedo; soltou longe, troca */
 let x0=null,dx=0,id=null;const move=v=>parts().forEach(p=>{p.style.transform=v?`translateX(${v}px)`:'';p.style.transition=v?'none':''});
 /* v1.16.1 · no celular o navegador cancelava o arrasto (pointercancel) porque a tela não dizia que o gesto de lado é dela: agora o lado é do app e o de cima pra baixo continua rolando */
 scr.style.touchAction='pan-y';scr.style.userSelect='none';scr.style.webkitUserSelect='none';
 scr.addEventListener('pointerdown',e=>{if(e.target.closest('.rbtn,button,input,.btn,.wb,.dot,.ap-bx')||n()<2)return;x0=e.clientX;dx=0;id=e.pointerId});
 scr.addEventListener('pointermove',e=>{if(x0===null||e.pointerId!==id)return;const z=scr.getBoundingClientRect().width/390;dx=(e.clientX-x0)/z;if(Math.abs(dx)>4)move(dx*.9)});
 const end=e=>{if(x0===null)return;x0=null;if(Math.abs(dx)>60){onGo(dx<0?1:-1,true)}else{if(!A.calm())parts().forEach(p=>p.animate([{transform:`translateX(${dx*.9}px)`},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'}));move(0)}if(Math.abs(dx)>4){scr.dataset.sw=1;setTimeout(()=>delete scr.dataset.sw,60)}dx=0};
 scr.addEventListener('pointerup',end);scr.addEventListener('pointercancel',end);scr.addEventListener('pointerleave',end);
 scr.addEventListener('click',e=>{if(scr.dataset.sw){e.stopPropagation();e.preventDefault()}},true);
 return {slide:(dir,fromDrag)=>{if(A.calm()){move(0);return}const ps=parts();ps.forEach(p=>{p.style.transform='';p.animate([{transform:`translateX(${dir*-90}px)`,opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'})})}};
}
A.carrossel=carrossel;
function dotsHTML(n,k,w){return Array.from({length:n},(_,j)=>`<i class="dot ${j===k?'on':''} ${w?'w':''}" data-j="${j}"></i>`).join('')}
function dotsBox(box,n,k,w,go){box.innerHTML=dotsHTML(n,k,w);box.setAttribute('aria-label','Ingresso '+(k+1)+' de '+n);box.style.cursor='pointer';box.style.padding='10px 14px';box.style.margin='-10px -14px';
 box.onclick=e=>{e.stopPropagation();const d=e.target.closest('[data-j]');go(d?+d.dataset.j:(k+1)%n)}}
A.dotsBox=dotsBox;
/* brilho máximo: QR em tela cheia, fundo branco, escudo no topo, nome e bolinhas */
function brilho(el,o){
 const scr=el.querySelector('.scr');let bx=el.querySelector('.ap-bright');
 if(bx){bx.remove();el.classList.remove('ap-lit');return}
 bx=document.createElement('div');bx.className='ap-bright';bx.setAttribute('role','dialog');bx.setAttribute('aria-label','QR com brilho máximo');
 bx.innerHTML=`<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;align-items:center"><span class="rbtn ap-bx" role="button" tabindex="0" aria-label="Sair do brilho máximo" style="background:var(--s2bg);box-shadow:var(--s2sh);color:#992132">${I('x')}</span>${FC.H.CREST(56)}<span style="width:56px"></span></div>
 <div class="ap-bn"><b></b><span></span></div><div class="ap-bq"></div><div class="ap-bt"></div><div class="row jc ap-bd" style="gap:5px"></div><p class="ap-bf">Brilho no máximo. Aproxima a tela do leitor.</p>`;
 scr.appendChild(bx);el.classList.add('ap-lit');
 bx.querySelector('.ap-bx').addEventListener('click',e=>{e.stopPropagation();brilho(el)});
 if(!A.calm())bx.animate([{opacity:0},{opacity:1}],{duration:220});
 o.draw(bx);return bx;
}
A.brilho=brilho;
ctl('J08,X03',el=>{
 const tks=TK();let k=Math.min(tks.length-1,st().tkK||0);st().tkK=0;  /* v1.14 · J3: abre no ingresso que tava na frente da J06 */const scr=el.querySelector('.scr');
 const nameB=$$('.ux-kv2 b',el)[2],ingB=$$('.ux-kv2 b',el)[3],qrb=el.querySelector('.ux-qrc .rel');
 const hint=cont(el,'b','Arrasta pro lado');if(hint)hint.remove();
 /* respiro: o quadro de dados desce e as bolinhas ficam no meio do espaço */
 const kv2=el.querySelector('.ux-kv2'),tab=el.querySelector('.ux-qrtab');if(kv2&&tab){kv2.style.top=(parseFloat(tab.style.top)+42+24)+'px'}
 const dots=el.querySelector('[aria-label^="Ingresso 1 de"]');const foot=dots&&dots.parentElement;if(foot&&kv2){foot.style.top=(parseFloat(kv2.style.top)+kv2.offsetHeight+22)+'px';foot.style.gap='16px'}
 const nm=t=>t.n==='Edu'?st().user.nome:t.n+' Costa';
 const novoQR=(box)=>{const q=(box||el).querySelector(box?'.ap-bq svg':'.ux-qrc svg');if(q){const w=+q.getAttribute('width');q.outerHTML=A.qr(w)}};
 const parts=()=>{const bx=el.querySelector('.ap-bright');return bx?[bx.querySelector('.ap-bq'),bx.querySelector('.ap-bn')]:[el.querySelector('.ux-route'),el.querySelector('.ux-qrc'),tab,kv2].filter(Boolean)};
 const car=carrossel(scr,parts,()=>tks.length,(d)=>go(k+d,d));
 const draw=()=>{const t=tks[k];if(nameB)nameB.textContent=nm(t);if(ingB)ingB.textContent=(k+1)+' de '+tks.length;
  const r=el.querySelector('.ux-route');if(r){const svg=r.querySelector('svg');r.innerHTML='Portão 7'+(svg?svg.outerHTML:' → ')+t.cad}
  if(dots)dotsBox(dots,tks.length,k,true,j=>go(j,j>k?1:-1));
  const bx=el.querySelector('.ap-bright');if(bx)drawB(bx)};
 const drawB=bx=>{const t=tks[k];bx.querySelector('.ap-bn b').textContent=nm(t);bx.querySelector('.ap-bn span').textContent=`${t.tipo} · ${t.cad} · Portão 7`;
  if(!bx.querySelector('.ap-bq svg'))bx.querySelector('.ap-bq').innerHTML=A.qr(310);
  bx.querySelector('.ap-bt').innerHTML=(el.querySelector('.ux-qrtab')||{}).innerHTML||'';
  dotsBox(bx.querySelector('.ap-bd'),tks.length,k,false,j=>go(j,j>k?1:-1));bx.querySelector('.ap-bd').style.display=tks.length>1?'':'none'};
 const go=(i,dir)=>{const nk=(i+tks.length)%tks.length;if(nk===k&&i===k)return;k=nk;draw();novoQR();const bx=el.querySelector('.ap-bright');if(bx){bx.querySelector('.ap-bq').innerHTML=A.qr(310)}car.slide(dir||1)};
 draw();
 el.tabIndex=-1;el.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(k+1,1);if(e.key==='ArrowLeft')go(k-1,-1)});
 /* o QR muda a cada 30 s */
 const clk=el.querySelector('.ux-qrtab b');let sec=24;clearInterval(qrTimer);
 if(clk)qrTimer=setInterval(()=>{if(!document.contains(clk)){clearInterval(qrTimer);return}sec--;if(sec<0){sec=29;novoQR();const bx=el.querySelector('.ap-bright');if(bx)bx.querySelector('.ap-bq').innerHTML=A.qr(310);if(!A.calm()&&qrb)qrb.animate([{opacity:.2},{opacity:1}],{duration:300})}
  clk.textContent='0:'+String(sec).padStart(2,'0');const bt=el.querySelector('.ap-bt b');if(bt)bt.textContent=clk.textContent},1000);
 rb(el,'sun').forEach(h=>{h.setAttribute('aria-label','Brilho máximo');tap(h,()=>brilho(el,{draw:drawB}))});
 /* v1.16.1 · tocar no QR também liga o brilho máximo (como o sol) */
 const qrc=qrb&&qrb.closest('.ux-qrc');if(qrc){qrc.setAttribute('role','button');qrc.setAttribute('aria-label','Brilho máximo: mostrar o QR em tela cheia');qrc.style.cursor='pointer';tap(qrc,()=>brilho(el,{draw:drawB}))}
});
/* vaga e carteirinha: brilho máximo com um QR só */
ctl('D05,S04',el=>{
 const id=el.dataset.id,s=D();
 rb(el,'sun').forEach(h=>{h.setAttribute('aria-label','Brilho máximo');tap(h,()=>brilho(el,{draw:bx=>{
  bx.querySelector('.ap-bn b').textContent=id==='D05'?(s.vaga?s.vaga.nome:'Estacionamento A'):s.user.nome;
  bx.querySelector('.ap-bn span').textContent=id==='D05'?'Placa '+((s.vaga&&s.vaga.placa)||'IHU-2B19')+' · mostra na cancela':A.gen('Sócio ','Sócia ')+s.socio.plano+' · nº 1.209.384';
  bx.querySelector('.ap-bq').innerHTML=A.qr(310);bx.querySelector('.ap-bd').style.display='none';
  const t=el.querySelector('.ux-qrtab');bx.querySelector('.ap-bt').innerHTML=t?t.innerHTML:''}}))})});
ctl('J09',el=>{
 const s=D();const inp=el.querySelector('input.ap-in');const found=el.querySelector('.ux-found');
 if(inp&&found){const up=()=>{const v=inp.value.replace(/\D/g,'');const ok=v.length===11||/@.+\./.test(inp.value);found.style.display=ok||!inp.value?'':'none'};inp.addEventListener('input',up);up()}
 const b=btnByText(el,'Transferir ingresso');
 tap(b,b=>{if(ativos()<=1){toast('Tu precisa ficar com pelo menos o teu ingresso.');return}
  confirmar('Transferir pro Carlos?','Ele recebe na carteira dele. Até ele aceitar, tu pode cancelar.','Transferir',()=>{busy(b,A.wait(1000)).then(()=>{s.tkTransf++;save();push('Ingresso transferido','Carlos C. recebeu o ingresso da A-16.','J07');nav('J07',{replace:true})})},{ic:'arrowur'})});
});
ctl('J10',el=>{
 const s=D(),b=btnByText(el,'Colocar à venda');
 if(s.tkVenda){const h=$$('.ux-htl>div',el);if(h[0])h[0].querySelector('span').textContent='Desde hoje, '+hhmm();if(b)b.querySelector('span:last-of-type').textContent='Tirar da venda'}
 tap(b,b=>{if(s.tkVenda){busy(b,A.wait(700)).then(()=>{s.tkVenda=0;save();toast('Saiu da venda. Teu QR voltou a valer.');refresh()});return}
  if(ativos()<=1){toast('Tu precisa ficar com pelo menos o teu ingresso.');return}
  busy(b,A.wait(900)).then(()=>{s.tkVenda=1;save();push('Ingresso à venda','Se alguém comprar, os R$ 60,00 caem na tua carteira.','J07');
   setTimeout(()=>{if(A.st.tkVenda){A.st.tkVenda=0;A.st.ingressos=Math.max(1,(A.st.ingressos??3)-1);A.st.saldo=+(A.st.saldo+60).toFixed(2);mov('ticket','Ingresso revendido','Inter x Minuano · hoje',60);save();push('Teu ingresso foi vendido!','R$ 60,00 já tão na tua carteira.','C01')}},20000);
   nav('J07',{replace:true})})});
});
ctl('J11',el=>{
 const bus=cont(el,'.lr,.mo6-row,div','Ônibus até o Beira-Rio');const r=bus&&(bus.closest('.lr,.mo6-row')||bus);
 if(r)tap(r,()=>sheet({t:'Ônibus até o Beira-Rio',s:'Descem a 300 m do Portão 7',body:[['T5','Centro → Beira-Rio','a cada 8 min'],['C3','Rodoviária → Beira-Rio','a cada 12 min'],['Linha do jogo','Saída do Mercado Público','a partir das 15h']].map(([a,b2,c])=>row('mapi',a+' · '+b2,c)).join('')}));
 const car=cont(el,'.lr,.mo6-row','Estacionamento A');if(car)tap(car.closest('.lr,.mo6-row')||car,()=>nav(st().vaga?'D05':'D04'));
});
ctl('J12',el=>{
 const s=D(),p=s.palpite;const stp=$$('.mo6-stp',el);const btn=$$('.btn',el).pop();const chips=$$('.mo6-qk',el);
 const draw=()=>{if(stp[0])stp[0].querySelector('b').textContent=p.i;if(stp[1])stp[1].querySelector('b').textContent=p.m;const t=p.i+' x '+p.m;chips.forEach(c=>{const on=c.textContent.trim()===t;c.classList.toggle('on',on)});
  /* 1ª vez: "Confirmar palpite 2 x 1"; já confirmado e igual: "Palpite confirmado · 2 x 1"; mudou o placar depois: "Mudar palpite pra 3 x 1" */
  if(p.ok&&p.ci===undefined){p.ci=p.i;p.cm=p.m}
  const mudou=p.ok&&(p.i!==p.ci||p.m!==p.cm);
  if(btn){btn.querySelector('span:last-of-type').textContent=!p.ok?'Confirmar palpite '+t:mudou?'Mudar palpite pra '+t:'Palpite confirmado · '+t;btn.classList.toggle('s2',p.ok&&!mudou);btn.setAttribute('aria-disabled',p.ok&&!mudou?'true':'false')}
  $$('.mo6-pc',el).forEach(c=>c.classList.toggle('on',c.querySelector('b').textContent.trim()===p.craque))};
 stp.forEach((g,k)=>{const [m,pl]=$$('span',g);const key=k?'m':'i';tap(m,()=>{p[key]=Math.max(0,p[key]-1);save();draw();pop(g.querySelector('b'))});tap(pl,()=>{p[key]=Math.min(9,p[key]+1);save();draw();pop(g.querySelector('b'))})});
 chips.forEach(c=>tap(c,()=>{const [a,b]=c.textContent.trim().split(' x ').map(Number);p.i=a;p.m=b;save();draw()}));
 $$('.mo6-pc',el).forEach(c=>tap(c,()=>toast('O voto no craque abre no apito final.')));
 tap(btn,b=>{if(p.ok&&p.i===p.ci&&p.m===p.cm){toast('Teu palpite já tá confirmado. Muda o placar se quiser trocar.');return}
  busy(b,A.wait(700)).then(()=>{const first=!p.ok;p.ok=true;p.ci=p.i;p.cm=p.m;save();draw();if(first)ganhar(10,'Palpite feito');push(first?'Palpite guardado':'Palpite trocado',`Inter ${p.i} x ${p.m} Minuano. Fecha no apito inicial.`)})});
 draw();
});

/* ---------- dia de jogo ---------- */
ctl('D01',el=>{T(el,'Vou no jogo',b=>busy(b,A.wait(700)).then(()=>{nav('D02',{replace:true})}));
 T(el,'Não vou, liberar meu lugar',()=>confirmar('Liberar teu lugar?','Outro colorado vai poder usar a A-14. Tu ganha +30 pontos.','Liberar meu lugar',()=>{D().tkVenda=1;save();ganhar(30,'Lugar liberado');nav('J07',{replace:true})}))});
ctl('D02',el=>{
 const tiles=$$('.tile,.rcard,.card,.kpi,.mo-tile,div',el.querySelector('.sheet')||el).filter(x=>x.children.length&&x.children.length<5&&/^(Teu lugar|Bar|Escalação|Banheiro)/.test(x.textContent.trim()));
 const dest={'Teu lugar':'D03','Bar':'D06','Escalação':'J11','Banheiro':'D03'};
 tiles.forEach(t=>{const k=Object.keys(dest).find(k=>t.textContent.trim().startsWith(k));if(k&&!t.closest('[data-go]')){t.dataset.go=dest[k];t.tabIndex=0;t.setAttribute('role','link')}});
});
ctl('D03',el=>{
 const s=D();
 $$('.chip',el).forEach(c=>{const t=c.textContent.trim();if(t==='Escalação')tap(c,()=>nav('J11'));if(t==='Mapa')tap(c,()=>{const m=el.querySelector('.mo6-map');if(m)m.scrollIntoView({behavior:A.calm()?'auto':'smooth',block:'center'});A.select(c)})});
 const cq=el.querySelector('.mo6-cq');if(cq)tap(cq,()=>nav('J12'));
 const rad=el.querySelector('.mo6-rad');if(rad)tap(rad,()=>{s.tv.radio=!s.tv.radio;save();rad.classList.toggle('ap-on',s.tv.radio);rad.querySelector('span').textContent=s.tv.radio?'Ouvindo':'Rádio';toast(s.tv.radio?'Rádio Inter+ ao vivo: Beto Vargas e Lu Prado.':'Rádio desligada.')});
 if(rad&&s.tv.radio){rad.classList.add('ap-on');rad.querySelector('span').textContent='Ouvindo'}
 $$('.mo6-map *',el).forEach(x=>{if(x.children.length)return;const t=x.textContent.trim();if(/BAR|BANHEIRO|A-14|SAÍDA|INFERIOR/i.test(t)){const b=x.closest('span,div');tap(b,()=>/BAR/i.test(t)?nav('D06'):toast(/BANHEIRO/i.test(t)?'Banheiro a 40 m, no corredor do Portão 7.':'Teu lugar: Inferior Norte, A-14.'))}});
});
ctl('D04',el=>{
 const s=D(),pl=el.querySelector('input[aria-label="Placa do teu perfil"]');
 if(pl&&!pl.value)pl.value=s.form['D04|Placa do teu perfil']||'IHU-2B19';
 T(el,'Trocar',()=>{if(pl){pl.value='';pl.focus()}});
 const spots=$$('.opt.mo-spot',el),btn=$$('.btn',el).find(b=>/Reservar/.test(b.textContent));
 const cur=()=>{const o=spots.find(x=>x.classList.contains('on'))||spots[0];return {nome:o.querySelector('b.ln').textContent.trim(),det:o.querySelector('.pa').textContent.trim(),v:+o.querySelector('.mo-pr').textContent.replace(/\D/g,'')}};
 const up=()=>{const c=cur();if(btn)btn.querySelector('span:last-of-type').textContent='Reservar vaga · '+brl0(c.v)};
 el.addEventListener('ap:sel',up);up();
 if(s.vaga){const h=el.querySelector('h3');if(h)h.insertAdjacentHTML('afterend',`<div class="hint">${I('check','s')}<span>Tu já tem vaga no ${esc(s.vaga.nome)}. Reservar de novo troca a vaga.</span></div>`)}
 tap(btn,b=>{const c=cur(),placa=(pl&&pl.value.trim())||'IHU-2B19';if(placa.replace(/\W/g,'').length<7){toast('Confere a placa: são 7 letras e números.');pl&&pl.focus();return}
  busy(b,API.pagar(c.v,'cartao')).then(()=>{s.vaga={...c,placa,at:Date.now()};save();ganhar(5,'Vaga reservada');nav('D05',{replace:true})})});
});
ctl('D05',el=>{
 const v=D().vaga;if(!v)return;const curto=v.nome.replace('Estacionamento ','Estac. ');
 const r=el.querySelector('.ux-route');if(r){const svg=r.querySelector('svg');r.innerHTML=(v.nome==='Moto'?'Moto':curto)+(svg?svg.outerHTML:' → ')+'Portão 7'}
 setText(el,'Coberto · 200 m do portão · Beira-Rio',v.det+' · Beira-Rio');
 const b=$$('.ux-kv2 b',el);if(b[2])b[2].textContent=v.placa;if(b[3])b[3].textContent=brl0(v.v)+' · Cartão';
 const cc=btnByText(el,'Como chegar');tap(cc,()=>sheet({t:'Como chegar no '+curto,s:v.det,body:row('car','Pela Av. Padre Cacique','Entrada pela cancela 2, mostra o QR','12 min')+row('pin','Vaga até 1 h depois do jogo','Depois disso, R$ 10 por hora')}));
});
ctl('D06',el=>{
 const s=D();el.addEventListener('ap:sel',e=>{if(e.target.classList.contains('ui-dl')){s.barEntrega=/senha/i.test(e.target.textContent)?'senha':'cadeira';save()}});
 if(s.barEntrega==='senha'){const o=$$('.opt.ui-dl',el);if(o[1])A.select(o[1])}
 $$('.lr,.ui-bar,[class*=ui-b]',el).forEach(r=>{const t=r.textContent;const m=t.match(/(Bar Norte \d|Quiosque Gigante)/);if(m&&!r.dataset.act){r.addEventListener('click',()=>{s.barNome=m[1];save()},true)}});
});
ctl('D07',el=>{
 const s=D(),nome=s.barNome||'Bar Norte 1';setText(el,'Bar Norte 1',nome,true);
 if(s.barEntrega==='senha')setText(el,'entrega na A-14','retira no balcão com senha');
 /* tocar no item também põe na sacola */
 $$('.ui-it,.ui-cb',el).forEach(r=>{tap(r,(x,e)=>{const add=r.querySelector('[data-bq="1"]');if(add)add.click()})});
 const lim=el.querySelector('.ui-lim');if(lim){const sob=Math.max(0,s.limitePedro-s.gastoPedro);setText(lim,'Sobram R$ 32 de R$ 50 nesta semana','Sobram '+brl0(sob)+' de '+brl0(s.limitePedro)+' nesta semana');lim.dataset.go='F04';lim.tabIndex=0}
 $$('.chip.ui-cat',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim(),h=$$('h3',el);const alvo=t==='Combos'?h[0]:h[1];if(alvo)alvo.scrollIntoView({behavior:A.calm()?'auto':'smooth',block:'start'})}));
});
ctl('D08',el=>{const b=D().bar;if(b)setText(el,'Bar Norte 1',b.bar||'Bar Norte 1',true);
 if(D().barEntrega==='senha'){setText(el,'Mostra pra quem entregar na A-14','Mostra no balcão pra retirar');setText(el,'Entregue na A-14','Pronto pra retirar')}});

/* ---------- loja ---------- */
const LIC={'Caneca':{p:59,ic:'mug'},'Boné':{p:129,ic:'cap'},'Bola':{p:199,ic:'ball'}};
ctl('L01',el=>{
 $$('.ds-lics>*',el).forEach(c=>{const n=Object.keys(LIC).find(k=>c.textContent.includes(k));if(!n)return;tap(c,()=>A.produto({Caneca:'caneca',Boné:'bone',Bola:'bola'}[n]))});
 /* vitrine de camisas: carrossel de verdade, com fade na borda */
 const hero=el.querySelector('.ds-hero'),scr=el.querySelector('.scr');
 if(hero){const peek=[...scr.children].find(x=>x!==hero&&x.querySelector('img[src*="camisa_away"]'));if(peek)peek.remove();
  const top=hero.style.top,h=hero.offsetHeight||368,w=hero.offsetWidth||286;
  const car=document.createElement('div');car.className='ap-vit';car.setAttribute('role','list');car.setAttribute('aria-label','Camisas');
  car.style.cssText=`position:absolute;left:0;right:0;top:${top};height:${h+10}px;display:flex;gap:12px;padding:0 20px 10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-left:20px;z-index:2`;
  scr.insertBefore(car,hero);
  const mk=(src,nome,preco,socio,bg,tag)=>{const c=hero.cloneNode(true);c.style.cssText=`position:relative;left:auto;top:auto;width:${w}px;height:${h}px;flex:none;scroll-snap-align:start;background:${bg};border-radius:30px;overflow:hidden`;
   const im=c.querySelector('img');if(im){im.src='img/'+src;im.alt=nome}const bs=c.querySelectorAll('.col b');if(bs[0])bs[0].textContent=nome;if(bs[1])bs[1].textContent=preco;const sp=c.querySelector('.col .pa');if(sp)sp.textContent='Sócio · '+socio;
   const tg=c.querySelector('.tag');if(tg){if(tag)tg.lastChild.textContent=tag;else tg.style.visibility='hidden'}c.setAttribute('role','listitem');return c};
  hero.style.cssText+=`;position:relative;left:auto;top:auto;flex:none;scroll-snap-align:start`;car.appendChild(hero);
  car.appendChild(mk('camisa_away.webp','Camisa II 2026','R$ 349','R$ 297','#FFE3D3','Nova'));
  car.appendChild(mk('camisa_home.webp','Camisa I Infantil','R$ 249','R$ 212','var(--est)',''));
  $$(':scope>*',car).forEach((c,k)=>{const pid=['cam1','cam2','inf'][k];delete c.dataset.go;tap(c,()=>A.produto(pid));
   const plus=$$('.rbtn',c).find(x=>x.dataset.ic!=='heart'&&!x.closest('.row'));if(plus){plus.setAttribute('aria-label','Escolher tamanho');tap(plus,()=>A.produto(pid))}
   const hrt=c.querySelector('[data-ic=heart]');if(hrt)A.favLoja(hrt,pid);c.dataset.pid=pid});
  requestAnimationFrame(()=>A.fadeH(car))}
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();const v=el.querySelector('.ap-vit');if(!v)return;
  const fav=t==='Favoritos';let n0=0;
  $$(':scope>*:not(.ap-favv)',v).forEach((x,k)=>{const n=x.textContent;const ok=fav?!!D().fav['p:'+x.dataset.pid]:t==='Infantil'?/Infantil/.test(n):t==='Todos'||t==='Camisas';x.style.display=ok?'':'none';if(ok)n0++});
  let vz=v.querySelector('.ap-favv');if(fav&&!n0){if(!vz){vz=document.createElement('div');vz.className='ap-favv';vz.innerHTML=`<span class="oic">${I('heart')}</span><b>Nada guardado ainda</b><span>Toca no coração de um produto pra guardar aqui.</span>`;v.appendChild(vz)}vz.style.display=''}else if(vz)vz.style.display='none';
  if(t==='Treino'||t==='Casa'||t==='Licenciados'){toast(t+': em breve na vitrine. Os licenciados tão logo abaixo.');$$(':scope>*',v).forEach(x=>x.style.display='')}v.scrollLeft=0}));
});
ctl('L02',el=>{const s=D(),P=(A.PRODUTOS||{})[s.produto]||{t:'Camisa I 2026',pers:true,tam:['P','M','G','GG','XG']};
 const lk=$$('.ds-lab .lnk',el)[0];if(lk)tap(lk,()=>P.pers?sheet({t:'Tabela de medidas',s:P.t+' · medidas em cm',body:`<div class="ap-kv" style="grid-template-columns:auto 1fr 1fr">${[['','Largura','Altura']].concat(P.tam.map((t,k)=>[t,String((P.t.includes('Infantil')?36:50)+k*3),String((P.t.includes('Infantil')?48:70)+k*2)])).map(r=>r.map((c,k)=>`<${k?'b':'span'} style="text-align:${k?'center':'left'}">${c}</${k?'b':'span'}>`).join('')).join('')}</div><p class="ap-p" style="font-size:13px;color:#575756">Entre dois tamanhos? Pega o maior: a camisa de jogo é justa.</p>`}):sheet({t:P.t,s:'Licenciado com selo do clube',body:`<p class="ap-p">${esc(P.info||'')}</p><div class="ap-kv"><span>Preço</span><b>${brl0(P.p)}</b><span>Sócio paga</span><b>${brl0(P.socio)}</b><span>Entrega</span><b>Grátis acima de R$ 199</b></div>`}))});
ctl('L04',el=>{const a=cont(el,'.rcard,.lr,.card,div','Rua das Flores');const r=a&&(a.closest('.rcard,.lr,.card')||a);if(r&&!r.dataset.go)tap(r,()=>sheet({t:'Endereço de entrega',body:kv([['Rua','Rua das Flores, 120'],['Cidade','Santa Rosa, RS'],['CEP','98780-000'],['Chega','Sexta, 12/12']]),acts:[{t:'Rastrear entrega',ic:'pin',fn:()=>toast('Teu pedido tá separado no estoque. Sai amanhã.')}]}));
 const h=btnByText(el,'Ajuda');if(h)h.dataset.go='A03'});
ctl('L05',el=>{
 const rows=()=>$$('.ux-or',el);
 el.addEventListener('ap:sel',e=>{const t=e.target.textContent.replace(/\d+/g,'').trim();rows().forEach(r=>{const bar=/Senha|Bar/.test(r.textContent);r.style.display=t==='Tudo'||(t==='Bar'?bar:!bar)?'':'none'})});
 rows().forEach(r=>{if(r.dataset.go)return;const bar=/Senha/.test(r.textContent);r.dataset.go=bar?'D08':'L04';r.tabIndex=0});
});
})();
