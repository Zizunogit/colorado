/* ===== Inter+ · v1 de teste (parte 3): Inter TV, notícias, Gurias, clube, atendimento, Colorada Segura,
   busca, notificações, estados do app e operação do clube ===== */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,btnByText,busy,brl,brl0,num,esc,$,$$,toast,push,nav,API,save,mov,ganhar,hhmm,sheet,confirmar,share,refresh}=A;
const st=()=>A.D();
const I=(n,c='')=>FC.H.i(n,c);
const tap=(x,fn)=>{if(x)on(x,fn);return x};
const T=(el,txt,fn)=>tap(btnByText(el,txt),fn);
const cont=(el,sel,txt)=>$$(sel,el).filter(x=>x.textContent.replace(/\s+/g,' ').includes(txt)).pop();
const box=(x,sel)=>x&&(x.closest(sel)||x);
const row=(ic,t,s,r='',x='')=>`<button class="ap-row" ${x}>${ic?`<span class="ic">${I(ic)}</span>`:''}<span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${r?`<span class="r">${esc(r)}</span>`:''}</button>`;
const kv=a=>`<div class="ap-kv">${a.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>`;
const pop=x=>{if(!x||A.calm())return;x.classList.remove('ap-pop');void x.offsetWidth;x.classList.add('ap-pop')};
const leaf=(el,re)=>$$('*',el).filter(x=>!x.children.length&&re.test(x.textContent.trim()));

/* ---------- Inter TV e rádio ---------- */
function player(t,img){let p=0;const s=sheet({t,s:'Inter TV',body:`<div style="position:relative;border-radius:20px;overflow:hidden"><img class="ap-photo" src="${img}" alt=""><button class="ap-x" data-pp style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;background:rgba(255,255,255,.92)" aria-label="Pausar">${I('pause')}</button></div><div class="pbar" style="height:6px;border-radius:3px;background:#EEDCDC;overflow:hidden"><i style="display:block;height:100%;width:0;background:#E30513;transition:width 1s linear"></i></div><div class="row sp"><span class="pa" data-t>0:00</span><span class="pa">Ao vivo pelo app</span></div>`,
 open:r=>{let play=true;const bar=r.querySelector('.pbar i'),tm=r.querySelector('[data-t]'),pp=r.querySelector('[data-pp]');const tk=setInterval(()=>{if(!document.contains(r)){clearInterval(tk);return}if(!play)return;p++;bar.style.width=Math.min(100,p/3)+'%';tm.textContent=Math.floor(p/60)+':'+String(p%60).padStart(2,'0')},1000);
  pp.onclick=()=>{play=!play;pp.innerHTML=I(play?'pause':'play');pp.setAttribute('aria-label',play?'Pausar':'Tocar')}}})}
A.player=player;
const EXP='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const LIVE={t:'Bastidores: a preparação',img:'img/tunel.jpg',live:true};
let tvTick=null;
function tvState(){const s=st();s.tv.cur??=null;s.tv.play??=true;s.tv.pos??=0;return s.tv}
function tvAtual(){const tv=tvState();return tv.cur||LIVE}
/* tela cheia (celular deitado ou botão) */
function telaCheia(abrir){
 let fs=document.getElementById('fs');
 if(!abrir){if(fs){fs.hidden=true;fs.innerHTML='';try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}return}
 if(!fs){fs=document.createElement('div');fs.id='fs';document.body.appendChild(fs)}
 const v=tvAtual(),tv=tvState();
 fs.innerHTML=`<img src="${v.img}" alt="${esc(v.t)}"><div class="fs-top"><span class="fs-tag ${v.live?'':'vod'}"><i></i>${v.live?'Ao vivo':'Vídeo'}</span><b>${esc(v.t)}</b><button class="fs-x" aria-label="Sair da tela cheia">${I('x')}</button></div>
 <button class="fs-pp" aria-label="${tv.play?'Pausar':'Tocar'}">${I(tv.play?'pause':'play')}</button>
 <div class="fs-bot">${v.live?'':`<button class="fs-live"><i></i>Voltar pro ao vivo</button>`}<div class="fs-bar"><i style="width:${v.live?100:Math.min(100,tv.pos/3)}%"></i></div></div>`;
 A.adversario(fs);fs.hidden=false;
 fs.querySelector('.fs-x').onclick=()=>{telaCheia(false)};
 fs.querySelector('.fs-pp').onclick=e=>{tv.play=!tv.play;save();e.currentTarget.innerHTML=I(tv.play?'pause':'play');e.currentTarget.setAttribute('aria-label',tv.play?'Pausar':'Tocar');if(A.cur==='N01')refresh()};
 const lv=fs.querySelector('.fs-live');if(lv)lv.onclick=()=>{tv.cur=null;tv.pos=0;tv.play=true;save();telaCheia(true);if(A.cur==='N01')refresh()};
 try{if(!matchMedia('(orientation: landscape)').matches&&fs.requestFullscreen)fs.requestFullscreen().catch(()=>{})}catch(e){}
}
A.telaCheia=telaCheia;
const land=matchMedia('(orientation: landscape) and (max-height: 600px)');
land.addEventListener('change',()=>{if(land.matches&&A.cur==='N01')telaCheia(true);else if(!land.matches)telaCheia(false)});
ctl('N01',el=>{
 const s=st(),tv=tvState(),v=tvAtual();
 const hero=el.querySelector('[data-k=live]');if(!hero)return;
 const img=hero.querySelector('img'),tags=$$('.tag',hero),pp=hero.querySelector('.rbtn'),tb=el.querySelector('.tt .tb'),tl=el.querySelector('.tt .tl');
 /* o que tá passando: ao vivo ou o vídeo escolhido */
 if(img){img.src=v.img;img.alt=v.t}
 if(tb)tb.textContent=v.live?'Ao vivo agora':'Assistindo agora';
 if(!v.live)hero.insertAdjacentHTML('beforeend',`<b class="ap-tvt">${esc(v.t)}</b>`);
 if(tags[0])tags[0].lastChild.textContent=v.live?'Ao vivo':'Vídeo · '+v.dur;
 if(tags[0])tags[0].classList.toggle('rd',!!v.live);
 const row=tags[1]&&tags[1].parentElement;
 if(!v.live&&tags[1]){tags[1].outerHTML=`<span class="tag wh ap-live" role="button" tabindex="0" data-act="1"><i></i>Voltar pro ao vivo</span>`}
 const back=hero.querySelector('.ap-live');if(back)back.addEventListener('click',e=>{e.stopPropagation();tv.cur=null;tv.pos=0;tv.play=true;save();refresh();toast('De volta pro ao vivo.')});
 /* barra de progresso e tela cheia */
 hero.insertAdjacentHTML('beforeend',`<div class="ap-tvbar"><i style="width:${v.live?100:Math.min(100,tv.pos/3)}%"></i></div><span class="rbtn sm ap-exp" role="button" tabindex="0" aria-label="Tela cheia">${EXP}</span>`);
 const exp=hero.querySelector('.ap-exp');exp.dataset.act='1';exp.addEventListener('click',e=>{e.stopPropagation();telaCheia(true)});
 if(pp){pp.innerHTML=I(tv.play?'pause':'play');pp.setAttribute('aria-label',tv.play?'Pausar':'Tocar');pp.setAttribute('role','button');pp.tabIndex=0;pp.dataset.act='1';
  pp.addEventListener('click',e=>{e.stopPropagation();tv.play=!tv.play;save();pp.innerHTML=I(tv.play?'pause':'play');pp.setAttribute('aria-label',tv.play?'Pausar':'Tocar')})}
 hero.dataset.act='1';hero.addEventListener('click',()=>{if(pp)pp.click()});
 clearInterval(tvTick);const bar=hero.querySelector('.ap-tvbar i');
 tvTick=setInterval(()=>{if(!document.contains(hero)){clearInterval(tvTick);return}if(!tv.play||v.live)return;tv.pos++;if(bar)bar.style.width=Math.min(100,tv.pos/3)+'%';if(tv.pos>=300){tv.cur=null;tv.pos=0;save();refresh();toast('O vídeo acabou. De volta pro ao vivo.')}},1000);
 /* escolher um vídeo: ele toca lá em cima, no lugar do ao vivo */
 $$('.ds6-shelf>*',el).forEach(c=>{const im=c.querySelector('img'),t=(c.querySelector('b')||{}).textContent||'Vídeo',dur=(t&&(c.textContent.match(/\d\d:\d\d/)||['10:00'])[0]);
  if(v.t===t)c.style.opacity=.55;
  tap(c,()=>{const lock=/Sócio/.test(c.textContent)&&!s.socio.ativo;if(lock){toast('Vídeo exclusivo de sócio.');return}tv.cur={t,img:im?im.getAttribute('src'):'img/estadio.jpg',dur};tv.pos=0;tv.play=true;save();refresh();
   const sc=document.querySelector('#vp .scrl');if(sc)sc.scrollTop=0;const h=document.querySelector('#vp [data-k=live]');if(h&&!A.calm())h.animate([{opacity:.3,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
   if(land.matches)telaCheia(true)})});
 const rad=$$('.sheet [class*=ds6-rad],.sheet .rcard',el).pop();if(rad&&!rad.dataset.go){rad.dataset.go='N02';rad.tabIndex=0}
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{if(c.textContent.trim()==='Rádio')nav('N02')}));
 if(land.matches)setTimeout(()=>telaCheia(true),50);
});
let radTick=null;
ctl('N02',el=>{
 const s=st();s.tv.on??=true;
 const big=$$('.ds6-play,[class*=ds6-pp],.btn',el.querySelector('.sheet')||el).find(b=>b.querySelector('svg')&&b.offsetWidth>60&&b.offsetWidth===b.offsetHeight)||$$('[aria-label*=ausar],[aria-label*=ocar]',el)[0];
 const ctrls=$$('.sheet [class*=ds6-c] > *, .sheet [class*=ds6-ctl] > *',el);
 const draw=()=>{if(big){const svg=big.querySelector('svg');if(svg)svg.outerHTML=I(s.tv.on?'pause':'play');big.setAttribute('aria-label',s.tv.on?'Pausar':'Tocar')}const ao=el.querySelector('.ds6-ao');if(ao)ao.style.opacity=s.tv.on?1:.4};
 if(big){tap(big,()=>{s.tv.on=!s.tv.on;save();draw();pop(big)});}draw();
 leaf(el,/^Voltar 30 s$/).forEach(x=>tap(box(x,'div,span'),()=>toast('Voltou 30 segundos.')));
 const sleep=leaf(el,/^Desligar em/)[0];if(sleep){const ops=['Desligar em…','Desliga em 15 min','Desliga em 30 min','Desliga no fim do jogo'];let k=0;tap(box(sleep,'div,span'),()=>{k=(k+1)%ops.length;sleep.textContent=ops[k];toast(k?ops[k]+'.':'Timer desligado.')})}
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{if(/TV/.test(c.textContent))nav('N01',{replace:true})}));
 const since=leaf(el,/^desde /)[0];let sec=0;clearInterval(radTick);radTick=setInterval(()=>{if(!document.contains(el)){clearInterval(radTick);return}if(s.tv.on){sec++}},1000);
});
ctl('N03',el=>{$$('.wr6-nts>*,[class*=wr6-nt]',el).forEach(n=>{if(n.dataset.go)return;const t=n.textContent;tap(n,()=>nav(/Gol|placar|Ao vivo/i.test(t)?'D03':/Escala/i.test(t)?'J11':/Vendas|ingresso/i.test(t)?'J02':'N02'))});
 const pl=el.querySelector('.wr6-pl');if(pl)tap(pl,()=>nav('N02'))});
ctl('N04',el=>{
 const cards=$$('.ds6-hero,.ds6-hl,.ds6-rt,[class*=ds6-n],.card,.rcard',el.querySelector('.sheet')||el).filter(c=>c.querySelector('b')&&!c.closest('[data-go]'));
 cards.forEach(c=>{if(!c.dataset.go){c.dataset.go='N05';c.tabIndex=0}});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();cards.forEach(x=>{x.style.display=t==='Tudo'||new RegExp(t.slice(0,5),'i').test(x.textContent)||!/Masculino|Gurias|Sócio/i.test(x.textContent)?'':'none'})}));
});
ctl('N05',el=>{const s=st();const b=btnByText(el,'Gerar meu ingresso');if(b){if(s.treino)b.querySelector('span:last-of-type').textContent='Ingresso gerado · ver';
 tap(b,x=>{if(s.treino){nav('J07');return}busy(x,A.wait(900)).then(()=>{s.treino=true;save();push('Ingresso do treino gerado','Sáb, 10h · Portão 7 · entrada grátis.','J07');x.querySelector('span:last-of-type').textContent='Ingresso gerado · ver';pop(x)})})}
 const tg=cont(el,'.tag','Primeiro no app');if(tg)tap(tg,()=>toast('Quem tem o Inter+ fica sabendo antes de todo mundo.'))});

/* ---------- Gurias ---------- */
ctl('N06',el=>{
 const s=st();
 T(el,'Ingressos',()=>sheet({t:'Inter x Minuano · Gurias',s:'Sáb, 05/12 · 16h · Beira-Rio',body:kv([['Inteira','R$ 20'],['Sócio',s.socio.ativo?'Grátis':'R$ 20'],['Setor','Inferior Norte']]),acts:[{t:s.gurias?'Ingresso já gerado':s.socio.ativo?'Gerar meu ingresso grátis':'Comprar · R$ 20',ic:'ticket',fn:(c,r,b)=>{if(s.gurias){c();nav('J07');return false}busy(b,API.pagar(s.socio.ativo?0:20,'cartao')).then(()=>{s.gurias=true;save();c();push('Ingresso das Gurias','Sáb, 05/12 · 16h. Bora lotar o Beira-Rio!','J07')});return false}}]}));
 const cnt=leaf(el,/^1\.8\d\d$/)[0],meta=leaf(el,/faltam \d+ pra meta/)[0];
 const n=1842+(s.apoioGurias?1:0);if(cnt)cnt.textContent=num(n);if(meta)meta.textContent='faltam '+(2000-n)+' pra meta';
 const ap=btnByText(el,'Apoiar');if(ap){if(s.apoioGurias){ap.lastChild.textContent='Apoiando';ap.classList.add('ap-on')}
  tap(ap,()=>{let v=20;sheet({t:'Apoiar as Gurias',s:'Contribuição avulsa pro futebol feminino',body:`<div class="row" style="gap:8px">${[10,20,50].map(x=>`<button class="ap-row ${x===20?'on':''}" data-v="${x}" style="justify-content:center"><b>${brl0(x)}</b></button>`).join('')}</div><p class="ap-p" style="font-size:13px;color:#575756">Todo o valor vai pra estrutura das Gurias: viagens, base e comissão técnica.</p>`,
   open:r=>$$('[data-v]',r).forEach(b=>b.onclick=()=>{v=+b.dataset.v;$$('[data-v]',r).forEach(x=>x.classList.toggle('on',x===b))}),
   acts:[{t:'Apoiar com Pix',ic:'heart',fn:(c,r,b)=>{busy(b,A.wait(1200)).then(()=>{s.apoioGurias=true;s.saldoApoio=(s.saldoApoio||0)+v;save();c();ganhar(20,'Apoio às Gurias');push('Valeu, colorada!','Teu apoio de '+brl0(v)+' chegou nas Gurias.');setTimeout(refresh,350)});return false}}]})})}
 T(el,'Ver elenco',()=>nav('N07'));
 $$('.ui6-ath,[class*=ui6-at],[class*=ui6-ca]',el).forEach(a=>{if(!a.dataset.go&&!a.closest('[data-go]')){a.dataset.go='N08';a.tabIndex=0}});
 const g=el.querySelector('.ui6-game');if(g&&!g.dataset.go)$$('.tag,.pa',g).forEach(()=>{});
});
ctl('N07',el=>{
 const s=st();
 $$('.ui6-card,[class*=ui6-pl],[class*=ui6-ath]',el).forEach(c=>{const nm=(c.querySelector('b')||{}).textContent||'';const f=$$('.rbtn,[class*=fol],span',c).find(x=>x.querySelector('svg')&&x.offsetWidth<=48&&x.offsetWidth>20);
  if(f){const draw=()=>{const on=!!s.segue[nm];f.classList.toggle('ap-on',on);const svg=f.querySelector('svg');if(svg)svg.outerHTML=I(on?'check':'plus','s');f.setAttribute('aria-label',on?'Deixar de seguir '+nm:'Seguir '+nm)};if(s.segue[nm]!==undefined)draw();
   tap(f,()=>{s.segue[nm]=!s.segue[nm];save();draw();pop(f);toast(s.segue[nm]?'Tu segue '+nm.split(' ')[0]+': aviso de gol e escalação.':'Deixou de seguir.')})}
  if(!c.dataset.go){tap(c,()=>{s.atleta=nm;save();nav('N08')})}});
});
ctl('N08',el=>{
 const s=st(),nm=s.atleta&&s.atleta!=='Manu Ramires'?s.atleta:'Manu Ramires',p=nm.split(' ')[0];
 if(nm!=='Manu Ramires'){setText(el,'Manu Ramires',nm,true);setText(el,'Seguir a Manu','Seguir '+p)}
 const b=$$('.btn',el).find(x=>/Seguir/.test(x.textContent));
 if(b){const draw=()=>{const on=!!s.segue[nm];b.querySelector('span:last-of-type').textContent=on?'Seguindo '+(nm==='Manu Ramires'?'a Manu':p):'Seguir '+(nm==='Manu Ramires'?'a Manu':p);b.classList.toggle('s2',on)};draw();
  tap(b,()=>{s.segue[nm]=!s.segue[nm];save();draw();pop(b);toast(s.segue[nm]?'Tu recebe aviso de gol, escalação e entrevista.':'Avisos desligados.')})}
});
ctl('N09',el=>{
 let sel=null;const tiles=$$('img',el.querySelector('.sheet')||el).map(im=>im.closest('div,span')).filter(Boolean);
 tiles.forEach(t=>{const im=t.querySelector('img');tap(t,()=>{sel=im.getAttribute('src');tiles.forEach(x=>x.style.outline=x===t?'3px solid #992132':'');tiles.forEach(x=>x.style.outlineOffset='2px');pop(t)})});
 const b=btnByText(el,'Baixar pro celular');if(b)tap(b,x=>{const src=sel||(tiles[0]&&tiles[0].querySelector('img').getAttribute('src'));if(!src)return;busy(x,fetch(src).then(r=>r.blob()).then(bl=>A.baixar('papel-de-parede-inter.'+src.split('.').pop(),bl)))});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{if(/Computador/.test(c.textContent))toast('Versão pra computador: 1920 × 1080.')}));
 const tg=cont(el,'.tag','Exclusivo de sócio');if(tg)tap(tg,()=>toast('Papéis de parede novos todo mês pra sócio.'));
});

/* ---------- clube, tour e atendimento ---------- */
ctl('A01',el=>{
 const rows=$$('.lr',el);
 rows.forEach(r=>{if(r.dataset.go)return;const t=(r.querySelector('b')||{}).textContent||'';
  const go={'Prioridade no ingresso':'J02','15% na loja':'L01','Tour do Beira-Rio a R$ 25':'A02','Voto nas eleições':'S08','Inter TV completa':'N01'}[t.trim()];
  if(go){r.dataset.go=go;r.tabIndex=0}else tap(r,()=>sheet({t,body:`<p class="ap-p">${esc((r.querySelector('.pa')||{}).textContent||'')}</p>`}))});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();if(t==='Documentos')sheet({t:'Documentos do clube',body:[['note','Estatuto social','PDF · 2,1 MB'],['note','Regulamento das eleições','PDF · 640 KB'],['note','Balanço 2025','PDF · 3,4 MB']].map(([i2,a,b])=>row(i2,a,b,'Baixar','data-d')).join(''),open:r=>$$('[data-d]',r).forEach(b=>b.onclick=()=>toast('Baixado (simulado).'))});if(t==='Dúvidas')sheet({t:'Dúvidas frequentes',body:[['Como viro sócio?','Em Mais > Sócio, escolhe o plano e paga no Pix, cartão ou débito.'],['Posso transferir meu ingresso?','Pode, até 2 h antes do jogo, pra alguém com Inter+.'],['Como funciona o check-in?','O portão lê teu QR e o check-in liga sozinho.']].map(([a,b])=>row('chat',a,b)).join('')})}));
 const inp=el.querySelector('input.ap-srch');if(inp)inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();rows.forEach(r=>r.style.display=!q||r.textContent.toLowerCase().includes(q)?'':'none')});
});
ctl('A02',el=>{
 const s=st(),btn=$$('.btn',el).pop();const tot=()=>{const q=el.querySelector('.mo5-tp b,.mo5-pr b');return 50};
 const up=()=>{const d=el.querySelector('.mo5-day.on');const h=$$('.chip.on,.opt.on',el).map(x=>x.textContent.trim()).find(x=>/h$/.test(x))||'14h';if(btn)btn.querySelector('span:last-of-type').textContent=(s.tour?'Tour marcado · ':'Pagar R$ 50 com Pix')+(s.tour?s.tour.d:'')};
 $$('.mo5-day',el).forEach(d=>tap(d,()=>{if(/vagas/.test(d.textContent)&&/0 vagas/.test(d.textContent)){toast('Esse dia tá lotado.');return}$$('.mo5-day',el).forEach(x=>x.classList.toggle('on',x===d));pop(d)}));
 if(btn)tap(btn,b=>{if(s.tour){nav('J07');return}const d=(el.querySelector('.mo5-day.on')||{}).textContent||'Sáb 12/12';const h=$$('.chip.on,.mo5-ph1.on',el).map(x=>x.textContent.trim())[0]||'14h';
  busy(b,A.wait(1300)).then(()=>{s.tour={d:d.replace(/\s+/g,' ').trim().slice(0,12),h};save();ganhar(15,'Tour marcado');push('Tour marcado!','Beira-Rio · '+h+' · 2 pessoas. O ingresso tá na carteira.');up()})});
 up();
});
ctl('A03',el=>{
 const s=st();
 T(el,'Falar com o plantão',()=>chat('Plantão de jogo','Respondemos em até 5 min'));
 T(el,'Ver todos',()=>sheet({t:'Meus chamados',body:(s.chamados.map(c=>row('chat',c.p+' · '+c.t,c.s,'','data-a')).join('')+row('chat','OUV-2026-0153 · Fila no portão 7','Respondida · avaliar até 08/12','','data-a')),open:r=>$$('[data-a]',r).forEach(b=>b.onclick=()=>nav('A05'))}));
 $$('.ux6-ch,[class*=ux6-pl]',el).forEach(c=>{if(c.dataset.go||c.closest('[data-go]'))return;const t=c.textContent;tap(c,()=>/Ouvidoria/.test(t)?nav('A04'):/Ligar|0800/.test(t)?confirmar('Ligar pro 0800 do clube?','Seg a sáb, das 9h às 21h. Nesta versão a ligação é simulada.','Ligar',()=>toast('Ligando… (simulado)')):/Chamado/.test(t)?chat('Novo chamado','Conta o que tu precisa'):nav('A05'))});
 $$('.lr,.ux6-ch',el).forEach(r=>{if(!r.dataset.go&&!r.dataset.act&&/OUV-/.test(r.textContent)){r.dataset.go='A05';r.tabIndex=0}});
 const tg=el.querySelector('.tag');if(tg)tap(tg,()=>toast('Atendimento de segunda a sábado, das 9h às 21h.'));
});
function chat(t,s){const msgs=[['in','Oi! Aqui é o plantão do Inter+. Como a gente pode ajudar?']];sheet({t,s,body:`<div class="col ap-chat" style="gap:8px">${msgs.map(([w,m])=>`<div class="dev-bub ${w}" style="max-width:80%;align-self:${w==='in'?'flex-start':'flex-end'}">${esc(m)}</div>`).join('')}</div><div class="row" style="gap:8px;margin-top:6px"><input class="ap-tx" placeholder="Escreve tua mensagem" aria-label="Mensagem" style="flex:1"><button class="ap-x" aria-label="Enviar" data-s>${I('arrow')}</button></div>`,
 open:r=>{const c=r.querySelector('.ap-chat'),inp=r.querySelector('input');const add=(w,m)=>{c.insertAdjacentHTML('beforeend',`<div class="hfz" style="display:contents"><div class="dev-bub ${w} ap-in-row" style="max-width:80%;align-self:${w==='in'?'flex-start':'flex-end'};padding:10px 14px;border-radius:16px;background:${w==='in'?'#fff':'#992132'};color:${w==='in'?'#4D0F1A':'#fff'};font:500 14px/1.4 Montserrat">${esc(m)}</div></div>`);const sb=r.querySelector('.ap-sb');sb.scrollTop=sb.scrollHeight};
  c.innerHTML='';add('in',msgs[0][1]);const send=()=>{const v=inp.value.trim();if(!v)return;add('out',v);inp.value='';setTimeout(()=>add('in','Recebido! Já tô vendo isso pra ti. Protocolo CHA-'+Math.floor(1000+Math.random()*8999)+'.'),1300);const s2=st();s2.chamados.unshift({p:'CHA-'+Math.floor(1000+Math.random()*8999),t:v.slice(0,30),s:'Aberto · hoje '+hhmm()});save()};
  r.querySelector('[data-s]').onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()}}})}
A.chat=chat;
ctl('A04',el=>{
 const s=st();
 const ta=el.querySelector('.ux6-ta');if(ta&&!ta.querySelector('textarea')){const p=ta.querySelector('p')||ta.lastElementChild;const t=document.createElement('textarea');t.rows=4;t.maxLength=2000;t.setAttribute('aria-label','Conta o que aconteceu');t.placeholder='Conta o que aconteceu, com dia, lugar e horário.';t.value=s.form['A04|txt']??(p?p.textContent.trim():'');t.style.cssText='width:100%;border:0;background:transparent;resize:none;font:500 14px/1.45 Montserrat;color:#4D0F1A;outline:none;padding:0';
  const cnt=el.querySelector('.ux6-cnt');const up=()=>{s.form['A04|txt']=t.value;save();if(cnt)cnt.textContent=t.value.length+' de 2.000'};t.addEventListener('input',up);if(p)p.replaceWith(t);else ta.appendChild(t);up()}
 const fi=document.createElement('input');fi.type='file';fi.accept='image/*,video/*';fi.hidden=true;el.appendChild(fi);
 const file=el.querySelector('.ux6-file'),err=el.querySelector('.ux6-err');
 const rm=el.querySelector('.ux6-rm');if(rm)tap(rm,()=>{if(file)file.style.display='none';if(err)err.style.display='none';s.form['A04|anexo']='';save();toast('Anexo tirado.')});
 const add=el.querySelector('.ux6-add')||btnByText(el,'Anexar');if(add)tap(add,()=>fi.click());
 fi.onchange=()=>{const f=fi.files[0];if(!f)return;if(f.size>10*1024*1024){if(err)err.style.display='';toast('Esse arquivo passa de 10 MB.');return}if(file){file.style.display='';const nm=$$('b,span',file).find(x=>!x.children.length&&/\./.test(x.textContent));if(nm)nm.textContent=f.name}if(err)err.style.display='none';toast('Anexo pronto.')};
 const b=btnByText(el,'Enviar manifestação');if(b)tap(b,x=>{const t=(el.querySelector('.ux6-ta textarea')||{}).value||'';if(t.trim().length<10){toast('Conta um pouco mais, com pelo menos 10 letras.');return}
  const tipo=((el.querySelector('.ux6-ty .on,.opt.on')||{}).textContent||'Reclamação').trim();busy(x,A.wait(1200)).then(()=>{const p='OUV-2026-0'+Math.floor(154+Math.random()*80);s.chamados.unshift({p,t:tipo,s:'Recebida · hoje '+hhmm(),txt:t});s.ouvNova={p,tipo,txt:t};delete s.form['A04|txt'];save();push('Manifestação recebida','Protocolo '+p+'. Resposta em até 6 dias úteis.');nav('A05',{replace:true})})});
 const tg=el.querySelector('.tag');if(tg)tap(tg,()=>toast('Só a Ouvidoria lê. Ninguém do bar ou do portão vê o que tu escreve.'));
});
ctl('A05',el=>{
 const s=st(),n=s.ouvNova;
 if(n){setText(el,'OUV-2026-0153',n.p,true);setText(el,'Reclamação · Portão 7',n.tipo+' · enviada hoje');const st_=el.querySelector('.ux6-st');if(st_)st_.lastChild.textContent='Recebida'}
 $$('.ux6-rate>*,.ux6-rate .chip',el).forEach(c=>tap(c,()=>{$$('.ux6-rate>*',el).forEach(x=>x.classList.toggle('on',x===c));pop(c);s.ouvAval=c.textContent.trim();save();toast(/Resolveu/.test(c.textContent)?'Que bom! Valeu por avisar.':'Obrigado. A Ouvidoria vai olhar de novo.')}));
 T(el,'Avaliar resposta',()=>sheet({t:'Como foi a resposta?',body:`<div class="row jc" style="gap:10px;padding:8px 0">${[1,2,3,4,5].map(n2=>`<button class="ap-x" data-n="${n2}" aria-label="${n2} de 5" style="width:52px;height:52px">${I('star')}</button>`).join('')}</div>`,open:(r,c)=>$$('[data-n]',r).forEach(b=>b.onclick=()=>{$$('[data-n]',r).forEach(x=>x.style.background=+x.dataset.n<=+b.dataset.n?'#E30513':'');$$('[data-n]',r).forEach(x=>x.style.color=+x.dataset.n<=+b.dataset.n?'#fff':'');setTimeout(()=>{c();toast('Valeu pela avaliação!')},500)})}));
 T(el,'Reabrir',()=>confirmar('Reabrir a manifestação?','A Ouvidoria responde de novo em até 3 dias úteis.','Reabrir',()=>{toast('Manifestação reaberta.')}));
});

/* ---------- Colorada Segura ---------- */
const ligar190=()=>confirmar('Ligar pro 190?','Nesta versão de teste, a ligação é simulada.','Ligar 190',()=>toast('Ligando pro 190… (simulado)'),{ic:'phone'});
ctl('G01',el=>{
 const s190=el.querySelector('.dev-190');if(s190)tap(s190,ligar190);
 leaf(el,/^Ligar 190$/).forEach(x=>tap(box(x,'.btn,.dev-190,div,span'),ligar190));
 const sos=el.querySelector('.sos,.dev-sosi');if(sos&&!sos.closest('[data-go]')){const b=sos.closest('div');b.dataset.go='G02';b.tabIndex=0}
});
ctl('G02',el=>{
 T(el,'Ligar 190',ligar190);
 T(el,'Cancelar pedido',()=>confirmar('Cancelar o pedido de ajuda?','A equipe volta pro posto. Se precisar, é só pedir de novo.','Cancelar pedido',()=>{push('Pedido cancelado','A equipe voltou pro posto.');nav('G01',{replace:true})},{no:'Manter'}));
 /* a equipe chega */
 const steps=$$('.dev-steps span',el),min=leaf(el,/^\d min$/)[0];let k=180;const tk=setInterval(()=>{if(!document.contains(el)){clearInterval(tk);return}k-=15;if(min)min.textContent=Math.max(0,Math.ceil(k/60))+' min';if(k<=0){clearInterval(tk);if(steps[2])steps[2].classList.add('on');push('A equipe chegou','Dois seguranças de colete Colorada Segura estão contigo.')}},3000);
 const card=cont(el,'.card','seguranças');if(card)tap(card,()=>sheet({t:'Quem tá indo',body:row('users','Equipe 4 · Inferior Norte','Rita e Jorge, de colete Colorada Segura')+row('pin','Saíram do posto do Portão 7','Chegam pelo corredor Norte')}));
});
ctl('G03',el=>{
 const s=st(),ta=el.querySelector('.dev-ta');if(ta&&!ta.querySelector('textarea')){const p=ta.querySelector('p');const t=document.createElement('textarea');t.rows=4;t.setAttribute('aria-label','O que aconteceu');t.placeholder='Conta o que aconteceu, do jeito que tu lembrar.';t.value=s.form['G03|txt']??(p?p.textContent.trim():'');t.style.cssText='width:100%;border:0;background:transparent;resize:none;font:500 14px/1.45 Montserrat;color:#4D0F1A;outline:none;padding:0';t.oninput=()=>{s.form['G03|txt']=t.value;save()};if(p)p.replaceWith(t);else ta.appendChild(t)}
 const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;el.appendChild(fi);
 const att=el.querySelector('.dev-att');if(att)tap(att,()=>fi.click());fi.onchange=()=>{if(fi.files[0]){if(att)att.lastChild.textContent=' 1 foto anexada';toast('Foto anexada.')}};
 T(el,'Enviar relato',b=>{const t=(el.querySelector('.dev-ta textarea')||{}).value||'';if(t.trim().length<5){toast('Conta o que aconteceu antes de enviar.');return}busy(b,A.wait(1100)).then(()=>{const p='SEG-0'+Math.floor(93+Math.random()*50);s.relatos.unshift({p,t,at:Date.now()});delete s.form['G03|txt'];save();push('Relato recebido','Protocolo '+p+'. A gente te acolhe e acompanha.');nav('G01',{replace:true})})});
 const tg=el.querySelector('.tag');if(tg)tap(tg,()=>toast('Teu relato é sigiloso: só a equipe da Colorada Segura lê.'));
});
ctl('G04',el=>{
 const s=st();
 $$('.lr,[class*=dev-p],.row',el.querySelector('.sheet')||el).filter(r=>/Lúcia|Bia/.test(r.textContent)&&r.querySelector('b')).forEach(r=>{const nm=/Lúcia/.test(r.textContent)?'Lúcia':'Bia';const ck=r.querySelector('.chk,.okc,[class*=ok],svg')&&r;
  const draw=()=>{r.style.opacity=s.volta[nm]?1:.5;const sm=$$('.pa',r)[0];if(sm)sm.textContent=(nm==='Lúcia'?'Mãe':'Amiga')+' · '+(s.volta[nm]?'recebe tua localização':'não recebe agora')};draw();
  tap(r,()=>{s.volta[nm]=!s.volta[nm];save();draw();toast(s.volta[nm]?nm+' volta a ver onde tu tá.':nm+' não vê mais tua localização.')})});
 T(el,'Cheguei bem',b=>busy(b,A.wait(800)).then(()=>{push('Que bom que tu chegou!','Avisamos a Lúcia e a Bia. O compartilhamento parou.');nav('G01',{replace:true})}));
 const tg=cont(el,'.tag','Compartilhando');if(tg)tap(tg,()=>toast('Tua localização só vai pra quem tu escolheu, até tu chegar.'));
});

/* ---------- busca e notificações ---------- */
ctl('I04',el=>{
 const s=st(),inp=el.querySelector('input.ap-srch');
 const rec={'Camisa I 2026':'L02','Inter x Minuano':'J02','Estacionamento':'D04'};
 $$('.lr',el).forEach(r=>{const t=(r.querySelector('b')||{}).textContent||'';const g=rec[t.trim()];if(g&&!r.dataset.go){r.dataset.go=g;r.tabIndex=0;if(g==='L02')r.addEventListener('click',()=>{A.st.produto='cam1';save()},true)}});
 const IDX=window.SCREENS.filter(x=>window.HF[x.id]&&!x.wide&&!/^[EOX]/.test(x.id)).map(x=>({id:x.id,n:x.n}));
 const res=document.createElement('div');res.className='col ap-res';res.style.cssText='gap:6px;margin-top:4px';
 const sheetCol=el.querySelector('.sheet .col, .sheet > div');if(sheetCol)sheetCol.prepend(res);
 const draw=()=>{const q=(inp&&inp.value||'').trim().toLowerCase();const others=[...(sheetCol?sheetCol.children:[])].filter(c=>c!==res);
  if(!q){res.innerHTML='';others.forEach(o=>o.style.display='');return}
  others.forEach(o=>o.style.display='none');const hits=IDX.filter(x=>x.n.toLowerCase().includes(q)||x.id.toLowerCase()===q).slice(0,8);
  res.innerHTML=hits.length?hits.map(h=>`<div class="lr ap-in-row" data-go="${h.id}" role="link" tabindex="0"><span class="oic sm">${I('search','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${esc(h.n)}</b><span class="pa">Abrir no Inter+</span></div><span class="chv">${I('chev','s')}</span></div>`).join(''):`<p class="pa" style="padding:10px 4px">Nada com “${esc(q)}”. Tenta “ingresso”, “bar” ou “sócio”.</p>`};
 if(inp){inp.addEventListener('input',draw);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopImmediatePropagation();const f=res.querySelector('[data-go]');if(f)nav(f.dataset.go)}},true);draw();setTimeout(()=>{if(!A.calm())inp.focus({preventScroll:true})},350)}
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();if(inp){inp.value=t==='Tudo'?'':t==='Jogos'?'jogo':t==='Loja'?'loja':t==='Notícias'?'notícia':t==='Atletas'?'elenco':'';draw()}}));
});
ctl('I05',el=>{
 const s=st();const items=$$('.ux6-nl>*,.lr',el.querySelector('.sheet')||el).filter(x=>x.querySelector('b'));
 const lidas=()=>items.forEach(x=>{$$('.dot,.ux6-dot,[class*=unr],i.on',x).forEach(d=>d.style.visibility='hidden');x.style.opacity=.78});
 if(s.lidas)lidas();
 T(el,'Marcar como lidas',()=>{s.lidas=true;save();lidas();toast('Tudo marcado como lido.')});
 items.forEach(x=>{if(x.dataset.go)return;const t=x.textContent;const g=/Vendas|ingresso/i.test(t)&&!/pontos/.test(t)?'J02':/pedido/i.test(t)?'L05':/Treino/i.test(t)?'N05':/Ouvidoria/i.test(t)?'A05':/pontos/i.test(t)?'P01':/QR|portão/i.test(t)?'J08':null;if(g){x.dataset.go=g;x.tabIndex=0}});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();items.forEach(x=>{const tx=x.textContent;const show=t==='Todas'||(t==='Jogos'&&/jogo|Treino|Escala|gol/i.test(tx))||(t==='Ingressos'&&/ingresso|Vendas|QR/i.test(tx))||(t==='Loja'&&/pedido|loja|camisa/i.test(tx));x.style.display=show?'':'none'})}));
});

/* ---------- estados do app ---------- */
ctl('X01',el=>{const c=el.querySelector('.card');if(c)tap(c,()=>nav('I01',{root:true}));setTimeout(()=>{if(A.cur==='X01')nav('I01',{replace:true})},2600)});

/* ---------- operação do clube ---------- */
ctl('O01',el=>{
 const s=st();rb(el,'lantern').forEach(h=>tap(h,()=>{h.classList.toggle('ap-on');toast(h.classList.contains('ap-on')?'Lanterna ligada.':'Lanterna desligada.')}));
 setText(el,'1.284',num(s.ops.lidos));
 T(el,'Digitar código',()=>sheet({t:'Digitar código do ingresso',body:'<input class="ap-tx" inputmode="numeric" placeholder="000 000 000" aria-label="Código do ingresso">',acts:[{t:'Conferir',ic:'check',fn:(c,r)=>{const v=r.querySelector('input').value.replace(/\D/g,'');if(v.length<6){toast('O código tem 9 números.');return false}c();s.ops.lidos++;save();nav('O02')}}]}));
 T(el,'Ver fila',()=>sheet({t:'Fila do Portão 7',s:'Agora',body:kv([['Esperando','42 pessoas'],['Tempo médio','3 min'],['Catracas ativas','4 de 5']])}));
});
function rb(el,ic){return $$(`[data-ic=${ic}]`,el)}
ctl('O02',el=>{const s=st();const t=setTimeout(()=>{if(A.cur==='O02'){s.ops.lidos++;save();nav('O01',{replace:true})}},3200);
 const p=el.querySelector('.card');if(p)tap(p,()=>sheet({t:'Ingresso conferido',body:kv([['Nome',s.user.nome],['Tipo','Inteira · Sócia'],['Setor','Inf. Norte · A-14'],['Hora',hhmm()]])}))});
ctl('O03',el=>{
 const s=st(),o=s.ops;
 const cards=$$('.dev-qcard',el);
 $$('.btn',el).forEach(b=>{const t=b.textContent.trim();const m=t.match(/(\d{3})/);
  if(/Começar a preparar/.test(t))tap(b,x=>busy(x,A.wait(500)).then(()=>{toast('Senha 084 em preparo. O torcedor recebeu aviso.');x.querySelector('span:last-of-type').textContent='Saiu pra entrega';x.onclick=null}));});
 leaf(el,/^Preparar senha \d{3}$/).forEach(x=>{const n=x.textContent.match(/\d{3}/)[0];const b=box(x,'.btn,.dev-qsn,span,div');tap(b,()=>{o.prep.push(n);o.fila=o.fila.filter(f=>f!==n);save();x.textContent='Em preparo · '+n;b.style.opacity=.6;toast('Senha '+n+' em preparo.')})});
 leaf(el,/^Desfazer$/).forEach(x=>tap(box(x,'span,div'),()=>{const n=o.prep.pop();save();toast(n?'Senha '+n+' voltou pra fila.':'Nada pra desfazer.');refresh()}));
 leaf(el,/Pausar pedidos novos/).forEach(x=>tap(box(x,'span,div,.rbtn'),()=>{o.pausa=!o.pausa;save();toast(o.pausa?'Pedidos novos pausados. O app mostra “Bar Norte 1 fechado agora”.':'Pedidos novos liberados.')}));
 leaf(el,/Trocar ponto de venda/).forEach(x=>tap(box(x,'span,div,.rbtn'),()=>sheet({t:'Ponto de venda',body:['Bar Norte 1','Bar Norte 2','Quiosque Gigante'].map(b=>row('food',b,b==='Bar Norte 1'?'Agora':'','','data-b')).join(''),open:(r,c)=>$$('[data-b]',r).forEach(b=>b.onclick=()=>{c();toast('Agora: '+b.querySelector('b').textContent+'.')})})));
 if(o.pausa){const h=el.querySelector('.scr');}
});
ctl('O04',el=>{
 const s=st();rb(el,'bell').forEach(h=>tap(h,()=>toast('Alertas sonoros ligados.')));
 T(el,'Atender pedido',b=>busy(b,A.wait(600)).then(()=>{s.ops.atendido=true;save();b.querySelector('span:last-of-type').textContent='Equipe 4 a caminho';b.classList.add('s2');push('Pedido SEG-0092 atendido','Equipe 4 saiu do posto do Portão 7.')}));
 leaf(el,/^1 pedido agora$/).forEach(x=>tap(box(x,'span,div'),()=>toast('1 pedido aberto, no Inferior Norte.')));
 $$('.dev-orow',el).forEach(r=>tap(r,()=>sheet({t:(r.querySelector('b')||{}).textContent||'Caso',body:`<p class="ap-p">${esc([...r.querySelectorAll('.pa,span')].map(x=>x.textContent).join(' · '))}</p>`})));
});
})();
/* ---------- últimos pontos do inventário ---------- */
(function(){
const A=window.AP,{ctl,on,btnByText,busy,$,$$,toast,push,nav,save,sheet,refresh,esc}=A;
const tap=(x,fn)=>{if(x)on(x,fn);return x};
const I=(n,c='')=>FC.H.i(n,c);
ctl('J01',el=>{$$('.lrow',el).forEach(r=>{if(r.dataset.go)return;const t=r.textContent;if(/13\s*DEZ|Copa/.test(t)){r.dataset.go='J02';r.tabIndex=0;return}
 tap(r,()=>{const s=A.D(),k='fora06';s.lembretes[k]=!s.lembretes[k];save();toast(s.lembretes[k]?'Jogo fora: a venda é do mandante. A gente te avisa quando abrir.':'Aviso desligado.')})})});
ctl('D01,D04',el=>{$$('.card.wcard',el).forEach(c=>{if(!c.dataset.go){c.dataset.go='J02';c.tabIndex=0;c.setAttribute('role','link')}})});
ctl('S03',el=>{const c=$$('.card.wcard',el)[0];if(c&&!c.dataset.act)tap(c,()=>nav('back'))});
ctl('S06',el=>{const r=$$('.rcard',el).pop();if(r)tap(r,()=>sheet({t:'Como a gente calcula',body:'<p class="ap-p">Tu paga só a diferença entre os planos pelos dias que faltam até o fim do mês. Do mês que vem em diante, vale o valor cheio do plano novo.</p>'}))});
ctl('N06',el=>{const g=el.querySelector('.ui6-game');if(g)tap(g,()=>{const b=btnByText(el,'Ingressos');if(b)b.click()})});
ctl('A03',el=>{$$('.chv',el).forEach(c=>{const r=c.closest('.lr,div');if(r&&!r.closest('[data-go],[data-act]')){r.dataset.go='A05';r.tabIndex=0}})});
ctl('G01',el=>{const t=$$('.tile',el).find(x=>/Pontos seguros/.test(x.textContent));if(t&&!t.dataset.go){t.dataset.go='D03';t.tabIndex=0;t.setAttribute('role','link')}});
ctl('X03',el=>{$$('.tghost',el).forEach(g=>g.dataset.go='J07');const t=$$('.ticket:not(.tghost)',el)[0];if(t){t.dataset.go='J08';t.tabIndex=0}});
ctl('O03',el=>{
 const s=A.D(),o=s.ops;
 tap(el.querySelector('[aria-label^="Trocar ponto de venda"]'),()=>sheet({t:'Ponto de venda',body:['Bar Norte 1','Bar Norte 2','Quiosque Gigante'].map(b=>`<button class="ap-row" data-b="${b}"><span class="ic">${I('food')}</span><span class="grow"><b>${b}</b>${b==='Bar Norte 1'?'<small>Agora</small>':''}</span></button>`).join(''),open:(r,c)=>$$('[data-b]',r).forEach(b=>b.onclick=()=>{c();toast('Agora: '+b.dataset.b+'.')})}));
 const pz=el.querySelector('[aria-label="Pausar pedidos novos"]');if(pz){pz.classList.toggle('ap-on',!!o.pausa);tap(pz,()=>{o.pausa=!o.pausa;save();pz.classList.toggle('ap-on',o.pausa);toast(o.pausa?'Pedidos novos pausados. O app mostra “fechado agora”.':'Pedidos novos liberados.')})}
 $$('[aria-label="Outros pedidos recebidos"] > *',el).forEach(r=>{const n=(r.textContent.match(/\d{3}/)||[''])[0];const done=o.prep.includes(n);if(done)r.style.opacity=.55;
  tap(r,()=>{if(o.prep.includes(n)){toast('Senha '+n+' já tá em preparo.');return}o.prep.push(n);save();r.style.opacity=.55;toast('Senha '+n+' foi pra Preparando.');const tab=$$('.dev-qtabs i',el);if(tab[1])tab[1].textContent=5+o.prep.length})});
 const tabs=$$('.dev-qtabs [role=tab]',el);tabs.forEach(t=>tap(t,()=>{tabs.forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t)});if(!/Recebidos/.test(t.textContent))toast(t.textContent.replace(/\d+/,'').trim()+': '+(/Prepar/.test(t.textContent)?5+o.prep.length:3)+' pedidos.')}));
 const un=$$('.dev-qsnack b[role=button]',el)[0];if(un)tap(un,()=>{const sn=el.querySelector('.dev-qsnack');sn.style.opacity=0;toast('Senha 081 voltou pra Saiu pra entrega.')});
});
})();
/* ---------- Modo Jogo: o botão de ligar funciona e fica salvo (D02, D03) ---------- */
(function(){
const A=window.AP,{ctl,on,$,$$,toast,nav,save}=A;
const ligado=()=>A.D().modoJogo!==false;
ctl('D02',el=>{
 const t=el.querySelector('.sheet .toggle');if(!t)return;const row=t.parentElement;const tiles=$$('.sheet .rcard',el);
 const draw=()=>{const on_=ligado();t.classList.toggle('off',!on_);row.setAttribute('aria-checked',on_);tiles.forEach(c=>{c.style.opacity=on_?'':'.45';c.style.pointerEvents=on_?'':'none'});
  let h=el.querySelector('.ap-mj');if(!on_&&!h){(tiles[0]&&tiles[0].parentElement||row).insertAdjacentHTML('afterend','<p class="pa ap-mj" style="margin:4px 2px 0">Modo Jogo desligado. Liga pra ver teu lugar, o bar mais perto e a escalação até o apito final.</p>')}else if(on_&&h)h.remove()};
 row.setAttribute('role','switch');row.tabIndex=0;row.style.cursor='pointer';
 on(row,()=>{A.D().modoJogo=!ligado();save();draw();toast(ligado()?'Modo Jogo ligado até o apito final.':'Modo Jogo desligado.')});
 draw();
});
ctl('D03',el=>{if(ligado())return;const sh=el.querySelector('.sheet .scrl>div, .sheet>div');if(!sh)return;
 sh.insertAdjacentHTML('afterbegin','<div class="hint ap-mjoff" role="button" tabindex="0" data-act="1" style="margin-bottom:10px;cursor:pointer"><span>Modo Jogo desligado. <b style="color:#992132">Ligar agora</b></span></div>');
 const b=el.querySelector('.ap-mjoff');b.addEventListener('click',e=>{e.stopPropagation();A.D().modoJogo=true;save();b.remove();toast('Modo Jogo ligado até o apito final.')})});
})();
/* ---------- nenhuma tela sem saída: voltar ou fechar onde faltava ---------- */
(function(){
const A=window.AP,{ctl,on,$,$$,nav}=A;
const RB=(ic,lbl,st)=>`<span class="rbtn ap-exit" data-ic="${ic}" role="button" tabindex="0" aria-label="${lbl}" style="position:absolute;top:58px;z-index:12;${st}">${FC.H.i(ic)}</span>`;
function saida(el,o){const scr=el.querySelector('.scr')||el.querySelector('.hdesk');if(scr&&getComputedStyle(scr).position==='static')scr.style.position='relative';if(!scr||scr.querySelector('.ap-exit'))return;
 scr.insertAdjacentHTML('beforeend',RB(o.ic||'back',o.lbl||(o.ic==='x'?'Fechar':'Voltar'),(o.side==='right'?'right:20px;':'left:20px;')+(o.st||'')));
 const b=scr.querySelector('.ap-exit');on(b,()=>{if(o.go)nav(o.go,o.root?{root:true}:{});else if(history.length>1&&A.cur!==o.base)nav('back');else nav('I01',{root:true})});
 (o.shift||[]).forEach(([sel,prop,val])=>{const x=scr.querySelector(sel);if(x)x.style[prop]=val})}
ctl('E02',el=>saida(el,{go:'E01',root:true,shift:[[':scope>.crest, :scope>svg.crest, :scope>[class*=crest]','left','76px']]}));
ctl('E02',el=>{const c=el.querySelector('.scr [style*="left:20px;top:58px"]:not(.ap-exit)');if(c)c.style.left='76px'});
ctl('D02',el=>saida(el,{ic:'x',lbl:'Fechar',st:'background:#fff;color:#992132'}));
ctl('S02',el=>saida(el,{shift:[['.tt','left','76px']]}));
ctl('L04',el=>saida(el,{ic:'x',lbl:'Fechar e voltar pra Loja',go:'L01',root:true,shift:[['.scr>.col','top','112px']]}));
ctl('G02',el=>saida(el,{ic:'x',side:'right',lbl:'Fechar (o pedido continua)',go:'G01'}));
ctl('X04',el=>saida(el,{lbl:'Voltar pro pagamento'}));
ctl('X05',el=>saida(el,{ic:'x',side:'right',lbl:'Fechar'}));
ctl('O05',el=>saida(el,{lbl:'Voltar',side:'right',st:'top:18px;width:56px;height:56px'}));
ctl('N03',el=>{const scr=el.querySelector('.scr');if(!scr)return;scr.insertAdjacentHTML('beforeend','<span class="ap-exit ap-unlock" role="button" tabindex="0" style="position:absolute;left:50%;bottom:34px;transform:translateX(-50%);z-index:12;display:inline-flex;align-items:center;height:44px;padding:0 20px;border-radius:999px;background:rgba(255,255,255,.92);color:#992132;font:700 14px Montserrat;cursor:pointer">Abrir o Inter+</span>');on(scr.querySelector('.ap-unlock'),()=>nav('I01',{root:true}))});
})();
