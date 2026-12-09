// Auditoria: toda tela precisa de uma saída visível (voltar, fechar, menu ou algo que leve pra outra tela). node saidas.js [porta]
const {chromium}=require('playwright');
(async()=>{const port=process.argv[2]||8080;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
await p.goto(`http://localhost:${port}/torcedor/index.html`);await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.save()});await p.reload();await p.waitForTimeout(500);
const ids=await p.evaluate(()=>SCREENS.filter(s=>HF[s.id]).map(s=>s.id));const sem=[],soAcao=[],semVoltar=[];
for(const id of ids){await p.evaluate(id=>AP.nav(id,{root:true}),id);await p.waitForTimeout(420);
 const r=await p.evaluate(id=>{const el=[...document.querySelector('#vp').children].pop();const all=[el,document.querySelector('#mn')];
  const q=s=>all.flatMap(x=>x?[...x.querySelectorAll(s)]:[]);
  const vis=x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(x).visibility!=='hidden'};
  const back=q('[data-go=back],[data-ic=back],[data-ic=x]').filter(vis).length;
  const menu=q('.menu [data-go]').filter(vis).length;
  const gos=[...new Set(q('[data-go]').filter(vis).map(x=>x.dataset.go).filter(g=>g!=='back'&&g!==id))];
  const acts=q('[data-act]').filter(vis).length;
  return {back,menu,gos,acts}},id);
 if(!r.back&&!r.menu)semVoltar.push(id+'→'+r.gos.join('|'));
 if(!r.back&&!r.menu&&!r.gos.length)(r.acts?soAcao:sem).push(id+(r.acts?` (${r.acts} ações)`:''));}
console.log('SEM VOLTAR NEM MENU:',semVoltar.join('  '));console.log('SEM SAÍDA:',sem.join(', ')||'nenhuma');console.log('SÓ COM AÇÕES (conferir):',soAcao.join(', ')||'nenhuma');await b.close()})();
