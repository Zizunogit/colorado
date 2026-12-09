// J08 · Ingresso aberto: arrastar pro lado troca o ingresso (dedo e mouse) e tocar no QR liga o brilho máximo. node fonte/testes/j08_toque.js [porta=8080]
const {chromium,devices}=require('playwright');
const PORT=process.argv[2]||8080;
(async()=>{const b=await chromium.launch();
for(const mode of ['touch','mouse']){
const ctx=await b.newContext(mode==='touch'?{...devices['iPhone 13']}:{viewport:{width:390,height:844}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${PORT}/torcedor/index.html`);await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.evaluate(()=>{AP.st.logged=true;AP.save()});await p.reload();await p.waitForTimeout(500);
await p.evaluate(()=>AP.nav('J08',{root:true}));await p.waitForTimeout(800);
const st=()=>p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();const kv=[...el.querySelectorAll('.ux-kv2 b')].map(x=>x.textContent);return {cur:AP.cur,nome:kv[2],ing:kv[3],lit:!!el.querySelector('.ap-bright')}});
console.log(mode,'inicio',JSON.stringify(await st()));
const box=await p.evaluate(()=>{const el=[...document.querySelector('#vp').children].pop();const q=el.querySelector('.ux-qrc');const r=q.getBoundingClientRect();const k=el.querySelector('.ux-kv2').getBoundingClientRect();return {qx:r.x+r.width/2,qy:r.y+r.height/2,kx:k.x+k.width/2,ky:k.y+k.height/2}});
if(mode==='touch'){const cdp=await ctx.newCDPSession(p);const drag=async(x,y,dx)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});for(let s=1;s<=10;s++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*s/10,y:y+2*s/10,id:1}]});await p.waitForTimeout(16)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
 await drag(box.kx,box.ky,-200);await p.waitForTimeout(600);console.log('touch swipe kv',JSON.stringify(await st()));
 await drag(box.qx,box.qy,-200);await p.waitForTimeout(600);console.log('touch swipe qr',JSON.stringify(await st()));
 await p.tap('#vp .ux-qrc');await p.waitForTimeout(600);console.log('touch tap qr',JSON.stringify(await st()));}
else{await p.mouse.move(box.kx,box.ky);await p.mouse.down();for(let s=1;s<=10;s++){await p.mouse.move(box.kx-20*s,box.ky);await p.waitForTimeout(16)}await p.mouse.up();await p.waitForTimeout(600);console.log('mouse swipe',JSON.stringify(await st()));
 await p.mouse.click(box.qx,box.qy);await p.waitForTimeout(600);console.log('mouse click qr',JSON.stringify(await st()));}
console.log('errs',errs);await ctx.close()}
await b.close()})();
