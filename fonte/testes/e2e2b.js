// Testa as funções novas da v1 de teste. node e2e2.js
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true,acceptDownloads:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts/.test(m.text()))errs.push(m.text())});
const cur=()=>p.locator('#vp > .hfz').last();
const tap=async(sel,txt)=>{const l=txt?cur().locator(sel,{hasText:txt}):cur().locator(sel);await l.first().click();await p.waitForTimeout(450)};
const sh=async(txt)=>{await p.locator('#ov .btn',{hasText:txt}).first().click();await p.waitForTimeout(500)};
const go=async id=>{await p.evaluate(id=>AP.nav(id),id);await p.waitForTimeout(450)};
const S=()=>p.evaluate(()=>AP.st);
const ok=(c,m)=>console.log((c?'OK  ':'FALHOU ')+m);
await p.goto('http://localhost:8080/index.html');await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.save()});await p.reload();await p.waitForTimeout(600);
// transferir
await go('J09');await tap('.btn','Transferir ingresso');await sh('Transferir');await p.waitForTimeout(1300);ok((await S()).tkTransf===1&&(await p.evaluate(()=>location.hash))==='#J07','transferir ingresso → J07');
// revender
await go('J10');await tap('.btn','Colocar à venda');await p.waitForTimeout(1200);ok((await S()).tkVenda===1,'revender');
// vaga
await go('D04');await tap('.opt.mo-spot','Moto');await cur().locator('input[aria-label="Placa do teu perfil"]').fill('');await cur().locator('input[aria-label="Placa do teu perfil"]').pressSequentially('abc1d23');await tap('.btn','Reservar');await p.waitForTimeout(1500);
ok((await S()).vaga&&(await S()).vaga.placa==='ABC-1D23'&&(await cur().textContent()).includes('ABC-1D23'),'vaga de moto com placa nova no D05');
// palpite
await go('J12');await tap('.mo6-qk','3 x 1');await tap('.btn','palpite');await p.waitForTimeout(900);ok((await S()).palpite.i===3&&(await S()).palpite.ok,'palpite 3 x 1');
// sócio: trocar plano
await go('S06');await tap('.ui-pl','Campeão');await tap('.btn','Trocar pro');await p.waitForTimeout(1500);ok((await S()).socio.plano==='Campeão do Mundo'&&(await cur().textContent()).includes('Campeã'),'trocar plano → S01 Sócia Campeã');
// família
await go('F02');await cur().locator('input[aria-label="Nome"]').fill('Lia Costa');await tap('.btn','Adicionar');await p.waitForTimeout(1300);ok((await cur().textContent()).includes('Lia Costa'),'certificado com o nome novo');
await go('F01');ok((await cur().textContent()).includes('Lia'),'Lia aparece na família');
// limite do Pedro
await go('F04');await cur().locator('input[aria-label="Limite por semana"]').fill('');await cur().locator('input[aria-label="Limite por semana"]').pressSequentially('80');await tap('.btn','Salvar limites');await p.waitForTimeout(1000);
await go('D07');ok((await cur().textContent()).includes('de R$ 80'),'limite do Pedro aparece no bar');
// quiz
await go('P02');await tap('.btn','Responder o quiz');for(let i=0;i<5;i++){await p.locator('#ov [data-k="0"]').first().click();await p.waitForTimeout(1100)}ok((await S()).missoes.quiz,'quiz feito');await p.locator('#ov .btn',{hasText:'Fechar'}).click().catch(()=>{});await p.waitForTimeout(400);
console.log('-- leilão');
// leilão
await go('P06');await tap('[role=radiogroup] > *','1.700');await tap('.btn','Dar lance');await sh('Dar lance');await p.waitForTimeout(1300);ok((await S()).lance&&(await S()).lance.meu,'lance no leilão');
// prefeito
await go('P10');await tap('.wr5-fr .chip','tchê');await tap('.wr5-val','250');await tap('.btn','Assumir');await sh('Pagar e assumir');await p.waitForTimeout(1600);ok((await S()).prefeito&&(await S()).prefeito.v===250,'prefeita por R$ 250');
// gurias
await go('N06');await tap('.btn','Apoiar');await p.locator('#ov [data-v="50"]').click();await sh('Apoiar com Pix');await p.waitForTimeout(1800);ok((await S()).apoioGurias,'apoio às Gurias');
// ouvidoria
await go('A04');await cur().locator('textarea').fill('A fila do portão 7 demorou muito no último jogo.');await tap('.btn','Enviar');await p.waitForTimeout(1600);ok((await p.evaluate(()=>location.hash))==='#A05'&&(await S()).ouvNova,'ouvidoria com protocolo novo');
// relato
await go('G03');await cur().locator('textarea').fill('Um homem ficou me encostando na fila.');await tap('.btn','Enviar relato');await p.waitForTimeout(1500);ok((await S()).relatos.length===1,'relato enviado');
// busca
await go('I04');await cur().locator('input.ap-srch').fill('bar');await p.waitForTimeout(300);const n=await cur().locator('.ap-res [data-go]').count();ok(n>0,'busca acha '+n+' telas com "bar"');
// notificações
await go('I05');await tap('.lnk,span','Marcar como lidas');ok((await S()).lidas,'notificações lidas');
// baixar dados
await go('U02');const [dl]=await Promise.all([p.waitForEvent('download'),tap('.btn','Baixar meus dados')]);ok(!!dl,'baixar meus dados ('+dl.suggestedFilename()+')');
// janela que sobe e voltar
await go('I01');await tap('[data-ic=wallet]');await p.waitForTimeout(500);await p.goBack();await p.waitForTimeout(500);ok((await p.evaluate(()=>location.hash))==='#I01','I06 fecha com voltar');
console.log('errs',JSON.stringify(errs));await b.close()})();
