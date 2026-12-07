/* ===== Inter+ · conta nova = primeiro acesso (pedido direto do Mestre, 03/12) =====
   Quem passa pelo cadastro (E01 → E03 → E07 → E04 "Criar conta" → E05) entra numa conta nova: AP.st.novo = true
   (SEED_NOVO, em app.js). Aqui cada tela ganha a cara de primeiro acesso, sem nada da conta de exemplo do Edu:
   - nvHF(id): troca ou ajusta o desenho da tela ANTES do comportamento dela (assim os fluxos já leem a tela certa);
   - nv(ids): acerta textos DEPOIS do comportamento (pontos, carteira, prêmios);
   - AP.guarda: telas que só fazem sentido com dado (ingresso aberto, vaga, pedido) levam pro vazio ou pra comprar.
   Estados vazios no visual do X02 (bolinha rosa, título, uma linha e o próximo passo), texto curto, "tu" e "pra". */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,esc,$,$$,toast,nav,save,brl,num}=A;
const H=FC.H,{BLOBS,SB,TT,SHEET,HI,RB,TAG,BTN,CREST,VS,R,AV}=H,{TOPROW}=window.HFH;
const I=(n,c='')=>H.i(n,c);
const NV=()=>!!(A.st&&A.st.novo);
const S=()=>A.D?A.D():A.st;
const tk=()=>{const s=A.st;return Math.max(0,(s.ingressos??0)-(s.tkVenda||0)-(s.tkTransf||0))};
const g=(m,f,n)=>A.gen(m,f,n);

/* estado vazio: a mesma peça do X02 */
const VZ=(ic,t,p,btn,go,o={})=>`<div class="col ac tc nv-vz" style="padding:${o.pt??36}px 6px 0;gap:12px"><span class="empty">${I(ic)}</span><h3 class="tw" style="font-size:${o.fs||22}px">${t}</h3><p class="pa" style="font-size:13.5px;max-width:290px;margin:0">${p}</p>${btn?`<div class="btn nv-go" data-go="${go}" role="link" tabindex="0" style="width:100%;margin-top:6px">${o.ic?I(o.ic):''}<span>${btn}</span></div>`:''}${o.extra||''}</div>`;

/* estado vazio direto na folha branca: com a margem lateral das outras folhas */
const SVZ=(...a)=>`<div class="col" style="padding:0 22px">${VZ(...a)}</div>`;
/* desenho → fragmento → desenho (pra ajustar a tela antes do comportamento) */
const frag=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content};
const html=f=>{const d=document.createElement('div');d.appendChild(f);return d.innerHTML};
const txt=(r,from,to)=>{const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.nodeValue.includes(from))n.nodeValue=n.nodeValue.split(from).join(to)}};
function nvHF(id,fn,cond=NV){const o=HF[id];if(!o)return;HF[id]=()=>{if(!cond())return o();
 let h;try{h=fn(o)}catch(e){console.error('novo',id,e);return o()}return h}}
/* ajusta o desenho original */
const ajusta=(o,fn)=>{const f=frag(o());fn(f);return html(f)};
const nv=(ids,fn)=>ctl(ids,el=>{if(NV())fn(el)});

/* ---------- caminhos que precisam de dado: levam pro vazio ou pra comprar ---------- */
A.guarda=t=>{const s=A.st;if(!s||!s.novo)return t;
 if(['J08','J09','J10'].includes(t)&&!tk())return 'J07';
 if(['D01','D02'].includes(t)&&!tk())return 'J02';
 if(t==='D05'&&!s.vaga)return 'D04';
 if(t==='D08'&&!s.bar)return 'D07';
 if(['L04','L07'].includes(t)&&!s.ultimoPedido)return 'L05';
 if(['S06','S07','S09'].includes(t)&&!(s.socio&&s.socio.ativo))return 'S01';
 if(['F04','F05','F06','F07','F08'].includes(t))return 'F01';
 if(t==='C04'&&!s.comp)return 'C01';
 if(t==='X03'&&!tk())return 'J07';
 return t};

/* ---------- E05 · boas-vindas no gênero de quem se cadastrou ---------- */
nv('E05',el=>{const tt=el.querySelector('.tt');if(!tt)return;const [a,b]=[...tt.children];
 if(a)a.textContent=g('Bem-vindo,','Bem-vinda,','Boas-vindas,');if(b)b.textContent=g('colorado!','colorada!','ao Inter+!')});

/* ---------- I01 · Início ---------- */
nvHF('I01',o=>ajusta(o,f=>{txt(f,'Bom te ver de novo','Que bom que tu chegou')}));
nv('I01,I06',el=>{const s=A.st;const b=$$('b',el).find(x=>/^[\d.]+ pontos$/.test(x.textContent.trim()));if(!b)return;
 b.textContent=num(s.pts)+(s.pts===1?' ponto':' pontos');const sp=b.nextElementSibling;if(sp&&!s.pts)sp.textContent='Faz o check-in no próximo jogo pra começar'});

/* ---------- I02 · Início no dia de jogo (sem ingresso: dá pra comprar) ---------- */
nvHF('I02',o=>ajusta(o,f=>{
 const t=f.querySelector('.mo-tk');if(t)t.outerHTML=`<div class="card wcard" data-go="J02" role="link" tabindex="0" aria-label="Inter x Minuano, domingo 29/11 às 18h30: ver o jogo" style="padding:16px 20px 18px">${VS(48)}<div class="col ac" style="gap:2px"><b class="dp">Dom · 29/11 · 18h30</b><span class="pa">Beira-Rio · ainda tem ingresso à venda</span></div></div>`;
 const q=[...f.querySelectorAll('.btn')].find(b=>/Abrir QR/.test(b.textContent));if(q){q.outerHTML=`<div class="btn" data-go="J02" role="link" tabindex="0" style="width:100%">${I('ticket')}<span>Comprar ingresso</span></div>`}
 const v=[...f.querySelectorAll('.short')].find(x=>/Minha vaga/.test(x.textContent));if(v){txt(v,'Minha vaga','Estacionar');txt(v,'Placa IHU-2B19','Reservar vaga');v.dataset.go='D04';v.setAttribute('role','link');v.tabIndex=0}
 const bar=[...f.querySelectorAll('.short')].find(x=>/Pedir no bar/.test(x.textContent));if(bar){bar.dataset.go='D06';bar.setAttribute('role','link');bar.tabIndex=0}
}),()=>NV()&&!tk());

/* ---------- I06 · Minha carteira (janela) ---------- */
nvHF('I06',o=>ajusta(o,f=>{const jan=f.querySelector('.ux-jan');if(!jan)return;
 [...jan.children].forEach(k=>{if(k.matches('.ticket,.btn')||(k.matches('p.pa')&&/sem internet/.test(k.textContent)))k.remove()});
 jan.insertAdjacentHTML('beforeend',VZ('ticket','Nada na tua carteira ainda','Quando tu comprar ingresso, virar sócio ou reservar vaga, fica tudo aqui, pronto pra abrir no portão.','Ver próximos jogos','J01',{pt:6,fs:20,ic:'ticket'}))}),()=>NV()&&!tk());

/* ---------- J01 e J02 · jogos (quem ainda não é sócio compra como torcedor) ---------- */
nvHF('J01',o=>ajusta(o,f=>txt(f,'Sócio Vermelho compra primeiro','Sócio compra primeiro')),()=>NV()&&!(A.st.socio&&A.st.socio.ativo));
nvHF('J02',o=>ajusta(o,f=>{const ps=[...f.querySelectorAll('.opt.ds-plan')];if(!ps.length)return;
 ps[0].insertAdjacentHTML('beforebegin',`<div class="opt ds-plan on"><span class="oic">${I('check','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Torcedor</b><span class="pa">Aberta agora</span></div>${TAG('Pra ti')}</div>
<div class="opt ds-plan nv-soc" data-go="S02" role="link" tabindex="0"><span class="oic">${I('star','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Sócio</b><span class="pa">Compra 48 h antes e paga menos</span></div><span class="lnk" style="font-size:13px">Ver planos</span></div>`);
 ps.forEach(p=>p.remove())}),()=>NV()&&!(A.st.socio&&A.st.socio.ativo));

/* ---------- J03 e J05 · quem vai: só a pessoa (a família entra quando ela cadastrar) ---------- */
const soEu=f=>{const fam=[...f.querySelectorAll('.opt.ds-fam')];fam.slice(1).forEach(x=>x.remove());
 const bar=f.querySelector('.ds-bar .pa');if(bar)bar.textContent='1 ingresso';$$('.ds-bar .price,.ds-bar .ds-bv',f).forEach(x=>x.textContent='R$ 60');
 /* família que a pessoa cadastrou (F02) também pode ir junto */
 const fs=(A.st.familia||[]);if(fam[0]&&fs.length)fam[0].insertAdjacentHTML('afterend',fs.map(p=>{const n=p.nome.split(' ')[0],ad=/^\d+/.test(p.idade)&&parseInt(p.idade)>=12;return `<div class="opt ds-fam" data-meia="${ad?0:1}"><span class="av ap-ini" style="width:38px;height:38px;font-size:14px" aria-hidden="true">${esc(p.nome.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase())}</span><div class="col grow"><b class="ln" style="font-size:14px">${esc(n)}</b><span class="pa">${esc(p.rel)} · ${esc(p.idade)} · ${ad?'inteira':'meia'}</span></div><b class="ds-pp"></b><span class="chk"></span></div>`}).join(''))};
nvHF('J03',o=>ajusta(o,soEu));
nvHF('J05',o=>ajusta(o,f=>{soEu(f);txt(f,'Cartão •••• 4321','Cartão de crédito');txt(f,'Crédito · salvo','Tu cadastra na hora');txt(f,'· 3 ingressos','· 1 ingresso')}));

/* ---------- J07 · Meus ingressos (vazio → Jogos) ---------- */
nvHF('J07',()=>HF.X02().replace('class="col ac tc"','class="col ac tc nv-vz"').replace('<div class="btn"','<div class="btn" data-go="J01" role="link" tabindex="0"'),()=>NV()&&!tk());
nv('J07',el=>{if(!el.querySelector('.nv-vz'))return;
 el.addEventListener('ap:sel',e=>{if(!e.target.closest('.ds5-catr'))return;$$('.ap-past',el).forEach(x=>x.remove());const past=e.target.textContent.trim()==='Passados';
  const h=el.querySelector('.nv-vz h3'),p=el.querySelector('.nv-vz p');if(h)h.textContent=past?'Nenhum jogo ainda':'Ainda sem ingressos';if(p)p.textContent=past?'Os jogos que tu for com o Inter+ aparecem aqui, com o placar.':'Quando tu comprar, eles aparecem aqui, prontos pra abrir no portão.'})});

/* ---------- C01 · Carteira e C03 · Pagar contas ---------- */
nv('C01',el=>{const s=A.st,col=el.querySelector('.sheet .col');if(!col)return;
 if(!s.contas.length){const tg=col.querySelector('.tag');if(tg)tg.style.display='none';const p=$$('p.pa',col)[0];if(p)p.textContent='Nenhuma conta por aqui. Quando tiver mensalidade ou outra conta do clube, ela aparece aqui.'}
 if(!s.movs.length){const h=$$('h3',col)[1];if(h)h.insertAdjacentHTML('afterend',`<p class="pa" style="margin:6px 2px 2px">Nada ainda. Adiciona saldo com Pix e paga o bar e a loja sem fila.</p>`)}});
nv('C03',el=>{if(A.st.contas.length)return;const col=el.querySelector('.sheet .col');if(!col)return;
 col.innerHTML=VZ('wallet','Nada pra pagar','Quando tiver mensalidade de sócio ou outra conta do clube, ela aparece aqui pra pagar tudo junto.','Ver minha carteira','C01',{pt:30})});

/* ---------- Sócio: S01, S04, S05 (ainda não é sócio → Planos) ---------- */
const naoSocio=()=>NV()&&!(A.st.socio&&A.st.socio.ativo);
nvHF('S01',()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
${TT('Tu ainda',g('não é sócio','não é sócia','não é sócio'),'top:122px')}${R.star('right:34px;top:136px',26)}
<div class="card ui-mc nv-socio" style="position:absolute;left:20px;right:20px;top:228px">${CREST(46)}<div class="col grow"><b class="ui-mct">Sócio compra antes</b><span class="ui-mcs">Ingresso 48 h antes e até 50% mais barato</span></div></div>
${SHEET(346,`<div class="col" style="padding:34px 22px 0;gap:12px">
<div class="row sp"><h3 class="tw" style="font-size:18px">O que tu ganha</h3><span class="pa">a partir de R$ 39,90/mês</span></div>
<div class="g3" style="gap:10px">${[['ticket','Prioridade','48 h antes'],['tag','Desconto loja','até 15%'],['mapi','Tour','Meia'],['vote','Eleições','Tu vota'],['qr','Check-in','+75 pontos'],['tv','Inter TV','Exclusivos']].map(([ic,t,s])=>`<div class="tile r ui-tile" data-go="S02" role="link" tabindex="0">${I(ic)}<span>${t}</span><small>${s}</small></div>`).join('')}</div>
<div class="btn" data-go="S02" role="link" tabindex="0" style="width:100%;margin-top:4px">${I('star')}<span>Ver planos</span></div></div>`)}${HI(1)}</div>`,naoSocio);
nvHF('S04',()=>`<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
${TT('Carteirinha','de sócio','top:122px')}${R.star('right:34px;top:136px',26)}
${SHEET(236,SVZ('card','Tua carteirinha mora aqui',g('Quando tu virar sócio','Quando tu virar sócia','Quando tu virar sócio')+', ela aparece aqui com o QR e abre até sem internet.','Ver planos','S02',{ic:'star',pt:58}))}${HI(1)}</div>`,naoSocio);
nvHF('S05',()=>`<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(RB('back'))}
${TT('Tuas','mensalidades','top:122px')}
${SHEET(236,SVZ('clock','Nenhuma mensalidade',g('Quando tu virar sócio','Quando tu virar sócia','Quando tu virar sócio')+', as mensalidades e os comprovantes ficam aqui.','Ver planos','S02',{ic:'star',pt:58}))}${HI(1)}</div>`,()=>NV()&&!A.st.contas.some(c=>c.k==='men'));

/* ---------- F01 · Família: só a pessoa, e o convite pra adicionar quem vai junto ---------- */
nvHF('F01',()=>{const s=S(),n=1+s.familia.length,nm=s.user.nome||'Torcedor';
 return `<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>${n} ${n>1?'pessoas':'pessoa'}</span>`)}
${TT('Minha','família','top:122px')}${R.star('right:34px;top:150px',26)}
${SHEET(232,`<div class="col" style="padding:30px 22px 0;gap:0">
<div class="lr wr-p">${AV('av_edu.jpg',46)}<div class="col grow" style="gap:5px"><b class="ln">${esc(nm.split(' ')[0])} · titular</b><div class="row" style="gap:8px"><span class="wr-st">${s.socio&&s.socio.ativo?esc(g('Sócio ','Sócia ')+s.socio.plano):'Torcedor'}</span><span class="pa">Tu</span></div></div><span class="chv">${I('chev','s')}</span></div>
${s.familia.length?BTN('Adicionar pessoa','plus','width:100%;margin-top:16px'):VZ('users','Adiciona quem vai contigo','Filho, pai, mãe ou quem tu leva pro Beira-Rio. Bebê entra só com nome e data de nascimento.','Adicionar pessoa','F02',{ic:'plus',pt:26,fs:20})}
</div>`)}${HI(1)}</div>`});

/* ---------- U01 · Meu perfil: 0 · 0 · 0 e a primeira memória ---------- */
nvHF('U01',o=>ajusta(o,f=>{const s=A.st,mem=s.mem||[];
 const nb=[...f.querySelectorAll('.ds7-nums b')];if(nb[0])nb[0].textContent=String(mem.length);if(nb[1])nb[1].textContent=String(s.amigos||0);if(nb[2])nb[2].textContent=String(s.jogos||0);
 const nl=[...f.querySelectorAll('.ds7-nums span')];if(nl[0]&&mem.length===1)nl[0].textContent='memória';
 const hls=[...f.querySelectorAll('.ds7-hl')];hls.forEach(h=>{if(!/Novo/.test(h.textContent))h.remove()});
 const nm=mem.filter(x=>x.v==='mod').length,gn=f.querySelector('.ds11-gnote');
 if(gn){if(!nm)gn.remove();else{const b=gn.querySelector('b');if(b)b.textContent=nm+(nm>1?' memórias em análise.':' memória em análise.')}}
 const grid=f.querySelector('.ds7-grid');if(grid){grid.innerHTML='';if(!mem.length)grid.insertAdjacentHTML('afterend',VZ('cam','Publica tua primeira memória','A foto do jogo, a família no estádio, aquele ingresso guardado. Tu escolhe quem vê.','Nova memória','U03',{ic:'plus',pt:14,fs:20}))}}));
nv('U01',el=>{$$('.ds7-tabs>span',el).forEach((t,k)=>t.addEventListener('ap:sel',()=>{const e=el.querySelector('.ap-empty'),vz=el.querySelector('.nv-vz');if(vz)vz.style.display=k?'none':'';if(!e||!k)return;
  e.innerHTML=k===1?'<b class="ln" style="display:block;margin-bottom:4px">Nenhum item raro ainda</b>Camisa, bola ou ingresso antigo: guarda aqui com a história.':'<b class="ln" style="display:block;margin-bottom:4px">Nenhum selo ainda</b>Faz o check-in no Beira-Rio pra ganhar o primeiro.'}))});

/* ---------- U04 · Torcedores: sem família nem indicação de exemplo ---------- */
nvHF('U04',o=>ajusta(o,f=>{const s=A.st;
 const tg=[...f.querySelectorAll('.tag')].find(t=>/Santa Rosa/.test(t.textContent));if(tg&&!s.user.cidade)tg.lastChild.textContent='Perto de ti';
 const sg=f.querySelector('.ds7-sugs');const ini=(t,v='')=>`<span class="ds7-ini ${v}" style="width:58px;height:58px;font-size:20px" aria-hidden="true">${t}</span>`,ring=(x,n)=>`<span class="ds7-ring ${n?'new':''}" style="width:66px;height:66px">${x}</span>`;
 const sug=(av,n,t)=>`<div class="ds7-sug">${av}<b class="ln">${n}</b><span class="pa">${t}</span><span class="ds7-fo" role="button" aria-pressed="false">Seguir</span></div>`;
 if(sg)sg.innerHTML=sug(ring(ini('JM'),1),'Júlia Martins','Torcedora do Inter')+sug(ring(ini('RS'),1),'Rafael Souza','Torcedor do Inter')+sug(ring(ini(I('users'),'c')),'Consulado SR','214 sócios');
 if(!s.user.cidade)txt(f,'Memórias de Santa Rosa','Memórias públicas')}));

/* ---------- U05 · Ver memória: só as da pessoa ---------- */
nvHF('U05',o=>{const s=A.st,m=(s.mem||[]).find(x=>x.id===s.memAberta)||(s.mem||[])[0];
 if(!m)return `<div class="scr">${BLOBS(1)}${SB()}${TOPROW(RB('back'))}${TT('Tuas','memórias','top:122px','c')}
${SHEET(176,SVZ('cam','Nenhuma memória ainda','A foto do jogo, a família no estádio, aquele ingresso guardado. Tu escolhe quem vê.','Publicar memória','U03',{ic:'plus',pt:70}))}${HI(1)}</div>`;
 if(s.memAberta!==m.id){s.memAberta=m.id;save()}
 return ajusta(o,f=>{const ps=[...f.querySelectorAll('.ds7-post')];ps.slice(1).forEach(p=>p.remove());$$('.ds7-sep',f).forEach(x=>x.remove())})});

/* ---------- Pontos: P01 e P03 ---------- */
const NIV=[[0,'Torcedor'],[300,'Arquibancada'],[700,'Colorado'],[1000,'Colorado raiz'],[1500,'Lenda do Beira-Rio']];
nv('P01',el=>{const p=A.st.pts||0;let k=0;NIV.forEach(([v],j)=>{if(p>=v)k=j});
 const big=$$('b',el).find(b=>/76px/.test(b.getAttribute('style')||''));if(big)big.textContent=num(p);
 const tg=$$('.tag',el).find(t=>/Nível/.test(t.textContent));if(tg)tg.lastChild.textContent='Nível '+(k+1)+' · '+NIV[k][1];
 const lv=el.querySelector('.ux5-lv');if(lv)lv.textContent=k<4?'Faltam '+num(NIV[k+1][0]-p)+' pro nível '+(k+2):'Tu chegou no nível 5!';
 const lib=el.querySelector('.ux5-lib');if(lib&&p<1300){const t=lib.querySelector('.tag');if(t){t.classList.remove('ok');t.lastChild.textContent='Faltam '+num(1300-p)}const pb=lib.querySelector('.pbar i');if(pb)pb.style.width=Math.round(p/1300*100)+'%'}
 const nx=el.querySelector('.ux5-nx .ux5-pts');if(nx)nx.textContent='faltam '+num(Math.max(0,2200-p));
 const hd=el.querySelector('.ux5-hd h3');if(hd&&/Como tu ganhou/.test(hd.textContent)){hd.textContent=p?'Como tu ganhou':'Como ganhar pontos';
  const rows=$$('.hrow',el),box=rows[0]&&rows[0].parentElement;if(!p&&box){rows.forEach(r=>r.remove());
   box.insertAdjacentHTML('beforeend',[['qr','Check-in no Beira-Rio','No próximo jogo, com ingresso','+50','J02'],['trophy','Palpite do jogo','Acerta o placar antes do apito','+10','J12'],['star','Quiz do Inter','5 perguntas sobre o clube','+40','P02'],['cam','Primeira memória','Uma foto no teu perfil','+10','U03']].map(([ic,a,b,c,go])=>`<div class="hrow" data-go="${go}" role="link" tabindex="0"><span class="oic sm">${I(ic,'s')}</span><div class="col grow"><b class="ln" style="font-size:13.5px">${a}</b><span class="pa">${b}</span></div><b class="ln" style="color:#992132">${c}</b></div>`).join(''))}}});
nv('P03',el=>{const p=A.st.pts||0;$$('.pcard',el).forEach(c=>{const t=c.querySelector('.tag.ok,.tag');const f=c.querySelector('.ds5-falta');if(t&&/Liberado/.test(t.textContent)&&p<1300)t.parentElement.remove();if(f&&p<1300)f.classList.remove('ok')})});

/* ---------- Loja: L03 sacola vazia e L05 pedidos ---------- */
nvHF('L03',o=>ajusta(o,f=>{const cl=f.querySelector('.ux-cl');if(cl)cl.remove();txt(f,'3 produtos · frete grátis','Nada na sacola ainda');
 const sh=f.querySelector('.sheet');if(sh)sh.outerHTML=SHEET(180,SVZ('bag','Tua sacola tá vazia','Escolhe a camisa nova, a bola ou o boné oficial e eles aparecem aqui.','Ver a loja','L01',{ic:'bag',pt:56}))}),()=>NV()&&!A.st.cart.length);
nvHF('L05',o=>ajusta(o,f=>{const s=A.st;$$('.ux-or',f).forEach(x=>x.remove());const sec=[...f.querySelectorAll('.ux-sec')];sec.slice(1).forEach(x=>x.remove());
 $$('.chip .ux-n',f).forEach(x=>x.textContent='0');
 if(s.pedidos.length){if(sec[0])sec[0].textContent='Teus pedidos'}
 else{if(sec[0])sec[0].remove();const col=f.querySelector('.sheet .col');if(col)col.insertAdjacentHTML('beforeend',VZ('bag','Nenhum pedido ainda','O que tu comprar na loja ou pedir no bar do estádio aparece aqui, com o andamento.','Ver a loja','L01',{ic:'bag',pt:30}))}}));
nv('L05',el=>{el.addEventListener('ap:sel',e=>{const vz=el.querySelector('.nv-vz');if(vz)vz.style.display=''})});

/* ---------- Dia de jogo: D03 sem lugar marcado e D07 sem dependente ---------- */
nvHF('D03',o=>ajusta(o,f=>{const tg=[...f.querySelectorAll('.tag')].find(t=>/A-14/.test(t.textContent));if(tg)tg.lastChild.textContent='Sem ingresso';
 const map=f.querySelector('.mo6-map');if(map){const hd=map.previousElementSibling;if(hd&&/Perto de ti/.test(hd.textContent))hd.remove();
  map.outerHTML=VZ('pin','Teu lugar aparece aqui','Com ingresso, o Modo Jogo mostra teu lugar, o bar e o banheiro mais perto.','Comprar ingresso','J02',{ic:'ticket',pt:4,fs:19})}}),()=>NV()&&!tk());
nvHF('D07',o=>ajusta(o,f=>{txt(f,'entrega na A-14','retira no balcão com senha');const l=f.querySelector('.ui-lim');if(l)l.remove()}),()=>NV()&&!tk());

/* ---------- I05 · Notificações (vazio aprovado) ---------- */
nvHF('I05',o=>ajusta(o,f=>{const sh=f.querySelector('.sheet');if(sh)sh.outerHTML=SHEET(292,SVZ('bell','Nada novo por aqui','Quando tiver gol, escalação ou venda aberta, tu fica sabendo primeiro.','Ajustar notificações','I07',{pt:44}))}));

/* ---------- U08 e U09 · campos vazios com exemplo neutro (nada do endereço do Edu) ---------- */
const PH={'Nome completo':'Nome e sobrenome','E-mail':'nome@email.com','Celular':'(00) 00000-0000','Data de nascimento':'dd/mm/aaaa','CEP':'00000-000','Cidade':'Tua cidade','Rua e número':'Rua e número'};
nv('U08,U09',el=>$$('input.ap-in',el).forEach(i=>{const l=i.getAttribute('aria-label');if(PH[l])i.placeholder=PH[l]}));

/* ---------- outras telas: o que era da família ou do lugar do Edu ---------- */
const TROCA={S03:[['Conta •••• 0815 · todo dia 5','Tu informa a conta · todo dia 5']],P02:[['Check-in junto com o Pedro','Check-in junto com alguém da família']],U03:[['Carlos e Pedro','Ninguém']],
 P10:[['Sócio Vermelho desde 2009','Torcedor do Inter'],['Vermelho desde 2009!','Colorado de coração!']],A01:[['Sócio Vermelho','Torcedor']],A02:[['Tu e o Carlos','Pra quem é sócio']],
 P08:[['Carlos Costa','Rafael Souza'],['Teu pai','Torcedor do Inter'],['Pedro Costa','Júlia Martins'],['Teu filho','Torcedora do Inter']]};
const SEM_LUGAR={D06:[['Inf. Norte · A-14','Sem ingresso'],['Levam na A-14','Levam na tua cadeira']],G01:[['A-14','—']],G02:[['Inf. Norte · A-14','Inf. Norte'],['até a A-14','até o teu setor']]};
const INIC={'av_carlos.jpg':'RS','av_pedro.jpg':'JM'};
Object.entries(TROCA).forEach(([id,l])=>nvHF(id,o=>ajusta(o,f=>{l.forEach(([a,b])=>txt(f,a,b));
 if(id==='P08')Object.entries(INIC).forEach(([im,t])=>f.querySelectorAll(`img[src$="${im}"]`).forEach(x=>{const av=x.closest('.av');if(av){av.classList.add('ap-ini');av.style.fontSize='14px';av.textContent=t}}))})));
Object.entries(SEM_LUGAR).forEach(([id,l])=>nvHF(id,o=>ajusta(o,f=>l.forEach(([a,b])=>txt(f,a,b))),()=>NV()&&!tk()));
A.guarda=(g0=>t=>{const r=g0(t);if(r!==t)return r;return t==='J06'&&NV()&&!tk()?'J07':t})(A.guarda);
/* cartão salvo da conta de exemplo: a conta nova cadastra o dela na hora de pagar */
ctl(window.SCREENS.map(s=>s.id).filter(x=>x!=='C05').join(','),el=>{if(!NV())return;const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
 while(n=tw.nextNode()){if(/4321|Crédito · salvo/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/Cartão •••• 4321/g,'Cartão de crédito').replace(/no cartão •••• 4321/g,'no cartão').replace(/Crédito · salvo/g,'Tu cadastra na hora')}});

/* ---------- C05 · Cartões e Pix: nenhum cartão ainda ---------- */
nvHF('C05',o=>ajusta(o,f=>{const cc=f.querySelector('.ui10-cc');if(cc)cc.outerHTML=`<div class="card wcard row" style="position:absolute;left:20px;right:20px;top:236px;padding:16px;gap:12px"><span class="oic">${I('card')}</span><div class="col grow"><b class="ln">Nenhum cartão ainda</b><span class="pa">Adiciona um pra pagar ingresso, loja e bar num toque.</span></div></div>`;
 const tg=f.querySelector('.ui10-tg');if(tg){const h=tg.previousElementSibling;if(h&&/Mensalidade/.test(h.textContent))h.remove();tg.remove()}
 const em=A.st.user.email;txt(f,'eduardo.costa@email.com · devoluções',em?em+' · devoluções':'Teu e-mail · devoluções')}));

/* ---------- U02 · Dados e privacidade ---------- */
nvHF('U02',o=>ajusta(o,f=>{txt(f,'Sócio Vermelho desde 2009','No Inter+ desde hoje');txt(f,'IHU-2B19 · usado no estacionamento','Nenhum cadastrado')}));
})();
