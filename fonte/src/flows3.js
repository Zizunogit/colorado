/* ===== Inter+ · v1 de teste (parte 2): sócio, família, perfil, pontos e novas receitas ===== */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,btnByText,busy,brl,brl0,num,esc,$,$$,toast,push,nav,API,save,mov,ganhar,hhmm,sheet,confirmar,share,refresh}=A;
const st=()=>A.D();
const I=(n,c='')=>FC.H.i(n,c);
const tap=(x,fn)=>{if(x)on(x,fn);return x};
const T=(el,txt,fn)=>tap(btnByText(el,txt),fn);
const cont=(el,sel,txt)=>$$(sel,el).filter(x=>x.textContent.replace(/\s+/g,' ').includes(txt)).pop();
const row=(ic,t,s,r='',x='')=>`<button class="ap-row" ${x}>${ic?`<span class="ic">${I(ic)}</span>`:''}<span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${r?`<span class="r">${esc(r)}</span>`:''}</button>`;
const kv=a=>`<div class="ap-kv">${a.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>`;
const pop=x=>{if(!x||A.calm())return;x.classList.remove('ap-pop');void x.offsetWidth;x.classList.add('ap-pop')};
const PLANOS={Branco:39.9,Vermelho:79.9,'Campeão do Mundo':149.9};
const titulo=p=>A.gen({Branco:'Sócio Branco',Vermelho:'Sócio Vermelho','Campeão do Mundo':'Sócio Campeão'}[p]||'Sócio',{Branco:'Sócia Branca',Vermelho:'Sócia Vermelha','Campeão do Mundo':'Sócia Campeã'}[p]||'Sócia',p?'Plano '+p:'Sócio');

/* ---------- sócio ---------- */
ctl('S01',el=>{
 const s=st();if(el.querySelector('.nv-vz,.nv-socio'))return;
 if(!s.socio.ativo){setText(el,'Sócio',A.gen('Ex-sócio','Ex-sócia'));}else if(A.gen(0,1,0))setText(el,'Sócio','Sócia');
 setText(el,'Vermelho',A.gen({Vermelho:'Vermelho',Branco:'Branco'}[s.socio.plano]||'Campeão',{Vermelho:'Vermelha',Branco:'Branca'}[s.socio.plano]||'Campeã'));
 const dest={'Prioridade':'J02','Desconto loja':'L01','Tour':'A02','Check-in':'D01','Inter TV':'N01','Eleições':'S08'};
 $$('.tile',el).forEach(t=>{const k=Object.keys(dest).find(k=>t.textContent.trim().startsWith(k));if(k&&!t.dataset.go){t.dataset.go=dest[k];t.tabIndex=0;t.setAttribute('role','link')}});
});
ctl('S02',el=>{
 const s=st();let anual=false;const tot=el.querySelector('.price'),lbl=tot&&tot.previousElementSibling,btn=$$('.btn',el).pop();
 const plano=()=>{const o=el.querySelector('.ui-pl.on');return o?o.querySelector('.ui-pln').textContent.trim():'Vermelho'};
 const up=()=>{const p=plano(),v=PLANOS[p]||79.9,val=anual?v*12*.9:v;if(tot)tot.textContent=brl(val);if(lbl)lbl.textContent=p+(anual?' · por ano (10% off)':' · por mês');
  $$('.ui-pl',el).forEach(o=>{const n=o.querySelector('.ui-pln').textContent.trim(),pp=o.querySelector('.ui-plp'),m=o.querySelector('.ui-plm');if(pp)pp.textContent=brl(anual?PLANOS[n]*12*.9:PLANOS[n]);if(m)m.textContent=anual?'por ano':'por mês'})};
 el.addEventListener('ap:sel',e=>{if(e.target.classList.contains('ui-chip'))anual=e.target.textContent.trim()==='Anual';up()});up();
 tap(btn,()=>{const p=plano();s.socioNovo={plano:p,valor:PLANOS[p],anual};save();nav('S03')});
});
ctl('S03',el=>{
 const s=st(),n=s.socioNovo||{plano:s.socio.plano,valor:PLANOS[s.socio.plano]||79.9};
 setText(el,'Plano Vermelho','Plano '+n.plano);const tt=$$('.pa',el).find(x=>/titular/.test(x.textContent));if(tt)tt.textContent=brl(n.valor)+(n.anual?'/mês no plano anual':'/mês')+' · titular '+(s.novo?s.user.nome.split(' ')[0]:'Edu');
 const pr=el.querySelector('.sheet .price');if(pr)pr.textContent=brl(n.valor);
 T(el,'Trocar',()=>nav('back'));
 T(el,'Confirmar adesão',b=>busy(b,A.wait(1100)).then(()=>{s.socio={plano:n.plano,valor:n.valor,ativo:true};save();ganhar(100,s.novo?'Agora tu é '+titulo(n.plano):A.gen('Bem-vindo de volta, sócio!','Bem-vinda de volta, sócia!','Boas-vindas de volta!'));push('Adesão confirmada',`Plano ${n.plano}. A carteirinha já tá no app.`);nav('S04',{replace:true})}));
});
ctl('S04',el=>{
 const s=st();const w=btnByText(el,'Adicionar à Wallet');if(w){if(s.wallet.carteirinha)w.querySelector('span:last-of-type').textContent='Na tua Wallet';tap(w,b=>{if(s.wallet.carteirinha){toast('Já tá na tua Wallet.');return}busy(b,A.wait(800)).then(()=>{s.wallet.carteirinha=true;save();b.querySelector('span:last-of-type').textContent='Na tua Wallet';pop(b);toast('Carteirinha salva na Wallet (simulado).')})})}
 const kvb=$$('.ui-cc b',el);kvb.forEach(b=>{if(b.textContent.trim()==='Vermelho')b.textContent=s.socio.plano});
 /* código que muda */
 const qrbox=el.querySelector('.ui-cc svg');const clk=$$('b.ln',el).find(b=>/^0:\d\d$/.test(b.textContent.trim()));let sec=24;
 const t=setInterval(()=>{if(!document.contains(el)){clearInterval(t);return}sec--;if(sec<0){sec=29;const q=el.querySelector('.ui-cc svg');if(q){const w=+q.getAttribute('width');q.outerHTML=A.qr(w)}}if(clk)clk.textContent='0:'+String(sec).padStart(2,'0');const bar=el.querySelector('.ui-cc .pgb i,.ui-cc .pbar i');if(bar)bar.style.width=(sec/30*100)+'%'},1000);
});
ctl('S05',el=>{const c=cont(el,'.lr','Setembro');if(c)tap(c,()=>{const s=st();s.comp={t:'Mensalidade · setembro',v:'R$ 79,90',kv:[['Data','05/10/2026'],['Pago com','Débito em conta'],['Conta','•••• 0815'],['Titular',s.user.nome||'Eduardo Costa'],['Plano',titulo(s.socio&&s.socio.plano||'Vermelho')]],aut:'A8F3-22C1-90BE'};save();nav('C04')})});
ctl('S06',el=>{
 const s=st(),btn=$$('.btn',el).pop(),dif=el.querySelector('.rcard .price'),dep=cont(el,'.rcard .pa','Depois');
 const up=()=>{const o=el.querySelector('.ui-pl.on');const p=o?o.querySelector('.ui-pln').textContent.trim():s.socio.plano;const v=PLANOS[p];const d=Math.max(0,(v-s.socio.valor)*.28);
  if(dif)dif.textContent=p===s.socio.plano?'R$ 0,00':brl(d);if(dep)dep.textContent=p===s.socio.plano?'É o teu plano de hoje.':`Depois, ${brl(v)}/mês a partir de 05/01.`;
  if(btn){btn.querySelector('span:last-of-type').textContent=p===s.socio.plano?'Esse já é teu plano':'Trocar pro '+p;btn.classList.toggle('ap-dis',p===s.socio.plano)}return {p,v}};
 /* marca o plano atual certo */
 $$('.ui-pl',el).forEach(o=>{const n=o.querySelector('.ui-pln').textContent.trim();const tag=o.querySelector('.tag');if(tag&&n!==s.socio.plano){tag.outerHTML='<span class="radio off"></span>'}});
 el.addEventListener('ap:sel',up);up();
 tap(btn,b=>{const {p,v}=up();if(p===s.socio.plano)return;busy(b,API.pagar(Math.max(0,(v-s.socio.valor)*.28),'cartao')).then(()=>{s.socio={plano:p,valor:v,ativo:true};save();push('Plano trocado','Agora tu é '+titulo(p)+'.');nav('S01',{replace:true})})});
});
ctl('S07',el=>{
 const s=st();
 T(el,'Aceitar oferta',b=>busy(b,A.wait(800)).then(()=>{s.socio.desconto=true;save();push('Oferta aceita','3 meses por R$ 39,95. Valeu por ficar!');nav('S01',{replace:true})}));
 T(el,'Continuar cancelamento',()=>confirmar('Cancelar o plano '+s.socio.plano+'?','Tu perde a prioridade no ingresso e os descontos a partir de 05/01. Dá pra voltar quando quiser.','Cancelar meu plano',()=>{s.socio.ativo=false;save();push('Plano cancelado','Vale até 05/01. A porta tá sempre aberta.');nav('S02',{replace:true})},{no:'Quero ficar'}));
});
ctl('S08',el=>{
 const s=st();
 $$('.wr6-ch',el).forEach(c=>{const n=c.querySelector('b').textContent.trim();tap(c,()=>sheet({t:n,s:c.querySelector('.pa').textContent.trim(),body:(n==='Inter de Todos'?['Ingresso mais barato pra quem mora longe','Conselho com sócios do interior','Prestação de contas a cada 3 meses']:['Beira-Rio aberto todo dia, com museu e loja','Base forte: Escolinha em mais 20 cidades','Gurias com a mesma estrutura do masculino']).map((t,k)=>row('check','Proposta '+(k+1),t)).join('')}))});
 $$('.wr6-dc',el).forEach(c=>{const t=c.textContent.trim();tap(c,()=>t==='Debate'?nav('N01'):sheet({t,s:'Eleições 2026',body:`<p class="ap-p">${t==='Edital'?'Votação no sábado, 12/12, das 9h às 17h, no Beira-Rio. Pode votar quem é sócio há 1 ano ou mais e está com a mensalidade em dia.':'Cada sócio vota uma vez, com documento com foto. A apuração começa às 17h e o resultado sai no mesmo dia.'}</p>`,acts:[{t:'Baixar PDF',ic:'note',fn:()=>toast('PDF baixado (simulado).')}]}))});
 const b=btnByText(el,'Me lembrar no dia 12');if(b){if(s.lembretes.eleicao)b.querySelector('span:last-of-type').textContent='Lembrete ligado';tap(b,()=>{s.lembretes.eleicao=!s.lembretes.eleicao;save();b.querySelector('span:last-of-type').textContent=s.lembretes.eleicao?'Lembrete ligado':'Me lembrar no dia 12';pop(b);toast(s.lembretes.eleicao?'Combinado: a gente te avisa no dia 12, às 9h.':'Lembrete desligado.')})}
});

/* ---------- família ---------- */
const famHTML=(f)=>`<div class="wr-p ap-in-row" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)"><span class="av" style="width:44px;height:44px;background:var(--rose);display:grid;place-items:center;font:800 15px Montserrat;color:#992132">${esc(f.nome.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><div class="col grow"><b class="ln" style="font-size:14px">${esc(f.nome.split(' ')[0])} · ${esc(f.idade)}</b><span class="pa">${esc(f.rel)}</span></div><span class="chv">${I('chev','s')}</span></div>`;
ctl('F01',el=>{
 const s=st(),col=el.querySelector('.sheet .col'),btn=btnByText(el,'Adicionar pessoa');
 if(s.familia.length&&btn){(btn.closest('.btn')||btn).insertAdjacentHTML('beforebegin',s.familia.map(famHTML).join(''));const b0=s.novo?1:5,tot=b0+s.familia.length;const tg=$$('.tag',el).find(t=>/\d+ pess/.test(t.textContent));if(tg)tg.lastChild.textContent=tot+(tot>1?' pessoas':' pessoa')}
 const rows=$$('.wr-p',el);
 rows.forEach(r=>{if(r.dataset.go)return;const t=r.textContent;
  const fam=s.familia.find(f=>t.includes(f.nome.split(' ')[0]+' · '));
  if(/titular/.test(t))r.dataset.go='U01';else if(fam&&/recém/i.test(fam.idade)){s.familiaNovo=fam.nome;r.addEventListener('click',()=>{s.familiaNovo=fam.nome;save()},true);r.dataset.go='F03'}
  else if(fam)tap(r,()=>sheet({t:fam.nome.split(' ')[0]+' · '+fam.idade,s:fam.rel,body:kv([['Nome',fam.nome],['Nascimento',fam.dn||'—'],['Ingresso',/^\d/.test(fam.idade)&&parseInt(fam.idade)>=12?'Inteira':'Meia, sempre junto contigo']])}));
  else if(/Pedro/.test(t))r.dataset.go='F04';else if(/Mariana/.test(t))tap(r,()=>sheet({t:'Mariana · esposa',s:'Sócia Vermelha · inteira',body:kv([['Plano','Sócia Vermelha desde 2012'],['Ingresso','Inteira'],['Celular','Tem o Inter+ dela']]),acts:[{t:'Ver o perfil dela',ic:'user',fn:()=>nav('U04')}]}));
  else tap(r,()=>{const ana=/Ana/.test(t);sheet({t:ana?'Ana · 5 anos':'Carlos · 64 anos',s:ana?'Usa a tua conta':'Sócio Branco · meia-entrada',body:kv(ana?[['Ingresso','Meia, sempre junto contigo'],['Bar e loja','Não pede sozinha'],['Documento','Certidão de nascimento']]:[['Plano','Sócio Branco desde 1998'],['Ingresso','Meia-entrada 60+'],['Celular','Tem o Inter+ dele']]),acts:[{t:ana?'Criar acesso quando ela tiver CPF':'Ver o perfil dele',ic:ana?'lock':'user',fn:()=>ana?toast('Quando a Ana tiver CPF, o acesso dela fica aqui.'):nav('U04')}]})});
  if(r.dataset.go){r.tabIndex=0;r.setAttribute('role','link')}});
});
ctl('F02',el=>{
 const s=st(),btn=$$('.btn',el).pop(),nm=el.querySelector('input[aria-label="Nome"]');
 const up=()=>{const n=(nm&&nm.value.trim()||'Bento Costa').split(' ')[0];if(btn)btn.querySelector('span:last-of-type').textContent='Adicionar '+(nm&&nm.value.trim()?n:'o Bento');setText(el,'cadastro do Bento','cadastro '+(nm&&nm.value.trim()?'de '+n:'do Bento'))};
 if(nm)nm.addEventListener('input',up);up();
 tap(btn,b=>{const nome=(nm&&nm.value.trim())||'Bento Costa',dn=(el.querySelector('input[aria-label="Data de nascimento"]')||{}).value||'12/11/2026',rel=(el.querySelector('.wr-chips .chip.on')||{}).textContent||'Filho ou filha';
  if(s.familia.some(f=>f.nome===nome)){toast(nome.split(' ')[0]+' já tá na tua família.');return}
  const anos=(()=>{const m=dn.match(/(\d\d)\/(\d\d)\/(\d{4})/);if(!m)return 0;return Math.max(0,new Date().getFullYear()-+m[3])})();
  busy(b,A.wait(900)).then(()=>{s.familia.push({nome,dn,rel:rel.trim(),idade:anos<1?'recém-chegado':anos+' anos'});s.familiaNovo=nome;save();ganhar(20,'Família maior');nav('F03',{replace:true})})});
});
ctl('F03',el=>{
 const s=st(),nome=s.familiaNovo||'Bento Costa',p=nome.split(' ')[0],f=s.familia.find(x=>x.nome===nome);
 if(nome!=='Bento Costa'){setText(el,'Bem-vindo, Bento!','Bem-vindo, '+p+'!');setText(el,'Bento Costa',nome);if(f){setText(el,'12/11/2026',f.dn);setText(el,'Nasceu em 12 de novembro de 2026. E já nasceu colorado.','Desde '+f.dn+', colorado de carteirinha.')}}
 setText(el,'Eduardo Costa',s.user.nome);
 T(el,'Compartilhar certificado',()=>share('Chegou mais um colorado na família: '+nome+'!'));
 const x=el.querySelector('[data-ic=x]');if(x){delete x.dataset.go;tap(x,()=>nav('F01',{replace:true}))}
});
ctl('F04',el=>{
 const s=st(),lim=el.querySelector('input[aria-label="Limite por semana"]');
 const sum=el.querySelector('.wr-sum');
 const draw=()=>{if(!sum)return;const v=+(lim&&lim.value.replace(/\D/g,''))||s.limitePedro;sum.querySelector('.price').textContent=`${brl0(s.gastoPedro)} de ${brl0(v)}`;const p=$$('.pa',sum)[1];if(p)p.textContent=`Sobram ${brl0(Math.max(0,v-s.gastoPedro))}. Última compra: pipoca e refri no Bar Norte 1.`};
 if(lim){if(!lim.value)lim.value='R$ '+s.limitePedro;lim.addEventListener('input',draw)}draw();
 const acc=cont(el,'.lr','Acesso no celular dele');if(acc){acc.dataset.go='F05';acc.tabIndex=0}
 T(el,'Salvar limites',b=>{const v=+(lim&&lim.value.replace(/\D/g,''))||50;if(v<10){toast('O limite mínimo é R$ 10.');return}busy(b,A.wait(700)).then(()=>{s.limitePedro=v;save();toast('Limites do Pedro salvos.');push('Limite atualizado','Pedro pode gastar até '+brl0(v)+' por semana.');nav('back')})});
});
ctl('F05',el=>{
 const c=el.querySelector('.wr-code');let sec=600;const sub=c&&c.nextElementSibling;
 const t=setInterval(()=>{if(!document.contains(el)){clearInterval(t);return}sec--;if(sub)sub.textContent='Vale por mais '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');if(sec<=0){sec=600;if(c)c.textContent=String(Math.floor(100000+Math.random()*899999)).replace(/(\d{3})(\d{3})/,'$1 $2')}},1000);
 T(el,'Mandar código por mensagem',()=>share('Pedro, teu código do Inter+ é '+(c?c.textContent:'482 731')+'. Vale por 10 minutos.'));
});
ctl('F06',el=>{
 const s=st();
 const tabs={Frequência:()=>sheet({t:'Frequência de novembro',s:'11 de 12 aulas',body:['03/11','05/11','10/11','12/11','17/11','19/11','24/11','26/11'].map((d,k)=>row(k===5?'x':'check',d+(k===5?' · faltou':' · presente'),k===5?'Avisou: consulta no dentista':'Sub-9 · 18h')).join('')}),
  Avaliação:()=>sheet({t:'Avaliação do prof. Leandro',s:'20/11 · nota 8,5',body:kv([['Passe','9'],['Domínio','8'],['Chute','8'],['Atitude','9,5']])+'<p class="ap-p">Pedro tá evoluindo muito no passe curto. Próximo foco: chute com a perna esquerda.</p>'}),
  Fotos:()=>A.foto('img/criancas.webp','Turma Sub-9 no treino')};
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const f=tabs[c.textContent.trim()];if(f)f()}));
 const turma=el.querySelector('.mo5-turma');if(turma)tap(turma,()=>sheet({t:'Sub-9 · Santa Rosa',s:'Terças e quintas, 18h',body:kv([['Professor','Leandro Brum'],['Onde','Campo 2 da unidade'],['Mensalidade','R$ 160 · vence dia 10']])}));
 $$('.mo5-al',el).forEach(a=>{const lk=a.querySelector('.mo5-lk,.lnk,.chv');const d=a.querySelector('b').textContent.trim();const k='falta'+d;
  if(lk){if(s.lembretes[k])lk.textContent='Falta avisada';tap(lk,()=>{s.lembretes[k]=!s.lembretes[k];save();lk.textContent=s.lembretes[k]?'Falta avisada':'Avisar falta';pop(lk);toast(s.lembretes[k]?'O prof. Leandro já sabe.':'Aviso de falta cancelado.')})}
  tap(a,()=>sheet({t:d,s:a.querySelector('.pa').textContent.trim(),body:'<p class="ap-p">Leva caneleira, chuteira society e uma garrafa de água.</p>'}))});
 const pay=$$('.btn',el).find(b=>/Pix/.test(b.textContent));if(pay)tap(pay,()=>{const c=s.contas.find(x=>x.k==='esc');if(!c){toast('Escolinha em dia. Valeu!');return}s.pixFor={ids:[c.id],total:c.v};s.voltarPara='F06';save();nav('C02')});
 if(!s.contas.find(x=>x.k==='esc')&&pay){pay.querySelector('span:last-of-type').textContent='Mensalidade em dia';pay.classList.add('ap-dis')}
});

/* ---------- perfil e privacidade ---------- */
ctl('U01',el=>{
 const s=st();
 const sh=btnByText(el,'Compartilhar');if(sh)tap(sh,()=>share('Me segue no Inter+: '+((s.perfil||{}).arroba||'@edu.colorado')));
 $$('.ds7-hl',el).forEach(h=>{const t=h.textContent.trim();if(t==='Novo'){tap(h,()=>nav('U03'));return}const im=h.querySelector('img');
  tap(h,()=>{if(im)A.foto(im.getAttribute('src'),'Destaque: '+t);else sheet({t:'Selos',s:'Conquistas da temporada',body:[['award','Fiel','10 jogos seguidos no Beira-Rio'],['star',A.gen('Palpiteiro','Palpiteira'),'Acertou 5 placares'],['users','Família toda','Check-in com 4 pessoas']].map(([i2,a,b])=>row(i2,a,b)).join('')});
   const r=h.querySelector('.ds7-ring');if(r)r.classList.remove('new')})});
 const tabs=$$('.ds7-tabs>span',el),grid=el.querySelector('.ds7-grid');
 tabs.forEach((t,k)=>t.addEventListener('ap:sel',()=>{if(!grid)return;let e=el.querySelector('.ap-empty');if(!e){grid.insertAdjacentHTML('afterend','<div class="ap-empty pa tc" style="padding:28px 10px"></div>');e=el.querySelector('.ap-empty')}
  grid.style.display=k?'none':'';e.style.display=k?'':'none';e.innerHTML=k===1?'<b class="ln" style="display:block;margin-bottom:4px">2 itens raros</b>Bola autografada e camisa do centenário.':'<b class="ln" style="display:block;margin-bottom:4px">3 selos</b>Fiel, '+A.gen('Palpiteiro','Palpiteira')+' e Família toda.'}));
 const fol=el.querySelector('.ds7-sq44');if(fol)fol.dataset.go='U04';
 const nums=$$('.ds7-nums>div',el);if(nums[1])tap(nums[1],()=>nav('U04'));if(nums[2])tap(nums[2],()=>nav('J07'));
});
ctl('U02',el=>{
 const s=st();
 const R=t=>{const r=cont(el,'.lr',t);return r};
 tap(R('Meus dados'),()=>nav('U09'));
 tap(R('Veículos'),()=>sheet({t:'Veículos',body:row('car',s.form['D04|Placa do teu perfil']||'IHU-2B19','Usado no estacionamento','Principal'),acts:[{t:'Trocar placa',ic:'car',fn:()=>nav('D04')}]}));
 tap(R('Senha e biometria'),()=>nav('U10'));
 const cons=[['news','Notícias e avisos de jogo','E04|Notícias e avisos de jogo',true],['tag','Ofertas da loja e de parceiros','E04|Ofertas da loja e de parceiros',false],['pin','Minha localização no estádio','E04|Minha localização no estádio',false]];
 const nOn=cons.filter(c=>s.tog[c[2]]??c[3]).length;setText(el,'1 de 3 ligados',nOn+' de 3 ligados');
 tap(R('Consentimentos'),()=>sheet({t:'Consentimentos',s:'Tu muda quando quiser',body:cons.map(([ic,t,k,d],j)=>row(ic,t,(s.tog[k]??d)?'Ligado':'Desligado','',`data-k="${j}"`)).join(''),open:(r)=>$$('[data-k]',r).forEach(b=>b.onclick=()=>{const c=cons[+b.dataset.k];s.tog[c[2]]=!(s.tog[c[2]]??c[3]);save();b.querySelector('small').textContent=s.tog[c[2]]?'Ligado':'Desligado';b.classList.toggle('on',s.tog[c[2]]);setText(el,/\d de 3 ligados/.test(el.textContent)?el.textContent.match(/\d de 3 ligados/)[0]:'',cons.filter(x=>s.tog[x[2]]??x[3]).length+' de 3 ligados')})}));
 T(el,'Baixar meus dados',b=>{const json=JSON.stringify({titular:s.user,plano:s.socio,saldo:s.saldo,pontos:s.pts,ingressos:s.ingressos,pedidos:s.pedidos,familia:s.familia,consentimentos:s.tog},null,2);busy(b,A.baixar('meus-dados-inter-plus.json',json))});
 T(el,'Excluir minha conta',()=>confirmar('Excluir tua conta?','Tudo some deste aparelho: ingressos, pontos, memórias e pedidos. Nesta versão de teste, tu volta pro começo com os dados de exemplo.','Excluir minha conta',()=>{try{localStorage.removeItem('interplus.app.v1')}catch(e){}location.hash='';location.reload()},{no:'Cancelar'}));
});
ctl('U03',el=>{
 const s=st(),m=s.memMarc;
 const R=t=>{const r=cont(el,'.ds7-row,.lr,div',t);return r&&(r.closest('.ds7-row,.lr')||r)};
 const setv=(r,v)=>{const b=r&&$$('span,b',r).filter(x=>!x.children.length).pop();if(b)b.textContent=v};
 const pick=(t,ops,key)=>{const r=R(t);if(!r)return;if(m[key])setv(r,m[key]);tap(r,()=>sheet({t,body:ops.map(o=>row('',o,'','',`data-o="${esc(o)}"`)).join(''),open:(rt,c)=>$$('[data-o]',rt).forEach(b=>{if(b.dataset.o===m[key])b.classList.add('on');b.onclick=()=>{m[key]=b.dataset.o;save();setv(r,b.dataset.o);c()}})}))};
 pick('Marcar o jogo',['Inter x Minuano · 2025','Inter 2 x 0 Serrano · 22/11','Inter 1 x 1 Litoral · 08/11','Nenhum jogo'],'jogo');
 pick('Marcar pessoas',['Carlos e Pedro','Pedro','Carlos','Ana e Pedro','Ninguém'],'pessoas');
 pick('Lugar',['Beira-Rio','Consulado de Santa Rosa','Em casa','Outro lugar'],'lugar');
});
ctl('U04',el=>{
 const s=st();
 $$('.ds7-sug,.ds7-sugs>*',el).forEach(c=>{const nm=(c.querySelector('b')||{}).textContent||'';const b=$$('.btn,.lnk,span',c).find(x=>/^(Seguir|Seguindo)$/.test(x.textContent.trim()));
  if(b){const draw=()=>{const on=s.segue[nm]??/Seguindo/.test(b.textContent);b.querySelector?(b.lastChild.textContent=on?'Seguindo':'Seguir'):0;b.classList.toggle('s2',on);b.setAttribute('aria-pressed',on)};if(s.segue[nm]!==undefined)draw();
   tap(b,()=>{s.segue[nm]=!(s.segue[nm]??/Seguindo/.test(b.textContent));save();draw();pop(b);toast(s.segue[nm]?'Tu tá seguindo '+nm.split(' ')[0]+'.':'Deixou de seguir '+nm.split(' ')[0]+'.')})}
  const face=c.querySelector('.ds7-ring');if(face)tap(face,()=>sheet({t:nm,s:(c.querySelector('.pa')||{}).textContent||'',body:kv([['Memórias públicas',String(4+nm.length%7)],['Jogos',String(20+nm.length*3)],['Cidade','Santa Rosa, RS']])}))});
 T(el,'Ver todas',()=>sheet({t:'Sugestões pra ti',body:(s.novo?[['Júlia Martins','Torcedora do Inter'],['Rafael Souza','Torcedor do Inter'],['Consulado SR','214 sócios'],['Lia Prado','Torcedora do Inter']]:[['Carlos Costa','Teu pai'],['Rafael Souza','Tu indicou ele'],['Júlia Martins','Do teu consulado'],['Consulado SR','214 sócios'],['Lia Prado','Vai nos mesmos jogos']]).map(([a,b])=>row('user',a,b,s.segue[a]?'Seguindo':'Seguir',`data-n="${a}"`)).join(''),open:r=>$$('[data-n]',r).forEach(b=>b.onclick=()=>{const n=b.dataset.n;s.segue[n]=!s.segue[n];save();b.querySelector('.r').textContent=s.segue[n]?'Seguindo':'Seguir';b.classList.toggle('on',!!s.segue[n])})}));
 $$('.ds7-exp>span',el).forEach(p=>{const im=p.querySelector('img');if(im)tap(p,()=>A.foto(im.getAttribute('src'),im.alt))});
 const tg=cont(el,'.tag','Santa Rosa');if(tg)tap(tg,()=>toast('Mostrando torcedores de Santa Rosa, a tua cidade.'));
});
ctl('U05',el=>{
 const s=st();
 $$('.ds7-post',el).forEach((p,k)=>{const acts=$$('.ds7-acts span',p);const key='p'+k+(s.memAberta||'');
  if(acts[0])tap(acts[0],()=>share('Uma memória minha no Inter+'));
  if(acts[1]){acts[1].classList.toggle('ap-on',!!s.guardado[key]);tap(acts[1],()=>{s.guardado[key]=!s.guardado[key];save();acts[1].classList.toggle('ap-on',s.guardado[key]);pop(acts[1]);toast(s.guardado[key]?'Guardada nas tuas salvas.':'Tirada das salvas.')})}
  if(acts[2])tap(acts[2],()=>sheet({t:'Memória',body:row('users','Mudar quem vê','Amigos, só eu ou todo mundo','','data-v')+row('x','Apagar memória','Não dá pra desfazer','','data-d'),open:(r,c)=>{r.querySelector('[data-v]').onclick=()=>{c();setTimeout(()=>sheet({t:'Quem vê',body:['Amigos','Só eu','Todo mundo'].map(o=>row(o==='Amigos'?'users':o==='Só eu'?'lock':'globe',o,'','',`data-o="${o}"`)).join(''),open:(r2,c2)=>$$('[data-o]',r2).forEach(b=>b.onclick=()=>{const pill=p.querySelector('.ds7-pill');if(pill)pill.lastChild.textContent=b.dataset.o;const mm=s.mem.find(x=>x.id===s.memAberta);if(mm&&k===0){mm.v=b.dataset.o==='Todo mundo'?'mod':b.dataset.o==='Só eu'?'eu':'ami';save()}c2();toast('Agora: '+b.dataset.o+'.')})}),280)};
   r.querySelector('[data-d]').onclick=()=>{c();setTimeout(()=>confirmar('Apagar essa memória?','Ela sai do teu perfil pra sempre.','Apagar',()=>{if(k===0&&s.memAberta){s.mem=s.mem.filter(x=>x.id!==s.memAberta);s.memAberta=null;save()}p.remove();toast('Memória apagada.');if(!$$('.ds7-post',el).length)nav('back')}),280)}}}))});
});

/* ---------- pontos e prêmios ---------- */
ctl('P01',el=>{
 const n=cont(el,'.tag,.pill,span','Nível 4');if(n)tap(n,()=>sheet({t:'Teus níveis',s:'Quanto mais tu vive o Inter, mais sobe',body:[['1','Torcedor','0 pts'],['2','Arquibancada','300 pts'],['3','Colorado','700 pts'],['4','Colorado raiz','1.000 pts · tu tá aqui'],['5','Lenda do Beira-Rio','1.500 pts']].map(([a,b,c])=>row('star','Nível '+a+' · '+b,c)).join('')}));
 const pts=A.st.pts;setText(el,'Faltam 200 pro nível 5',pts>=1500?'Tu chegou no nível 5!':'Faltam '+num(1500-pts)+' pro nível 5');
 $$('.lr,.rcard,.pc',el).forEach(r=>{if(r.dataset.go||r.closest('[data-go]'))return;const t=r.textContent;if(/Bola do jogo/.test(t)){r.dataset.go='P04';r.tabIndex=0}else if(/Foto no gramado/.test(t)){tap(r,()=>{A.st.premio={n:'Foto no gramado',p:2200,img:'estadio.jpg'};save();nav('P04')})}else if(/Check-in|Missão|Cadastro/.test(t)){r.dataset.go='P02';r.tabIndex=0}});
});
const QUIZ=[['Em que ano o Inter foi fundado?',['1909','1919','1903'],0],['Qual é o apelido do estádio?',['Gigante da Beira-Rio','Templo Sul','Casa Vermelha'],0],['Quantas vezes o Inter foi campeão do mundo?',['Uma','Duas','Nenhuma'],0],['De que cor é a Camisa I?',['Vermelha','Branca','Bordô'],0],['Como o Inter+ chama quem vai no estádio?',['Colorado','Visitante','Sócio-torcedor'],0]];
function quiz(){let i=0,ok=0;const s=A.D();const step=()=>{if(i>=QUIZ.length){const p=ok*8;sheet({t:ok>=4?'Mestre da história!':'Boa tentativa!',body:`<div class="ap-center"><span class="okc" style="width:64px;height:64px">${I('star')}</span><b class="ap-big">${ok} de 5</b><span class="pa">${p?'+'+p+' pontos na tua conta.':'Tenta de novo semana que vem.'}</span></div>`,acts:[{t:'Fechar'}]});if(p&&!s.missoes.quiz){s.missoes.quiz=true;save();ganhar(p,'Quiz do Inter')}setTimeout(refresh,400);return}
 const [q,op,c]=QUIZ[i];const ord=op.map((o,k)=>[o,k]).sort((a,b)=>((a[0].length*7+i)%3)-((b[0].length*7+i)%3));
 sheet({t:'Pergunta '+(i+1)+' de 5',s:'Mestre da história',body:`<div class="ap-q"><b class="ap-p" style="font-weight:700">${esc(q)}</b>${ord.map(([o,k])=>row('',o,'','',`data-k="${k}"`)).join('')}</div>`,open:(r,cl)=>$$('[data-k]',r).forEach(b=>b.onclick=()=>{const right=+b.dataset.k===c;if(right)ok++;b.classList.add('on');b.style.boxShadow=right?'0 0 0 2px #2E8B57':'0 0 0 2px #E30513';const sm=document.createElement('small');sm.textContent=right?'Isso!':'Era: '+op[c];b.querySelector('.grow').appendChild(sm);$$('[data-k]',r).forEach(x=>x.onclick=null);setTimeout(()=>{i++;step()},900)})})};step()}
ctl('P02',el=>{
 const s=A.D();
 const q=btnByText(el,'Responder o quiz');if(q){if(s.missoes.quiz){q.querySelector('span:last-of-type').textContent='Quiz feito ✓ · volta segunda';q.classList.add('ap-dis')}tap(q,()=>quiz())}
 const qz=el.querySelector('.ux5-quiz');if(qz)tap(qz,()=>s.missoes.quiz?toast('Tu já fez o quiz desta semana.'):quiz());
 if(A.st.palpite&&A.st.palpite.ok){const p=cont(el,'.ux5-ms,div','Palpiteiro');const pp=p&&(p.closest('.ux5-ms')||p);if(pp)pp.style.opacity='.65'}
 $$('.ux5-ms',el).forEach(m=>{const t=m.textContent;tap(m,()=>/Beira-Rio/.test(t)?nav('D01'):/Palpiteiro/.test(t)?nav('P08'):nav('F01'))});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();if(t==='Ranking')sheet({t:'Ranking da semana',s:'Santa Rosa',body:[['1º','Carlos Costa','620 pts'],['2º',A.st.user.nome,num(A.st.pts%700+300)+' pts'],['3º','Rafael Souza','410 pts'],['4º','Júlia Martins','380 pts']].map(([a,b,c2])=>row('',a+'  '+b,'',c2)).join('')});if(t==='Selos')sheet({t:'Teus selos',body:[['award','Fiel','10 jogos seguidos'],['star',A.gen('Palpiteiro','Palpiteira'),'5 placares certos'],['users','Família toda','Check-in com 4 pessoas']].map(([i2,a,b])=>row(i2,a,b)).join('')})}));
});
const PREMIOS={'Bola autografada':{n:'Bola do jogo autografada',p:1300,img:'bola.jpg'},'Foto no gramado':{n:'Foto no gramado',p:2200,img:'estadio.jpg'},'Camisa assinada':{n:'Camisa assinada pelo elenco',p:3000,img:'autografada.jpg'},'Visita ao vestiário':{n:'Visita ao vestiário',p:5000,img:'vestiario.jpg'}};
ctl('P03',el=>{
 $$('.pcard',el).forEach(c=>{const k=Object.keys(PREMIOS).find(k=>c.textContent.includes(k));if(!k)return;const pr=PREMIOS[k];const falta=pr.p-A.st.pts;
  const f=$$('.pa,span,small',c).find(x=>/Faltam|Já dá/.test(x.textContent)&&!x.children.length);if(f)f.textContent=falta<=0?'Já dá pra trocar':'Faltam '+num(falta);
  delete c.dataset.go;tap(c,()=>{A.st.premio=pr;save();nav('P04')})});
 $$('.chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();if(t==='Leilões')nav('P05');if(t==='Sorteios')toast('O próximo sorteio abre na segunda. A gente te avisa.')}));
});
ctl('P04',el=>{
 const pr=A.st.premio||PREMIOS['Bola autografada'];
 if(pr.n!=='Bola do jogo autografada'){setText(el,'Bola do jogo autografada',pr.n);const im=el.querySelector('.scr>.abs img,.scr img');if(im&&!/escudo/.test(im.src))im.src='img/'+pr.img}
 const big=el.querySelector('.sheet .price');if(big)big.textContent=num(pr.p)+' pts';
 setText(el,num(Math.max(0,A.st.pts-1300))+' pts',num(Math.max(0,A.st.pts-pr.p))+' pts');
 const b=$$('.btn',el).pop();if(b){b.querySelector('span:last-of-type').textContent=A.st.pts>=pr.p?'Trocar '+num(pr.p)+' pontos':'Faltam '+num(pr.p-A.st.pts)+' pontos';
  b.replaceWith(b.cloneNode(true));const nb=$$('.btn',el).pop();tap(nb,x=>{if(A.st.pts<pr.p){toast('Ainda faltam '+num(pr.p-A.st.pts)+' pontos. Faz as missões da semana!');return}confirmar('Trocar '+num(pr.p)+' pontos?',pr.n+'. Tu retira na loja do Beira-Rio.','Trocar',()=>busy(nb,A.wait(900)).then(()=>{A.st.pts-=pr.p;A.st.trocas=(A.st.trocas||[]).concat(pr.n);save();push('Troca feita!',pr.n+' te espera na loja do Beira-Rio.');nav('P03',{replace:true})}),{ic:'gift'})})}
 $$('.ds5-inc',el).forEach(c=>tap(c,()=>toast(c.textContent.trim()+' vem junto na caixa.')));
});


/* ---------- leilões ---------- */
ctl('P05',el=>{
 const s=A.D();if(s.lance){setText(el,'R$ 1.600',brl0(s.lance.v));setText(el,'12 lances',(12+s.lance.n)+' lances')}
 $$('.ui5-hero,.pc',el).forEach(c=>{if(!c.dataset.go){c.dataset.go='P06';c.tabIndex=0}});
 $$('.g2>*',el).forEach(c=>{if(c.dataset.go)return;tap(c,()=>{const t=(c.querySelector('b')||{}).textContent||'Lote';sheet({t,s:'Leilão oficial',body:(c.querySelector('img')?`<img class="ap-photo" src="${c.querySelector('img').getAttribute('src')}" alt="">`:'')+kv([['Lance atual',(c.querySelector('.price')||{}).textContent||'R$ 800'],['Termina em','2d 10h']]),acts:[{t:'Acompanhar esse leilão',ic:'bell',fn:()=>toast('Combinado: a gente avisa quando faltar 1 h.')}]})})});
 const tg=cont(el,'.tag','Sócio dá lance');if(tg)tap(tg,()=>toast('Sócio pode dar lance 24 h antes de todo mundo.'));
});
ctl('P06',el=>{
 const s=A.D(),cur=s.lance?s.lance.v:1600,n=12+(s.lance?s.lance.n:0);
 const pr=el.querySelector('.ui5-bid .price');if(pr)pr.textContent=brl0(cur);setText(el,'12 lances',n+' lances');
 const opts=$$('[role=radiogroup] > *',el);opts.forEach((o,k)=>{const v=cur+50*(k===0?1:k===1?2:4);const b=o.querySelector('b')||o;b.textContent=brl0(v);o.dataset.v=v});
 if(s.lance&&s.lance.meu){const h=el.querySelector('.ui5-bid .pa:last-of-type');const tag=document.createElement('span');tag.className='ux-st on';tag.innerHTML='<i></i>O maior lance é o teu';(el.querySelector('.ui5-bid .col')||el).appendChild(tag)}
 const btn=$$('.btn',el).find(b=>/lance/i.test(b.textContent))||$$('.btn',el).pop();
 const up=()=>{const o=opts.find(x=>x.classList.contains('on'))||opts[0];if(btn&&o)btn.querySelector('span:last-of-type').textContent='Dar lance de '+brl0(+o.dataset.v);return o?+o.dataset.v:cur+50};
 el.addEventListener('ap:sel',up);up();
 tap(btn,b=>{const v=up();confirmar('Dar lance de '+brl0(v)+'?','Se tu ganhar, tem 48 h pra pagar. O lance não dá pra desfazer.','Dar lance',()=>busy(b,A.wait(900)).then(()=>{s.lance={v,n:(s.lance?s.lance.n:0)+1,meu:true};save();ganhar(5,'Lance no leilão');push('Teu lance é o maior!',brl0(v)+' na Camisa do gol.');refresh();
   setTimeout(()=>{if(A.st.lance&&A.st.lance.v===v){A.st.lance={v:v+50,n:A.st.lance.n+1,meu:false};save();push('Alguém passou teu lance','Agora tá '+brl0(v+50)+'. Quer cobrir?','P06');if(A.cur==='P06')refresh()}},25000)}),{ic:'hammer'})});
 /* contagem regressiva */
 const cd=el.querySelector('.ui5-cd,[class*=ui5-cd]');if(cd){const nums=$$('b',cd);let t0=26*3600+14*60+30;const tm=setInterval(()=>{if(!document.contains(el)){clearInterval(tm);return}t0--;const h=Math.floor(t0/3600),m=Math.floor(t0%3600/60),sx=t0%60;const v=[String(Math.floor(h/24)).padStart(2,'0'),String(h%24).padStart(2,'0'),String(m).padStart(2,'0'),String(sx).padStart(2,'0')];nums.forEach((b,k)=>{if(v[k+ (nums.length===3?1:0)]!==undefined)b.textContent=v[k+(nums.length===3?1:0)]})},1000)}
 const tg=cont(el,'.tag','Leilão oficial');if(tg)tap(tg,()=>nav('P07'));
});
ctl('P07',el=>{const tg=cont(el,'.tag','Página pública');if(tg)tap(tg,()=>share('Certificado de autenticidade · Inter+','https://inter.plus/autenticidade/0612'));
 const q=el.querySelector('svg[role=img],.qrbox,.wr-qr');if(q)tap(q.closest('div')||q,()=>toast('Aponta a câmera pro QR da etiqueta pra conferir.'))});

/* ---------- bolão ---------- */
ctl('P08',el=>{
 const s=A.D();const b=btnByText(el,'Palpitar');if(b){if(s.bolao)b.querySelector('span:last-of-type').textContent='Teu palpite: Minuano '+s.bolao.m+' x '+s.bolao.i+' Inter';
  tap(b,()=>{let m=s.bolao?s.bolao.m:0,i=s.bolao?s.bolao.i:1;const draw=r=>{r.querySelector('[data-m]').textContent=m;r.querySelector('[data-i]').textContent=i};
   sheet({t:'Teu palpite',s:'Minuano x Inter · dom, 06/12',body:`<div class="row jc" style="gap:22px;align-items:center;padding:10px 0">${[['Minuano','m'],['Inter','i']].map(([n,k],j)=>`<div class="col ac" style="gap:8px"><b class="ln">${n}</b><div class="row" style="gap:10px;align-items:center"><button class="ap-x" data-d="${k}" aria-label="Menos">−</button><b class="ap-big" data-${k}>0</b><button class="ap-x" data-u="${k}" aria-label="Mais">+</button></div></div>${j?'':'<b class="ln" style="font-size:20px">x</b>'}`).join('')}</div>`,
    open:r=>{draw(r);$$('[data-d]',r).forEach(x=>x.onclick=()=>{if(x.dataset.d==='m')m=Math.max(0,m-1);else i=Math.max(0,i-1);draw(r)});$$('[data-u]',r).forEach(x=>x.onclick=()=>{if(x.dataset.u==='m')m=Math.min(9,m+1);else i=Math.min(9,i+1);draw(r)})},
    acts:[{t:'Confirmar palpite',ic:'check',fn:()=>{const first=!s.bolao;s.bolao={m,i};save();if(first)ganhar(10,'Palpite no bolão');toast('Palpite guardado: Minuano '+m+' x '+i+' Inter.');setTimeout(refresh,300)}}]})})}
 $$('.ux5-chips .chip',el).forEach(c=>c.addEventListener('ap:sel',()=>{const t=c.textContent.trim();const rows=$$('.ux5-rk,[class*=ux5-rk]',el);if(t!=='Amigos')toast(t==='Geral'?'No ranking geral tu tá em 1.284º. Bora subir!':'Em Santa Rosa tu tá em 37º.')}));
 const tg=cont(el,'.tag','Grátis');if(tg)tap(tg,()=>toast('O bolão é grátis e não tem prêmio em dinheiro.'));
});

/* ---------- prefeito ---------- */
ctl('P09',el=>{
 const s=A.D();if(s.prefeito){setText(el,'Ninguém assumiu ainda','Ninguém assumiu ainda');const mine=el.querySelector('.wr5-mine,[class*=wr5-mine]');if(mine){setText(mine,'Livre','Tua até amanhã');}}
 const bus=btnByText(el,'Buscar');if(bus)tap(bus,()=>sheet({t:'Buscar cidade',body:`<input class="ap-tx" type="search" placeholder="Nome da cidade" aria-label="Nome da cidade"><div class="ap-res col" style="gap:8px;margin-top:8px"></div>`,open:r=>{const inp=r.querySelector('input'),res=r.querySelector('.ap-res');const C=['Porto Alegre','Santa Rosa','Caxias do Sul','Pelotas','Passo Fundo','Santa Maria','Ijuí','Uruguaiana','Erechim'];const dr=()=>{const q=inp.value.trim().toLowerCase();res.innerHTML=C.filter(c=>!q||c.toLowerCase().includes(q)).map(c=>row('pin',c,c==='Santa Rosa'?'Tua cidade':'Prefeito atual · R$ '+(120+c.length*5),'','data-c="'+c+'"')).join('');$$('[data-c]',res).forEach(b=>b.onclick=()=>{if(b.dataset.c==='Santa Rosa')nav('P10');else toast(b.dataset.c+': nesta versão, só Santa Rosa abre a prévia.')})};inp.oninput=dr;dr();inp.focus()}}));
 $$('.wr5-city,[class*=wr5-city]',el).forEach(c=>{if(c.dataset.go||c.closest('[data-go]'))return;tap(c,()=>toast((c.querySelector('b')||{}).textContent+': nesta versão, só Santa Rosa abre a prévia.'))});
 const tg=el.querySelector('.tag');if(tg)tap(tg,()=>toast('Prefeito colorado é um título simbólico, não é cargo de verdade.'));
});
ctl('P10',el=>{
 const s=A.D();const q=el.querySelector('.wr5-q');const vals=$$('.wr5-val',el);const btn=$$('.btn',el).pop();
 const frase=()=>((el.querySelector('.wr5-fr .chip.onw')||{}).textContent||'Vermelho desde 2009!').trim();
 const val=()=>{const o=el.querySelector('.wr5-val.on');return o?+o.querySelector('b').textContent.replace(/\D/g,''):220};
 const up=()=>{if(q)q.textContent='“'+frase()+'”';if(btn)btn.querySelector('span:last-of-type').textContent='Assumir por '+brl0(val())};
 el.addEventListener('ap:sel',up);up();
 if(s.prefeito){const p=el.querySelector('.wr5-prot');if(p)p.lastChild.textContent=A.gen('Tu é o prefeito até ','Tu é a prefeita até ','Tu tá na prefeitura até ')+s.prefeito.ate}
 tap(btn,b=>{const v=val();confirmar('Assumir Santa Rosa por '+brl0(v)+'?','Teu nome e tua frase vão pro mural por 24 h. Se alguém oferecer mais depois disso, o título passa.','Pagar e assumir',()=>busy(b,API.pagar(v,'cartao')).then(()=>{const ate=new Date(Date.now()+864e5);s.prefeito={v,frase:frase(),ate:'amanhã, '+hhmm(ate)};save();ganhar(50,A.gen('Prefeito','Prefeita','Na prefeitura')+' de Santa Rosa');push(A.gen('Tu é o prefeito colorado!','Tu é a prefeita colorada!','Tu assumiu a prefeitura!'),'Santa Rosa · “'+frase()+'”');refresh()}),{ic:'star'})});
});

/* ---------- indique e parceiros ---------- */
ctl('P11',el=>{
 const s=A.D(),cod=s.novo?((s.user.nome||'').split(' ')[0].normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase()||'COLORADO')+'10':'EDU10',link='https://inter.plus/c/'+cod;
 T(el,'Copiar link',b=>{try{navigator.clipboard.writeText(link)}catch(e){}b.querySelector('span:last-of-type').textContent='Link copiado!';pop(b);toast('Link copiado. Manda pros teus amigos colorados.');setTimeout(()=>{if(document.contains(b))b.querySelector('span:last-of-type').textContent='Copiar link'},2200)});
 T(el,'Compartilhar',()=>share('Vem pro Inter+ e vira sócio comigo! Usa meu código '+cod+'.',link));
 const l=btnByText(el,'Lembrar');if(l){if(s.lembretes.julia){l.textContent='Lembrada'}tap(l,()=>{if(s.lembretes.julia){toast('Tu já lembrou a Júlia hoje.');return}s.lembretes.julia=true;save();l.textContent='Lembrada';pop(l);toast('A Júlia vai receber um lembrete gentil.')})}
});
ctl('P12',el=>{
 const s=A.D();
 $$('.pcard,.rcard,.card,[class*=of]',el.querySelector('.sheet')||el).filter(c=>/pts|ponto/i.test(c.textContent)&&c.querySelector('b')).forEach(c=>{if(c.dataset.act||c.closest('[data-act]'))return;const n=c.querySelector('b').textContent.trim();
  if(s.ofertas[n]){c.style.boxShadow='0 0 0 2px #2E8B57'}
  tap(c,()=>sheet({t:n,s:'Parceiro do Inter+',body:`<p class="ap-p">${esc([...c.querySelectorAll('.pa,small,span')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,2).join(' · '))}</p>`+kv([['Pontos',(c.textContent.match(/\+\s?[\d.]+\s?pts/)||['+300 pts'])[0]],['Como','Contrata pelo app do parceiro com teu CPF']]),acts:[{t:s.ofertas[n]?'Oferta já ativada':'Ativar oferta',ic:'gift',fn:()=>{if(s.ofertas[n]){toast('Essa oferta já tá ativa.');return}s.ofertas[n]=true;save();toast('Oferta ativada! Os pontos caem quando tu contratar.');setTimeout(refresh,300)}}]}))});
});
})();
