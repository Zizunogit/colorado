// Teste ponta a ponta do pagamento único : node fonte/testes/e2e_pag.js [porta]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const port=+(process.argv[2]||8090),root=require('path').join(__dirname,'..','..','torcedor');
const types={'.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(port);
let ok=0,falhas=[];const t=(c,m)=>{if(c){ok++;console.log('  ok',m)}else{falhas.push(m);console.log('  FALHOU',m)}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',x=>{if(x.type()==='error'&&!/fonts|ERR_/.test(x.text()))errs.push(x.text())});
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 const U=`http://localhost:${port}/index.html`;
 const fresh=async(novo)=>{await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(n=>{if(n)AP.contaNova({logged:true});AP.st.logged=true;AP.st.adversario='min';AP.save()},novo);await p.goto(U+'#I01');await p.reload();await p.waitForTimeout(400)};
 const cur=()=>p.evaluate(()=>AP.cur);const S=f=>p.evaluate(f);
 const L=sel=>p.locator('#vp>.hfz:last-child '+sel).first();
 const go=async id=>{await p.evaluate(id=>AP.nav(id),id);await p.waitForTimeout(350)};
 const clk=async sel=>{await L(sel).click();await p.waitForTimeout(450)};
 const txt=async(sel,t)=>{await L(sel).click();await p.waitForTimeout(450)};
 const shot=async n=>{fs.mkdirSync(path.join(root,'shots'),{recursive:true});await p.locator('#ph').screenshot({path:path.join(root,'shots','e2e_'+n+'.png')})};

 console.log('1. Comprar ingresso no cartão (Edu, cartão salvo)');
 await fresh(false);await go('J13');await clk('.ux12-bar .btn');t(await cur()==='J05','J13 → J05 (janela)');
 t(await S(()=>AP.st.pag.ctx)==='ing','pagamento aberto é o dos ingressos');
 await clk('.pg-pm[data-meio=cartao]');t((await L('.pg-ft .btn').innerText()).includes('Continuar'),'cartão marcado: botão Continuar');
 await clk('.pg-ft .btn');t(await cur()==='C06','janela → C06 Pagar com cartão');await shot('1_C06');
 await clk('.ux-bar .btn');t(await cur()==='C06','sem código não paga');
 await L('input[aria-label^="CVV"]').fill('123');await clk('.pg-pc[data-n="3"]');const ing0=await S(()=>AP.st.ingressos);
 await clk('.ux-bar .btn');await p.waitForTimeout(1500);t(await cur()==='J06','C06 → J06 ingresso na carteira');
 t(await S(()=>AP.st.ingressos)>ing0,'ingressos somaram');await shot('1_J06');
 await p.evaluate(()=>AP.nav('back'));await p.waitForTimeout(400);t(await cur()==='J13','voltar do sucesso leva pra J13 (pula janela e cartão)');

 console.log('2. Pagar a sacola no Pix');
 await go('L03');await clk('.btn:has-text("Ir pro pagamento")');t(await cur()==='L06','sacola → L06 (mesma janela)');
 t(await L('.pg-pm.on').getAttribute('data-meio')==='pix','Pix vem marcado primeiro');
 await clk('.pg-ft .btn');t(await L('.pixc').count()===1,'Pix copia e cola aparece na janela');await shot('2_pix');
 await clk('.pg-ft .btn');await p.waitForTimeout(4500);t(await cur()==='L04','Pix caiu → L04 pedido feito');
 t(await S(()=>AP.st.cart.length)===0,'sacola zerada');t(await S(()=>AP.st.ultimoPedido.meio)==='pix','pedido pago no Pix');

 console.log('3. Pagar a mensalidade (cartão salvo)');
 await go('S05');const n0=await S(()=>AP.st.contas.length);await clk('.sheet .btn:has-text("Pagar")');t(await cur()==='J05','S05 → janela');
 t(await L('.pg-off').count()===1,'saldo de R$ 80 não cobre: aparece com Adicionar');
 await clk('.pg-pm[data-meio=cartao]');await clk('.pg-ft .btn');await L('input[aria-label^="CVV"]').fill('321');await clk('.ux-bar .btn');await p.waitForTimeout(1500);
 t(await cur()==='C04','mensalidade paga → C04 comprovante');t(await S(()=>AP.st.contas.length)<n0,'contas em aberto diminuíram');await shot('3_C04');

 console.log('4. Bar com saldo + erro do cartão');
 await go('D07');await clk('.ui-bag .btn');t(await L('.pg-pm.on').getAttribute('data-meio')==='saldo','bar: saldo vem marcado quando cobre');
 const sd=await S(()=>AP.st.saldo);await clk('.pg-ft .btn');await p.waitForTimeout(1500);t(await cur()==='D08','saldo → D08');t(await S(()=>AP.st.saldo)<sd,'saldo debitado');
 await go('D04');await clk('.btn:has-text("Reservar")');await clk('.pg-pm[data-meio=cartao]');await clk('.pg-ft .btn');await L('input[aria-label^="CVV"]').fill('000');await clk('.ux-bar .btn');await p.waitForTimeout(1200);
 t(await cur()==='X04','código 000 é recusado → X04');await shot('4_X04');
 await clk('.sheet .btn');t(await cur()==='J05'&&await L('.pixc').count()===1,'X04 → janela já no Pix');
 await clk('.pg-ft .btn');await p.waitForTimeout(4500);t(await cur()==='D05','Pix caiu → D05 vaga');

 console.log('5. Adicionar saldo com cartão novo (conta nova, sem cartão)');
 await fresh(true);await go('C01');await clk('.btn:has-text("Adicionar saldo")');t(await cur()==='C02','C01 → C02');
 await clk('.chip:has-text("R$ 100")');t((await L('.sheet .btn').innerText()).includes('R$ 100'),'botão diz Adicionar R$ 100');
 await clk('.sheet .btn');t(await cur()==='J05','C02 → janela');t(await L('.pg-pm[data-meio=saldo], .pg-off').count()===0,'adicionar saldo não oferece pagar com saldo');
 await clk('.pg-pm[data-meio=cartao]');await clk('.pg-ft .btn');t(await cur()==='C07','conta sem cartão → C07 Novo cartão');
 await clk('.ux-bar .btn');t(await cur()==='C07','formulário vazio não passa');
 for(const [l,v] of [['Número do cartão','4111111111111111'],['Validade','0829'],['CVV','123'],['Nome impresso no cartão','Ana Souza'],['CPF do titular','12345678909']])await L(`input[aria-label="${l}"]`).fill(v);
 await p.waitForTimeout(200);await shot('5_C07');await clk('.ux-bar .btn');await p.waitForTimeout(1200);t(await cur()==='C08','cartão novo → C08 Confirmação do banco');await shot('5_C08');
 await p.waitForTimeout(7000);t(await cur()==='C04','banco aprovou → C04');t(await S(()=>AP.st.saldo)===100,'saldo da conta nova: R$ 100');
 t(await S(()=>AP.st.cartoes.length)===1,'cartão salvo pra próximas');
 await go('J13');await clk('.ux12-bar .btn');await clk('.pg-pm[data-meio=cartao]');await clk('.pg-ft .btn');t(await cur()==='C06','depois de salvar, o cartão aparece na C06');
 await go('C05');t((await L('.pg-cc, .ui10-cc').count())===1,'C05 mostra o cartão salvo');


 console.log('6. As outras telas que cobram abrem a mesma janela (e pagam no Pix)');
 await fresh(false);
 const casos=[['S02',null,null],['S03','.btn:has-text("Pagar R$")','S04','adesao'],['F06','.btn:has-text("Pagar R$")','C04','contas'],['A02','.btn:has-text("Pagar R$ 50")','C04','tour'],['P10','.sheet .btn','C04','prefeito'],['C03','.sheet .btn:has-text("Pagar")','C04','contas']];
 for(const [id,sel,dest,ctx] of casos){if(!sel)continue;await go(id);await clk(sel);
  t(await cur()==='J05'&&await S(()=>AP.st.pag.ctx)===ctx,id+' → janela ('+ctx+')');
  await clk('.pg-pm[data-meio=pix]');await clk('.pg-ft .btn');await clk('.pg-ft .btn');await p.waitForTimeout(4300);t(await cur()===dest,id+' pago no Pix → '+dest)}
 await go('N06');await clk('.btn:has-text("Apoiar")');await p.locator('#ov .btn:has-text("Continuar")').click();await p.waitForTimeout(800);
 t(await cur()==='J05'&&await S(()=>AP.st.pag.ctx)==='apoio','N06 Apoiar → janela');
 await go('S06');await clk('.ui-pl:has-text("Campeão")');await clk('.btn:has-text("Trocar pro")');t(await cur()==='J05'&&await S(()=>AP.st.pag.ctx)==='plano','S06 troca de plano → janela');
 await go('L03');await clk('.btn:has-text("Ir pro pagamento")');await clk('.pg-add');t(await cur()==='C02','Saldo não cobre → Adicionar → C02');
 await clk('.sheet .btn');await clk('.pg-pm[data-meio=pix]');await clk('.pg-ft .btn');await clk('.pg-ft .btn');await p.waitForTimeout(4300);
 t(await cur()==='C04'&&await S(()=>AP.st.pag&&AP.st.pag.ctx)==='loja','depois de adicionar saldo, o pagamento da loja continua aberto');
 await p.evaluate(()=>AP.nav('back'));await p.waitForTimeout(400);await p.evaluate(()=>AP.nav('back'));await p.waitForTimeout(400);t(['L06','J05'].includes(await cur()),'voltando, a janela da loja reaparece ('+await cur()+')');

 console.log('erros de página:',JSON.stringify(errs));t(!errs.length,'sem erro de página');
 console.log(`\n${ok} ok, ${falhas.length} falhas`);await b.close();srv.close();process.exit(falhas.length?1:0)})();
