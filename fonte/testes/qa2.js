// QA: abre todas as telas e junta miniaturas. node fonte/testes/qa2.js <largura> <altura> <saida> [ids]
const {chromium}=require('playwright');
(async()=>{const [W,Hh,out,idsArg]=[+process.argv[2]||390,+process.argv[3]||700,process.argv[4]||'/tmp/qa',process.argv[5]];
const fs=require('fs');fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const mob=W<600;
const ctx=await b.newContext({viewport:{width:W,height:Hh},deviceScaleFactor:1,hasTouch:mob,isMobile:mob});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts/.test(m.text()))errs.push(m.text())});
await p.goto('http://localhost:'+(process.env.PORT||8080)+'/torcedor/index.html');await p.waitForTimeout(800);
await p.evaluate(()=>{AP.st.logged=true;AP.save()});
const ids=idsArg?idsArg.split(','):await p.evaluate(()=>SCREENS.map(s=>s.id));
for(const id of ids){await p.evaluate(id=>AP.nav(id),id);await p.waitForTimeout(380);
 await p.locator('#ph').screenshot({path:`${out}/${id}.png`});}
console.log('errs',JSON.stringify(errs));await b.close()})();
