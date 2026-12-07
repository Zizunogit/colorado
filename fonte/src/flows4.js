/* ===== v1.11 · Pagamento único: comportamento (papel pag, pedido do Mestre 03/12/2026) =====
   AP.pagar({ctx,titulo,sub,itens,total,parcelas,saldo,meio0,sucesso,...}) abre a janela de pagamento (J05) por cima da tela atual.
   Pix: o código aparece na janela e "cai" sozinho uns segundos depois de copiar. Cartão: C06 (salvo) ou C07 (novo) e, quando o banco
   pede, C08. Saldo: na hora. Erro → X04. Sucesso: AP.pagar.ok[ctx] atualiza os dados e diz a tela de sucesso (padrão: cfg.sucesso).
   Cartões de teste: qualquer número passa; 4000 0000 0000 0002 ou o código 000 são recusados (pra ver a X04). */
(function(){
'use strict';
const A=window.AP,{ctl,setText,btnByText,busy,brl,brl0,esc,$,$$,toast,push,nav,API,save,mov,ganhar,hhmm,sheet}=A;
const PG=window.PG,H=FC.H,I=(n,c='')=>H.i(n,c);
const st=()=>A.D?A.D():A.st;
const rot=(b,t)=>{const x=b&&b.querySelector('span:last-of-type');if(x)x.textContent=t};
const dig=v=>String(v||'').replace(/\D/g,'');
/* toma o botão pra si: o clique é pego antes de chegar no botão, então o comportamento antigo (pagar direto) não roda mais */
function toma(el,x,fn){if(!x)return x;x.dataset.act='1';delete x.dataset.go;x.tabIndex=0;if(!x.getAttribute('role'))x.setAttribute('role','button');
 el.addEventListener('click',e=>{if(!x.contains(e.target))return;e.stopPropagation();e.preventDefault();if(x.classList.contains('ap-dis')||x.classList.contains('busy'))return;fn(x,e)},true);return x}
const OK={};
A.pagar=o=>{const s=st();const c=Object.assign({de:A.cur,parcelas:1},o);c.total=+(+c.total||0).toFixed(2);if(!c.itens)c.itens=[[c.titulo,c.total]];
 if(!(c.total>0)){toast('Nada pra pagar.');return}
 s.pag=c;s.pagTmp=null;s.pagParc=1;s.pixFor=null;save();nav('J05')};
A.pagar.ok=OK;
const meioTxt=(meio,k,parc,tot)=>meio==='pix'?'Pix':meio==='saldo'?'Saldo Inter+':(k?'Cartão •••• '+k.fim:'Cartão de crédito')+(parc>1?' · '+parc+'x de '+brl(tot/parc):'');
const curto=meio=>meio==='pix'?'Pix':meio==='saldo'?'saldo':'cartão';
function concluir(meio,info={}){
 const s=st(),c=s.pag;if(!c||c.feito)return;
 let dest=c.sucesso||'C04';try{const r=OK[c.ctx]&&OK[c.ctx](c,meio,info);if(r)dest=r}catch(e){console.error('pagar',c.ctx,e)}
 const pago=meioTxt(meio,info.cartao,info.parc||1,c.total);c.feito=true;c.meio=meio;c.pago=pago;
 if(info.cartao&&info.cartao.novo)delete info.cartao.novo;s.pagTmp=null;
 if(dest==='C04'){const d=new Date();s.comp={t:c.titulo+(c.sub?' · '+c.sub:''),v:brl(c.total),kv:[['Data',d.toLocaleDateString('pt-BR')],['Hora',hhmm(d)],['Pago com',pago],['Titular',s.user.nome||'Eduardo Costa']],aut:A.autentica?A.autentica(c.titulo+c.total+d.getTime()):'A8F3-22C1-90BE'}}
 /* adicionou saldo no meio de outro pagamento (o Adicionar do Saldo Inter+): o pagamento de antes volta a ficar aberto */
 const ant=s.pagAntes;s.pagAntes=null;if(c.ctx==='saldo'&&ant&&Date.now()-ant.at<9e5)s.pag=ant.cfg;
 save();A.corta(c.de);nav(dest,{replace:true})}
function recusa(k){const s=st();if(s.pag)s.pag.erro={fim:k?k.fim:''};save();nav('X04',{replace:true})}
/* conta nova sem cartão salvo: Pagar com cartão vai direto pro Novo cartão */
const start0=A.start;A.start=()=>{const g0=A.guarda;A.guarda=t=>{const r=g0?g0(t):t;if(r==='C06'&&!PG.cartoes().length){st().pagNovo='pagar';return 'C07'}return r};start0()};

/* ---------- a janela (J05; L06 é a mesma aberta da sacola) ---------- */
let pixT=null;
ctl('J05,L06',el=>{
 const s=st(),win=el.querySelector('.pg-win');if(!win)return;
 const c=PG.cfg(el.dataset.id);if(s.pag!==c)s.pag=c;s.pagWin=el.dataset.id;let passo=c.passo||'op';delete c.passo;delete c.erro;save();
 let meio=PG.meio0(c);const sc=win.querySelector('.pg-bd'),ft=win.querySelector('.pg-ft');
 const desenha=p=>{passo=p;clearInterval(pixT);sc.innerHTML=p==='pix'?PG.pix(c):PG.opcoes(c,meio);ft.innerHTML=p==='pix'?H.BTN('Copiar código Pix','copy','width:100%'):PG.botao(c,meio);if(p==='pix')relogio()};
 const relogio=()=>{let t=599;const b=()=>win.querySelector('.pg-exp b');clearInterval(pixT);pixT=setInterval(()=>{if(!document.contains(win)){clearInterval(pixT);return}t=Math.max(0,t-1);const x=b();if(x)x.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},1000)};
 if(passo==='pix')relogio();
 let esperando=false;
 const espera=()=>{if(esperando)return;esperando=true;const b=ft.querySelector('.btn');if(b){rot(b,'Esperando o Pix…');b.classList.add('busy')}
  API.pixRecebido(c.total).then(()=>{if(!document.contains(win)||A.cur!==el.dataset.id){esperando=false;return}toast('Pix recebido!');concluir('pix')})};
 win.addEventListener('ap:sel',e=>{const m=e.target.dataset&&e.target.dataset.meio;if(!m)return;meio=m;c.meio0=m;save();ft.innerHTML=PG.botao(c,meio)});
 el.addEventListener('click',e=>{const t=e.target;if(!win.contains(t))return;
  const stop=()=>{e.stopPropagation();e.preventDefault()};
  if(t.closest('.pg-add')){stop();s.pagAntes={cfg:c,at:Date.now()};save();nav('C02');return}
  if(t.closest('.pg-troca')){stop();esperando=false;desenha('op');return}
  if(t.closest('.pg-qr')){stop();sheet({t:'QR do Pix',s:'Pra pagar de outro celular ou do computador',body:`<div class="ap-center"><div style="background:#fff;padding:14px;border-radius:20px">${A.qr?A.qr(200):''}</div><span class="pa">Abre o app do banco no outro aparelho e lê este código.</span></div>`});espera();return}
  const b=t.closest('.pg-ft .btn');if(!b)return;stop();if(b.classList.contains('busy'))return;
  if(passo==='pix'){const code='00020126580014br.gov.bcb.pix0136interplus-simulado-'+Date.now()+'5204000053039865802BR5913SC INTERNACIONAL6012PORTO ALEGRE';
   try{navigator.clipboard&&navigator.clipboard.writeText(code).catch(()=>{})}catch(_){}toast('Código copiado. Nesta versão, o Pix cai sozinho em uns segundos.');espera();return}
  if(meio==='pix'){desenha('pix');return}
  if(meio==='saldo'){busy(b,API.pagar(c.total,'saldo')).then(r=>{if(!r.ok){toast(r.msg);return}concluir('saldo')});return}
  s.pagNovo='pagar';s.pagTmp=null;save();nav(PG.cartoes().length?'C06':'C07')},true);
});
/* J13 → J05: o pagamento aberto passa a ser o dos ingressos */
ctl('J13',el=>{const b=el.querySelector('.ux12-bar .btn');if(b)b.addEventListener('click',()=>{st().pag=null;save()},true)});
/* L03 → L06: a sacola abre a janela já com os produtos de agora */
ctl('L03',el=>{const s=st();if(s.pag&&s.pag.ctx==='loja')s.pag=null});

/* ---------- C06 · Pagar com cartão ---------- */
const pagCfg=()=>{const s=st();if(!s.pag||s.pag.feito){s.pag=PG.ingresso();save()}return s.pag};
const parc=()=>Math.min(PG.nParc(pagCfg()),st().pagParc||1);
const vaiBanco=(c,k)=>!!(k&&k.novo)||c.total>=500;   /* quando o banco pede confirmação [a confirmar com a equipe de integração] */
function cobra(b,k){const c=pagCfg();if(vaiBanco(c,k)){nav('C08');return}
 busy(b,API.pagar(c.total,'cartao')).then(()=>concluir('cartao',{cartao:k,parc:parc()}))}
ctl('C06',el=>{
 const s=st(),c=pagCfg();
 el.addEventListener('ap:sel',e=>{const x=e.target;if(x.dataset.k){s.pagCartao=x.dataset.k;s.pagTmp=null;save();const k=PG.escolhido(),cc=el.querySelector('.pg-cc');if(cc&&k){cc.querySelector('.pg-ccn').textContent='•••• •••• •••• '+k.fim;cc.querySelector('.pg-ccl').textContent=k.nome;cc.querySelector('.pg-ccv').textContent=k.val;cc.setAttribute('aria-label','Cartão de crédito final '+k.fim)}}
  if(x.dataset.n){s.pagParc=+x.dataset.n;save()}});
 const cv=el.querySelector('input[aria-label^="CVV"]');if(cv){cv.maxLength=4;cv.value='';cv.autocomplete='cc-csc';cv.addEventListener('input',()=>{cv.value=dig(cv.value).slice(0,4);delete s.form['C06|'+cv.getAttribute('aria-label')];save()})}
 const out=el.querySelector('.pg-outro');if(out)toma(el,out,()=>{s.pagNovo='pagar';save();nav('C07')});
 toma(el,el.querySelector('.ux-bar .btn'),b=>{const k=PG.escolhido(),v=cv?dig(cv.value):'';
  if(v.length<3){toast('Confere o código: são os 3 números atrás do cartão.');if(cv)cv.focus();return}
  if(v==='000'){busy(b,A.wait(900)).then(()=>recusa(k));return}
  cobra(b,k)});
});
/* ---------- C07 · Novo cartão ---------- */
ctl('C07',el=>{
 const s=st(),salvar=s.pagNovo==='salvar',inp=l=>el.querySelector(`input[aria-label="${l}"]`);
 const n=inp('Número do cartão'),va=inp('Validade'),cv=inp('CVV'),no=inp('Nome impresso no cartão'),cpf=inp('CPF do titular');
 [n,cv].forEach(x=>{if(x){x.value='';x.addEventListener('input',()=>{delete s.form['C07|'+x.getAttribute('aria-label')];save()})}});
 if(n)n.autocomplete='cc-number';if(va)va.autocomplete='cc-exp';if(no){no.autocomplete='cc-name';no.autocapitalize='characters'}
 if(cv){cv.maxLength=4;cv.autocomplete='cc-csc';cv.addEventListener('input',()=>{cv.value=dig(cv.value).slice(0,4)})}
 if(cpf&&!cpf.value&&s.form['U09|CPF'])cpf.value=s.form['U09|CPF'];
 const cc=el.querySelector('.pg-cc');
 const pinta=()=>{if(!cc)return;const d=dig(n&&n.value).padEnd(16,'•').slice(0,16);cc.querySelector('.pg-ccn').textContent=d.replace(/(.{4})(?=.)/g,'$1 ');
  cc.querySelector('.pg-ccl').textContent=(no&&no.value.trim().toUpperCase())||'NOME IMPRESSO';cc.querySelector('.pg-ccv').textContent=(va&&va.value)||'MM/AA'};
 [n,va,no].forEach(x=>x&&x.addEventListener('input',pinta));pinta();
 const b=el.querySelector('.ux-bar .btn');
 toma(el,b,b=>{const num=dig(n&&n.value),v=(va&&va.value)||'',mm=+v.slice(0,2),aa=+v.slice(3,5),c=dig(cv&&cv.value),nm=(no&&no.value.trim())||'',cp=dig(cpf&&cpf.value);
  const erro=(m,x)=>{toast(m);if(x)x.focus()};
  if(num.length<13)return erro('Confere o número do cartão: são 16 números.',n);
  if(!(mm>=1&&mm<=12)||aa<26||v.length<5)return erro('Confere a validade: mês e ano, tipo 08/29.',va);
  if(c.length<3)return erro('Confere o código: são os 3 números atrás do cartão.',cv);
  if(nm.replace(/[^A-Za-zÀ-ÿ]/g,'').length<3)return erro('Escreve o nome igual tá no cartão.',no);
  if(cp.length!==11)return erro('Confere o CPF do titular: são 11 números.',cpf);
  const k={id:'k'+Date.now(),fim:num.slice(-4),nome:nm.toUpperCase(),val:v,novo:true};
  [n,cv].forEach(x=>{if(x)delete s.form['C07|'+x.getAttribute('aria-label')]});
  if(salvar){PG.cartoes().push(k);s.pagNovo=null;save();busy(b,A.wait(700)).then(()=>{toast('Cartão •••• '+k.fim+' salvo.');nav('back')});return}
  if(/0002$/.test(num)){busy(b,A.wait(900)).then(()=>recusa(k));return}
  const tg=el.querySelector('.tgl .toggle'),guarda=!tg||!tg.classList.contains('off');
  if(guarda){PG.cartoes().unshift(k);s.pagCartao=k.id;s.pagTmp=null}else s.pagTmp=k;
  s.pagParc=1;save();cobra(b,k)});
});
/* ---------- C08 · Confirmação do banco (simulada: o banco aprova sozinho em uns segundos) ---------- */
ctl('C08',el=>{
 const s=st(),c=pagCfg(),k=PG.escolhido();let feito=false,t=300;
 const aprova=()=>{if(feito||A.cur!=='C08'||!document.contains(el))return;feito=true;const w=el.querySelector('.pg-wait');if(w)w.lastChild.textContent='Aprovado pelo banco';
  API.pagar(c.total,'cartao').then(()=>{if(A.cur==='C08')concluir('cartao',{cartao:k,parc:parc()})})};
 const clk=el.querySelector('.pg-clk');const tm=setInterval(()=>{if(!document.contains(el)||feito){clearInterval(tm);return}t--;if(clk)clk.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t<=0){clearInterval(tm);feito=true;recusa(k)}},1000);
 setTimeout(aprova,6000);
 toma(el,el.querySelector('.ux-bar .btn'),b=>{toast('Abrindo o app do banco (simulado)…');busy(b,A.wait(1400)).then(aprova)});
 toma(el,el.querySelector('.pg-pix8'),()=>{feito=true;c.passo='pix';c.meio0='pix';save();A.corta(s.pagWin||'J05');nav('back')});
});
/* ---------- X04 · Erro no pagamento: Pix na hora ou outro cartão ---------- */
ctl('X04',el=>{
 const s=st(),c=s.pag&&!s.pag.feito?s.pag:PG.ingresso(),e=c.erro||{};
 if(e.fim)setText(el,'Cartão •••• 4321','Cartão •••• '+e.fim);
 const n=c.ctx==='ing'?((s.compra||{}).n||3):0;
 setText(el,'Teus 3 ingressos ficam guardados por 10 minutos.',c.ctx==='ing'?(n===1?'Teu ingresso fica guardado por 10 minutos.':'Teus '+n+' ingressos ficam guardados por 10 minutos.'):c.ctx==='loja'?'Tua sacola continua do jeito que tava.':'Tenta de novo quando quiser.');
 const b=$$('.sheet .btn',el).pop(),opts=$$('.sheet .opt',el);
 const pix=()=>{const o=el.querySelector('.sheet .opt.on');return !o||/Pix/.test(o.textContent)};
 const up=()=>{rot(b,pix()?'Pagar '+brl0(c.total)+' com Pix':'Usar outro cartão');const ic=b&&b.querySelector('svg');if(ic)ic.outerHTML=I(pix()?'pix':'card')};
 opts.forEach(o=>{delete o.dataset.go;o.setAttribute('role','radio')});
 el.addEventListener('ap:sel',up);up();
 toma(el,b,()=>{if(!s.pag||s.pag.feito){s.pag=c}if(pix()){c.passo='pix';c.meio0='pix';save();A.corta(s.pagWin||'J05');nav('back');return}s.pagNovo='pagar';save();nav('C07')});
});
/* ---------- C05 · Cartões e Pix: cartões salvos de verdade e Adicionar cartão ---------- */
ctl('C05',el=>{
 const s=st(),ks=PG.cartoes();
 if(ks.length){const cc=el.querySelector('.ui10-cc');const vz=[...el.querySelectorAll('.card.wcard')].find(x=>/Nenhum cartão/.test(x.textContent));
  if(vz)vz.outerHTML=PG.cc(ks[0],236);else if(cc&&ks[0].fim!=='4321')cc.outerHTML=PG.cc(ks[0],236);
  if(ks.length>1){const h=el.querySelector('.sheet h3');if(h)h.insertAdjacentHTML('beforebegin',`<h3 class="tw" style="font-size:18px">Outros cartões</h3>${ks.slice(1).map(k=>`<div class="lr"><span class="oic sm">${I('card','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Crédito •••• ${esc(k.fim)}</b><span class="pa">Vale até ${esc(k.val)}</span></div></div>`).join('')}`)}}
 toma(el,btnByText(el,'Adicionar cartão'),()=>{s.pagNovo='salvar';save();nav('C07')});
});

/* ---------- quem cobra: cada tela chama a mesma janela ---------- */
const PLANOS={Branco:39.9,Vermelho:79.9,'Campeão do Mundo':149.9};
const BAR={'Combo Colorado':28,'Combo Família':64,'Pipoca':8,'Água 500 ml':6,'Cachorro-quente':16};
/* J05 · ingressos (o mesmo que a janela fazia antes) */
OK.ing=(c,meio)=>{const s=st(),k=s.compra||{setor:'Inf. Norte',n:3,total:c.total};s.ingressos=(s.ingressos||0)+(k.n||1);
 if(meio==='saldo')mov('ticket','Ingressos Inter x Minuano',k.n+(k.n>1?' ingressos':' ingresso')+' · hoje',-c.total);
 if(k.lugares){s.lugares=Object.assign({},s.lugares,k.lugares);if(k.quem&&k.quem[0])s.lugarTitular=k.lugares[k.quem[0].n]}
 s.ultimaCompra={...k,at:Date.now(),meio};s.compra=null;ganhar(10*(k.n||1),'Compra de ingresso');return 'J06'};
/* L06 · loja */
OK.loja=(c,meio,info)=>{const s=st(),n=s.cart.reduce((a,x)=>a+x.q,0)||1,id=String(Math.floor(100000+Math.random()*899999)).replace(/(\d{3})(\d{3})/,'$1.$2'),ret=!!s.retirar;
 if(meio==='saldo')mov('bag','Loja do Inter',n+(n>1?' produtos':' produto')+' · hoje',-c.total);
 s.pedidos.unshift({tipo:'loja',id,t:'Nº '+id+' · Loja',s:(n===1&&s.cart[0]?s.cart[0].t:n+' produtos')+' · '+brl0(c.total),img:(s.cart[0]||{}).img||'costas.webp',sit:ret?'Retirar no Beira-Rio · 29/11':'Confirmado · chega em 5 dias úteis',total:c.total,n,ret,meio,fim:info.cartao?info.cartao.fim:'',at:Date.now()});
 s.ultimoPedido=s.pedidos[0];s.cart=[];s.cupom=null;s.retirar=false;ganhar(30,'Compra na loja');return 'L04'};
ctl('L04',el=>{const p=st().ultimoPedido;if(!p)return;const v=brl0(p.total);if(p.meio==='saldo')setText(el,v+' no Pix',v+' no saldo Inter+');if(p.meio==='cartao'&&p.fim)setText(el,'Cartão •••• 4321','Cartão •••• '+p.fim)});
/* C02 · adicionar saldo */
ctl('C02',el=>{
 const s=st();s.pixFor=null;let v=50;const pr=el.querySelector('.sheet .price'),fica=el.querySelector('.pg-fica'),b=$$('.sheet .btn',el).pop();
 $$('.chip',el).forEach(c=>c.style.visibility='');
 const up=()=>{if(pr)pr.textContent=brl(v);if(fica)fica.textContent=brl((s.saldo||0)+v);rot(b,'Adicionar '+brl0(v))};up();
 el.addEventListener('ap:sel',e=>{const ch=e.target;if(!ch.classList.contains('chip'))return;e.stopPropagation();const t=ch.textContent.trim();
  if(t!=='Outro'){v=+t.replace(/\D/g,'');up();return}
  sheet({t:'Quanto tu quer adicionar?',s:'De R$ 10 a R$ 5.000',body:`<input class="ap-tx" inputmode="numeric" placeholder="R$ 30" aria-label="Valor em reais">`,open:r=>{const i=r.querySelector('input');i.addEventListener('input',()=>{const d=dig(i.value).replace(/^0+/,'').slice(0,4);i.value=d?'R$ '+Number(d).toLocaleString('pt-BR'):''});setTimeout(()=>i.focus(),80)},
   acts:[{t:'Usar esse valor',ic:'check',fn:(cl,r)=>{const n=+dig(r.querySelector('input').value);if(!(n>=10&&n<=5000)){toast('Valor de R$ 10 a R$ 5.000.');return false}v=n;up();cl()}}]})},true);
 toma(el,b,()=>A.pagar({ctx:'saldo',titulo:'Saldo Inter+',sub:'Vai pra tua carteira',itens:[['Saldo na carteira',v]],total:v,saldo:false,sucesso:'C04'}));
});
OK.saldo=(c,meio)=>{const s=st();s.saldo=+((s.saldo||0)+c.total).toFixed(2);mov(meio==='pix'?'pix':'card','Saldo adicionado',(meio==='pix'?'Pix':'Cartão')+' · hoje',c.total);push('Saldo adicionado','+ '+brl(c.total)+' na tua carteira.','C01')};
/* C03 · contas, S05 · mensalidades, F06 · escolinha: tudo vira "contas" */
OK.contas=(c,meio)=>{const s=st(),n=(c.ids||[]).length;s.contas=s.contas.filter(x=>!(c.ids||[]).includes(x.id));mov(meio==='pix'?'pix':meio==='saldo'?'wallet':'card',c.titulo,n+(n>1?' contas':' conta')+' · '+curto(meio)+' · hoje',-c.total);
 push(c.ctxN==='mens'?'Mensalidade paga':'Pagamento confirmado',c.ctxN==='mens'?'Tá tudo em dia. Valeu, '+A.gen('colorado','colorada','torcedor')+'!':brl(c.total)+' · '+curto(meio)+'.','C01')};
function contas(el,col,b,o){const s=st();
 const sel=()=>{const ids=$$('.opt[data-id].on',col).map(x=>x.dataset.id);return {ids,v:+s.contas.filter(x=>ids.includes(x.id)).reduce((a,x)=>a+x.v,0).toFixed(2)}};
 const up=()=>{const {ids,v}=sel();rot(b,ids.length?'Pagar '+brl(v):'Escolhe o que pagar');b.classList.toggle('ap-dis',!ids.length)};
 el.addEventListener('ap:sel',up);up();
 toma(el,b,()=>{const {ids,v}=sel();if(!ids.length)return;A.pagar({ctx:'contas',ctxN:o.n,titulo:o.t,sub:ids.length+(ids.length>1?' contas':' conta'),itens:s.contas.filter(x=>ids.includes(x.id)).map(x=>[x.t,x.v]),total:v,ids,sucesso:'C04'})})}
ctl('C03',el=>{const col=el.querySelector('.sheet .col'),b=col&&$$('.btn',col).pop();if(!b)return;b.style.width='auto';b.style.padding='0 24px';contas(el,col,b,{t:'Contas do clube'})});
ctl('S05',el=>{if(el.querySelector('.nv-vz'))return;const col=el.querySelector('.sheet .col'),b=col&&$$('.btn',col).pop();if(!b)return;const ic=b.querySelector('svg');if(ic)ic.outerHTML=I('lock');contas(el,col,b,{t:'Mensalidades',n:'mens'})});
ctl('F06',el=>{const s=st(),b=$$('.btn',el).find(x=>/Pagar R\$/.test(x.textContent));if(!b)return;const c=s.contas.find(x=>x.k==='esc');if(!c)return;
 rot(b,'Pagar '+brl0(c.v));const ic=b.querySelector('svg');if(ic)ic.outerHTML=I('lock');
 toma(el,b,()=>A.pagar({ctx:'contas',titulo:'Escolinha do Pedro',sub:'Mensalidade de novembro',itens:[[c.t,c.v]],total:c.v,ids:[c.id],sucesso:'C04'}))});
/* S03 · adesão: a 1ª mensalidade agora, as próximas do jeito escolhido */
ctl('S03',el=>{const s=st(),n=s.socioNovo||{plano:s.socio&&s.socio.plano||'Vermelho',valor:PLANOS[s.socio&&s.socio.plano]||79.9};
 setText(el,'Como tu quer pagar todo mês?','Como tu paga as próximas?');
 const b=btnByText(el,'Confirmar adesão');if(!b)return;rot(b,'Pagar '+brl(n.valor));
 toma(el,b,()=>{const o=el.querySelector('.sheet .opt.on');s.socioDebito=o?o.querySelector('b').textContent.trim():'Débito automático';save();
  A.pagar({ctx:'adesao',titulo:'Plano '+n.plano,sub:'1ª mensalidade · as próximas: '+s.socioDebito.toLowerCase(),itens:[['1ª mensalidade · Plano '+n.plano,n.valor]],total:n.valor,plano:n.plano,valor:n.valor,sucesso:'S04'})})});
OK.adesao=c=>{const s=st();s.socio={plano:c.plano,valor:c.valor,ativo:true};ganhar(100,s.novo?'Agora tu é sócio':A.gen('Bem-vindo de volta, sócio!','Bem-vinda de volta, sócia!','Boas-vindas de volta!'));push('Adesão confirmada','Plano '+c.plano+'. A carteirinha já tá no app.')};
/* S06 · troca de plano: paga a diferença */
ctl('S06',el=>{const s=st(),b=$$('.btn',el).pop();toma(el,b,()=>{const o=el.querySelector('.ui-pl.on');const p=o?o.querySelector('.ui-pln').textContent.trim():s.socio.plano;if(p===s.socio.plano)return;
 const v=Math.max(0,(PLANOS[p]-s.socio.valor)*.28);
 if(!(v>0)){s.socio={plano:p,valor:PLANOS[p],ativo:true};save();push('Plano trocado','Agora é o plano '+p+'.');nav('S01',{replace:true});return}
 A.pagar({ctx:'plano',titulo:'Troca pro plano '+p,sub:'Diferença até 05/01',itens:[['Diferença dos dias que faltam',+v.toFixed(2)]],total:v,plano:p,valor:PLANOS[p],sucesso:'C04'})})});
OK.plano=c=>{const s=st();s.socio={plano:c.plano,valor:c.valor,ativo:true};push('Plano trocado','Agora é o plano '+c.plano+'.')};
/* D07 · bar: a forma de pagar sai da sacola e vai pra janela (o saldo vem marcado quando cobre) */
ctl('D07',el=>{const s=st(),pay=el.querySelector('.ui-pay');if(pay)pay.remove();
 toma(el,el.querySelector('.ui-bag .btn'),()=>{const it=Object.entries(s.barItens).filter(([k,q])=>q>0&&BAR[k]);const t=it.reduce((a,[k,q])=>a+BAR[k]*q,0),n=it.reduce((a,[,q])=>a+q,0);if(!n){toast('Põe alguma coisa na sacola.');return}
  const nome=s.barNome||'Bar Norte 1';A.pagar({ctx:'bar',titulo:nome,sub:n+(n===1?' item':' itens')+' · '+(s.barEntrega==='senha'?'retira com senha':'entrega na A-14'),itens:it.map(([k,q])=>[(q>1?q+'× ':'')+k,BAR[k]*q]),total:t,n,meio0:(s.saldo||0)>=t?'saldo':'pix',sucesso:'D08'})})});
OK.bar=(c,meio)=>{const s=st(),senha=String(Math.floor(Math.random()*900)+100).padStart(3,'0');
 s.bar={senha,at:Date.now(),total:c.total,n:c.n,lugar:'A-14',bar:c.titulo,aviso:1};
 s.pedidos.unshift({tipo:'bar',id:senha,t:'Senha '+senha+' · '+c.titulo,s:c.n+(c.n===1?' item':' itens')+' · '+brl0(c.total)+' · hoje',total:c.total,at:Date.now()});
 if(meio==='saldo')mov('food',c.titulo,'Senha '+senha+' · hoje',-c.total);Object.keys(s.barItens).forEach(k=>s.barItens[k]=0);ganhar(5,'Pedido no bar')};
/* D04 · vaga */
ctl('D04',el=>{const s=st(),pl=el.querySelector('input[aria-label="Placa do teu perfil"]'),b=$$('.btn',el).find(x=>/Reservar/.test(x.textContent));
 setText(el,'Cobra no Cartão •••• 4321. Tu entra pelo QR.','Na próxima tela, tu escolhe como pagar. Tu entra pelo QR.');
 toma(el,b,()=>{const o=$$('.opt.mo-spot',el).find(x=>x.classList.contains('on'))||$$('.opt.mo-spot',el)[0];if(!o)return;const placa=(pl&&pl.value.trim())||'IHU-2B19';
  if(placa.replace(/\W/g,'').length<7){toast('Confere a placa: são 7 letras e números.');if(pl)pl.focus();return}
  const v={nome:o.querySelector('b.ln').textContent.trim(),det:o.querySelector('.pa').textContent.trim(),v:+o.querySelector('.mo-pr').textContent.replace(/\D/g,''),placa};
  A.pagar({ctx:'vaga',titulo:v.nome,sub:'Inter x Minuano · placa '+placa,itens:[[v.nome+' · '+v.det,v.v]],total:v.v,vaga:v,sucesso:'D05'})})});
OK.vaga=c=>{const s=st();s.vaga={...c.vaga,at:Date.now()};ganhar(5,'Vaga reservada')};
/* P10 · prefeito colorado */
ctl('P10',el=>{const s=st(),b=$$('.btn',el).pop();setText(el,'Na próxima tela, tu paga com Pix copia e cola.','Na próxima tela, tu escolhe: Pix, cartão ou saldo.');
 toma(el,b,()=>{const fr=((el.querySelector('.wr5-fr .chip.onw')||{}).textContent||'Vermelho desde 2009!').trim(),o=el.querySelector('.wr5-val.on'),v=o?+o.querySelector('b').textContent.replace(/\D/g,''):220;
  A.pagar({ctx:'prefeito',titulo:'Prefeitura de Santa Rosa',sub:'24 h no mural · “'+fr+'”',itens:[['Mural de Santa Rosa · 24 h',v]],total:v,frase:fr,sucesso:'C04'})})});
OK.prefeito=c=>{const s=st(),ate=new Date(Date.now()+864e5);s.prefeito={v:c.total,frase:c.frase,ate:'amanhã, '+hhmm(ate)};ganhar(50,A.gen('Prefeito','Prefeita','Na prefeitura')+' de Santa Rosa');push(A.gen('Tu é o prefeito colorado!','Tu é a prefeita colorada!','Tu assumiu a prefeitura!'),'Santa Rosa · “'+c.frase+'”')};
/* A02 · tour */
ctl('A02',el=>{const s=st(),b=$$('.btn',el).pop();if(!b||s.tour)return;rot(b,'Pagar R$ 50');const ic=b.querySelector('svg');if(ic)ic.outerHTML=I('lock');
 toma(el,b,()=>{const d=((el.querySelector('.mo5-day.on')||{}).textContent||'Sáb 12/12').replace(/\s+/g,' ').trim().slice(0,12),h=$$('.chip.on,.mo5-ph1.on',el).map(x=>x.textContent.trim())[0]||'14h';
  A.pagar({ctx:'tour',titulo:'Tour do Beira-Rio',sub:d+' · '+h+' · 2 pessoas',itens:[['Tour · 2 pessoas',50]],total:50,d,h,sucesso:'C04'})})});
OK.tour=c=>{const s=st();s.tour={d:c.d,h:c.h};ganhar(15,'Tour marcado');push('Tour marcado!','Beira-Rio · '+c.h+' · 2 pessoas. O ingresso tá na carteira.')};
/* N06 · Gurias: ingresso de quem não é sócio e o apoio avulso */
ctl('N06',el=>{const s=st();
 toma(el,btnByText(el,'Ingressos'),()=>sheet({t:'Inter x Minuano · Gurias',s:'Sáb, 05/12 · 16h · Beira-Rio',body:`<div class="ap-kv"><span>Inteira</span><b>R$ 20</b><span>Sócio</span><b>${s.socio&&s.socio.ativo?'Grátis':'R$ 20'}</b><span>Setor</span><b>Inferior Norte</b></div>`,
  acts:[{t:s.gurias?'Ingresso já gerado':s.socio&&s.socio.ativo?'Gerar meu ingresso grátis':'Comprar · R$ 20',ic:'ticket',fn:(cl,r,b)=>{if(s.gurias){cl();nav('J07');return false}
   if(s.socio&&s.socio.ativo){busy(b,A.wait(800)).then(()=>{s.gurias=true;save();cl();push('Ingresso das Gurias','Sáb, 05/12 · 16h. Bora lotar o Beira-Rio!','J07')});return false}
   cl();setTimeout(()=>A.pagar({ctx:'gurias',titulo:'Inter x Minuano · Gurias',sub:'Sáb, 05/12 · 16h · Beira-Rio',itens:[['1 ingresso · Inferior Norte',20]],total:20,sucesso:'J07'}),260);return false}}]}));
 toma(el,btnByText(el,'Apoiar'),()=>{let v=20;sheet({t:'Apoiar as Gurias',s:'Contribuição avulsa pro futebol feminino',body:`<div class="row" style="gap:8px">${[10,20,50].map(x=>`<button class="ap-row ${x===20?'on':''}" data-v="${x}" style="justify-content:center"><b>${brl0(x)}</b></button>`).join('')}</div><p class="ap-p" style="font-size:13px;color:#575756">Todo o valor vai pra estrutura das Gurias: viagens, base e comissão técnica.</p>`,
  open:r=>$$('[data-v]',r).forEach(x=>x.onclick=()=>{v=+x.dataset.v;$$('[data-v]',r).forEach(y=>y.classList.toggle('on',y===x))}),
  acts:[{t:'Continuar pro pagamento',ic:'heart',fn:cl=>{cl();setTimeout(()=>A.pagar({ctx:'apoio',titulo:'Apoio às Gurias',sub:'Contribuição avulsa',itens:[['Apoio às Gurias Coloradas',v]],total:v,sucesso:'C04'}),260);return false}}]})});
});
OK.gurias=()=>{const s=st();s.gurias=true;push('Ingresso das Gurias','Sáb, 05/12 · 16h. Bora lotar o Beira-Rio!','J07')};
OK.apoio=c=>{const s=st();s.apoioGurias=true;s.saldoApoio=(s.saldoApoio||0)+c.total;ganhar(20,'Apoio às Gurias');push('Valeu, '+A.gen('colorado','colorada','torcedor')+'!','Teu apoio de '+brl0(c.total)+' chegou nas Gurias.')};
})();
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
function player(t,img){let p=0;const s=sheet({t,s:'Inter TV',body:`<div style="position:relative;border-radius:20px;overflow:hidden"><img class="ap-photo" src="${img}" alt=""><button class="ap-x" data-pp style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;background:rgba(255,255,255,.92)" aria-label="Pausar">${I('pause')}</button></div><div class="pbar" style="height:6px;border-radius:3px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:0;background:#E30513;transition:width 1s linear"></i></div><div class="row sp"><span class="pa" data-t>0:00</span><span class="pa">Ao vivo pelo app</span></div>`,
 open:r=>{let play=true;const bar=r.querySelector('.pbar i'),tm=r.querySelector('[data-t]'),pp=r.querySelector('[data-pp]');const tk=setInterval(()=>{if(!document.contains(r)){clearInterval(tk);return}if(!play)return;p++;bar.style.width=Math.min(100,p/3)+'%';tm.textContent=Math.floor(p/60)+':'+String(p%60).padStart(2,'0')},1000);
  pp.onclick=()=>{play=!play;pp.innerHTML=I(play?'pause':'play');pp.setAttribute('aria-label',play?'Pausar':'Tocar')}}})}
A.player=player;
const EXP=FC.H.i('expand');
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
   acts:[{t:'Apoiar com Pix',ic:'heart',fn:(c,r,b)=>{busy(b,A.wait(1200)).then(()=>{s.apoioGurias=true;s.saldoApoio=(s.saldoApoio||0)+v;save();c();ganhar(20,'Apoio às Gurias');push('Valeu, '+A.gen('colorado','colorada','torcedor')+'!','Teu apoio de '+brl0(v)+' chegou nas Gurias.');setTimeout(refresh,350)});return false}}]})})}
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
const ligar190=()=>confirmar('Ligar pro 190?','Nesta versão de teste, a ligação é simulada.','Ligar 190',()=>toast('Ligando pro 190… (simulado)'),{ic:'call'});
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
 const p=el.querySelector('.card');if(p)tap(p,()=>sheet({t:'Ingresso conferido',body:kv([['Nome',s.user.nome],['Tipo','Inteira · '+A.gen('Sócio','Sócia')],['Setor','Inf. Norte · A-14'],['Hora',hhmm()]])}))});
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
/* v1.11 · topo: E02, S02, D02, L04, G02, J06, X04 e X05 já trazem o voltar/fechar na fileira (antes vinham daqui); aqui só o destino quando não é voltar */
const fileira=(el,ic,go,root)=>{const b=el.querySelector('.scr [data-ic='+ic+']');if(b){b.classList.add('ap-exit');b.setAttribute('aria-label',ic==='x'?'Fechar':'Voltar');on(b,()=>nav(go,root?{root:true}:{}))}};
ctl('E02',el=>fileira(el,'back','E01',1));
/* o Início ficou sem a foto na fileira (título de tela-raiz no lugar dela): o Meu perfil abre pela foto do Mais */
ctl('I03',el=>{const a=el.querySelector('.scr>.av,.mo11-top>.av');if(a&&!a.dataset.go){a.dataset.go='U01';a.setAttribute('role','link');a.setAttribute('aria-label','Meu perfil');a.tabIndex=0;a.style.cursor='pointer'}});
/* S02: o voltar já vem na fileira do topo (v1.11) */
ctl('L04',el=>fileira(el,'x','L01',1));
ctl('G02',el=>fileira(el,'x','G01'));
ctl('J06',el=>fileira(el,'x','J07',1));
ctl('O05',el=>saida(el,{lbl:'Voltar',side:'right',st:'top:18px;width:56px;height:56px'}));
ctl('N03',el=>{const scr=el.querySelector('.scr');if(!scr)return;scr.insertAdjacentHTML('beforeend','<span class="ap-exit ap-unlock" role="button" tabindex="0" style="position:absolute;left:50%;bottom:34px;transform:translateX(-50%);z-index:12;display:inline-flex;align-items:center;height:44px;padding:0 20px;border-radius:999px;background:rgba(255,255,255,.92);color:#992132;font:700 14px Montserrat;cursor:pointer">Abrir o Inter+</span>');on(scr.querySelector('.ap-unlock'),()=>nav('I01',{root:true}))});
})();
/* ===== Rodadas 10 e 11 · comportamento das telas novas (03/12/2026) =====
   C04 comprovante · E08 nova senha · U10 aparelhos · U09 meus dados · E05/U08 interesses · U08 editar perfil
   U12 ajustar foto (e a foto do perfil em todo o app) · I03/U13 sair */
(function(){
'use strict';
const A=window.AP,{ctl,setText,on,btnByText,busy,esc,$,$$,toast,push,nav,save,sheet,confirmar,share,refresh}=A;
const st=()=>A.D();
const I=(n,c='')=>FC.H.i(n,c);
const tap=(x,fn)=>{if(x)on(x,fn);return x};
const fval=(id,l)=>(A.st.form[id+'|'+l]||'').trim();
const TRASH=I('trash'),PEN=I('pen');
const row=(ic,t,s,x='',cls='')=>`<button class="ap-row ${cls}" ${x}>${ic?`<span class="ic">${ic}</span>`:''}<span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span></button>`;

/* autenticação do comprovante (simulada, sempre a mesma pro mesmo pagamento) */
A.autentica=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const x=(h.toString(16).toUpperCase().padStart(8,'0')+'A8F3')+'22C1';return x.slice(0,4)+'-'+x.slice(4,8)+'-'+x.slice(8,12)};
/* PDF simples do comprovante (uma página, Helvetica) */
function pdf(lines){
 const cp=s=>[...s].map(ch=>{const m={'•':0x95,'—':0x97,'−':0x2D,'’':0x92,'“':0x93,'”':0x94};let c=m[ch]??ch.charCodeAt(0);return String.fromCharCode(c>255?0x3F:c)}).join('');
 let y=780,cs='BT\n';lines.forEach(([sz,txt,b])=>{cs+=`/${b?'F2':'F1'} ${sz} Tf\n1 0 0 1 56 ${y} Tm\n(${cp(txt).replace(/[\\()]/g,'\\$&')}) Tj\n`;y-=sz+(sz>16?14:10)});cs+='ET';
 const ob=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`];
 let out='%PDF-1.4\n',off=[];ob.forEach((o,k)=>{off.push(out.length);out+=`${k+1} 0 obj\n${o}\nendobj\n`});
 const xr=out.length;out+=`xref\n0 ${ob.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${ob.length+1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
 const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;return new Blob([u],{type:'application/pdf'})}

/* ---------- C04 · Comprovante (Rodada 10, B) ---------- */
ctl('C04',el=>{
 const tx=s=>((el.querySelector(s)||{}).textContent||'').trim();
 const tit=tx('.ui10-sh .col .pa'),val=tx('.ui10-sh .price'),aut=tx('.ui10-stb b'),kv=$$('.ui10-kv2>div',el).map(d=>[(d.querySelector('span')||{}).textContent||'',(d.querySelector('b')||{}).textContent||'']);
 tap(el.querySelector('.ui10-cp'),()=>{try{navigator.clipboard.writeText(aut)}catch(e){}toast('Autenticação copiada.')});
 tap(btnByText(el,'Compartilhar comprovante'),()=>share('Comprovante Inter+ · '+tit+' · '+val+' · autenticação '+aut));
 tap(el.querySelector('.ui10-out'),b=>{let blob;try{blob=pdf([[11,'S.C. Internacional · Inter+'],[22,'Comprovante',1],[12,tit],[26,val,1],[11,'Pago'],...kv.map(([k,v])=>[12,k+': '+v]),[12,'Autenticação: '+aut,1]])}catch(e){toast('Não deu pra baixar agora. Tenta de novo ou abre pelo site do clube.');return}
  busy(b,A.baixar('comprovante-inter-plus.pdf',blob))});
});

/* ---------- E08 · Nova senha (Rodada 10): as regras marcam enquanto digita; a senha nunca fica salva ---------- */
ctl('E08',el=>{
 const pw=$$('input[type=password]',el),rs=el.querySelector('.pw-rules'),ok={len:false,num:false,eq:false};
 const up=()=>{const a=pw[0]?pw[0].value:'',b=pw[1]?pw[1].value:'';ok.len=a.length>=8;ok.num=/\d/.test(a);ok.eq=!!a&&a===b;Object.keys(ok).forEach(k=>{const x=rs&&rs.querySelector(`[data-r=${k}]`);if(x)x.classList.toggle('ok',ok[k])})};
 pw.forEach(p=>p.addEventListener('input',up));up();
 const em=A.st.user.email||'';if(em.includes('@'))setText(el,'m•••@email.com',em[0]+'•••'+em.slice(em.indexOf('@')));
 tap(btnByText(el,'Salvar e entrar'),b=>{if(!(ok.len&&ok.num&&ok.eq)){toast(!ok.len?'A senha precisa de 8 caracteres ou mais.':!ok.num?'Põe pelo menos um número na senha.':'As duas senhas precisam ser iguais.');return}
  busy(b,A.wait(700)).then(()=>{push('Senha nova salva','A gente tirou a conta dos outros aparelhos.');nav('I01',{root:true})})});
});

/* ---------- U10 · Senha e biometria (Rodada 10, A) ---------- */
ctl('U10',el=>{
 const s=st(),pc=$$('.ux10-dv',el).find(r=>/Computador/.test(r.textContent));
 if(A.st.tog['U10|Entrar com a digital ou o rosto']===false)setText(el,'Digital ligada','Digital desligada');
 const g=el.querySelector('.ux10-bio .tgl');if(g)g.addEventListener('click',()=>setTimeout(refresh,220));
 if(s.pcFora){if(pc)pc.remove();setText(el,'2 aparelhos conectados','1 aparelho conectado');return}
 if(pc)tap(pc.querySelector('.ux10-out'),()=>confirmar('Sair desse aparelho?','O computador em Porto Alegre vai pedir a senha de novo.','Sair do aparelho',()=>{s.pcFora=true;save();setTimeout(refresh,260);toast('Pronto. O computador saiu da tua conta.')}));
});

/* ---------- U09 · Meus dados (Rodada 10, A; gênero na lista da Rodada 11) ---------- */
ctl('U09',el=>{
 const s=st();let gen=s.user.genero||'';if(A.genSel)A.genSel(el,v=>{gen=v});
 tap(btnByText(el,'Salvar alterações'),b=>{const n=fval('U09','Nome completo'),e=fval('U09','E-mail'),c=fval('U09','Cidade');
  if(!n){toast('Escreve teu nome completo.');return}
  if(e&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast('Confere o e-mail. Exemplo: nome@email.com');return}
  busy(b,A.wait(500)).then(()=>{s.user.nome=n.replace(/\s+/g,' ');if(e)s.user.email=e;if(c)s.user.cidade=c;if(gen)s.user.genero=gen;save();toast('Teus dados foram salvos.');nav('back')})});
});

/* ---------- interesses (E05 e Editar perfil): Futebol / No app ---------- */
const intToggle=(el,fn)=>$$('.wr11-it',el).forEach(x=>tap(x,()=>{const v=!x.classList.contains('on');x.classList.toggle('on',v);const c=x.querySelector('.chk');if(c){c.classList.toggle('on',v);c.innerHTML=v?I('check','s'):''}x.setAttribute('aria-checked',v);fn($$('.wr11-it.on',el).map(y=>y.dataset.int))}));
ctl('E05',el=>{const s=st();if(!Array.isArray(s.interesses)){s.interesses=['Inter TV','Loja'];save()}intToggle(el,l=>{s.interesses=l;save()})});

/* ---------- foto do perfil (Rodada 11 · d5): um lugar só, AP.st.foto (recorte salvo) ou 'none' (iniciais) ---------- */
const INI=()=>{const n=((st().perfil||{}).nome||st().user.nome||'Eduardo Costa').trim().split(/\s+/);return (((n[0]||'')[0]||'')+(n.length>1?n[n.length-1][0]:'')).toUpperCase()};
function fotoPerfil(root){const f=st().foto;if(!f||!root)return;
 $$('img[src$="av_edu.jpg"]',root).forEach(im=>{if(f!=='none'){im.src=f;return}
  const av=im.closest('.av');if(!av)return;const w=parseFloat(av.style.width)||av.offsetWidth||44;av.classList.add('ap-ini');av.style.fontSize=Math.round(w*.36)+'px';av.textContent=INI();av.setAttribute('role','img');av.setAttribute('aria-label','Iniciais '+INI())})}
A.fotoPerfil=fotoPerfil;
ctl(window.SCREENS.map(s=>s.id).join(','),el=>fotoPerfil(el));
function escolher(cam){
 const inp=document.createElement('input');inp.type='file';inp.accept='image/*';if(cam)inp.setAttribute('capture','user');inp.style.display='none';document.body.appendChild(inp);
 inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;if(!/^image\//.test(f.type)){toast('Escolhe uma foto (JPG ou PNG).');return}
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);A.fotoNova={src:c.toDataURL('image/jpeg',.9),w:c.width,h:c.height};if(A.cur==='U12')refresh();else nav('U12')};
   im.onerror=()=>toast('Não deu pra abrir essa foto. Tenta outra.');im.src=r.result};r.readAsDataURL(f)});
 inp.click()}
function fotoMenu(){
 sheet({t:'Foto do perfil',s:'Aparece no teu perfil, no Início e nos comentários.',body:row(I('cam'),'Tirar foto','Abre a câmera do celular','data-f="cam"')+row(I('img'),'Escolher da galeria','Uma foto que tu já tem','data-f="gal"')+(st().foto==='none'?'':row(TRASH,'Remover foto','No lugar ficam tuas iniciais, '+INI(),'data-f="del"','ap-dng')),
  open:(r,c)=>{r.querySelector('[data-f=cam]').onclick=()=>{c();escolher(true)};r.querySelector('[data-f=gal]').onclick=()=>{c();escolher(false)};
   const d=r.querySelector('[data-f=del]');if(d)d.onclick=()=>{c();setTimeout(()=>confirmar('Remover tua foto?','No lugar ficam tuas iniciais, '+INI()+'.','Remover',()=>{st().foto='none';save();setTimeout(refresh,260);toast('Foto removida.')},{no:'Cancelar'}),280)}}})}
A.fotoMenu=fotoMenu;
ctl('U01',el=>{$$('.ds7-me,.ui11-camb',el).forEach(x=>tap(x,fotoMenu))});

/* ---------- U12 · Ajustar foto (Rodada 11 · d5, A): arrastar, aproximar/afastar, girar e salvar o recorte redondo ---------- */
ctl('U12',el=>{
 const nova=A.fotoNova,img=el.querySelector('.ui11-img'),rot=el.querySelector('.ui11-rot'),hole=el.querySelector('.ui11-hole'),stage=el.querySelector('.ui11-stage'),rail=el.querySelector('.ui11-rail');
 if(!img||!hole)return;if(nova)img.src=nova.src;
 const start=()=>{
  const W=img.naturalWidth||800,H=img.naturalHeight||447,D=Math.min(W,H),dmin=D*.12,dmax=D;
  const o=nova?{x:W/2,y:H/2,d:D*.8,r:0}:{x:W/2,y:H/2,d:D,r:0};
  const draw=()=>{o.d=Math.min(dmax,Math.max(dmin,o.d));o.x=Math.min(W,Math.max(0,o.x));o.y=Math.min(H,Math.max(0,o.y));const k=100/o.d;
   img.style.width=(W*k).toFixed(3)+'%';img.style.left=(50-o.x*k).toFixed(3)+'%';img.style.top=(50-o.y*k).toFixed(3)+'%';rot.style.transform=o.r?`rotate(${o.r}deg)`:'';
   const v=Math.round(100*(dmax-o.d)/(dmax-dmin));rail.querySelector('i').style.width=v+'%';rail.querySelector('b').style.left=v+'%';rail.setAttribute('aria-valuenow',v)};
  draw();
  /* arrastar (1 dedo) e aproximar com 2 dedos ou a rodinha */
  const pts=new Map();let last=null;
  const sc=()=>hole.getBoundingClientRect().width/o.d;
  stage.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{stage.setPointerCapture(e.pointerId)}catch(_){}last=null});
  stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p0=pts.get(e.pointerId);
   if(pts.size>=2){pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const [a,b]=[...pts.values()],dd=Math.hypot(a.x-b.x,a.y-b.y);if(last)o.d*=last/dd;last=dd;draw();return}
   const dx=e.clientX-p0.x,dy=e.clientY-p0.y,r=o.r*Math.PI/180,s=sc();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   o.x-=(dx*Math.cos(r)+dy*Math.sin(r))/s;o.y-=(-dx*Math.sin(r)+dy*Math.cos(r))/s;draw()});
  const up=e=>{pts.delete(e.pointerId);last=null};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('wheel',e=>{e.preventDefault();o.d*=1+Math.max(-.3,Math.min(.3,e.deltaY*.0015));draw()},{passive:false});
  $$('.ui11-zb',el).forEach(b=>tap(b,()=>{o.d*=b.dataset.z==='1'?1/1.15:1.15;draw()}));
  const setRail=x=>{const R=rail.getBoundingClientRect(),v=Math.min(1,Math.max(0,(x-R.left)/R.width));o.d=dmax-v*(dmax-dmin);draw()};
  let rd=false;rail.dataset.act='1';rail.addEventListener('pointerdown',e=>{rd=true;try{rail.setPointerCapture(e.pointerId)}catch(_){}setRail(e.clientX)});rail.addEventListener('pointermove',e=>{if(rd)setRail(e.clientX)});
  rail.addEventListener('pointerup',()=>{rd=false});rail.addEventListener('click',e=>e.stopPropagation());
  rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){o.d/=1.08;draw();e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){o.d*=1.08;draw();e.preventDefault()}});
  tap(el.querySelector('.rbtn[data-ic=rot]'),()=>{o.r=(o.r+90)%360;draw()});
  tap(btnByText(el,'Outra foto'),fotoMenu);
  tap(btnByText(el,'Salvar foto'),b=>{const N=320,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--rose').trim()||'#F2F2F2';x.fillRect(0,0,N,N);
   x.translate(N/2,N/2);x.rotate(o.r*Math.PI/180);const k=N/o.d;x.drawImage(img,-o.x*k,-o.y*k,W*k,H*k);
   let url;try{url=c.toDataURL('image/jpeg',.88)}catch(e){toast('Não deu pra salvar essa foto. Tenta outra.');return}
   busy(b,A.wait(400)).then(()=>{st().foto=url;A.fotoNova=null;save();nav('back');setTimeout(()=>toast('Foto nova salva. Já aparece no Início e nos comentários.'),360)})});
 };
 if(img.complete&&img.naturalWidth)start();else img.addEventListener('load',start,{once:true});
});

/* ---------- U08 · Editar perfil (Rodada 11 · d6, A com o ajuste do Mestre) ---------- */
const BIO='Colorado desde o berço. Beira-Rio aos domingos com a família.';
const TOMADOS=['@edu','@inter','@colorado','@internacional','@edu.costa','@eduardo.costa','@beirario'];
const SUG=['@edu.costa.sr','@eduardo.colorado','@edu.beirario'];
const VIS={pub:'Todo mundo',ami:'Só amigos'};
ctl('U08',el=>{
 const s=st(),pf=s.perfil||{};
 const base={nome:pf.nome||s.user.nome||'Eduardo Costa',arroba:pf.arroba||'@edu.colorado',bio:pf.bio??BIO,cidade:s.user.cidade||'Santa Rosa, RS',vis:pf.vis||(A.st.tog['U02|Perfil público']?'pub':'ami'),int:(Array.isArray(s.interesses)?s.interesses:['Inter TV','Loja']).slice()};
 const R=()=>s.perfilRasc||(s.perfilRasc={});
 const cur=()=>{const r=s.perfilRasc||{};return {nome:r.nome??base.nome,arroba:r.arroba??base.arroba,bio:r.bio??base.bio,cidade:fval('U08','Cidade')||base.cidade,vis:r.vis??base.vis,int:r.int??base.int}};
 const mud=()=>{const c=cur(),d=[];if(c.nome!==base.nome)d.push(['Nome que aparece',c.nome]);if(c.arroba!==base.arroba)d.push(['Teu @',c.arroba]);if(c.bio.trim()!==base.bio.trim())d.push(['Apresentação','Texto novo, com '+c.bio.length+' letras']);
  if(c.cidade!==base.cidade)d.push(['Cidade',c.cidade]);if(c.vis!==base.vis)d.push(['Quem vê teu perfil',VIS[c.vis]]);if([...c.int].sort().join()!==[...base.int].sort().join())d.push(['O que tu acompanha',c.int.join(', ')||'Nada marcado']);return d};
 const limpa=()=>{delete s.perfilRasc;delete A.st.form['U08|Cidade'];save()};
 const salvar=b=>{const c=cur();if(!c.nome.trim()){toast('Escreve o nome que aparece.');return}
  busy(b,A.wait(500)).then(()=>{s.perfil={nome:c.nome.trim().replace(/\s+/g,' '),arroba:c.arroba,bio:c.bio.trim(),vis:c.vis};s.user.cidade=c.cidade;s.interesses=c.int;A.st.tog['U02|Perfil público']=c.vis==='pub';limpa();toast('Perfil salvo.');nav('back')})};
 /* foto: o mesmo caminho do Meu perfil */
 $$('.ux11-av',el).forEach(x=>tap(x,fotoMenu));
 /* nome e @ no topo: tocar abre a janela pra mudar (o Salvar alterações grava tudo junto) */
 const campo=(t,sub,lbl,val,help,check)=>sheet({t,s:sub,body:`<div class="fld ap-sfld"><div class="col grow"><small>${esc(lbl)}</small><input class="ap-in" value="${esc(val)}" maxlength="30" aria-label="${esc(lbl)}" autocapitalize="${lbl==='Teu @'?'off':'words'}" spellcheck="false"></div></div><p class="ap-help">${esc(help)}</p><div class="ap-err" hidden></div>`,
  acts:[{t:'Pronto',ic:'check',keep:true,fn:(c,r)=>{const v=check(r.querySelector('input').value,r,true);if(v!==null){c();setTimeout(refresh,260)}}},{t:'Cancelar',kind:'sec'}],
  open:r=>{const inp=r.querySelector('input');inp.addEventListener('input',()=>check(inp.value,r,false));inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();r.querySelector('.ap-acts .btn').click()}})}});
 tap(el.querySelector('[data-ed=nome]'),()=>campo('Nome que aparece','É como os colorados te acham.','Nome que aparece',cur().nome,'No ingresso vai o nome de Meus dados.',(v,r,fim)=>{v=v.replace(/\s+/g,' ').trim();if(!fim)return v;if(!v){toast('Escreve o nome que aparece.');return null}R().nome=v;save();return v}));
 tap(el.querySelector('[data-ed=arroba]'),()=>campo('Teu @','É como os colorados te acham.','Teu @',cur().arroba,'Só letras, números, ponto e _. Sem espaço.',(v,r,fim)=>{
  const inp=r.querySelector('input');let a='@'+v.toLowerCase().replace(/^@+/,'').replace(/[^a-z0-9._]/g,'');if(inp.value!==a){inp.value=a}
  const er=r.querySelector('.ap-err'),fld=r.querySelector('.ap-sfld'),ok=a.length>=4&&!(TOMADOS.includes(a)&&a!==base.arroba);
  er.hidden=ok||a.length<4;fld.classList.toggle('ap-bad',!er.hidden);
  if(!er.hidden){er.innerHTML=`<p role="alert">${I('x','s')}<span>Esse @ já é de outro colorado. Tenta outro ou usa um destes:</span></p><div class="ap-sugs">${SUG.map(x=>`<button class="chip">${x}</button>`).join('')}</div>`;
   $$('.ap-sugs .chip',er).forEach(cb=>cb.onclick=()=>{inp.value=cb.textContent;inp.dispatchEvent(new Event('input'))})}
  const pb=r.querySelector('.ap-acts .btn');if(pb)pb.classList.toggle('ap-dis',!ok);
  if(!fim)return a;if(!ok){toast(a.length<4?'O @ precisa de pelo menos 3 letras.':'Esse @ já é de outro colorado.');return null}R().arroba=a;save();return a}));
 /* apresentação até 150 letras, com contador */
 const ta=el.querySelector('.ux11-bio'),cnt=el.querySelector('.ux11-cnt b');
 if(ta){ta.addEventListener('input',()=>{R().bio=ta.value;save();if(cnt)cnt.textContent=ta.value.length+' de 150'});ta.addEventListener('click',e=>e.stopPropagation())}
 const ci=$$('.fld input',el).find(x=>x.getAttribute('aria-label')==='Cidade');if(ci)ci.addEventListener('input',()=>{R();save()});
 el.addEventListener('ap:sel',e=>{const v=e.target.dataset&&e.target.dataset.v;if(v){R().vis=v;save()}});
 intToggle(el,l=>{R().int=l;save()});
 /* × : sem mudança volta; com mudança, pergunta */
 tap(el.querySelector('.rbtn[data-ic=x]'),()=>{const d=mud();if(!d.length){limpa();nav('back');return}
  sheet({t:'Descartar alterações?',s:`Tu mexeu em ${d.length>1?d.length+' coisas':'1 coisa'} e ainda não salvou.`,body:d.map(([a,b])=>row(PEN,a,b)).join(''),
   acts:[{t:'Salvar alterações',ic:'check',fn:(c,r,b)=>{c();setTimeout(()=>salvar(null),260)}},{t:'Descartar e sair',kind:'sec',fn:c=>{c();limpa();setTimeout(()=>nav('back'),260)}}]})});
 tap(btnByText(el,'Salvar alterações'),b=>salvar(b));
});

/* ---------- I03 · Tua conta e U13 · Sair do Inter+ (Rodada 11 · d3, A) ---------- */
ctl('I03,U13',el=>{const s=st(),g=s.user.genero,ar=(s.perfil||{}).arroba||'@edu.colorado';const x=el.querySelector('.wr11-out .pa');if(x)x.textContent=(g==='Feminino'?'Conectada como ':g&&g!=='Masculino'?'Na conta ':'Conectado como ')+ar});
ctl('U13',el=>{const jan=el.querySelector('.ux-jan');if(!jan)return;const em=A.st.user.email;const sp=jan.querySelector('.row .pa');if(sp&&em)sp.textContent=sp.textContent.replace(/\S+@\S+/,em);
 tap(jan.querySelector('.btn:not(.s2)'),b=>busy(b,A.wait(500)).then(()=>{A.st.logged=false;save();nav('E01',{root:true});setTimeout(()=>toast('Tu saiu do Inter+. Até o próximo jogo!'),380)}))});
})();
