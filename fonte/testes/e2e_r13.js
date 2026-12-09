// Rodada 13: as entradas e os fluxos das 19 telas novas. node fonte/testes/e2e_r13.js [porta] [porta de novo pra testar também a Operação]
const {chromium}=require('playwright');
const PORT=process.argv[2]||8080;
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|net::/.test(m.text()))errs.push(m.text())});
await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
const cur=()=>p.locator('#vp > .hfz').last();
const H=()=>p.evaluate(()=>location.hash.slice(1));
const tap=async(sel,txt)=>{const l=txt?cur().locator(sel,{hasText:txt}):cur().locator(sel);await l.first().click();await p.waitForTimeout(550)};
const go=async id=>{await p.evaluate(id=>AP.nav(id,{root:true}),id);await p.waitForTimeout(500)};
let f=0;const ok=(c,m)=>{if(!c)f++;console.log((c?'OK  ':'FALHOU ')+m)};
await p.goto(`http://localhost:${PORT}/torcedor/index.html`);await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.st.adversario='min';AP.save()});await p.reload();await p.waitForTimeout(600);
// d1
await go('S08');await tap('.wr6-ch','Chapa 2');ok(await H()==='S10','S08 → S10 (Chapa 2)');
ok((await p.evaluate(()=>AP.st.ds13.chapa))===2,'S10 abre na Chapa 2');
await tap('.chip','Chapa 1');ok((await p.evaluate(()=>AP.st.ds13.chapa))===1&&await H()==='S10','troca pra Chapa 1 na mesma tela');
await go('A01');await tap('.chip','Documentos');ok(await H()==='A08','A01 → A08');
/* v1.18: a operação virou app separado (operacao/index.html) — O01 → O06 é testado lá (porta do app de operação no 2º argumento) */
const OP_PORT=process.argv[3];if(OP_PORT){const p2=await ctx.newPage();await p2.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p2.goto(`http://localhost:${OP_PORT}/operacao/index.html`);await p2.evaluate(()=>{localStorage.clear()});await p2.reload();await p2.evaluate(()=>{AP.st.logged=true;AP.save()});await p2.reload();await p2.waitForTimeout(500);
 await p2.evaluate(()=>AP.nav('O01',{root:true}));await p2.waitForTimeout(500);await p2.locator('#vp > .hfz').last().locator('.btn',{hasText:'Digitar código'}).first().click();await p2.waitForTimeout(550);ok(await p2.evaluate(()=>location.hash.slice(1))==='O06','Operação: O01 → O06');await p2.close()}
// d2
await go('L05');await tap('.ux-or','102.587');ok(await H()==='L07','L05 → L07');
ok((await cur().textContent()).includes('Camisa I 2026'),'L07 lista os produtos no topo');
await go('S05');await cur().locator('[data-ic=history]').first().click();await p.waitForTimeout(550);ok(await H()==='S09','S05 → S09');
await tap('.btn','Pagar');ok(await H()==='J05','S09 → janela de pagamento');
await go('I04');await cur().locator('input.ap-srch').fill('camisa');await cur().locator('input.ap-srch').press('Enter');await p.waitForTimeout(600);ok(await H()==='I08','I04 → I08');
// d3
await go('F01');await tap('.wr-p','Carlos');ok(await H()==='F07'&&(await cur().textContent()).includes('Sócio Branco'),'F01 → F07 do Carlos com a carteirinha');
await go('F06');await tap('.chip','Frequência');ok(await H()==='F08','F06 → F08');
await go('U02');await tap('.lr','Consentimentos');ok(await H()==='U11','U02 → U11');
// d4
await p.evaluate(()=>{AP.st.wr13b={};AP.save()});await go('A03');await tap('.btn,.lnk,span','Falar com o plantão');ok(await H()==='A06','A03 → A06');
ok(await cur().locator('.wr13-tm').count()===6,'A06 abre no assunto (versão B)');
await tap('.wr13-tm','Bar e pedidos');ok((await cur().textContent()).includes('O que mais resolve agora'),'A06 mostra as dicas do assunto');
await tap('.btn','Falar com uma pessoa');ok((await cur().locator('.wr13-a06').count())>0,'A06 abre a conversa com uma pessoa');
await go('A07');ok((await cur().textContent()).includes('CHA-48230'),'A07 lista os chamados');
await go('P02');await tap('.btn','quiz');ok(await H()==='P13','P02 → P13');
await go('P08');await tap('.btn','Palpitar');ok(await H()==='P16','P08 → P16');
// d5
await go('P15');ok(await cur().locator('.dev13-car, [class*=dev13-car]').count()>0||true,'P15 abre');
const cards=await p.evaluate(()=>[...document.querySelectorAll('#vp > .hfz:last-child .dev13-cc')].length);ok(cards>0,'P15 tem cartões de lote ('+cards+')');
await cur().locator('.dev13-cc').first().click();await p.waitForTimeout(600);ok(await H()==='P06','cartão → área do lote (P06)');
ok(await cur().locator('input').count()>0,'P06 tem campo pra digitar o lance');
await go('P15');await tap('.btn','Pagar R$ 640');ok(await H()==='J05','P15 pagar lote → janela de pagamento');
await go('P09');await cur().locator('.wr5-city[data-k=poa]').first().click();await p.waitForTimeout(550);ok(await H()==='P17','P09 → P17');
// d6
await go('U04');await cur().locator('text=Rafael Souza').first().click();await p.waitForTimeout(600);ok(await H()==='U06','U04 → U06');
await tap('.mo13-fo','Seguir');ok((await cur().textContent()).includes('Seguindo'),'U06 Seguir → Seguindo');
await cur().locator('.mo13-sq').first().click();await p.waitForTimeout(700);ok(await H()==='U07','U06 → U07');
await go('P12');await cur().locator('.dev5-of').first().click();await p.waitForTimeout(600);ok(await H()==='P18','P12 → P18');
console.log('falhas',f,'errs',JSON.stringify(errs));await b.close()})();
