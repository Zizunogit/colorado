/* ===== Inter+ · fluxos que funcionam (dados simulados) =====
   Cada bloco liga uma tela aos dados salvos no aparelho (AP.st) e às integrações simuladas (AP.API). */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,btnByText,busy,brl,brl0,num,esc,$,$$,toast,push,nav,API,save,mov,ganhar,hhmm,ddmm}=A;
const st=()=>A.st,I=(n,c='')=>FC.H.i(n,c);
const ROW=(ic,t,s,r='',chev=true)=>`<div class="lr"><span class="oic sm">${I(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${esc(t)}</b>${s?`<span class="pa">${esc(s)}</span>`:''}</div>${r?`<b class="ln" style="font-size:14px;color:var(--rowc,#992132)">${esc(r)}</b>`:''}${chev?`<span class="chv">${I('chev','s')}</span>`:''}</div>`;
const sinal=v=>(v>0?'+ ':'− ')+brl(Math.abs(v));
const fval=(id,l)=>(st().form[id+'|'+l]||'').trim();
const abertas=()=>st().contas.filter(c=>c.k==='men');

/* ---------- entrada ---------- */
/* Entrar (E02) abre sempre a conta de exemplo do Edu; quem vinha de uma conta nova volta pro exemplo */
ctl('E02',el=>{
 const entrar=b=>busy(b,API.entrar()).then(()=>{if(st().novo){const n=A.SEED();n.adversario=st().adversario||'cor';A.conta(n)}
  st().logged=true;save();nav('I01',{root:true})});
 on(btnByText(el,'Entrar'),entrar);on(btnByText(el,'Google'),entrar);on(btnByText(el,'Apple'),entrar);
});
/* gênero numa lista (Rodada 11 · d7): a mesma peça no cadastro e em Meus dados */
const genSel=(el,fn,g0)=>{const sel=el.querySelector('.ap-gsel select');if(!sel)return null;const g=g0!==undefined?g0:st().user.genero;if(g&&[...sel.options].some(o=>o.value===g))sel.value=g;
 sel.addEventListener('change',()=>fn(sel.value));sel.addEventListener('click',e=>e.stopPropagation());return sel};
A.genSel=genSel;
/* cadastro: o que a pessoa digita fica em st.cad (e nos campos) até o "Criar conta" (E04), que abre a conta nova */
const cad=()=>(st().cad??={});
ctl('E03',el=>{
 /* gênero: obrigatório (dá pra escolher "Não informar"); a cidade saiu do cadastro (Rodada 11) */
 const s=st(),sel=genSel(el,v=>{cad().genero=v;save()},cad().genero||'');
 on(btnByText(el,'Continuar'),()=>{if(!cad().genero){toast('Escolhe uma opção de gênero. Pode ser “Não informar”.');if(sel){sel.scrollIntoView({behavior:'smooth',block:'center'});sel.focus({preventScroll:true})}return}
  cad().nome=fval('E03','Nome completo').replace(/\s+/g,' ');save();nav('E07')})});
ctl('E07',el=>{const pw=$$('input[type=password]',el),rs=el.querySelector('.pw-rules');
 const up=()=>{const a=pw[0].value,b=pw[1].value;const set=(k,v)=>{const x=rs.querySelector(`[data-r=${k}]`);x.classList.toggle('ok',v)};set('len',a.length>=8);set('num',/\d/.test(a));set('eq',!!a&&a===b)};
 pw.forEach(p=>p.addEventListener('input',up));up();
 on(btnByText(el,'Continuar'),()=>{const e=fval('E07','E-mail');cad().email=e&&e.includes('@')?e:'';save();nav('E04')})});
ctl('E04',el=>on(btnByText(el,'Criar conta'),b=>busy(b,API.entrar()).then(()=>{
 const s=st(),c=s.cad||{};A.contaNova({nome:c.nome||fval('E03','Nome completo'),email:c.email||fval('E07','E-mail'),genero:c.genero||'',cel:fval('E07','Celular'),nasc:fval('E03','Nascimento'),form:s.form,tog:s.tog,adversario:s.adversario});
 nav('E05')})));
ctl('E06',el=>on(btnByText(el,'Confirmar'),b=>{const c=el.querySelector('.code');if(c&&c.getValue&&c.getValue().length<6){toast('Digita os 6 números do código.');return}busy(b,A.wait(700)).then(()=>nav('E08'))}));

/* ---------- início e pontos ---------- */
const PTS=el=>{const p=st().pts;setText(el,'1.250 pontos',num(p)+' pontos');setText(el,'Faltam 50 pra bola do jogo',p>=1300?'Já dá pra trocar a bola do jogo':'Faltam '+num(1300-p)+' pra bola do jogo')};
ctl('I01,I02,I06',PTS);
ctl('P01',el=>{const tb=el.querySelector('.tb');if(tb&&/\d/.test(tb.textContent))tb.textContent=num(st().pts)});
ctl('P03,P02,P12',el=>$$('.tag',el).forEach(t=>setText(t,'1.300 pts',num(st().pts)+' pts',true)));  /* só o saldo (a pílula); o preço do prêmio fica */
ctl('P04',el=>{const b=btnByText(el,'Trocar 1.300 pontos');setText(el,'0 pts',num(Math.max(0,st().pts-1300))+' pts');
 on(b,b=>{if(st().pts<1300){toast('Faltam '+num(1300-st().pts)+' pontos pra essa troca.');return}busy(b,A.wait(1000)).then(()=>{st().pts-=1300;save();push('Troca feita!','A bola autografada te espera na loja do Beira-Rio.');nav('P03',{replace:true})})})});
ctl('D02',el=>{if(!st().checkin){st().checkin=Date.now();ganhar(50,'Check-in no Beira-Rio')}});

/* ---------- carteira ---------- */
ctl('C01',el=>{
 const s=st(),tb=el.querySelector('.tb');if(tb)tb.textContent=brl(s.saldo);
 const col=el.querySelector('.sheet .col');if(!col)return;
 const h3=$$('h3',col),tag=col.querySelector('.tag');
 $$('.lr',col).forEach(r=>r.remove());
 if(tag)tag.lastChild.textContent=s.contas.length?s.contas.length+(s.contas.length>1?' contas':' conta'):'Tudo pago';
 const cs=s.contas.length?s.contas.map(c=>ROW(c.ic,c.t,c.s,brl(c.v))).join(''):`<p class="pa" style="margin:6px 2px 2px">Nenhuma conta em aberto. Tudo em dia!</p>`;
 h3[0].closest('.row').insertAdjacentHTML('afterend',cs);
 h3[1].insertAdjacentHTML('afterend',s.movs.map(m=>ROW(m.ic,m.t,m.s,sinal(m.v),false)).join(''));
 $$('.lr',col).slice(0,s.contas.length).forEach(r=>{r.dataset.go='C03';r.tabIndex=0;r.setAttribute('role','link')});
});
/* Pix (adicionar saldo ou pagar contas) */
let pixTimer=null;
ctl('C02',el=>{
 const s=st(),pf=s.pixFor,price=el.querySelector('.price'),chips=$$('.chip',el);
 let valor=pf?pf.total:50;
 if(pf){setText(el,'Adicionar','Pagar');setText(el,'saldo','com Pix');chips.forEach(c=>c.style.visibility='hidden');setText(el,'Caiu o Pix, o saldo aparece na hora','Caiu o Pix, a conta aparece como paga')}
 const pr=()=>{price.textContent=brl(valor)};pr();
 el.addEventListener('ap:sel',e=>{const c=e.target;if(!c.classList.contains('chip'))return;const t=c.textContent.trim();
  if(t==='Outro'){const v=prompt('Quanto tu quer adicionar? (R$)','30');const n=parseFloat(String(v||'').replace(',','.'));if(n>0&&n<=5000){valor=+n.toFixed(2);pr()}else if(v!==null)toast('Valor de R$ 1 a R$ 5.000.');return}
  valor=+t.replace(/\D/g,'');pr()});
 /* relógio do código */
 const clk=$$('b.ln',el).find(b=>/^\d+:\d\d$/.test(b.textContent.trim()));let sec=9*60+42;
 clearInterval(pixTimer);pixTimer=setInterval(()=>{if(!document.contains(clk)){clearInterval(pixTimer);return}sec=Math.max(0,sec-1);clk.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')},1000);
 on(btnByText(el,'Copiar código Pix'),b=>{
  const code='00020126580014br.gov.bcb.pix0136interplus-simulado-'+Date.now()+'5204000053039865802BR5913SC INTERNACIONAL6012PORTO ALEGRE';
  try{navigator.clipboard&&navigator.clipboard.writeText(code)}catch(e){}
  b.querySelector('span:last-of-type').textContent='Código copiado · esperando o Pix';b.classList.add('busy');
  toast('Código copiado. Nesta versão, o Pix cai sozinho em uns segundos.');
  const v=valor,ids=pf?pf.ids:null;
  API.pixRecebido(v).then(()=>{
   if(ids){s.contas=s.contas.filter(c=>!ids.includes(c.id));mov('pix','Contas pagas',ids.length+(ids.length>1?' contas':' conta')+' · Pix · hoje',0);s.movs[0].v=-v;s.pixFor=null;save();push('Pix recebido','Pagamento de '+brl(v)+' confirmado.','C01')}
   else{s.saldo=+(s.saldo+v).toFixed(2);mov('pix','Saldo adicionado','Pix · hoje',v);save();push('Pix recebido','+ '+brl(v)+' na tua carteira.','C01')}
   if(A.cur==='C02')nav(ids&&A.st.voltarPara?A.st.voltarPara:'C01',{replace:true});
  })});
});
/* pagar contas em lote */
ctl('C03',el=>{
 const s=st(),col=el.querySelector('.sheet .col');if(!col)return;
 const opts=$$('.opt',col).filter(o=>o.querySelector('.chk'));
 const box=opts[0]?opts[0].parentElement:col;opts.forEach(o=>o.remove());
 const h=col.querySelector('h3');
 h.insertAdjacentHTML('afterend',s.contas.length?s.contas.map(c=>`<div class="opt on" data-id="${c.id}" role="checkbox" aria-checked="true" tabindex="0"><span class="oic">${I(c.ic)}</span><div class="col grow"><b class="ln" style="font-size:14px">${esc(c.t)}</b><span class="pa">${esc(c.s)} · ${brl(c.v)}</span></div><span class="chk on">${I('check','s')}</span></div>`).join(''):`<p class="pa">Nenhuma conta em aberto.</p>`);
 const tot=col.querySelector('.price'),cnt=tot&&tot.previousElementSibling,btn=btnByText(el,'Pagar tudo');
 const sel=()=>$$('.opt[data-id].on',col).map(o=>o.dataset.id);
 const up=()=>{const ids=sel(),v=s.contas.filter(c=>ids.includes(c.id)).reduce((a,c)=>a+c.v,0);if(tot)tot.textContent=brl(v);if(cnt)cnt.textContent=ids.length+(ids.length===1?' conta':' contas');btn&&btn.classList.toggle('ap-dis',!ids.length);return {ids,v}};
 el.addEventListener('ap:sel',up);up();
 on(btn,b=>{const {ids,v}=up();if(!ids.length)return;const pix=$$('.opt',col).find(o=>/Pix/.test(o.textContent)&&o.classList.contains('on')&&!o.dataset.id);
  if(pix){s.pixFor={ids,total:+v.toFixed(2)};s.voltarPara='C01';save();nav('C02');return}
  busy(b,API.pagar(v,'cartao')).then(()=>{s.contas=s.contas.filter(c=>!ids.includes(c.id));mov('card','Contas pagas',ids.length+(ids.length>1?' contas':' conta')+' · cartão · hoje',-v);save();push('Pagamento aprovado',brl(v)+' no cartão •••• 4321.');nav('C01',{replace:true})})});
});

/* ---------- sócio ---------- */
ctl('S01',el=>{const ab=abertas(),t=ab.reduce((a,c)=>a+c.v,0);const ban=el.querySelector('.ui-ban');if(!ban)return;
 if(ab.length){setText(ban,'2 mensalidades em aberto · R$ 159,80',(ab.length>1?ab.length+' mensalidades em aberto':'1 mensalidade em aberto')+' · '+brl(t));ban.dataset.go='S05'}
 else{ban.innerHTML=`<span class="okc" style="width:40px;height:40px">${I('check')}</span><div class="col grow"><b class="ln">Mensalidade em dia</b><span class="pa">Próxima: 05/01 · débito no cartão</span></div>`;delete ban.dataset.go}});
ctl('S05',el=>{
 if(el.querySelector('.nv-vz'))return;  /* conta nova sem mensalidade: estado vazio (novo.js) */
 const s=st(),ab=abertas(),tl=el.querySelector('.tl'),tb=el.querySelector('.tb'),col=el.querySelector('.sheet .col');
 const opts=$$('.opt',col).filter(o=>o.querySelector('.chk'));
 opts.forEach((o,k)=>{const c=ab[k];if(!c){o.remove();return}o.dataset.id=c.id});
 if(!ab.length)col.querySelector('h3').insertAdjacentHTML('afterend','<p class="pa">Tudo em dia. Nenhuma mensalidade em aberto.</p>');
 const btn=$$('.btn',col).pop();
 const up=()=>{const ids=$$('.opt[data-id].on',col).map(o=>o.dataset.id),v=ab.filter(c=>ids.includes(c.id)).reduce((a,c)=>a+c.v,0),pix=$$('.opt',col).some(o=>!o.dataset.id&&o.classList.contains('on')&&/Pix/.test(o.textContent));
  if(tl)tl.textContent=ab.length?ab.length+' em aberto':'Em dia';if(tb)tb.textContent=brl(ab.reduce((a,c)=>a+c.v,0));
  if(btn){btn.querySelector('span:last-of-type').textContent=ids.length?'Pagar '+brl(v)+(pix?' com Pix':' no cartão'):'Escolhe o que pagar';btn.classList.toggle('ap-dis',!ids.length)}return {ids,v,pix}};
 el.addEventListener('ap:sel',up);up();
 on(btn,b=>{const {ids,v,pix}=up();if(!ids.length)return;
  if(pix){s.pixFor={ids,total:+v.toFixed(2)};s.voltarPara='S01';save();nav('C02');return}
  busy(b,API.pagar(v,'cartao')).then(()=>{s.contas=s.contas.filter(c=>!ids.includes(c.id));mov('card','Mensalidades',ids.length+' · cartão · hoje',-v);save();push('Mensalidade paga','Tá tudo em dia. Valeu, '+A.gen('colorado','colorada','torcedor')+'!');nav('S01',{replace:true})})});
});

/* ---------- ingresso: setor, quem vai e pagamento ---------- */
const SETOR={'Inf. Norte':60,'Sup. Sul':40,'Cadeira':120};
function compra(el){
 const sec=el.querySelector('.ds-sec.on b'),setor=sec?sec.textContent.trim():'Inf. Norte',p=SETOR[setor]||60;
 const fam=$$('.opt.ds-fam',el),quem=[];
 fam.forEach((o,k)=>{const on=o.classList.contains('on'),pp=o.querySelector('.ds-pp'),meia=o.dataset.meia!==undefined?o.dataset.meia==='1':k>0;  /* a esposa paga inteira: a meia vem de cada pessoa, não da posição */const v=meia?p/2:p;if(pp)pp.textContent=on?brl0(v):'';if(on)quem.push({n:o.querySelector('b').textContent.trim(),meia,v})});
 $$('.ds-sec',el).forEach(x=>{const n=x.querySelector('b').textContent.trim();const sp=x.querySelector('span');if(sp&&SETOR[n])sp.textContent=brl0(SETOR[n])});
 const total=quem.reduce((a,q)=>a+q.v,0),meias=quem.filter(q=>q.meia).length;
 return {setor,quem,total,meias,n:quem.length};
}
const resumo=c=>c.n+(c.n===1?' ingresso':' ingressos')+(c.meias?' · '+c.meias+(c.meias===1?' meia':' meias'):'');
function aplicaCompra(el,c){
 const bar=el.querySelector('.ds-bar');if(!bar)return;
 bar.querySelector('.pa').textContent=resumo(c);bar.querySelector('.price').textContent=brl0(c.total);const bv=bar.querySelector('.ds-bv');if(bv)bv.textContent=brl0(c.total);
 const b=bar.querySelector('.btn');if(b)b.classList.toggle('ap-dis',!c.n);
}
ctl('J03',el=>{
 const s=st();
 if(s.compra){$$('.ds-sec',el).forEach(x=>{const on=x.querySelector('b').textContent.trim()===s.compra.setor;x.classList.toggle('on',on)});
  $$('.opt.ds-fam',el).forEach(o=>{const n=o.querySelector('b').textContent.trim(),on=s.compra.quem.some(q=>q.n===n);o.classList.toggle('on',on);const k=o.querySelector('.chk');k.classList.toggle('on',on);k.innerHTML=on?I('check','s'):''})}
 const up=()=>{const c=compra(el);aplicaCompra(el,c);s.compra=c;save();return c};
 el.addEventListener('ap:sel',up);up();
 on(btnByText(el,'Adicionar convidado'),()=>toast(st().novo?'Cadastra tua família em Mais › Família pra comprar junto.':'Nesta versão, quem vai contigo é a família já cadastrada.'));
 const pay=el.querySelector('.ds-bar .btn');if(pay){pay.dataset.go='J13';pay.addEventListener('click',e=>{if(!s.compra||!s.compra.n){e.stopPropagation();toast('Marca pelo menos uma pessoa.')}},true)}
});
/* ---------- J13 · Escolher os lugares (Rodada 12 · d1 A + ajuste: sempre à vista de quem é a vez) ---------- */
const lugTxt=c=>{const L=c&&c.lugares;if(!L||!c.quem)return '';const v=c.quem.map(q=>L[q.n]).filter(Boolean);return v.length<2?v.join(''):v.slice(0,-1).join(', ')+' e '+v[v.length-1]};
A.lugTxt=lugTxt;
let lugTimer=0;
ctl('J13',el=>{
 const s=st(),U=window.HFH.UX12,Q=U.QUEM(),scr=el.querySelector('.scr');if(!scr)return;
 if(!s.compra||!s.compra.quem||!s.compra.quem.length){const tot=Q.reduce((a,q)=>a+q.v,0);s.compra={setor:'Inf. Norte',quem:Q.map(q=>({n:q.n,meia:q.meia,v:q.v})),total:tot,meias:Q.filter(q=>q.meia).length,n:Q.length}}
 const c=s.compra,sid=x=>x.querySelector('.ux12-sid');
 const rows=$$('.ux12-p',scr),vez=scr.querySelector('.ux12-vez'),hint=scr.querySelector('.ux12-hint');
 const lugares=()=>{const L={};rows.forEach(r=>{L[Q[+r.dataset.p].n]=sid(r).textContent.trim()});return L};
 const guarda=()=>{c.lugares=lugares();save()};guarda();
 let k=0;
 /* o trecho do mapa abre no meio dos lugares escolhidos */
 const pan=scr.querySelector('.ux12-pan');
 const centra=()=>{if(!pan)return;const me=$$('.ux12-st.me',pan);if(!me.length)return;const a=Math.min(...me.map(x=>x.offsetLeft)),b=Math.max(...me.map(x=>x.offsetLeft+x.offsetWidth));
  const all=$$('.ux12-r:last-child .ux12-st',pan),want=(a+b)/2-pan.clientWidth/2;const first=all.reduce((m,x)=>Math.abs(x.offsetLeft-want)<Math.abs(m.offsetLeft-want)?x:m,all[0]);pan.scrollLeft=Math.max(0,first.offsetLeft)};
 centra();requestAnimationFrame(centra);
 /* a vez: o cartão do alto, a linha rosa e o anel na cadeira */
 const pintaVez=()=>{const q=Q[k],id=sid(rows[k]).textContent.trim();
  rows.forEach((r,j)=>{r.classList.toggle('on',j===k);r.setAttribute('aria-checked',j===k);r.querySelector('.ux12-ps').textContent=j===k?'Escolhendo agora':Q[j].s});
  $$('.ux12-st.act',scr).forEach(x=>x.classList.remove('act'));const st0=scr.querySelector(`.ux12-st[data-s="${id}"]`);if(st0)st0.classList.add('act');
  if(vez){const av=vez.querySelector('.ux12-vav');if(av)av.innerHTML=U.AV(q,40);vez.querySelector('.ux12-vn').innerHTML=U.DE(q,k);vez.querySelector('.ux12-vs').textContent=id;
   if(!A.calm())vez.animate([{opacity:.55},{opacity:1}],{duration:200,easing:'ease-out'})}};
 const pinta=(seat,q,on)=>{seat.className='ux12-st '+(q?'me':'fr')+(on?' act':'');const id=seat.dataset.s;seat.querySelector('i').textContent=q?q.k:'';seat.setAttribute('aria-label',id+(q?', '+q.n+' senta aqui':', livre'))};
 const move=(id)=>{const box=rows[k],tag=sid(box),old=tag.textContent.trim();if(old===id){toast((k?Q[k].n+' já tá':'Tu já tá')+' na '+id+'.');return}
  const other=rows.find(x=>x!==box&&sid(x).textContent.trim()===id);
  const so=scr.querySelector(`.ux12-st[data-s="${old}"]`),sn=scr.querySelector(`.ux12-st[data-s="${id}"]`);
  if(other){sid(other).textContent=old;if(so)pinta(so,Q[+other.dataset.p])}else if(so)pinta(so,null);
  tag.textContent=id;if(sn){pinta(sn,Q[k],true);if(!A.calm())sn.querySelector('i').animate([{transform:'scale(.6)',opacity:.3},{transform:'scale(1)',opacity:1}],{duration:200,easing:'ease-out'})}
  guarda();pintaVez();
  toast(other?`${k?Q[k].n:'Tu'} e ${Q[+other.dataset.p].n} trocaram de lugar.`:k?`${Q[k].n} vai na ${id}.`:`Tu vai na ${id}.`)};
 /* toca na pessoa: passa a vez */
 el.addEventListener('ap:sel',e=>{const o=e.target.closest('.ux12-p');if(!o)return;k=+o.dataset.p;pintaVez();
  const s0=scr.querySelector(`.ux12-st[data-s="${sid(o).textContent.trim()}"]`);if(s0&&pan){const r=s0.offsetLeft;if(r<pan.scrollLeft||r+44>pan.scrollLeft+pan.clientWidth)pan.scrollTo({left:Math.max(0,r-pan.clientWidth/2+22),behavior:A.calm()?'auto':'smooth'})}});
 /* toca na cadeira */
 scr.addEventListener('click',e=>{const x=e.target.closest('.ux12-st[data-s]');if(!x||!scr.contains(x))return;e.stopPropagation();
  if(x.classList.contains('oc')){toast('Essa cadeira já tem dono.');return}
  if(x.classList.contains('wc')||x.classList.contains('cp')){toast('Lugar acessível: fica pra quem vai de cadeira de rodas e pro acompanhante.');return}
  move(x.dataset.s)});
 pintaVez();
 /* guardados por 10 min: o contador começa quando a tela abre e segue se a pessoa volta do pagamento */
 const tm=scr.querySelector('.ux12-tm'),box=scr.querySelector('.ux12-tmr');
 if(!c.ate||c.ate<Date.now())c.ate=Date.now()+600000;save();
 const tick=()=>{if(!document.contains(tm)){clearInterval(lugTimer);return}const r=Math.max(0,Math.round((c.ate-Date.now())/1000));tm.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');
  if(box)box.setAttribute('aria-label','Lugares guardados por '+Math.floor(r/60)+' minutos e '+(r%60)+' segundos');
  if(!r){clearInterval(lugTimer);c.lugares=null;c.ate=0;save();toast('O tempo acabou e os lugares foram soltos. Separamos de novo pra ti.');nav('J13',{replace:true})}};
 clearInterval(lugTimer);tick();lugTimer=setInterval(tick,1000);
 /* Continuar leva pro pagamento com os lugares */
 const b=el.querySelector('.ux12-bar .btn');if(b){b.dataset.go='J05';b.addEventListener('click',()=>{guarda()},true)}
});
ctl('J05',el=>{
 const s=st(),c=s.compra||{setor:'Inf. Norte',n:3,meias:2,total:120,quem:[]};
 const bg=el.querySelector('.ds-bar');if(bg){aplicaCompra(el,c)}
 const win=el.querySelector('.ds-win2');if(!win)return;
 /* a linha embaixo do título: setor e os lugares escolhidos na J13 */
 const sub=win.querySelector('.row.sp .col .pa');if(sub)sub.textContent='Inter x Minuano · '+c.setor+' · '+(lugTxt(c)||c.n+(c.n===1?' ingresso':' ingressos'));
 setText(win,'R$ 42,00 disponível',brl(s.saldo)+' disponível');
 const pr=win.querySelector('.price');if(pr)pr.textContent=brl0(c.total);
 const btn=$$('.btn',win).pop();btn.querySelector('span:last-of-type').textContent='Pagar '+brl0(c.total);
 on(btn,b=>{
  const o=$$('.opt.on',win)[0],meio=!o?'cartao':/Saldo/.test(o.textContent)?'saldo':/Pix/.test(o.textContent)?'pix':'cartao';
  if(!o){toast('Escolhe como tu quer pagar.');return}
  busy(b,(meio==='pix'?A.wait(1200).then(()=>toast('Pix pago (simulado).')):Promise.resolve()).then(()=>API.pagar(c.total,meio))).then(r=>{
   if(!r.ok){toast(r.msg);return}
   s.ingressos=(s.ingressos||0)+c.n;if(meio==='saldo')mov('ticket','Ingressos Inter x Minuano',c.n+(c.n>1?' ingressos':' ingresso')+' · hoje',-c.total);
   /* Rodada 12: a cadeira de cada um vai pros ingressos */
   if(c.lugares){s.lugares=Object.assign({},s.lugares,c.lugares);if(c.quem&&c.quem[0])s.lugarTitular=c.lugares[c.quem[0].n]}
   s.ultimaCompra={...c,at:Date.now(),meio};s.compra=null;save();ganhar(10*c.n,'Compra de ingresso');nav('J06',{replace:true})})});
});
/* Rodada 12: os ingressos mostram a cadeira escolhida na J13 (aqui a do titular; J07 e J08 mostram a de cada um) */
ctl('J06,I06,I02,O02,X03',el=>{const c=st().lugarTitular;if(c&&c!=='A-14')setText(el,'A-14',c,true)});
ctl('J06',el=>{const u=st().ultimaCompra,n=st().ingressos??3;if(u){setText(el,'3 ingressos na tua carteira',u.n+(u.n>1?' ingressos':' ingresso')+' na tua carteira');setText(el,'Inf. Norte',u.setor,true)}setText(el,'1 de 3','1 de '+n,true)});
ctl('J07,I06,J08,X03',el=>{const n=Math.max(1,st().ingressos??3);setText(el,'1 de 3','1 de '+n,true);const d=el.querySelector('[aria-label="Ingresso 1 de 3"]');if(d){d.setAttribute('aria-label','Ingresso 1 de '+n);d.innerHTML=Array.from({length:Math.min(n,8)},(_,k)=>`<i class="dot ${k?'':'on'} w"></i>`).join('')}});

/* ---------- loja ---------- */
const PROD={'Camisa I 2026':{img:'costas_edu.webp',p:389},'Camisa II 2026':{img:'camisa_away.webp',p:349},'Camisa I Infantil':{img:'camisa_home.webp',p:249}};
const itens=()=>st().cart.reduce((a,c)=>a+c.q,0);
const subtotal=()=>st().cart.reduce((a,c)=>a+c.p*c.q,0);
const totalLoja=()=>{const s=subtotal();return st().cupom?+(s*.9).toFixed(2):s};
ctl('L01,L02,L03',el=>{const b=el.querySelector('.rbtn[data-ic=bag]');if(b){b.dataset.go='L03';b.tabIndex=0;b.setAttribute('aria-label','Sacola · '+itens()+' itens');if(itens()&&!b.querySelector('.ap-n')){b.style.position='relative';b.insertAdjacentHTML('beforeend',`<em class="ap-n" style="position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#fff;color:#E30513;font:800 11px/20px Montserrat;text-align:center;font-style:normal;box-shadow:0 0 0 2px #E30513">${itens()}</em>`)}}});
/* catálogo da loja: todo produto abre a mesma página detalhada (L02), com tamanho e detalhes */
const PRODUTOS={
 cam1:{t:'Camisa I 2026',img:'costas_edu.webp',card:'camisa_home.webp',p:349,socio:297,tam:['P','M','G','GG','XG'],on:'G',pers:true,info:'Camisa de jogo · tecido leve que seca rápido'},
 cam2:{t:'Camisa II 2026',img:'camisa_away.webp',card:'camisa_away.webp',p:349,socio:297,tam:['P','M','G','GG','XG'],on:'M',pers:true,info:'Camisa de jogo · branca, pra jogos fora'},
 inf:{t:'Camisa I Infantil',img:'camisa_home.webp',card:'camisa_home.webp',p:249,socio:212,tam:['4','6','8','10','12','14'],on:'10',pers:true,info:'Tamanhos de 4 a 14 anos'},
 caneca:{t:'Caneca oficial',ic:'gift',p:59,socio:50,tam:['350 ml','500 ml'],on:'350 ml',pers:false,info:'Porcelana · vai no micro-ondas',lbl:'Capacidade'},
 bone:{t:'Boné oficial',ic:'star',p:129,socio:110,tam:['Único'],on:'Único',pers:false,info:'Aba curva · regulagem atrás',lbl:'Tamanho'},
 bola:{t:'Bola oficial',ic:'ball',p:199,socio:169,tam:['Nº 5','Nº 4'],on:'Nº 5',pers:false,info:'Bola de campo · costurada',lbl:'Tamanho'}
};
A.PRODUTOS=PRODUTOS;
A.produto=id=>{st().produto=id;save();nav('L02')};
ctl('L02',el=>{
 const s=st(),pid=PRODUTOS[s.produto]?s.produto:'cam1',P=PRODUTOS[pid],nk='L02|Nome · até 12 letras',ok='L02|Número';
 /* nome e número são opcionais: começam vazios, e o preço é o mesmo da vitrine até a pessoa escrever */
 if(!s.persLimpo){s.form[nk]='';s.form[ok]='';s.persLimpo=1}
 /* foto ou ícone do produto */
 const st_=el.querySelector('.ds5-studio');const im=st_&&st_.querySelector('img');
 if(im){if(P.img){im.src='img/'+P.img;im.alt=P.t;if(pid!=='cam1'){im.style.transform='none';im.style.width='200px'}}
  else{const box=im.parentElement;box.innerHTML=`<span style="display:grid;place-items:center;width:224px;height:250px;color:#992132">${FC.H.i(P.ic).replace('class="i ','class="i " style="width:140px;height:140px" ')}</span>`}}
 const tag=$$('.tag',el).find(t=>/Prévia/.test(t.textContent));if(tag&&!P.pers)tag.style.visibility='hidden';
 /* textos e preço */
 const sh=el.querySelector('.sheet');const tl=sh&&sh.querySelector('b.ln');if(tl)tl.textContent=P.t;
 const so=sh&&sh.querySelector('.ds-socio');if(so)so.lastChild.textContent='Sócio paga '+brl0(P.socio);
 const sk=sh&&sh.querySelector('s');if(sk)sk.style.display='none';
 /* tamanhos do produto */
 const sz=$$('.size',el);const row=sz[0]&&sz[0].parentElement;
 if(row){row.innerHTML=P.tam.map(t=>`<span class="size ${t===P.on?'on':''}" role="radio" tabindex="0" aria-checked="${t===P.on}" style="${t.length>3?'width:auto;padding:0 16px;border-radius:999px':''}">${t}</span>`).join('');if(P.tam.length<5)row.style.justifyContent='flex-start',row.style.gap='10px'}
 const lab=$$('.ds-lab',el);if(lab[0]&&P.lbl){const b=lab[0].querySelector('b');if(b)b.textContent=P.lbl}
 if(lab[0]&&!P.pers){const lk=lab[0].querySelector('.lnk');if(lk)lk.textContent='Detalhes'}
 /* nome e número só nas camisas */
 if(!P.pers){if(lab[1])lab[1].style.display='none';const fr=el.querySelector('.ds-fon');if(fr&&fr.parentElement)fr.parentElement.style.display='none'}
 if(!P.pers&&sh){const c=sh.querySelector('.col');if(c&&!c.querySelector('.ap-info'))(lab[0]||c).insertAdjacentHTML('beforebegin',`<p class="pa ap-info" style="margin:10px 0 0">${P.info}</p>`)}
 $$('input.ap-in',el).forEach(i=>{const k=i.getAttribute('aria-label');if(/Nome/.test(k)){i.value=s.form[nk]||'';i.placeholder='Ex.: '+s.user.nome.split(' ')[0].toUpperCase().slice(0,12)}if(/Número/.test(k)){i.value=s.form[ok]||'';i.placeholder='Ex.: 10'}
  i.addEventListener('input',()=>{if(/Nome/.test(k)){i.value=i.value.toUpperCase().replace(/[^A-ZÀ-Ú ]/g,'');s.form[nk]=i.value}else{i.value=i.value.replace(/\D/g,'').slice(0,2);s.form[ok]=i.value}save();up()})});
 const btn=$$('.btn',el).pop(),price=sh&&sh.querySelector('.price');
 const extra=()=>P.pers&&(s.form[nk]||s.form[ok])?40:0;
 const up=()=>{const v=P.p+extra();if(price)price.textContent=brl0(v);btn.querySelector('span:last-of-type').textContent='Pôr na sacola · '+brl0(v);
  const nl=lab[1]&&lab[1].querySelector('b.ln:last-child');if(nl&&P.pers)nl.textContent=extra()?'+ R$ 40':'Opcional · + R$ 40';return v};up();
 on(btn,b=>{const tam=((el.querySelector('.size.on')||{}).textContent||P.on).trim(),nm=P.pers?s.form[nk]:'',nr=P.pers?s.form[ok]:'',v=up();
  const pers=P.pers&&(nm||nr);
  s.cart.push({id:'c'+Date.now(),img:pid==='cam1'&&pers?'costas_edu.webp':(P.card||'camisa_home.webp'),t:P.t,sub:(pers?(nm+' '+nr).trim()+' · ':'')+(P.pers?'Tamanho '+tam:tam),p:v,q:1});save();
  push('Na sacola',P.t+' · '+tam);nav('L03')});
});
ctl('L03',el=>{
 const s=st(),cl=el.querySelector('.ux-cl');if(!cl)return;
 const draw=()=>{
  cl.innerHTML=s.cart.length?s.cart.map(c=>`<div class="ux-ci" data-id="${c.id}"><span class="ux-th"><img src="img/${c.img}" alt=""></span><div class="col grow" style="min-width:0;gap:1px"><b class="ln">${esc(c.t)}</b><span class="pa">${esc(c.sub)}</span><b class="price">${brl0(c.p*c.q)}</b></div><div class="ux-qty" role="group" aria-label="Quantidade de ${esc(c.t)}"><span role="button" tabindex="0" data-q="-1" aria-label="${c.q>1?'Tirar um':'Tirar da sacola'}">${I(c.q>1?'min':'x','s')}</span><b>${c.q}</b><span role="button" tabindex="0" data-q="1" aria-label="Mais um">${I('plus','s')}</span></div></div>`).join('')
   :`<div class="ux-ci" style="justify-content:center;flex-direction:column;gap:8px;padding:22px"><b class="ln">Tua sacola tá vazia</b><span class="pa">Escolhe uma camisa na loja.</span></div>`;
  const n=itens(),sub=el.querySelector('.ds-h,.col>span');
  setTextAll(el,/\d+ produtos? · frete grátis/,(n===1?'1 produto':n+' produtos')+' · frete grátis');
  const bar=el.querySelector('.ux-bar');if(bar){bar.querySelector('.pa').textContent=(n===1?'1 produto':n+' produtos')+(s.cupom?' · cupom 10%':'');bar.querySelector('.price').textContent=brl0(totalLoja());const b=bar.querySelector('.btn');b.querySelector('span:last-of-type').textContent='Ir pro pagamento · '+brl0(totalLoja());b.classList.toggle('ap-dis',!n)}
 };
 cl.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(!q)return;e.stopPropagation();const id=q.closest('.ux-ci').dataset.id,it=s.cart.find(c=>c.id===id);if(!it)return;it.q+=+q.dataset.q;if(it.q<=0)s.cart=s.cart.filter(c=>c!==it);if(it.q>9)it.q=9;save();draw()});
 cl.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.q){e.preventDefault();e.target.click()}});
 draw();
 requestAnimationFrame(()=>{const sh=el.querySelector('.scr>.sheet');if(sh){cl.style.maxHeight=Math.max(120,sh.offsetTop-cl.offsetTop-12)+'px';cl.style.overflowY='auto';cl.style.overscrollBehavior='contain'}});
 const cup=$$('input.ap-in',el)[0];if(cup){cup.value=s.cupom||'';cup.style.textTransform='uppercase'}
 on(btnByText(el,'Aplicar'),()=>{const v=(cup&&cup.value||'').trim().toUpperCase();if(!v){toast('Digita o código do cupom.');return}if(v==='COLORADO10'){s.cupom=v;save();toast('Cupom aplicado: 10% de desconto.');draw()}else toast('Cupom não encontrado. Pra testar, usa COLORADO10.')});
 const pay=el.querySelector('.ux-bar .btn');
 on(pay,()=>{if(!s.cart.length)return;s.retirar=$$('.opt.on',el).some(o=>/Retirar/.test(o.textContent));save();nav('L06')});
});
/* L06 · Pagamento da loja (Rodada 10): escolhe Pix ou cartão e paga; o saldo de R$ 80 não cobre e leva pra Adicionar saldo */
ctl('L06',el=>{
 const s=st(),n=itens(),v=totalLoja();
 setTextAll(el,/3 camisas/,n===1?'1 produto':n+' produtos');setTextAll(el,/R\$ 987/,brl0(v));
 const fan=$$('.ds10-fan .ds10-th img',el),imgs=s.cart.slice(0,3).map(c=>c.img).reverse();
 fan.forEach((im,k)=>{const f=imgs[k-(fan.length-imgs.length)];if(f){im.src='img/'+f;im.parentElement.style.display=''}else im.parentElement.style.display='none'});
 const nb=el.querySelector('.ds10-n');if(nb)nb.textContent=n;
 if(s.retirar)setTextAll(el,/Entrega pra Santa Rosa/,'Retirar no Beira-Rio');
 const saldo=el.querySelector('.ds10-off .pa');if(saldo)saldo.textContent=brl(s.saldo)+(s.saldo>=v?' · dá pra pagar no Pix':' · não cobre');
 const b=btnByText(el,'Pagar '+brl0(v));
 on(b,b=>{if(!s.cart.length){toast('Tua sacola tá vazia.');return}
  const meio=((el.querySelector('.ds10-pm.on')||{}).dataset||{}).meio||'pix';
  busy(b,(meio==='pix'?A.wait(900).then(()=>toast('Pix pago (simulado).')):A.wait(600)).then(()=>API.pagar(v,meio))).then(r=>{
   const id=r.id.replace(/(\d{3})(\d{3})/,'$1.$2'),ret=!!s.retirar;
   s.pedidos.unshift({tipo:'loja',id,t:'Nº '+id+' · Loja',s:(n===1?s.cart[0].t:n+' produtos')+' · '+brl0(v),img:s.cart[0].img,sit:ret?'Retirar no Beira-Rio · 29/11':'Confirmado · chega em 5 dias úteis',total:v,n,ret,meio,at:Date.now()});
   s.ultimoPedido=s.pedidos[0];s.cart=[];s.cupom=null;s.retirar=false;save();ganhar(30,'Compra na loja');nav('L04',{replace:true})})});
});
function setTextAll(el,re,to){const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,to)}}
ctl('L04',el=>{const p=st().ultimoPedido;if(!p)return;setText(el,'Pedido Nº 102.587','Pedido Nº '+p.id);setText(el,'R$ 987 no Pix',brl0(p.total)+(p.meio==='cartao'?' no Cartão •••• 4321':' no Pix'));setText(el,'Hoje, 19:42','Hoje, '+hhmm(new Date(p.at)));setTextAll(el,/\d+ camisas · R\$ ?[\d.]+/,(p.n===1?'1 produto':p.n+' produtos')+' · '+brl0(p.total))});
ctl('L05',el=>{
 const s=st(),sec=$$('.ux-sec',el)[0];if(!sec||!s.pedidos.length)return;
 const html=s.pedidos.map(p=>`<div class="ux-or" data-go="${p.tipo==='bar'?'D08':'L04'}" role="link" tabindex="0">${p.tipo==='bar'?`<span class="ux-ot ic">${I('food')}</span>`:`<span class="ux-ot"><img src="img/${p.img}" alt=""></span>`}<div class="col grow" style="min-width:0"><b class="ln" style="font-size:14px">${esc(p.t)}</b><span class="pa">${esc(p.s)}</span><div style="margin-top:6px"><span class="ux-st on"><i></i>${esc(p.tipo==='bar'?barEtapa().t:p.sit)}</span></div></div><span class="chv">${I('chev','s')}</span></div>`).join('');
 sec.insertAdjacentHTML('afterend',html);
 const chips=$$('.chip',el),nl=s.pedidos.filter(p=>p.tipo==='loja').length,nb=s.pedidos.filter(p=>p.tipo==='bar').length;
 const b0=s.novo?[0,0,0]:[4,3,1];[[b0[0]+nl+nb],[b0[1]+nl],[b0[2]+nb]].forEach(([v],k)=>{const e=chips[k]&&chips[k].querySelector('em');if(e)e.textContent=v});
});

/* ---------- bar ---------- */
const BAR={'Combo Colorado':28,'Combo Família':64,'Pipoca':8,'Água 500 ml':6,'Cachorro-quente':16};
const barTotal=()=>Object.entries(st().barItens).reduce((a,[k,q])=>a+(BAR[k]||0)*q,0);
const barN=()=>Object.values(st().barItens).reduce((a,q)=>a+q,0);
function barEtapa(){const b=st().bar;if(!b)return {k:1,t:'Preparando'};const s=(Date.now()-b.at)/1000;return s<12?{k:1,t:'Preparando · vai na '+b.lugar}:s<30?{k:2,t:'Saiu pra entrega'}:{k:3,t:'Entregue'}}
ctl('D07',el=>{
 const s=st(),meioEl=el.querySelector('.ui-pay span span');let meio=s.barMeio||'saldo';
 const qtyHTML=(n,nome)=>n?`<div class="ui-qty" role="group" aria-label="${nome}: ${n} na sacola"><span role="button" tabindex="0" data-bq="-1" aria-label="Tirar um">${I('min','s')}</span><b>${n}</b><span role="button" tabindex="0" data-bq="1" aria-label="Pôr mais um">${I('plus','s')}</span></div>`:`<span class="ui-add" role="button" tabindex="0" data-bq="1" aria-label="Pôr ${nome} na sacola">${I('plus','s')}</span>`;
 const nomeDe=x=>{const g=x.closest('.ui-qty,.ui-add');const l=g.getAttribute('aria-label')||'';const m=l.match(/^(.*?): \d+ na sacola$/)||l.match(/^Pôr (.*) na sacola$/);return m?m[1]:''};
 const draw=()=>{$$('.ui-qty,.ui-add',el).forEach(g=>{const n=nomeDe(g.firstElementChild||g);if(!(n in BAR))return;const q=s.barItens[n]||0;g.outerHTML=qtyHTML(q,n)});
  $$('.ui-it',el).forEach(r=>{const n=r.querySelector('b').textContent.trim(),o=r.querySelector('.oic');if(o)o.classList.toggle('ui-off2',!s.barItens[n])});
  $$('.ui-cb',el).forEach(r=>{const n=r.querySelector('b.ln').textContent.trim();r.classList.toggle('on',!!s.barItens[n])});
  const bag=el.querySelector('.ui-bag');if(!bag)return;const n=barN(),t=barTotal();
  bag.querySelector('.col .pa').textContent='Sacola · '+n+(n===1?' item':' itens');bag.querySelector('.price').textContent=brl0(t);
  const b=bag.querySelector('.btn');b.querySelector('span:last-of-type').textContent='Pagar '+brl0(t);b.classList.toggle('ap-dis',!n);
  if(meioEl)meioEl.textContent=meio==='saldo'?'Saldo Inter+ · '+brl(s.saldo):(s.novo?'Cartão de crédito':'Cartão •••• 4321');
  const pi=el.querySelector('.ui-pay .i');if(pi&&pi.parentElement)pi.outerHTML=I(meio==='saldo'?'wallet':'card','s');
 };
 el.addEventListener('click',e=>{const q=e.target.closest('[data-bq]');if(!q)return;e.stopPropagation();const n=nomeDe(q);if(!(n in BAR))return;s.barItens[n]=Math.max(0,Math.min(9,(s.barItens[n]||0)+ +q.dataset.bq));save();draw()},true);
 draw();
 on(btnByText(el,'Trocar'),()=>{meio=meio==='saldo'?'cartao':'saldo';s.barMeio=meio;save();draw();toast(meio==='saldo'?'Vai pagar com o saldo Inter+.':s.novo?'Vai pagar no cartão de crédito.':'Vai pagar com o cartão •••• 4321.')});
 on(el.querySelector('.ui-bag .btn'),b=>{const t=barTotal(),n=barN();if(!n)return;
  busy(b,API.pagar(t,meio)).then(r=>{if(!r.ok){toast(r.msg);setTimeout(()=>push('Saldo baixo','Toca aqui pra adicionar saldo com Pix.','C02'),600);return}
   const senha=String(Math.floor(Math.random()*900)+100).padStart(3,'0'),lugar='A-14';
   s.bar={senha,at:Date.now(),total:t,n,lugar,bar:'Bar Norte 1',aviso:1};
   s.pedidos.unshift({tipo:'bar',id:senha,t:'Senha '+senha+' · Bar Norte 1',s:n+(n===1?' item':' itens')+' · '+brl0(t)+' · hoje',total:t,at:Date.now()});
   if(meio==='saldo')mov('food','Bar Norte 1','Senha '+senha+' · hoje',-t);
   Object.keys(s.barItens).forEach(k=>s.barItens[k]=0);save();ganhar(5,'Pedido no bar');nav('D08',{replace:true})})});
});
let barTick=null;
ctl('D08',el=>{
 const b=st().bar;if(!b)return;
 const sn=el.querySelector('.wr-sn');if(sn)sn.textContent=b.senha;const sw=el.querySelector('.wr-senha');if(sw)sw.setAttribute('aria-label','Tua senha: '+b.senha.split('').join(' '));
 setText(el,'3 itens · R$ 42 · pago às 19:38',b.n+(b.n===1?' item':' itens')+' · '+brl0(b.total)+' · pago às '+hhmm(new Date(b.at)));
 const draw=()=>{const k=barEtapa().k,tl=el.querySelector('.wr-tl');if(!tl)return;const ts=$$('.wr-ts',tl);
  const t0=new Date(b.at);setText(ts[0],'19:38',hhmm(t0));
  ts.forEach((x,i)=>{const st_=i<k?'ok':i===k?'on':'';x.className='wr-ts '+st_;const ic=x.querySelector('i');ic.innerHTML=st_==='ok'||(k===3&&i===3)?I('check'):'';const bb=x.querySelector('b');const now=bb.querySelector('.wr-now');if(now)now.remove();if(st_==='on'&&k<3)bb.insertAdjacentHTML('beforeend','<em class="wr-now">agora</em>');if(k===3&&i===3){x.className='wr-ts ok'}})};
 draw();clearInterval(barTick);barTick=setInterval(()=>{if(!document.contains(el)){clearInterval(barTick);return}draw()},1000);
});
/* avisos do pedido do bar, mesmo fora da tela */
setInterval(()=>{const b=A.st.bar;if(!b||b.aviso>=3)return;const k=barEtapa().k;if(k>b.aviso){b.aviso=k;save();push(k===2?'Teu pedido saiu do bar':'Pedido entregue',k===2?'Senha '+b.senha+' · já tá indo pra '+b.lugar+'.':'Bom jogo! Senha '+b.senha+'.','D08')}},1500);

/* ---------- memórias ---------- */
function reduz(file){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const W=900,sc=Math.min(1,W/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok({src:c.toDataURL('image/jpeg',.78),w:c.width,h:c.height})};im.src=r.result};r.readAsDataURL(file)})}
let rascunho=null;
ctl('U03',el=>{
 const s=st(),ph=el.querySelector('.ds7-ph img'),cap=el.querySelector('.ds7-cap p');
 const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;el.appendChild(fi);
 const pick=()=>fi.click();
 fi.addEventListener('change',()=>{const f=fi.files&&fi.files[0];if(!f)return;reduz(f).then(r=>{rascunho=r;ph.src=r.src;ph.alt='Foto escolhida';
  const seg=el.querySelector('.ds7-seg');$$('span',seg).forEach(x=>{if(x.classList.contains('dis')){x.classList.remove('dis');x.removeAttribute('aria-disabled');x.innerHTML=I('globe','s')+'Todo mundo'}});
  const aviso=$$('.sheet p.pa',el).pop();if(aviso)aviso.textContent='Se tiver criança na foto, ela nunca fica pra todo mundo. O Inter+ confere antes de aparecer.'}).catch(()=>toast('Não deu pra abrir essa foto.'))});
 on(el.querySelector('.ds7-add'),pick);on(el.querySelector('.ds7-ph'),pick);
 $$('.ds7-thumbs>span:not(.ds7-add)',el).forEach(t=>on(t,()=>{$$('.ds7-thumbs>span',el).forEach(x=>x.classList.toggle('on',x===t));const im=t.querySelector('img');ph.src=im.src;rascunho=null}));
 if(cap){const ta=document.createElement('textarea');ta.className='ap-cap';ta.rows=3;ta.maxLength=300;ta.setAttribute('aria-label','Legenda');ta.placeholder='Escreve sobre esse momento…';ta.value=s.form['U03|cap']??cap.textContent.trim();ta.style.cssText='flex:1;border:0;resize:none;background:transparent;font:500 14px/1.45 Montserrat;color:#4D0F1A;outline:none;padding:0;min-height:60px';ta.addEventListener('input',()=>{s.form['U03|cap']=ta.value;save()});cap.replaceWith(ta)}
 on(el.querySelector('.ds7-pub'),b=>{const vis=((el.querySelector('.ds7-seg .on')||{}).textContent||'Amigos').trim(),v=/Todo/.test(vis)?'pub':/Só/.test(vis)?'eu':'ami';
  const src=rascunho?rascunho.src:ph.getAttribute('src');const txt=(el.querySelector('.ap-cap')||{}).value||'';
  busy(b,API.publicar()).then(()=>{s.mem.unshift({id:'m'+Date.now(),src,txt,v:v==='pub'?'mod':v,at:Date.now()});
   let ok=true;try{localStorage.setItem('interplus.teste','1')}catch(e){ok=false}
   save();delete s.form['U03|cap'];rascunho=null;
   push(v==='pub'?'Memória enviada':'Memória publicada',v==='pub'?'O Inter+ confere antes de aparecer pra todo mundo.':'Já tá no teu perfil.','U01');ganhar(10,'Memória nova');nav('U01',{replace:true})})});
});
const VISI={pub:['globe','Todo mundo'],ami:['users','Amigos'],eu:['lock','Só eu'],mod:['clock','Em análise']};
ctl('U01',el=>{
 const s=st(),g=el.querySelector('.ds7-grid');if(!g)return;
 const nb=el.querySelector('.ds7-nums b');if(nb)nb.textContent=(s.novo?0:38)+s.mem.length;
 g.insertAdjacentHTML('afterbegin',s.mem.map(m=>{const [ic,t]=VISI[m.v]||VISI.ami;return `<div class="ds7-sq ${m.v==='mod'?'mod':''}" data-mem="${m.id}" role="button" tabindex="0" aria-label="Tua memória. ${m.v==='mod'?'Em análise':'Quem vê: '+t}"><img src="${m.src}" alt=""><span class="ds7-vis">${I(ic)}</span></div>`}).join(''));
 $$('.ds7-sq',g).forEach((q,k)=>{q.tabIndex=0;q.dataset.act='1';q.addEventListener('click',e=>{e.stopPropagation();s.memAberta=q.dataset.mem||null;save();nav('U05')})});
 on(el.querySelector('.rbtn[data-ic=plus]'),()=>nav('U03'));
});
/* U05: a própria tela desenha a memória aberta (Rodada 11 · d4) */

/* ---------- instalar ---------- */
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e});
ctl('X05',el=>{$$('.lr',el).forEach(r=>{r.dataset.act='1';r.tabIndex=0;r.addEventListener('click',e=>{e.stopPropagation();
 if(bip){bip.prompt();bip=null;return}
 toast(/iPhone|iPad/.test(navigator.userAgent)?'No Safari: toca em Compartilhar e depois em Adicionar à Tela de Início.':'No navegador: abre o menu e toca em Instalar app ou Adicionar à tela inicial.')})})});
})();
