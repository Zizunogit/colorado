/* ===== Rodada 13 · Onda 5 (aplicada em 04/12/2026) =====
   As 19 telas que faltavam, uma parte por papel (Design, UX, UI, UX Writer, Dev, Motion), nas versões que o Mestre escolheu na Mesa.
   Carrega depois do novo.js e antes do AP.start(): as telas entram em HF e o comportamento em ctl.
   R13L soma caminhos no LINKS sem apagar os que a tela já tinha (os novos vêm primeiro e ganham). */
window.R13L=o=>{Object.keys(o).forEach(k=>{if(k.startsWith('_'))return;const old=window.LINKS[k]||[],nw=o[k]||[],keys=new Set(nw.map(p=>p[0]));
 window.LINKS[k]=nw.concat(old.filter(p=>!keys.has(p[0])))})};
/* R13PAG: as telas da rodada chamam a janela de pagamento única (AP.pagar, v1.11). t/s viram titulo/sub; ok(função) roda no sucesso. */
window.R13PAG=o=>{const A=window.AP,c=Object.assign({},o,{titulo:o.titulo||o.t,sub:o.sub||o.s,sucesso:o.sucesso||(typeof o.ok==='string'?o.ok:'C04')});
 delete c.t;delete c.s;delete c.ok;delete c.volta;
 if(typeof o.ok==='function'){c.ctx=c.ctx||'r13';const f=o.ok;A.pagar.ok[c.ctx]=(cfg,meio,info)=>{try{f(cfg,meio,info)}catch(e){console.error(e)}}}
 A.pagar(c)};

/* ---------- design ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* Design · Rodada 13 · Onda 5 · S10 Chapa (A, B, C), A08 Documentos e dúvidas, O06 Portão · digitar código · prefixo DS13_ / .ds13- */
const DS13_P={"stadium":"M158-723v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5Zm540 0v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5Zm-252-36v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5ZM398-82q-139-10-228.5-42T80-200v-360q0-25 31.5-46.5t85.5-38q54-16.5 127-26t156-9.5q83 0 156 9.5t127 26q54 16.5 85.5 38T880-560v360q0 45-88.5 76.5T563-82q-14 1-23.5-7.5T530-112v-138H430v138q0 13-9.5 22T398-82Zm82-418q97 0 172.5-14.5T800-558q-23-24-107.5-43T480-620q-128 0-212.5 19T160-558q72 29 147.5 43.5T480-500ZM370-145v-105q0-25 17.5-42.5T430-310h100q25 0 42.5 17.5T590-250v105q80-5 138.5-21.5T820-205v-297q-57 26-149 44t-191 18q-99 0-191-18t-149-44v297q33 22 91.5 38.5T370-145Zm110-179Z","backspace":"m560-438 91 91q9 9 21 9t21-9q9-9 9-21.5t-9-21.5l-91-90 90-90q9-9 9-21t-9-21q-9-9-21.5-9t-21.5 9l-89 90-91-91q-9-9-21-9t-21 9q-9 9-9 21.5t9 21.5l91 90-91 90q-9 9-9 21t9 21q9 9 21.5 9t21.5-9l90-90ZM350-160q-14.25 0-27-6.38-12.75-6.37-21-17.62L107-444q-12-15.68-12-35.84Q95-500 107-516l194-260q8.25-11.25 21-17.63 12.75-6.37 27-6.37h472q24.75 0 42.38 17.62Q881-764.75 881-740v520q0 24.75-17.62 42.37Q845.75-160 821-160H350Zm0-60h471v-520H350L155-480l195 260Zm138-260Z","play_circle":"m418-332 202-129q11-7 11-19t-11-19L418-628q-11-8-23-1.5T383-609v258q0 14 12 20.5t23-1.5Zm62 252q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z","keyboard_arrow_down":"M469-358q-5-2-10-7L261-563q-9-9-8.5-21.5T262-606q9-9 21.5-9t21.5 9l175 176 176-176q9-9 21-8.5t21 9.5q9 9 9 21.5t-9 21.5L501-365q-5 5-10 7t-11 2q-6 0-11-2Z","picture_as_pdf":"M368-514h48q15.73 0 26.36-10.64Q453-535.28 453-551v-48q0-15.72-10.64-26.36Q431.73-636 416-636h-66q-7.6 0-13.3 5-5.7 5-5.7 13.41v168.18q0 8.41 5.5 13.41t13.5 5q8 0 13-5.7t5-13.3v-64Zm0-37v-48h48v48h-48Zm213 120q15 0 26-10.64 11-10.63 11-26.36v-131q0-15.72-11-26.36Q596-636 581-636h-65q-7.6 0-13.3 5-5.7 5-5.7 13.36v167.28q0 8.36 5.7 13.86T516-431h65Zm-47-37v-131h47v131h-47Zm170-46h32q8 0 13-5.5t5-13.5q0-8-5-13t-13-5h-32v-48h32q8 0 13-5.5t5-13.5q0-8-5-13t-13-5h-50q-7.6 0-13.3 5-5.7 5-5.7 13.41v168.18q0 8.41 5.5 13.41t13.5 5q8 0 13-5.7t5-13.3v-64ZM260-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h560q24 0 42 18t18 42v560q0 24-18 42t-42 18H260Zm0-60h560v-560H260v560ZM140-80q-24 0-42-18t-18-42v-590q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v590h590q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32Q742.75-80 730-80H140Zm120-740v560-560Z","block":"M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM480-140q61.01 0 117.51-20.5Q654-181 699-220L220-699q-38 46-59 102.17T140-480q0 142.37 98.81 241.19Q337.63-140 480-140Zm259-121q37-45 59-101.49 22-56.5 22-117.51 0-142.38-98.81-241.19T480-820q-60.66 0-116.83 21T261-739l478 478ZM480-480Z","support_agent":"M470-120q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h310v-304q0-123.69-87.32-209.84Q605.36-780 480-780q-125.36 0-212.68 86.16Q180-607.69 180-484v224q0 8.5-5.75 14.25T160-240q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v69q0 24.75-17.62 42.37Q804.75-120 780-120H470ZM338.5-418.68q-8.5-8.67-8.5-21.5 0-12.82 8.68-21.32 8.67-8.5 21.5-8.5 12.82 0 21.32 8.68 8.5 8.67 8.5 21.5 0 12.82-8.68 21.32-8.67 8.5-21.5 8.5-12.82 0-21.32-8.68Zm240 0q-8.5-8.67-8.5-21.5 0-12.82 8.68-21.32 8.67-8.5 21.5-8.5 12.82 0 21.32 8.68 8.5 8.67 8.5 21.5 0 12.82-8.68 21.32-8.67 8.5-21.5 8.5-12.82 0-21.32-8.68ZM241-462q-7-106 64-182t177-76q87 0 151 57.5T711-519q-89-1-162.5-50T434.72-698Q419-618 367.5-555.5T241-462Z","badge":"M232-247h239v-14q0-18-9-32t-23-19q-32-11-50-14.5t-35-3.5q-19 0-40.5 4.5T265-312q-15 5-24 19t-9 32v14Zm361-67h120q11 0 18-7t7-18q0-11-7-18t-18-7H593q-11 0-18 7t-7 18q0 11 7 18t18 7Zm-200.5-65.5Q408-395 408-418t-15.5-38.5Q377-472 354-472t-38.5 15.5Q300-441 300-418t15.5 38.5Q331-364 354-364t38.5-15.5ZM593-427h120q11 0 18-7t7-18q0-11-7-18t-18-7H593q-11 0-18 7t-7 18q0 11 7 18t18 7ZM140-80q-24 0-42-18t-18-42v-480q0-24 18-42t42-18h250v-140q0-24 18-42t42-18h60q24 0 42 18t18 42v140h250q24 0 42 18t18 42v480q0 24-18 42t-42 18H140Zm0-60h680v-480H570v30q0 28-18 44t-42 16h-60q-24 0-42-16t-18-44v-30H140v480Zm310-450h60v-230h-60v230Zm30 210Z"};

/* ícones que faltam no M3P (Material Symbols Rounded 400, do npm @material-symbols/svg-400) */
const DS13_I=(n,c='')=>DS13_P[n]?`<svg class="i m3 ${c}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${DS13_P[n]}"/></svg>`:i(n,c);

/* ---------- estado da prévia ----------
   AP.st.ds13 = {chapa:1|2, aba10:'Propostas'|'Quem é quem'|'Debate', aba08:'Documentos'|'Dúvidas'}
   ?v= (só pra Mesa): c2 = Chapa 2 · quem / debate = aba da S10 · duv = aba Dúvidas da A08 · aberta = uma dúvida aberta
   · cpf = O06 por CPF · dig = O06 com código digitado · erro = O06 ingresso já usado · novo = como conta nova. Junta com "-" (ex.: c2-debate). */
const DS13_V=()=>{try{return (new URLSearchParams(location.search).get('v')||'').split('-')}catch(e){return []}};
const DS13_S=()=>{const A=window.AP,s=A&&A.st;const d={chapa:1,aba10:'Propostas',aba08:'Documentos',ops:''};if(!s)return d;if(!s.ds13)s.ds13=d;return s.ds13};
const DS13_NV=()=>{const A=window.AP;return !!(A&&A.st&&A.st.novo)||DS13_V().includes('novo')};
const DS13_K=()=>DS13_V().includes('c2')?2:(+DS13_S().chapa===2?2:1);
const DS13_TAB=()=>{const v=DS13_V();return v.includes('quem')?'Quem é quem':v.includes('debate')?'Debate':(DS13_S().aba10||'Propostas')};

/* ---------- as chapas (dados simulados; na ordem de inscrição, mesmo tratamento pras duas) ---------- */
const DS13_TEMAS=[['ing','Ingresso','ticket','08:40'],['soc','Sócio','users','19:25'],['bas','Base','whistle','31:10'],['gur','Gurias','ball','44:02'],['con','Contas','note','52:30'],['est','Estádio','stadium','1:03:15']];
const DS13_CH={
 1:{n:1,nome:'Inter de Todos',
  pres:['Helena Vargas','HV','Presidente','Sócia desde 1994. Advogada, foi do Conselho Deliberativo.'],
  vice:['Rui Teixeira','RT','Vice-presidente','Sócio desde 2001. Foi diretor da base.'],
  props:[['ing','Ingresso mais barato pra quem mora longe','Sócio a mais de 100 km paga meia no Beira-Rio'],
   ['soc','Conselho com sócios do interior','10 cadeiras pra quem mora fora de Porto Alegre'],
   ['con','Prestação de contas a cada 3 meses','Balanço aberto no app, explicado sem economês'],
   ['gur','Gurias com contrato de 2 anos','Salário em dia e plano de saúde pras atletas'],
   ['bas','Escolinha em mais 10 cidades','Começa por Santa Rosa, Pelotas e Passo Fundo']],
  cons:['Marta Pires','Jorge Lemos','Bianca Souza','Ivo Machado','Sônia Duarte','Paulo Amaral']},
 2:{n:2,nome:'Gigante Sempre',
  pres:['Otávio Brum','OB','Presidente','Sócio desde 1988. Engenheiro, foi vice de patrimônio.'],
  vice:['Lúcia Ramos','LR','Vice-presidente','Sócia desde 1999. Jogou nas Gurias.'],
  props:[['est','Beira-Rio aberto todo dia','Museu, loja e tour de segunda a segunda'],
   ['bas','Escolinha em mais 20 cidades','Peneira pelo interior uma vez por ano'],
   ['gur','Gurias com a mesma estrutura do masculino','Mesmo CT, mesmas viagens, mesma comissão'],
   ['soc','Sócio com cadeira fixa','Tu escolhe o lugar uma vez e ele fica teu no ano'],
   ['con','Dívida menor em 4 anos','Meta publicada e conferida pelo Conselho Fiscal']],
  cons:['Álvaro Nunes','Carla Becker','Diego Fraga','Elisa Moura','Fábio Correa','Gilda Prates']}
};
const DS13_TM=k=>DS13_TEMAS.find(t=>t[0]===k)||DS13_TEMAS[0];
/* inicial em círculo rosa (sem foto: não usamos rosto de gente de verdade) */
const DS13_INI=(t,s=44,cls='')=>`<span class="ds13-ini ${cls}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.34)}px" aria-hidden="true">${t}</span>`;
const DS13_NEUTRO=()=>`<div class="hint ds13-neutro">${DS13_I('info','s')}<span>O Inter+ mostra as 2 chapas do mesmo jeito, na ordem de inscrição.</span></div>`;
const DS13_VOTO=()=>DS13_NV()
 ?`<div class="hint ds13-voto" data-go="S02" role="link" tabindex="0">${i('vote','s')}<span class="grow">Vota quem é sócio há 1 ano ou mais. <b>Ver planos</b></span></div>`
 :`<div class="hint ds13-voto">${i('vote','s')}<span class="grow">Tu vota no sábado, 12/12, das 9h às 17h, no Beira-Rio.</span></div>`;

/* proposta: cartão grande com o número em vermelho, passa pro lado (desenho da versão C); tocar abre a janela do detalhe */
const DS13_PROP=(p,k,n)=>{const t=DS13_TM(p[0]);return `<div class="ds13-cc" role="listitem"><div class="ds13-ccb" role="button" tabindex="0" aria-label="Proposta ${k+1} de ${n}, ${t[1]}: ${p[1]}. Ver detalhe"><div class="row sp"><b class="ds13-ccn">${k+1}</b><span class="ds13-tema">${DS13_I(t[2],'s')}${t[1]}</span></div><b class="ln" style="font-size:15px">${p[1]}</b><span class="pa">${p[2]}</span><span class="ds13-ccv">Ver detalhe${i('chev','s')}</span></div></div>`};
/* pessoa da chapa */
const DS13_PES=(p)=>`<div class="ds13-pes">${DS13_INI(p[1],56)}<div class="col grow" style="gap:3px;min-width:0"><span class="ds13-tema">${p[2]}</span><b class="ln" style="font-size:16px">${p[0]}</b><span class="pa">${p[3]}</span></div></div>`;
/* capa do debate desenhada (sem foto, sem texto sobre foto) */
const DS13_DEB=(c,st='')=>`<div class="ds13-deb" data-go="N01" role="link" tabindex="0" aria-label="Ver o debate das chapas na Inter TV, 1 hora e 12 minutos" style="${st}">
 <div class="row sp" style="align-items:flex-start"><span class="ds13-debk">${CREST(26)}Inter TV</span><span class="ds13-debt">1h12</span></div>
 <div class="row ds13-debx">${DS13_INI(DS13_CH[1].pres[1],46,'w')}<b>x</b>${DS13_INI(DS13_CH[2].pres[1],46,'w')}<span class="grow"></span><span class="ds13-play">${i('play')}</span></div>
 <div class="col" style="gap:2px"><b class="ds13-debh">Debate das chapas</b><span class="ds13-debs">Foi em 26/11 · reprise completa</span></div></div>`;

/* =================== S10 · Chapa =================== */
/* Versão A + ajuste do Mestre (r13-d1): no vermelho, o nome da chapa, a dupla e os chips "Chapa 1 / Chapa 2" (troca de chapa ali mesmo,
   na ordem de inscrição, sem empilhar). Na folha, os chips de vista (Propostas, Quem é quem, Debate) e o conteúdo. Propostas em cartões
   que passam pro lado (desenho da versão C); tocar num cartão abre a janela do detalhe. Barra de baixo: o debate das 2 chapas, na Inter TV. */
HF.S10=()=>{const k=DS13_K(),c=DS13_CH[k],tab=DS13_TAB(),n=c.props.length;
 const pn=tab==='Quem é quem'
  ?`<div class="row sp" style="align-items:flex-end"><h3 class="tw" style="font-size:18px">Quem lidera</h3><span class="pa">Eleitos juntos</span></div>
${DS13_PES(c.pres)}${DS13_PES(c.vice)}
<div class="ds13-cons" role="link" tabindex="0" data-k="cons"><div class="ds13-stk">${c.cons.slice(0,4).map(n=>DS13_INI(n.split(' ').map(x=>x[0]).join(''),36)).join('')}</div><div class="col grow" style="gap:2px"><b class="ln" style="font-size:14px">Conselho Deliberativo</b><span class="pa">48 nomes da chapa</span></div><span class="chv">${i('chev','s')}</span></div>
${DS13_NEUTRO()}`
  :tab==='Debate'
  ?`<div class="row sp" style="align-items:flex-end"><h3 class="tw" style="font-size:18px">O debate</h3><span class="pa">As 2 chapas juntas</span></div>
${DS13_DEB(c)}
<span class="pa" style="margin-top:2px">Pula direto pro tema</span>
<div class="ds13-mom" role="list">${c.props.slice(0,4).map(p=>{const t=DS13_TM(p[0]);return `<div class="ds13-mo" role="listitem" data-go="N01" tabindex="0" aria-label="${t[1]} no debate, aos ${t[3]}">${DS13_I(t[2],'s')}<span class="grow">${t[1]}</span><b>${t[3]}</b></div>`}).join('')}</div>
${DS13_NEUTRO()}`
  :`<div class="row sp" style="align-items:flex-end"><h3 class="tw" style="font-size:18px">${n} propostas</h3><span class="pa ds13-cnt" aria-live="polite">1 de ${n} · passa pro lado</span></div>
<div class="ds13-car" role="list" aria-label="Propostas da Chapa ${k}, ${c.nome}">${c.props.map((p,j)=>DS13_PROP(p,j,n)).join('')}</div>
${DS13_VOTO()}${DS13_NEUTRO()}`;
 return `<div class="scr ds13-s10">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),TAG('Eleições 2026','wh'))}
${TT('Chapa '+k,c.nome,'top:122px')}
<p class="ds13-sub" style="top:212px">${c.pres[0]} e ${c.vice[0]}</p>
${CATR(['Chapa 1','Chapa 2'],'Chapa '+k,'top:252px').replace('role="tablist"','role="tablist" aria-label="Trocar de chapa"').replace(/class="chip ds5-cat/g,'class="chip ds5-cat ds13-chp')}
${SHEET(326,`<div class="col ds13-pn" style="padding:24px 22px 0;gap:12px">${CROW(['Propostas','Quem é quem','Debate'],tab,'position:relative;left:auto;margin:0 -22px 4px;padding:0 22px','ds13-vis')}${pn}</div><div class="ds-bar ds13-bar"><div class="btn ds13-go" data-k="tv" style="flex:1">${DS13_I('play_circle')}<span>Ver o debate na Inter TV</span></div></div>`)}${HI(1)}</div>`};

/* =================== A08 · Documentos e dúvidas =================== */
const DS13_DOCS=[['Estatuto e regras',[['est','Estatuto social','PDF · 2,1 MB · mar 2024','As regras do clube: quem é sócio, como se vota, o que faz cada conselho.'],['reg','Regulamento das eleições 2026','PDF · 640 KB · out 2026','Datas, quem vota, como as chapas se inscrevem e como é a apuração.'],['eti','Código de ética','PDF · 380 KB · jan 2025','Como dirigentes, conselheiros e funcionários devem agir.']]],
 ['Contas do clube',[['bal','Balanço 2025','PDF · 3,4 MB · abr 2026','Quanto entrou, quanto saiu e quanto o clube deve, com o parecer da auditoria.'],['orc','Orçamento 2026','PDF · 1,2 MB · dez 2025','O que o clube planejou gastar e ganhar neste ano.'],['fis','Parecer do Conselho Fiscal','PDF · 520 KB · abr 2026','O que o Conselho Fiscal achou das contas de 2025.']]]];
const DS13_FAQ=[['Sócio','Como viro sócio?','Em Mais › Sócio tu escolhe o plano e paga no Pix ou no cartão. A carteirinha sai na hora, aqui no app.','S02','Ver planos'],
 ['Sócio','Como cancelo meu plano?','Em Sócio › Meu plano › Cancelar. O plano vale até o fim do mês que tu já pagou.'],
 ['Ingresso','Posso passar meu ingresso pra outra pessoa?','Pode, até 2 h antes do jogo, pra alguém com Inter+. O QR antigo para de valer na hora.'],
 ['Ingresso','Como funciona o check-in?','O portão lê teu QR e o check-in liga sozinho. Cada check-in vale pontos.'],
 ['Eleições','Quem pode votar?','Sócio há 1 ano ou mais, com a mensalidade em dia. Leva um documento com foto.','S08','Ver as eleições'],
 ['Eleições','Onde leio o estatuto e o regulamento?','Na aba Documentos, aqui do lado. Dá pra baixar e ler sem internet.','doc','Ver documentos']];
const DS13_TAB08=()=>DS13_V().includes('duv')?'Dúvidas':(DS13_S().aba08||'Documentos');
HF.A08=()=>{const tab=DS13_TAB08(),aberta=DS13_V().includes('aberta')?4:-1;
 const pn=tab==='Dúvidas'
 ?`<label class="ds13-srch">${i('search','s')}<input class="ap-srch" type="search" placeholder="Busca nas dúvidas" aria-label="Buscar nas dúvidas"></label>
${CROW(['Todas','Sócio','Ingresso','Eleições'],'Todas','position:relative;left:auto;margin:0 -22px;padding:0 22px','ds13-fil')}
<div class="col ds13-faq" role="list">${DS13_FAQ.map(([cat,q,a,go,gl],k)=>`<div class="ds13-q ${k===aberta?'on':''}" data-cat="${cat}" role="listitem"><div class="ds13-qh" role="button" tabindex="0" aria-expanded="${k===aberta}"><b class="ln grow" style="font-size:14.5px">${q}</b><span class="ds13-qc">${DS13_I('keyboard_arrow_down')}</span></div><div class="ds13-qa"><p class="pa">${a}</p>${go?`<span class="lnk ds13-ql" ${go==='doc'?'data-k="doc"':`data-go="${go}"`} role="link" tabindex="0">${gl}${i('arrow','s')}</span>`:''}</div></div>`).join('')}</div>
<p class="pa ds13-nada" hidden>Nenhuma dúvida com essa palavra.</p>
<div class="hint wr6-hint" data-go="A03" role="link" tabindex="0">${i('chat','s')}<span>Não achou? <b>Fala com o plantão</b></span></div>`
 :DS13_DOCS.map(([g,ds])=>`<div class="row sp" style="align-items:flex-end;margin-top:2px"><h3 class="tw" style="font-size:18px">${g}</h3><span class="pa">${ds.length} arquivos</span></div>
<div class="col" role="list">${ds.map(([k,t,s])=>`<div class="ds13-doc" data-k="${k}" role="listitem"><span class="ds13-di">${DS13_I('picture_as_pdf')}</span><div class="col grow" style="gap:2px;min-width:0" role="button" tabindex="0" aria-label="${t}, ${s}, ver resumo"><b class="ln" style="font-size:14.5px">${t}</b><span class="pa">${s}</span></div><span class="ds13-dl" role="button" tabindex="0" aria-label="Baixar ${t}">${i('down')}</span></div>`).join('')}</div>`).join('')+
 `<div class="hint">${DS13_I('info','s')}<span>O arquivo baixado abre mesmo sem internet.</span></div>`;
 return `<div class="scr ds13-a08">${BLOBS(1)}${SB()}
${TOPROW(RB('back'))}
${TT('Documentos','e dúvidas','top:122px')}${R.star('right:36px;top:136px',24)}
${CATR(['Documentos','Dúvidas'],tab,'top:226px')}
${SHEET(298,`<div class="col ds13-pn" style="padding:30px 22px 0;gap:10px">${pn}</div>`)}${HI(1)}</div>`};

/* =================== O06 · Portão · digitar código (operador) =================== */
const DS13_OD='background:rgba(255,255,255,.12);color:#fff';
const DS13_SLOTS=(m,dg)=>{const L=m==='cpf'?[3,3,3,2]:[3,3,3];let k=0;
 return L.map((n,g)=>`<span class="ds13-grp">${Array.from({length:n},()=>{const c=dg[k],cur=k===dg.length;k++;return `<i class="${c!==undefined?'f':''} ${cur?'cur':''}">${c??''}</i>`}).join('')}</span>${m==='cpf'&&g<3?`<em>${g===2?'-':'.'}</em>`:''}`).join('')};
HF.O06=()=>{const v=DS13_V(),m=v.includes('cpf')?'cpf':'cod',erro=v.includes('erro'),dg=(erro?'111111111':v.includes('dig')?'4829130':'').split('').filter(Boolean);
 return `<div class="scr ds13-o06" style="background:#4D0F1A" data-m="${m}">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;color:#fff">${RB('back',DS13_OD)}<div class="col ac"><b style="font:800 20px Montserrat">Digitar código</b><span style="font:500 12px Montserrat;opacity:.85">Portão 7 · Operador · Jorge</span></div><span style="width:52px" aria-hidden="true"></span></div>
${CATR(['Código do ingresso','CPF'],m==='cpf'?'CPF':'Código do ingresso','top:132px;left:0;right:0;justify-content:center')}
<div class="ds13-cod" style="top:214px" role="status" aria-live="polite"><span class="ds13-cl">${m==='cpf'?'CPF do torcedor · 11 números':'Código do ingresso · 9 números'}</span><div class="ds13-slots" aria-label="${dg.length} de ${m==='cpf'?11:9} números">${DS13_SLOTS(m,dg)}</div><span class="ds13-ch" ${dg.length?'hidden':''}>${m==='cpf'?'Pede um documento com foto':'Tá embaixo do QR, no ingresso'}</span><span class="ds13-lp" role="button" tabindex="0" ${dg.length&&!erro?'':'hidden'}>${DS13_I('backspace','s')}Limpar tudo</span></div>
<div class="ds13-err" style="top:352px" ${erro?'':'hidden'} role="alert"><div class="row" style="gap:12px"><span class="ds13-ei">${DS13_I('block')}</span><div class="col grow" style="gap:2px"><b>Esse ingresso já entrou</b><span>Hoje, 17:42, no Portão 7</span></div></div>
<div class="ds13-ek">${KV([['Torcedor','Eduardo Costa'],['Lugar','Inf. Norte · A-14']])}</div>
<div class="col" style="gap:10px">${BTN('Digitar outro código','redo','width:100%;height:52px')}${BTN2('Chamar supervisor','width:100%;height:52px')}</div></div>
<div class="ds13-kp" style="top:400px" role="group" aria-label="Teclado de números" ${erro?'hidden':''}>${[1,2,3,4,5,6,7,8,9].map(n=>`<span class="ds13-k" data-n="${n}" role="button" tabindex="0">${n}</span>`).join('')}<span class="ds13-k" data-n="b" role="button" tabindex="0" aria-label="Apagar o último número">${DS13_I('backspace')}</span><span class="ds13-k" data-n="0" role="button" tabindex="0">0</span><span class="ds13-k ok" data-n="ok" role="button" tabindex="0" aria-label="${m==='cpf'?'Buscar ingresso pelo CPF':'Conferir ingresso'}">${i('check')}<small>${m==='cpf'?'Buscar':'Conferir'}</small></span></div>${HI()}</div>`};

/* links da prévia (no app vão pro LINKS de common.js; ver design.links.json) */
window.R13L({
 S10:[['@[data-ic=back]','back'],['@.ds13-deb','N01'],['@.ds13-mo[data-go=N01]','N01'],['@.ds13-voto[data-go]','S02']],

 A08:[['@[data-ic=back]','back'],['@.wr6-hint','A03']],
 O06:[['@[data-ic=back]','back']]});

/* =================== comportamento na prévia (no app, ctl em flows4.js) =================== */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const {ctl,on,sheet,toast,nav,save,busy,wait,$$}=A;const st=()=>A.st;const S=DS13_S;
 const solta=x=>{const y=x.cloneNode(true);x.replaceWith(y);delete y.dataset.act;return y};

 /* ---- entradas ---- */
 /* S08: o cartão de cada chapa abre a S10 daquela chapa (antes: janelinha) */
 ctl('S08',el=>$$('.wr6-ch',el).forEach(c0=>{const c=solta(c0),n=/Chapa 2/.test(c.textContent)?2:1;c.dataset.go='S10';c.setAttribute('role','link');c.tabIndex=0;
  c.setAttribute('aria-label','Chapa '+n+', '+c.querySelector('b').textContent+', ver propostas');c.addEventListener('click',()=>{S().chapa=n;S().aba10='Propostas';save()})}));
 /* A01: os chips Documentos e Dúvidas abrem a A08 na aba certa (antes: janelinha) */
 ctl('A01',el=>$$('.ds5-catr .chip',el).forEach(c0=>{const t=c0.textContent.trim();if(!/Documentos|Dúvidas/.test(t))return;const c=solta(c0);c.dataset.go='A08';c.setAttribute('role','link');c.tabIndex=0;
  c.addEventListener('click',()=>{S().aba08=t;save()})}));
 /* O01: "Digitar código" abre a O06 (antes: janelinha) */
 ctl('O01',el=>{const b0=[...el.querySelectorAll('.btn')].find(x=>x.textContent.trim()==='Digitar código');if(!b0)return;const b=solta(b0);b.dataset.go='O06';b.setAttribute('role','link');b.tabIndex=0});

 /* ---- S10 ---- */
 const consSheet=n=>{const c=DS13_CH[n];sheet({t:'Conselho Deliberativo',s:'Chapa '+n+' · 48 nomes, na ordem da chapa',
  body:c.cons.concat(['e mais 42 nomes no regulamento']).map((x,k)=>k<c.cons.length?`<div class="lr"><span class="ds13-ini" style="width:36px;height:36px;font-size:12px">${x.split(' ').map(y=>y[0]).join('')}</span><div class="col grow"><b class="ln" style="font-size:14px">${x}</b><span class="pa">Conselheiro${/a$/.test(x.split(' ')[0])?'a':''} · ${k+1}º da lista</span></div></div>`:`<p class="pa" style="margin:10px 2px 0">${x}.</p>`).join(''),
  acts:[{t:'Ver o regulamento',ic:'note',fn:()=>{S().aba08='Documentos';save();nav('A08')}}]})};
 ctl('S10',el=>{if(!el.querySelector('.ds13-s10'))return;
  const k=DS13_K();
  /* chapa (vermelho): troca ali mesmo, mantém a vista; redesenha sem empilhar (voltar segue indo pra S08) */
  $$('.ds13-chp',el).forEach(c=>{const m=/2/.test(c.textContent)?2:1;c.setAttribute('aria-label','Chapa '+m+', '+DS13_CH[m].nome);
   on(c,()=>{if(m===k)return;S().chapa=m;save();A.refresh()})});
  /* vista (folha) */
  $$('.ds13-vis .chip',el).forEach(c=>on(c,()=>{const v=c.textContent.trim();if(v===DS13_TAB())return;S().aba10=v;save();A.refresh()}));
  $$('.ds13-go',el).forEach(b=>on(b,()=>nav('N01')));
  $$('[data-k=cons]',el).forEach(x=>on(x,()=>consSheet(k)));
  /* cartões das propostas: passam pro lado (contador "1 de 5") e abrem o detalhe */
  const car=el.querySelector('.ds13-car'),cnt=el.querySelector('.ds13-cnt');
  if(car&&cnt){car.addEventListener('scroll',()=>{const w=car.firstElementChild.offsetWidth+12;cnt.textContent=(Math.min(car.children.length,Math.round(car.scrollLeft/w)+1))+' de '+car.children.length+' · passa pro lado'},{passive:true});A.fadeH&&A.fadeH(car)}
  $$('.ds13-ccb',el).forEach((x,j)=>on(x,()=>{const p=DS13_CH[k].props[j],t=DS13_TM(p[0]);sheet({t:p[1],s:'Chapa '+k+' · '+t[1],body:`<p class="ap-p">${p[2]}.</p><p class="pa" style="margin-top:8px">No debate, a chapa falou disso aos ${t[3]}.</p>`,acts:[{t:'Ver no debate · '+t[3],ic:'play',fn:()=>nav('N01')},{t:'Comparar com a Chapa '+(3-k),kind:'sec',fn:()=>{const o=DS13_CH[3-k].props.find(q=>q[0]===p[0]);setTimeout(()=>sheet({t:t[1]+' · Chapa '+(3-k),s:DS13_CH[3-k].nome,body:`<p class="ap-p">${o?o[1]+'. '+o[2]+'.':'A Chapa '+(3-k)+' não trouxe proposta pra '+t[1].toLowerCase()+'.'}</p>`}),350)}}]})}));
 });

/* ---- A08 ---- */
 ctl('A08',el=>{
  $$('.ds5-catr .chip',el).forEach(c=>on(c,()=>{S().aba08=c.textContent.trim();save();A.refresh()}));
  $$('.ds13-doc',el).forEach(d=>{const k=d.dataset.k,doc=DS13_DOCS.flatMap(g=>g[1]).find(x=>x[0]===k);if(!doc)return;
   const baixa=()=>toast(doc[1]+' baixado. Abre sem internet (simulado).');
   on(d.querySelector('.ds13-dl'),baixa);
   on(d.querySelector('[role=button]'),()=>sheet({t:doc[1],s:doc[2],body:`<p class="ap-p">${doc[3]}</p>`,acts:[{t:'Baixar PDF',ic:'down',fn:baixa}]}))});
  /* dúvidas: abre e fecha no lugar, filtra por chip e por palavra */
  const qs=$$('.ds13-q',el),nada=el.querySelector('.ds13-nada');
  qs.forEach(q=>{const h=q.querySelector('.ds13-qh');on(h,()=>{const o=!q.classList.contains('on');qs.forEach(x=>{x.classList.toggle('on',x===q&&o);x.querySelector('.ds13-qh').setAttribute('aria-expanded',x===q&&o)})})});
  $$('[data-k=doc]',el).forEach(x=>on(x,()=>{S().aba08='Documentos';save();A.refresh()}));
  let cat='Todas',q='';const inp=el.querySelector('.ds13-srch input');
  const filtra=()=>{let n=0;qs.forEach(x=>{const ok=(cat==='Todas'||x.dataset.cat===cat)&&(!q||x.textContent.toLowerCase().includes(q));x.hidden=!ok;if(ok)n++});if(nada){nada.hidden=!!n;nada.textContent=q?'Nenhuma dúvida com “'+q+'”. Pergunta pro plantão aqui embaixo.':'Nenhuma dúvida aqui.'}};
  $$('.ds13-fil .chip',el).forEach(c=>c.addEventListener('click',()=>{cat=c.textContent.trim();setTimeout(filtra,0)}));
  if(inp)inp.addEventListener('input',()=>{q=inp.value.trim().toLowerCase();filtra()});
 });

 /* ---- O06 ---- */
 ctl('O06',el=>{
  const s=st();const scr=el.querySelector('.ds13-o06');if(!scr)return;
  let m=scr.dataset.m,dg=[...el.querySelectorAll('.ds13-slots i.f')].map(x=>x.textContent);
  const N=()=>m==='cpf'?11:9,slots=el.querySelector('.ds13-slots'),err=el.querySelector('.ds13-err'),kp=el.querySelector('.ds13-kp'),ok=el.querySelector('.ds13-k.ok'),lp=el.querySelector('.ds13-lp'),ch=el.querySelector('.ds13-ch');
  const pinta=()=>{slots.innerHTML=DS13_SLOTS(m,dg);slots.setAttribute('aria-label',dg.length+' de '+N()+' números');ok.classList.toggle('off',dg.length<N());ok.setAttribute('aria-disabled',dg.length<N());lp.hidden=!dg.length||!err.hidden;ch.hidden=!!dg.length};
  const erro=on=>{err.hidden=!on;kp.hidden=on;pinta()};
  const confere=()=>{if(dg.length<N()){toast('Faltam '+(N()-dg.length)+' números.');return}
   const c=dg.join('');busy(ok,wait(700)).then(()=>{if(c==='111111111'){erro(true);return}s.ops.lidos++;save();nav('O02',{replace:true})})};
  const tecla=n=>{if(n==='ok'){confere();return}if(n==='b')dg.pop();else if(dg.length<N())dg.push(n);else{toast('Já tem os '+N()+' números. Toca em Conferir.');return}pinta()};
  $$('.ds13-k',el).forEach(k=>on(k,()=>{tecla(k.dataset.n);k.classList.add('dn');setTimeout(()=>k.classList.remove('dn'),120)}));
  on(lp,()=>{dg=[];pinta()});
  $$('.ds5-catr .chip',el).forEach(c=>on(c,()=>{const nm=/CPF/.test(c.textContent)?'cpf':'cod';if(nm===m)return;m=nm;scr.dataset.m=m;dg=[];
   $$('.ds5-catr .chip',el).forEach(x=>{const me=x===c;x.classList.toggle('onw',me);x.classList.toggle('onr',!me);x.setAttribute('aria-selected',me)});
   el.querySelector('.ds13-cl').textContent=m==='cpf'?'CPF do torcedor · 11 números':'Código do ingresso · 9 números';ch.textContent=m==='cpf'?'Pede um documento com foto':'Tá embaixo do QR, no ingresso';
   ok.querySelector('small').textContent=m==='cpf'?'Buscar':'Conferir';ok.setAttribute('aria-label',m==='cpf'?'Buscar ingresso pelo CPF':'Conferir ingresso');erro(false)}));
  const sup=el.querySelector('.ds13-err .btn.s2');if(sup)on(sup,()=>toast('Supervisor chamado. Ele vem pro Portão 7.'));
  const out=el.querySelector('.ds13-err .btn:not(.s2)');if(out)on(out,()=>{dg=[];erro(false)});
  pinta();
  /* teclado do aparelho também vale (computador ou teclado físico do coletor) */
  if(!window.__ds13kb){window.__ds13kb=1;addEventListener('keydown',e=>{if(A.cur!=='O06'||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;const k=e.key;const v=[...document.querySelectorAll('#vp>.hfz')].pop();if(!v)return;
   const sel=/^\d$/.test(k)?`.ds13-k[data-n="${k}"]`:k==='Backspace'?'.ds13-k[data-n=b]':k==='Enter'?'.ds13-k.ok':null;if(!sel)return;const x=v.querySelector(sel);if(x&&x.offsetParent){e.preventDefault();x.click()}})}
 });

 /* ---- conta nova ----
    S10 e A08 abrem igual (conteúdo do clube, público); muda só o aviso do voto (vira "Vota quem é sócio há 1 ano ou mais · Ver planos").
    O06 é do operador do portão: não depende da conta do torcedor, abre igual. */
})();

window.R13L({"S10": [["@[data-ic=back]", "back"], ["@.ds13-deb", "N01"], ["@.ds13-mo[data-go=N01]", "N01"], ["@.ds13-go", "N01"], ["@.ds13-voto[data-go]", "S02"]], "A08": [["@[data-ic=back]", "back"], ["@.wr6-hint", "A03"], ["@.ds13-ql[data-go=S02]", "S02"], ["@.ds13-ql[data-go=S08]", "S08"]], "O06": [["@[data-ic=back]", "back"]], "S08": [["@.wr6-ts:nth-child(2)", "N01"], ["@.wr6-dc:nth-child(3)", "N01"], ["@.wr6-vc>.row", "S04"], ["Me lembrar no dia 12", "I05"], ["@.wr6-ch", "S10"]], "A01": [["@.wr6-ben[data-k=ing]", "J01"], ["@.wr6-ben[data-k=loja]", "L01"], ["@.wr6-ben[data-k=tour]", "A02"], ["@.wr6-ben[data-k=voto]", "S08"], ["@.wr6-ben[data-k=tv]", "N01"], ["@.wr6-hint", "A03"], ["Sócio Vermelho", "S01"], ["@.wr6-sr .srch", "I04"], ["Documentos", "A08"], ["Dúvidas", "A08"]], "O01": [["@.camv", "O02"], ["@.cam", "O02"], ["Digitar código", "O06"]]});
})();

/* ---------- ux ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* UX · Rodada 13 · Onda 5 — L07 Acompanhar entrega (principal), S09 Histórico do sócio, I08 Resultados da busca
   L07 = versão A aprovada (r13-d2): passo a passo grande; no topo o título (Nº + etapa) e o cartão "quando chega" com a lista do que vem
   no pedido (miniatura, nome, detalhe, quantidade). Ajuste do Mestre: lista no topo; ✓ das etapas feitas e do pagamento aprovado em verde
   (#2E8B57), a etapa de agora segue vermelha; na S09 os meses pagos com ✓ verde. As versões B e C saíram.
   Entregue ou retirado = topo verde (padrão de sucesso), um ✓ grande no bloco do título (a combinação de cores volta pra Mesa na próxima rodada).
   Estados só pra Mesa, lidos de ?v= na prévia: ?v=ent (entregue, 101.233), ?v=ret (retirado no Beira-Rio, 99.870), ?v=novo (acabou de comprar),
   ?v=dia (S09 sem nada em aberto), ?v=nada (I08 sem resultado), ?v=loja (I08 com o chip Loja).
   Conta nova: L07 só abre com pedido (sem pedido vai pra L05 vazia, já na AP.guarda); S09 só abre pra sócio (senão S01 "Tu ainda não é sócio");
   quem virou sócio agora vê só a adesão. I08 abre igual pra todo mundo (o conteúdo é do clube). */
const UX13_P={"storefront":"M179-120q-24 0-42-18t-18-42v-339q-28-24-37-59t2-70l43-135q8-27 28-42t46-15h553q28 0 49 15.5t29 41.5l44 135q11 35 1.5 70T840-519v339q0 24-18 42t-42 18H179Zm391-430q29 0 49-19t16-46l-25-165H510v165q0 26 17 45.5t43 19.5Zm-187 0q28 0 47.5-19t19.5-46v-165H350l-25 165q-4 26 14 45.5t44 19.5Zm-182 0q24 0 41.5-16.5T263-607l26-173H189l-46 146q-10 31 8 57.5t50 26.5Zm557 0q32 0 50.5-26t8.5-58l-46-146H671l26 173q3 24 20.5 40.5T758-550ZM179-180h601v-311q1 1-6.5 1H758q-25 0-47.5-10.5T666-533q-16 20-40 31.5T573-490q-30 0-51.5-8.5T480-527q-15 18-38 27.5t-52 9.5q-31 0-55-11t-41-32q-24 21-47 32t-46 11h-13.5q-6.5 0-8.5-1v311Zm601 0H179h601Z","receipt_long":"M222-80q-43.75 0-74.37-30.63Q117-141.25 117-185v-95q0-12.75 8.63-21.38Q134.25-310 147-310h97v-552q0-5.25 4.5-7.13Q253-871 257-867l36 36q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l37 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l36-36q4-4 8.5-2.13 4.5 1.88 4.5 7.13v677q0 43.75-30.62 74.37Q781.75-80 738-80H222Zm516-60q20 0 32.5-12.5T783-185v-595H304v470h359q12.75 0 21.38 8.62Q693-292.75 693-280v94.85q0 20.15 12.5 32.65T738-140ZM387-682h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H387q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5Zm0 134h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H387q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5Zm303-74q-12 0-21-9t-9-21q0-12 9-21t21-9q12 0 21 9t9 21q0 12-9 21t-21 9Zm0 129q-12 0-21-9t-9-21q0-12 9-21t21-9q12 0 21 9t9 21q0 12-9 21t-21 9ZM221-140h412v-110H177v65q0 20 12.65 32.5T221-140Zm-44 0v-110 110Z","assignment_return":"M448-450h152q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H448l53-53q9-9 9-21.1 0-12.1-9-20.9-9-9-21.5-9t-21.5 9L353-501q-9 9-9 21t9 21l105 105q9 9 21.5 8.5T501-355q9-9 9-21.5t-9-21.5l-53-52ZM180-120q-24.75 0-42.37-17.63Q120-155.25 120-180v-600q0-24.75 17.63-42.38Q155.25-840 180-840h205q5-35 32-57.5t63-22.5q36 0 63 22.5t32 57.5h205q24.75 0 42.38 17.62Q840-804.75 840-780v600q0 24.75-17.62 42.37Q804.75-120 780-120H180Zm0-60h600v-600H180v600Zm324.5-627.5Q515-818 515-832t-10.5-24.5Q494-867 480-867t-24.5 10.5Q445-846 445-832t10.5 24.5Q466-797 480-797t24.5-10.5ZM180-180v-600 600Z","search_off":"m270-245 57 57q5 5 11.5 4.5T350-189q5-5 5-11.5t-5-11.5l-58-57 60-60q5-5 5-11.5t-5-11.5q-5-5-11.5-5t-11.5 5l-59 59-59-59q-5-5-11-5t-11 5q-5 5-5 11.5t5 11.5l58 59-58 58q-5 5-5 12t5 12q5 5 12 5t12-5l57-57ZM136-136q-56-56-56-134t56-134q56-56 134-56t134 56q56 56 56 134t-56 134q-56 56-134 56t-134-56Zm437-247q-14 11-31.5 21.5T508-344q-5-14-11-28.5T483-399q54-21 91.5-69.5T612-584q0-81-57-138.5T417-780q-82 0-139.5 57.5T220-584q0 17 3.5 35.5T232-517q-13 2-29 6.5T174-500q-7-18-10.5-40t-3.5-44q0-107 75-181.5T417-840q106 0 180.5 75T672-584q0 43-15 85t-41 73l242 240q9 9 9 22t-9 22q-9 9-22 9t-22-9L573-383Z"};
/* ---------- peças ---------- */
const UX13_I=(n,c='')=>UX13_P[n]?`<svg class="i m3 ${c}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${UX13_P[n]}"/></svg>`:i(n,c);
const UX13_V=()=>{try{return new URLSearchParams(location.search).get('v')||''}catch(e){return ''}};
const UX13_A=()=>window.AP||{};
const UX13_ST=()=>(window.AP&&window.AP.st)||{};
const UX13_ESC=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const UX13_BRL=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const UX13_BRL0=v=>Number.isInteger(+v)?'R$ '+Number(v).toLocaleString('pt-BR'):UX13_BRL(v);
const UX13_HM=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const UX13_TH=(f,ic='bag')=>f?`<span class="ux-ot ux13-th">${IMG(f,'','')}</span>`:`<span class="ux-ot ic ux13-th">${i(ic)}</span>`;

/* ======================================================================
   L07 · Acompanhar entrega (versão A aprovada na r13-d2, com o ajuste do Mestre)
   Um pedido = um modelo (UX13_PED). et = etapa atual (1 a 5; na retirada, 1 a 4). Etapa igual ao total = concluído → topo verde.
   itens: [foto, nome, detalhe, valor, quantidade]
   ====================================================================== */
const UX13_ETD=['Pedido confirmado','Separado no estoque','A caminho','Saiu pra entrega','Entregue'];
const UX13_ETR=['Pedido confirmado','Separado no estoque','Pronto pra retirar','Retirado'];
const UX13_PEDS={
 '102587':{k:'102587',n:'102.587',et:3,ret:false,total:987,meio:'Pix',
  itens:[['costas_edu.webp','Camisa I 2026','EDU 10 · G',389,1],['camisa_away.webp','Camisa II 2026','Tamanho M',349,1],['camisa_home.webp','Camisa I Infantil','Tamanho 10',249,1]],
  chega:'Sexta, 12/12',chegaS:'entre 8h e 18h · frete grátis',
  sub:['Seg, 07/12 · 19:42 · R$ 987 no Pix','Ter, 08/12 · Porto Alegre, RS','Hoje, 08:10 · saiu de Porto Alegre','No dia, a gente te avisa','Previsão: sexta, 12/12'],
  agora:'Próxima parada: Santa Maria, RS',cod:'QB 482 913 004 BR',quem:'tu ou alguém em casa'},
 '101233':{k:'101233',n:'101.233',et:5,ret:false,total:349,meio:'cartão •••• 4321',
  itens:[['camisa_away.webp','Camisa II 2026','Tamanho M',349,1]],
  chega:'Quinta, 22/10',chegaS:'14:12 · quem recebeu: Mariana',
  sub:['Sex, 16/10 · 21:05 · R$ 349 no cartão','Sáb, 17/10 · Porto Alegre, RS','Seg, 19/10 · saiu de Porto Alegre','Qui, 22/10 · 08:40 · Santa Rosa, RS','Qui, 22/10 · 14:12 · a Mariana recebeu'],
  cod:'QB 377 120 551 BR',quem:'Mariana'},
 '99870':{k:'99870',n:'99.870',et:4,ret:true,total:297,meio:'Pix',
  itens:[['camisa_home.webp','Camisa I 2026','Tamanho G · preço de sócio',297,1]],
  chega:'Domingo, 27/09',chegaS:'Loja do Beira-Rio · Portão 7',
  sub:['Qui, 24/09 · 12:30 · R$ 297 no Pix','Sex, 25/09 · Loja do Beira-Rio','Sex, 25/09 · 16:00 · Portão 7','Dom, 27/09 · 16:48 · tu retirou'],
  cod:'',quem:'Tu'}
};
/* o que tinha na sacola na hora de pagar: guardado na L06 (UX13_SACOLA) e ligado ao pedido novo na L04 (UX13_LIGA) */
const UX13_KEY=p=>String((p&&p.id)||'').replace(/\D/g,'');
const UX13_ITENS=p=>{const s=UX13_ST(),k=UX13_KEY(p),m=s.ux13itens||{};if(m[k])return m[k];
 const c=s.ux13cart;if(c&&c.it&&c.it.length&&s.ultimoPedido&&UX13_KEY(s.ultimoPedido)===k&&(p.at||0)>=c.at-1000)return c.it;return null};
/* pedido que acabou de ser feito (L06 → L04), ou o da conta nova */
function UX13_NOVO(p){
 const k=UX13_KEY(p)||'0',hm=UX13_HM(p.at||Date.now()),meio=p.meio==='cartao'?'no cartão':p.meio==='saldo'?'com saldo':'no Pix';
 const nome=(String(p.s||'').split(' · ')[0])||'1 produto';
 const ret=!!p.ret,its=UX13_ITENS(p);
 return {k,n:p.id||k,et:1,ret,total:p.total||0,meio:p.meio==='cartao'?'cartão •••• '+(p.fim||'4321'):p.meio==='saldo'?'saldo Inter+':'Pix',novo:1,
  itens:its||[[p.img||'',p.n>1?(p.n+' produtos'):nome,p.n>1?'Na mesma caixa':'1 unidade',p.total||0,1]],
  chega:ret?'Domingo, 29/11':'Até 5 dias úteis',chegaS:ret?'Loja do Beira-Rio · Portão 7':'frete grátis',
  sub:ret?['Hoje, '+hm+' · '+UX13_BRL0(p.total||0)+' '+meio,'Amanhã','A gente te avisa','No dia do jogo']:['Hoje, '+hm+' · '+UX13_BRL0(p.total||0)+' '+meio,'Amanhã','Depois de separado','No dia, a gente te avisa','Previsão: em até 5 dias úteis'],
  agora:'',cod:'',quem:'tu ou alguém em casa'};
}
function UX13_PED(){
 const v=UX13_V(),s=UX13_ST();
 if(v==='ent')return UX13_PEDS['101233'];
 if(v==='ret')return UX13_PEDS['99870'];
 if(v==='novo')return UX13_NOVO({id:'204.118',img:'camisa_home.webp',n:1,total:349,meio:'pix',at:new Date().setHours(19,42),s:'Camisa I 2026 · R$ 349'});
 const k=s.ux13ped;
 if(k&&UX13_PEDS[k]&&!s.novo)return UX13_PEDS[k];
 const ps=(s.pedidos||[]).filter(p=>p.tipo==='loja');
 const p=(k&&ps.find(p=>UX13_KEY(p)===k))||(s.novo||k?s.ultimoPedido:null);
 if(p)return UX13_NOVO(p);
 return UX13_PEDS['102587'];
}
const UX13_ETS=o=>o.ret?UX13_ETR:UX13_ETD;
/* endereço: o do Edu, ou o que a conta nova tiver em Meus dados (U09); sem isso, um texto neutro */
const UX13_ADDR=()=>{const s=UX13_ST();if(!s.novo)return ['Rua das Flores, 120','Santa Rosa, RS','98780-000','Santa Rosa'];
 const f=s.form||{},r=(f['U09|Rua e número']||'').trim(),c=(f['U09|Cidade']||'').trim();
 return [r||'Endereço da compra',c||'o que tu informou no pagamento',(f['U09|CEP']||'').trim(),c?c.split(',')[0]:'Tua casa']};
const UX13_FIM=o=>o.et>=UX13_ETS(o).length;
/* topo: fileira (voltar + ajuda), título, e no fim o ✓ grande dentro do bloco do título e o fundo verde */
const UX13_TIT=o=>(o.ret?['Confirmado','Separado','Pode retirar','Retirado']:['Confirmado','Separado','A caminho','Chega hoje','Entregue'])[o.et-1];
const UX13_TOPO=(o,dir)=>{const fim=UX13_FIM(o);
 return `${TOPROW(RB('back'),dir||RB('chat'))}
${TT('Nº '+o.n,UX13_TIT(o),'top:122px')}${fim?`<span class="ux13-okb" style="top:122px">${OKC(80)}</span>`:''}`};
const UX13_SCR=(o,inner)=>`<div class="scr ${UX13_FIM(o)?'ux13-ok':''}" data-ux13="${o.k}">${BLOBS(2)}${SB()}${inner}${HI(1)}</div>`;
/* pilha de miniaturas (só no resumo de celular baixo) */
const UX13_STK=its=>`<span class="ux13-stk" aria-hidden="true">${its.slice(0,3).map(([f])=>UX13_TH(f)).join('')}</span>`;
/* cartão do topo: quando chega + o que vem nesse pedido.
   Quem cede espaço é o topo: na tela de 844 cabem 3 linhas; mais baixa, 2; bem baixa (até 660), 1.
   Passou do que cabe: a última linha vira "e mais N" (ou, com 1 linha só, "Camisa I 2026 e mais 2" com as miniaturas juntas). */
const UX13_CAB=()=>{let H=844;try{H=+getComputedStyle(document.documentElement).getPropertyValue('--H')||844}catch(e){}return H>=760?3:H>=660?2:1};
const UX13_QTD=its=>its.reduce((a,x)=>a+(x[4]||1),0);
const UX13_LIN=([f,t,d,v,q])=>`<div class="ux13-li">${UX13_TH(f)}<div class="col grow" style="min-width:0"><b class="ln">${UX13_ESC(t)}</b><span class="pa">${UX13_ESC(d)}</span></div>${(q||1)>1?`<span class="ux13-qt">${q} un.</span>`:''}</div>`;
const UX13_ROWS=o=>{const its=o.itens,cab=UX13_CAB();return its.length<=cab?its.length:cab};
const UX13_LISTA=o=>{const its=o.itens,cab=UX13_CAB(),q=UX13_QTD(its);
 if(its.length<=cab)return its.map(UX13_LIN).join('');
 if(cab===1)return `<div class="ux13-li">${UX13_STK(its)}<div class="col grow" style="min-width:0"><b class="ln">${UX13_ESC(its[0][1])} e mais ${its.length-1}</b><span class="pa">${q} produtos · toca pra ver</span></div><span class="chv">${i('chev','s')}</span></div>`;
 const fica=its.slice(0,cab-1),resto=its.slice(cab-1);
 return fica.map(UX13_LIN).join('')+`<div class="ux13-li ux13-mais">${UX13_STK(resto)}<b class="ln grow">e mais ${UX13_QTD(resto)} ${UX13_QTD(resto)>1?'produtos':'produto'}</b><span class="chv">${i('chev','s')}</span></div>`};
const UX13_CHEGA=o=>{const fim=UX13_FIM(o),l=fim?(o.ret?'Retirado':'Chegou'):o.ret?'Retira':'Chega',d=o.chega;
 return l+' '+(/^Até/.test(d)?'em até'+d.slice(3):d.charAt(0).toLowerCase()+d.slice(1))};
/* altura do cartão (as peças têm altura fixa no CSS: 12 + 44 + 13 + 44 por linha + 10) → a folha começa 20 px abaixo */
const UX13_QH=o=>79+44*UX13_ROWS(o);
const UX13_QUANDO=o=>`<div class="card wcard ux13-qd" style="top:224px;height:${UX13_QH(o)}px">
<div class="ux13-qh"><b class="ux13-big">${UX13_CHEGA(o)}</b><span class="pa">${o.chegaS}</span></div>
<div class="ux13-ls ux13-its" role="button" tabindex="0" aria-label="${UX13_QTD(o.itens)>1?UX13_QTD(o.itens)+' produtos':'1 produto'} nesse pedido: ${UX13_ESC(o.itens.map(x=>x[1]+', '+x[2]).join('; '))}. Toca pra ver os valores e a nota fiscal">${UX13_LISTA(o)}</div></div>`;
/* passo a passo (vertical): feito = ✓ verde; agora = vermelho com o ícone do momento; depois = só o contorno */
const UX13_TL=o=>{const ets=UX13_ETS(o);
 return `<ol class="ux13-tl" aria-label="Passo a passo do pedido">${ets.map((t,k)=>{const n=k+1,st=n<o.et||UX13_FIM(o)?'ok':n===o.et?'now':'';
  return `<li class="${st}"><span class="ux13-dt">${st==='ok'?i('check','s'):st==='now'?(o.ret&&n>1?i('pin','s'):n===1?UX13_I('receipt_long','s'):i('truck','s')):''}</span><div class="col grow"><b>${t}</b><span class="pa">${o.sub[k]||''}</span>${st==='now'&&o.agora?`<span class="ux13-ag">${o.agora}</span>`:''}</div></li>`}).join('')}</ol>`};
/* onde entrega + código de rastreio */
const UX13_END=o=>o.ret?`<div class="rcard ux13-end" data-ux13="end"><span class="oic">${UX13_I('storefront')}</span><div class="col grow"><b class="ln">Loja do Beira-Rio</b><span class="pa">Portão 7 · leva um documento com foto</span></div><span class="chv">${i('chev','s')}</span></div>`
 :`<div class="rcard ux13-end" data-ux13="end"><span class="oic">${i('pin')}</span><div class="col grow"><b class="ln">${UX13_ESC(UX13_ADDR()[0])}</b><span class="pa">${UX13_ESC(UX13_ADDR()[1])} · quem recebe: ${o.quem}</span></div><span class="chv">${i('chev','s')}</span></div>`;
const UX13_COD=o=>o.cod?`<div class="lr ux13-cod"><span class="oic sm">${i('truck','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Correios</b><span class="pa ux13-mono">${o.cod}</span></div><span class="rbtn sm ux13-cp" role="button" tabindex="0" aria-label="Copiar o código de rastreio">${i('copy','s')}</span></div>`
 :o.ret?'':`<div class="lr ux13-cod"><span class="oic sm">${i('truck','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Código de rastreio</b><span class="pa">Aparece aqui quando sair do estoque</span></div></div>`;
/* pagamento: a linha "3 produtos" da folha repetia a lista do topo; virou a linha do pagamento aprovado (✓ verde), que abre valores e nota fiscal */
const UX13_PAGO=o=>`<div class="lr ux13-its ux13-pago" role="button" tabindex="0"><span class="oic sm ux13-okp">${i('check','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Pagamento aprovado</b><span class="pa">${UX13_BRL0(o.total)} no ${o.meio}</span></div><span class="lnk" style="font-size:13px">Nota fiscal</span><span class="chv">${i('chev','s')}</span></div>`;
/* ações da base da folha */
/* Rodada 14 · d1 C: depois que chega (ou é retirado), "Precisa de algo?" vira lista (trocar ou devolver com o prazo, falar com a loja) e o botão da base é "Comprar de novo" no verde escuro */
const UX14_PRECISA=o=>`<h3 class="tw" style="font-size:20px;margin-top:8px">Precisa de algo?</h3>
<div class="col ux14-pr"><div class="lr" data-ux14="troca" role="button" tabindex="0"><span class="oic sm">${UX13_I('assignment_return','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Trocar ou devolver</b><span class="pa">${o.ret?'Até 30 dias · na loja do Beira-Rio':'Até 30 dias · trocar o tamanho é grátis'}</span></div><span class="chv">${i('chev','s')}</span></div>
<div class="lr" data-ux14="loja" role="button" tabindex="0"><span class="oic sm">${i('chat','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Falar com a loja</b><span class="pa">Responde em até 1 h</span></div><span class="chv">${i('chev','s')}</span></div></div>
${BTN('Comprar de novo','','width:100%;margin-top:6px')}`;
const UX13_ACOES=o=>UX13_FIM(o)
 ?UX14_PRECISA(o)
 :`<div class="col" style="gap:8px;margin-top:6px">${BTN2(o.ret?'Ver como retirar':'Não vou tá em casa','width:100%;height:52px')}<p class="pa tc">A gente te avisa no celular a cada passo.</p></div>`;

HF.L07=()=>{const o=UX13_PED();return UX13_SCR(o,`${UX13_TOPO(o)}${UX13_QUANDO(o)}
${SHEET(224+UX13_QH(o)+20,`<div class="col" style="padding:30px 22px 0;gap:12px">
<h3 class="tw" style="font-size:20px">Passo a passo</h3>
${UX13_TL(o)}
${UX13_END(o)}
<div class="col">${UX13_COD(o)}${UX13_PAGO(o)}</div>
${UX13_ACOES(o)}</div>`)}`)};

/* ======================================================================
   S09 · Histórico do sócio (pagamentos do plano)
   ====================================================================== */
const UX13_MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const UX13_PRECO={2026:79.9,2025:74.9,2024:69.9,2023:64.9};
function UX13_S09(ano){
 const s=UX13_ST(),v=UX13_V(),plano=(s.socio&&s.socio.plano)||'Vermelho';
 if(s.novo){const val=(s.socio&&s.socio.valor)||79.9;
  return {anos:['2026'],ano:'2026',desde:'2026',plano,open:[],rows:[{m:'Dezembro',t:'Dezembro · adesão',sub:'Pago hoje · primeira mensalidade',v:val,st:'pg',mes:11,ano:2026,meio:'Na adesão'}],prox:{t:'Janeiro',sub:'Vence 05/02'},soma:val,n:1};}
 ano=+ano||2026;const val=UX13_PRECO[ano]||64.9;
 const contas=(s.contas||[]).filter(c=>c.k==='men'),abre=v==='dia'?[]:contas;
 const rows=[];
 if(ano===2026){
  [['m11',10],['m10',9]].forEach(([id,m])=>{const c=abre.find(c=>c.id===id);
   if(c)rows.push({m:UX13_MES[m],t:UX13_MES[m],sub:m===10?'Vence 05/12':'Venceu 05/11',v:c.v,st:m===10?'ab':'at',id,mes:m,ano});
   else rows.push({m:UX13_MES[m],t:UX13_MES[m],sub:v==='dia'?'Pago em 0'+(m===10?'3/12':'3/12')+' · Pix':'Pago hoje',v:val,st:'pg',mes:m,ano,meio:'Pix',hoje:v!=='dia'})});
  for(let m=8;m>=0;m--)rows.push({m:UX13_MES[m],t:UX13_MES[m],sub:'Pago em 05/'+String(m+2).padStart(2,'0')+' · '+(m===5?'Pix':'débito'),v:val,st:'pg',mes:m,ano,meio:m===5?'Pix':'Débito em conta'});
 }else for(let m=11;m>=0;m--)rows.push({m:UX13_MES[m],t:UX13_MES[m],sub:'Pago em 05/'+(m===11?'01':String(m+2).padStart(2,'0'))+' · débito',v:val,st:'pg',mes:m,ano,meio:'Débito em conta'});
 const pg=rows.filter(r=>r.st==='pg');
 return {anos:['2026','2025','2024','2023'],ano:String(ano),desde:'2009',plano,open:rows.filter(r=>r.st!=='pg'),rows,prox:ano===2026?{t:'Dezembro',sub:'Vence 05/01 · débito automático'}:null,soma:pg.reduce((a,r)=>a+r.v,0),n:pg.length};
}
const UX13_S09LIST=d=>{const late=d.open.filter(r=>r.st==='at').length,tot=d.open.reduce((a,r)=>a+r.v,0);
 return `${d.open.length?`<div class="ux13-due"><div class="row" style="gap:12px"><span class="okc ux13-bad" style="width:44px;height:44px">${i('clock')}</span><div class="col grow"><b class="ln">${d.open.length>1?d.open.length+' mensalidades em aberto':'1 mensalidade em aberto'}</b><span class="pa">${late?d.open.find(r=>r.st==='at').t+' venceu 05/11':'Vence 05/12'}</span></div></div>
${BTN('Pagar '+UX13_BRL(tot),'','width:100%;height:52px')}</div>`:''}
<div class="row sp" style="margin-top:${d.open.length?4:0}px;align-items:flex-end"><h3 class="tw" style="font-size:20px">${d.ano}</h3><span class="pa">${d.n} ${d.n===1?'paga':'pagas'} · ${UX13_BRL(d.soma)}</span></div>
<div class="col ux13-ms">${d.prox?`<div class="lr ux13-mr fut"><span class="ux13-mi">${i('cal','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${d.prox.t}</b><span class="pa">${d.prox.sub}</span></div><span class="ux-st tr">Próxima</span></div>`:''}
${d.rows.map((r,k)=>r.st==='pg'
 ?`<div class="lr ux13-mr" data-m="${r.mes}" data-a="${r.ano}" role="link" tabindex="0" aria-label="${r.t} ${r.ano}, pago, ver comprovante"><span class="ux13-mi ok">${i('check','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${r.t}</b><span class="pa">${r.sub}</span></div><div class="col" style="align-items:flex-end;gap:2px"><b class="ln" style="font-size:14px">${UX13_BRL(r.v)}</b><span class="ux13-cpv">Comprovante</span></div></div>`
 :`<div class="lr ux13-mr ${r.st}" data-id="${r.id}" role="button" tabindex="0" aria-label="${r.t}, ${r.st==='at'?'atrasada':'em aberto'}, pagar"><span class="ux13-mi ${r.st}">${i(r.st==='at'?'alert':'clock','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">${r.t}</b><span class="pa">${r.sub}</span></div><div class="col" style="align-items:flex-end;gap:2px"><b class="ln" style="font-size:14px">${UX13_BRL(r.v)}</b><span class="ux-st ${r.st==='at'?'on':'sale'}">${r.st==='at'?'<i></i>Atrasada':'Em aberto'}</span></div></div>`).join('')}</div>
<div class="btn s2 ux13-ext" role="button" tabindex="0" style="width:100%;height:52px;margin-top:6px">${i('down')}<span>Baixar extrato de ${d.ano}</span></div>
<p class="pa tc" style="margin-top:-2px">Toca num mês pago pra ver o comprovante.</p>`};
HF.S09=()=>{const d=UX13_S09(UX13_ST().ux13ano||'2026');
 return `<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>${(window.AP&&AP.gen)?AP.gen('Sócio','Sócia','Sócio'):'Sócio'} desde ${d.desde}</span>`)}
${TT('Pagamentos','do plano','top:122px')}
${CATR(d.anos,d.ano,'top:220px')}
${SHEET(290,`<div class="col ux13-s9" style="padding:30px 22px 0;gap:12px">${UX13_S09LIST(d)}</div>`)}${HI(1)}</div>`};

/* ======================================================================
   I08 · Resultados da busca
   ====================================================================== */
const UX13_NORM=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const UX13_IDX=[
 /* loja */
 {tp:'loja',t:'Camisa I 2026',s:'R$ 349',s2:'Sócio paga R$ 297',img:'camisa_home.webp',go:'L02',pid:'cam1',kw:'manto vermelha jogo uniforme camiseta'},
 {tp:'loja',t:'Camisa II 2026',s:'R$ 349',s2:'Sócio paga R$ 297',img:'camisa_away.webp',go:'L02',pid:'cam2',kw:'manto branca uniforme camiseta'},
 {tp:'loja',t:'Camisa I Infantil',s:'R$ 249',s2:'Sócio paga R$ 212',img:'camisa_home.webp',go:'L02',pid:'inf',kw:'crianca kids manto camiseta'},
 {tp:'loja',t:'Bola oficial',s:'R$ 199',s2:'Sócio paga R$ 169',ic:'ball',go:'L02',pid:'bola',kw:'futebol presente'},
 {tp:'loja',t:'Boné oficial',s:'R$ 129',s2:'Sócio paga R$ 110',ic:'cap',go:'L02',pid:'bone',kw:'bone presente'},
 {tp:'loja',t:'Caneca oficial',s:'R$ 59',s2:'Sócio paga R$ 50',ic:'mug',go:'L02',pid:'caneca',kw:'copo xicara presente'},
 /* jogos */
 {tp:'jogo',t:'Inter x Minuano',s:'Dom, 29/11 · 18h30 · Beira-Rio',d:['29','NOV'],go:'J02',kw:'ingresso jogo partida brasileirao beira rio'},
 {tp:'jogo',t:'Minuano x Inter',s:'Dom, 06/12 · Brasileirão · fora',d:['06','DEZ'],go:'J01',kw:'jogo partida brasileirao fora'},
 {tp:'jogo',t:'Inter x Minuano',s:'Dom, 13/12 · Copa · Beira-Rio',d:['13','DEZ'],go:'J01',kw:'ingresso jogo partida copa beira rio'},
 {tp:'jogo',t:'Gurias x Minuano',s:'Sáb, 05/12 · semifinal do Gauchão',d:['05','DEZ'],go:'N06',kw:'gurias feminino jogo partida ingresso'},
 /* notícias */
 {tp:'not',t:'Camisa I 2026 bate recorde de vendas na primeira semana',s:'Loja · há 1 dia',img:'camisa_home.webp',go:'N05',kw:'manto loja'},
 {tp:'not',t:'Como pôr nome e número na tua camisa',s:'Loja · há 3 dias',img:'camisa_away.webp',go:'N05',kw:'personalizar manto'},
 {tp:'not',t:'Treino aberto no Beira-Rio no sábado',s:'Redação Inter+ · há 2 min',img:'fachada_noite.jpg',go:'N05',kw:'treino ingresso gratis'},
 {tp:'not',t:'Escalação sai às 17h30: acompanha aqui antes de todo mundo',s:'Futebol masculino · há 40 min',img:'vestiario.jpg',go:'N05',kw:'time jogo'},
 {tp:'not',t:'Gurias jogam a semifinal do Gauchão em casa',s:'Gurias · há 1 h',ic:'ball',go:'N05',kw:'feminino jogo'},
 /* atletas */
 ...[['Manu Ramires','Meia',10],['Lívia Schardong','Goleira',1],['Paola Ritter','Goleira',12],['Nanda Kerber','Lateral',2],['Raquel Seibel','Zagueira',4],['Jé Bortolon','Zagueira',3],['Tati Fagundes','Lateral',6]].map(([t,p,n])=>({tp:'atl',t,s:p+' · Gurias',n,go:'N08',kw:'atleta jogadora gurias '+p})),
 /* serviços */
 {tp:'srv',t:'Meus pedidos',s:'Acompanhar a entrega da loja',ic:'bag',go:'L05',kw:'pedido entrega compra rastreio camisa'},
 {tp:'srv',t:'Trocar ou devolver',s:'Tamanho errado? Até 30 dias',icx:'assignment_return',go:'A03',kw:'troca devolucao tamanho camisa'},
 {tp:'srv',t:'Meus ingressos',s:'QR pro portão',ic:'ticket',go:'J07',kw:'ingresso qr portao'},
 {tp:'srv',t:'Pedir no bar',s:'Entrega na tua cadeira',ic:'food',go:'D06',kw:'bar lanche comida bebida'},
 {tp:'srv',t:'Estacionar',s:'Reservar vaga no Beira-Rio',ic:'car',go:'D04',kw:'vaga carro estacionamento'},
 {tp:'srv',t:'Carteirinha de sócio',s:'Abre sem internet',ic:'card',go:'S04',kw:'socio qr'},
 {tp:'srv',t:'Mensalidades',s:'Pagar e ver comprovantes',ic:'clock',go:'S05',kw:'socio pagar'},
 {tp:'srv',t:'Atendimento',s:'Ouvidoria e chamados',ic:'chat',go:'A03',kw:'ouvidoria reclamacao ajuda'},
 {tp:'srv',t:'Tour do Beira-Rio',s:'Visita guiada',ic:'mapi',go:'A02',kw:'tour visita estadio museu'},
 {tp:'srv',t:'Colorada Segura',s:'Ajuda no estádio',ic:'safe',go:'G01',kw:'seguranca ajuda'}
];
const UX13_TIPOS=[['loja','Loja'],['jogo','Jogos'],['not','Notícias'],['atl','Atletas'],['srv','Serviços']];
const UX13_TOKS=t=>UX13_NORM(t).split(/[^a-z0-9]+/).filter(Boolean);
function UX13_BUSCA(q){const qs=UX13_TOKS(q);if(!qs.length)return [];
 return UX13_IDX.filter(x=>{const h=UX13_TOKS((window.AP&&AP.advTxt||String)(x.t+' '+x.s)+' '+(x.kw||'')+' '+(x.n!=null?String(x.n):''));  /* v1.14 · C1: acha pelo adversário da chave */
  return qs.every(w=>h.some(t=>w.length<2?t===w:t.startsWith(w)))})}
/* "Tu quis dizer…": palavra mais perto do que existe (até 2 letras de diferença) */
function UX13_SUG(q){const voc=[...new Set(UX13_IDX.flatMap(x=>UX13_TOKS((window.AP&&AP.advTxt||String)(x.t)+' '+(x.kw||''))))].filter(w=>w.length>3);
 const lev=(a,b)=>{const m=[...Array(b.length+1).keys()];for(let k=1;k<=a.length;k++){let p=m[0];m[0]=k;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[k-1]===b[j-1]?0:1));p=t}}return m[b.length]};
 let best=null;UX13_TOKS(q).forEach(w=>{if(w.length<4)return;voc.forEach(v=>{const d=lev(w,v);if(d&&d<=2&&(!best||d<best.d))best={d,v}})});return best&&best.v}
const UX13_HL=(t,q)=>{let o=UX13_ESC(t);UX13_TOKS(q).forEach(w=>{if(w.length<2)return;const n=UX13_NORM(t);let k=-1;const re=new RegExp('(^|[^a-z0-9])('+w.replace(/[^a-z0-9]/g,'')+')','');const m=re.exec(n);if(!m)return;k=m.index+m[1].length;const a=t.slice(k,k+w.length);o=o.replace(UX13_ESC(a),'<em class="ux13-hl">'+UX13_ESC(a)+'</em>')});return o};
const UX13_RES=(x,q,lista)=>{
 if(x.tp==='loja'&&!lista)return `<div class="ux13-pc" data-go="${x.go}" data-pid="${x.pid}" role="link" tabindex="0"><span class="ux13-pim">${x.img?IMG(x.img,'',x.t):i(x.ic)}</span><b class="ln" style="font-size:14px">${UX13_HL((window.AP&&AP.advTxt||String)(x.t),q)}</b><b class="ux13-pp">${x.s}</b><span class="pa">${x.s2}</span></div>`;
 const lead=x.tp==='jogo'?`<div class="ux13-dd"><b>${x.d[0]}</b><span>${x.d[1]}</span></div>`:x.tp==='atl'?`<span class="ux13-num">${x.n}</span>`:x.img?`<span class="ux13-nt">${IMG(x.img,'','')}</span>`:`<span class="oic sm">${x.icx?UX13_I(x.icx,'s'):i(x.ic,'s')}</span>`;
 return `<div class="lr ux13-rr ${x.tp}" data-go="${x.go}" ${x.pid?`data-pid="${x.pid}"`:''} role="link" tabindex="0">${lead}<div class="col grow" style="min-width:0"><b class="ln" style="font-size:14px">${UX13_HL((window.AP&&AP.advTxt||String)(x.t),q)}</b><span class="pa">${x.tp==='loja'?x.s+' · '+x.s2:x.s}</span></div><span class="chv">${i('chev','s')}</span></div>`};
function UX13_I08BODY(q,tipo){
 const r=UX13_BUSCA(q);
 if(!r.length){const sg=UX13_SUG(q);
  return `<div class="col ac tc ux13-vz" style="gap:12px;padding-top:10px"><span class="empty">${UX13_I('search_off')}</span><h3 class="tw" style="font-size:22px">Nada com “${UX13_ESC(q)}”</h3>
${sg?`<p class="pa" style="font-size:14px;margin:0">Tu quis dizer <span class="lnk ux13-sg" data-q="${sg}" role="button" tabindex="0">${sg}</span>?</p>`:`<p class="pa" style="font-size:13.5px;max-width:290px;margin:0">Confere se tá escrito certo ou tenta uma palavra só.</p>`}
<span class="ux-sec" style="margin-top:8px">O pessoal mais busca</span>
<div class="row ux13-sgs">${['ingresso','camisa','bar','sócio','estacionar'].map(t=>`<span class="ux13-q" data-q="${t}" role="button" tabindex="0">${t}</span>`).join('')}</div>
<div class="btn s2" data-go="A03" role="link" tabindex="0" style="width:100%;height:52px;margin-top:10px">${i('chat')}<span>Pedir ajuda pro atendimento</span></div></div>`}
 const grp=UX13_TIPOS.map(([k,l])=>[k,l,r.filter(x=>x.tp===k)]).filter(g=>g[2].length).sort((a,b)=>b[2].length-a[2].length);
 if(tipo&&tipo!=='Tudo'){const g=grp.find(g=>g[1]===tipo)||grp[0];
  return `<span class="pa">${g[2].length} em ${g[1]}</span>${g[0]==='loja'?`<div class="g2 ux13-pg2">${g[2].map(x=>UX13_RES(x,q)).join('')}</div>`:`<div class="col">${g[2].map(x=>UX13_RES(x,q,1)).join('')}</div>`}`}
 return `<span class="pa">${r.length} ${r.length===1?'resultado':'resultados'} pra “${UX13_ESC(q)}”</span>
${grp.map(([k,l,xs])=>`<section class="col ux13-gr" data-tp="${k}"><div class="row sp"><h3 class="tw" style="font-size:20px">${l}</h3>${xs.length>(k==='loja'?2:3)?`<span class="lnk ux13-all" data-t="${l}" role="button" tabindex="0">Ver os ${xs.length}</span>`:''}</div>
${k==='loja'?`<div class="ux13-shelf">${xs.map(x=>UX13_RES(x,q)).join('')}</div>`:`<div class="col">${xs.slice(0,3).map(x=>UX13_RES(x,q,1)).join('')}</div>`}</section>`).join('')}`}
const UX13_Q=()=>{const v=UX13_V();if(v==='nada')return 'ingreso vip';const s=UX13_ST();return s.ux13q||'camisa'};
const UX13_CHIPS=(q,on)=>{const r=UX13_BUSCA(q);const ts=[['Tudo',r.length]].concat(UX13_TIPOS.map(([k,l])=>[l,r.filter(x=>x.tp===k).length]).filter(x=>x[1]));
 return r.length?`<div class="ds5-catr ux13-ch" style="top:128px" role="tablist">${ts.map(([t,n])=>`<span class="chip ds5-cat ${t===on?'onw':'onr'}" role="tab" aria-selected="${t===on}" data-t="${t}">${t}<em class="ux13-n">${n}</em></span>`).join('')}</div>`:''};
HF.I08=()=>{const q=UX13_Q(),v=UX13_V(),on=v==='loja'?'Loja':'Tudo',r=UX13_BUSCA(q).length;
 return `<div class="scr">${BLOBS(0)}${SB()}
${TOPROW(`<div class="row" style="gap:10px;flex:1"><span class="ux13-vh">Resultados da busca</span>${RB('back')}<div class="srch ux13-sr">${i('search','s')}<span>Buscar no Inter+</span><button class="ux13-clr" type="button" aria-label="Limpar a busca">${i('x','s')}</button></div></div>`)}
${UX13_CHIPS(q,on)}
${SHEET(190,`<div class="col ux13-i8" style="padding:28px 22px 0;gap:12px">${UX13_I08BODY(q,on)}</div>`)}${HI(1)}</div>`};

/* ---------- links (no app vão pro LINKS de common.js; ver ux.links.json). Nas telas que já existiam, a lista inteira é repetida ---------- */
window.R13L({
 L07:[['@[data-ic=chat]','A03'],['@.ux-hlp','A03'],['@[data-ux14=loja]','A03']],
 S09:[],
 I08:[]
});

/* ============ comportamento (no app, ctl em flows4.js) ============ */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const {ctl,on,nav,save,toast,sheet,$$,esc,brl,brl0}=A;
 const st=()=>A.st;
 const kv=a=>`<div class="ap-kv">${a.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>`;
 const row=(ic,t,s,r='',x='')=>`<button class="ap-row" ${x}>${ic?`<span class="ic">${A.I(ic)}</span>`:''}<span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${r?`<span class="r">${esc(r)}</span>`:''}</button>`;
 const copiar=(t,msg)=>{try{const r=navigator.clipboard&&navigator.clipboard.writeText(t);if(r&&r.catch)r.catch(()=>{})}catch(e){}toast(msg)};
 /* pagar pela janela única (papel pag). Sem ela, cai na S05, que já é a tela de pagar mensalidade. */
 const pagar=o=>window.R13PAG(o);

 /* ----- L07 ----- */
 ctl('L07',el=>{
  const o=UX13_PED(),fim=UX13_FIM(o);
  const end=el.querySelector('.ux13-end');
  if(end)on(end,()=>o.ret?sheet({t:'Loja do Beira-Rio',s:'Portão 7 · Av. Padre Cacique, 891',body:kv([['Quando',o.chega],['Horário','Dia de jogo: das 14h até o apito · outros dias: 10h às 18h'],['Leva','Um documento com foto e o número '+o.n]]),acts:[{t:'Como chegar',ic:'pin',fn:()=>nav('D04')}]})
   :sheet({t:'Onde entrega',body:kv([['Rua',UX13_ADDR()[0]],['Cidade',UX13_ADDR()[1]],['CEP',UX13_ADDR()[2]||'—'],['Quem recebe',o.quem[0].toUpperCase()+o.quem.slice(1)],[fim?'Chegou':'Chega',o.chega]]),acts:fim?[]:[{t:'Mudar quem recebe',ic:'user',fn:(c)=>{c();setTimeout(()=>sheet({t:'Quem recebe?',body:['Tu ou alguém em casa','Portaria do prédio','Vizinho (diz o nome e a casa)'].map((t,k)=>row(k?'users':'home',t,k===0?'Do jeito que tá hoje':'',k===0?'Agora':'','data-q="'+k+'"')).join(''),open:(r,cl)=>$$('[data-q]',r).forEach(b=>b.onclick=()=>{cl();toast(b.dataset.q==='0'?'Fica como tá.':'Pronto, avisamos os Correios.')})}),320)}}]}));
  const cp=el.querySelector('.ux13-cp');if(cp)on(cp,()=>copiar(o.cod.replace(/\s/g,''),'Código de rastreio copiado.'));
  const nf=()=>A.baixar('nota-fiscal-'+o.k+'.txt','S.C. Internacional · Loja oficial\nPedido Nº '+o.n+'\n'+o.itens.map(([f,t,s,v,q])=>((q||1)>1?q+' × ':'')+t+' · '+s+' · '+brl0(v)).join('\n')+'\nTotal: '+brl0(o.total)+' no '+o.meio+'\n(nota fiscal simulada)');
  /* a lista do topo e a linha do pagamento abrem a mesma janela: cada produto com o valor, o total e a nota fiscal */
  $$('.ux13-its',el).forEach(x=>on(x,()=>sheet({t:'Pedido Nº '+o.n,s:'Pagamento aprovado · '+brl0(o.total)+' no '+o.meio,body:o.itens.map(([f,t,s,v,q])=>row('bag',((q||1)>1?q+' × ':'')+t,s,brl0(v))).join('')+kv([['Entrega',o.ret?'Retirada no Beira-Rio':'Frete grátis'],['Total',brl0(o.total)]]),acts:[{t:'Baixar nota fiscal',ic:'down',fn:nf}]})));
  const casa=()=>sheet(o.ret?{t:'Não vai no jogo?',s:'A camisa fica guardada 30 dias na loja.',body:row('home','Mandar pra casa',UX13_ADDR()[0]+' · frete grátis','','data-q="c"')+row('cal','Retirar em outro dia','Seg a sáb, 10h às 18h','','data-q="d"'),open:(r,cl)=>$$('[data-q]',r).forEach(b=>b.onclick=()=>{cl();toast(b.dataset.q==='c'?'Pronto: vai pra tua casa. Chega em até 5 dias úteis.':'Tranquilo: fica guardada pra ti na loja.')})}
   :{t:'Não vai tá em casa?',s:'Escolhe até a véspera da entrega.',body:row('door','Deixar na portaria','Se tiver portaria ou zelador','','data-q="p"')+row('users','Deixar com um vizinho','Tu diz o nome e o número da casa','','data-q="v"')+row('cal','Entregar em outro dia','Até 3 dias depois da previsão','','data-q="d"')+row('pin','Retirar na agência dos Correios','Centro de Santa Rosa','','data-q="a"'),open:(r,cl)=>$$('[data-q]',r).forEach(b=>b.onclick=()=>{cl();toast({p:'Pronto: fica na portaria.',v:'Pronto: avisamos os Correios do vizinho.',d:'Pronto: a entrega vai pra outro dia. A gente te avisa.',a:'Pronto: fica na agência por 7 dias.'}[b.dataset.q])})});
  const troca=()=>fim?sheet({t:'Trocar ou devolver',s:'Até 30 dias depois de '+(o.ret?'retirar':'chegar'),body:row('shirt','Trocar o tamanho','Mesma camisa, outro tamanho · sem custo','','data-q="t"')+row('redo','Devolver e receber o dinheiro','Volta '+(/cart/.test(o.meio)?'no cartão':'por Pix')+' em até 7 dias','','data-q="d"'),open:(r,cl)=>$$('[data-q]',r).forEach(b=>b.onclick=()=>{cl();nav('A04')})}):toast('Dá pra trocar ou devolver até 30 dias depois que '+(o.ret?'tu retirar.':'chegar.'));
  const b2=A.btnByText(el,'Não vou tá em casa')||A.btnByText(el,'Ver como retirar');if(b2)on(b2,o.ret?()=>sheet({t:'Como retirar',s:'Loja do Beira-Rio · Portão 7',body:kv([['Quando','A partir de '+o.chega.toLowerCase()],['Leva','Documento com foto e o Nº '+o.n],['Outra pessoa','Pode retirar com o teu documento']])}):casa);
  const tr=A.btnByText(el,'Trocar ou devolver');if(tr&&tr.classList.contains('btn'))on(tr,troca);
  $$('[data-ux14=troca]',el).forEach(x=>on(x,troca));
  const cn=A.btnByText(el,'Comprar de novo');if(cn){cn.addEventListener('click',()=>{st().produto='cam1';save()},true);cn.dataset.go='L02';cn.tabIndex=0;cn.setAttribute('role','link')}
 });
 /* o que vem no pedido novo: a sacola é guardada quando abre a janela de pagamento da loja (L06) e ligada ao pedido na L04 */
 const guarda=()=>{const s=st();if(!(s.cart||[]).length)return;s.ux13cart={at:Date.now(),it:s.cart.map(c=>[c.img||'',c.t,c.sub||'',+(c.p*(c.q||1)).toFixed(2),c.q||1])};save()};
 const liga=()=>{const s=st(),p=s.ultimoPedido,c=s.ux13cart;if(!p||!c||!c.it)return;const k=UX13_KEY(p);s.ux13itens=s.ux13itens||{};
  if(!s.ux13itens[k]&&(p.at||0)>=c.at-1000){s.ux13itens[k]=c.it;s.ux13cart=null;save()}};
 ctl('L06',guarda);ctl('L03',guarda);ctl('L07',liga);
 /* entradas: L05 (pedido da loja → L07, guardando qual) e L04 (o passo a passo e "Rastrear entrega" → L07) */
 ctl('L05',el=>{$$('.ux-or',el).forEach(r=>{if(/Senha|Bar/.test(r.textContent))return;const m=r.textContent.match(/Nº ([\d.]+)/);const k=(r.dataset.k||(m&&m[1])||'').replace(/\D/g,'');
  r.dataset.go='L07';r.addEventListener('click',()=>{st().ux13ped=k;save()},true)})});
 ctl('L04',el=>{liga();const t=el.querySelector('.tline');if(t&&!t.dataset.go){t.dataset.go='L07';t.tabIndex=0;t.setAttribute('role','link');t.setAttribute('aria-label','Acompanhar a entrega');t.addEventListener('click',()=>{const p=st().ultimoPedido;st().ux13ped=p?String(p.id).replace(/\D/g,''):'102587';save()},true)}});

 /* ----- S09 ----- */
 ctl('S09',el=>{
  const s=st(),box=el.querySelector('.ux13-s9');if(!box)return;
  const bind=()=>{
   const d=UX13_S09(s.ux13ano||'2026');
   const pay=box.querySelector('.ux13-due .btn');
   const total=d.open.reduce((a,r)=>a+r.v,0);
   const pg=(ids)=>{const it=d.open.filter(r=>!ids||ids.includes(r.id));const v=it.reduce((a,r)=>a+r.v,0);
    pagar({ctx:'contas',t:'Mensalidades do sócio',s:it.length+(it.length>1?' mensalidades':' mensalidade'),itens:it.map(r=>[r.t+' · '+r.sub,r.v]),total:+v.toFixed(2),ids:it.map(r=>r.id),sucesso:'C04'})};
   if(pay)on(pay,()=>pg());
   $$('.ux13-mr.at,.ux13-mr.ab',box).forEach(r=>on(r,()=>pg([r.dataset.id])));
   $$('.ux13-mr[data-m]',box).forEach(r=>on(r,()=>{const m=+r.dataset.m,a=+r.dataset.a,x=d.rows.find(x=>x.mes===m&&x.ano===a);if(!x)return;
    s.comp={t:(s.novo?'Adesão · ':'Mensalidade de ')+UX13_MES[m].toLowerCase()+(a!==2026?' de '+a:''),v:brl(x.v),kv:[['Data',x.hoje?A.ddmm()+'/2026':s.novo?A.ddmm()+'/2026':'05/'+String(m+2>12?1:m+2).padStart(2,'0')+'/'+(m===11?a+1:a)],['Hora',x.meio==='Pix'?'12:14':'06:02'],['Pago com',x.meio||'Débito em conta'],['Conta',x.meio==='Débito em conta'?'•••• 0815':'—'],['Titular',(s.user&&s.user.nome)||'Eduardo Costa'],['Plano','Sócio '+d.plano]],aut:(['A8F3','B21C','C7D0','D44E'][m%4])+'-'+String(a).slice(2)+String(m).padStart(2,'0')+'-90BE'};save();nav('C04')}));
   const ext=box.querySelector('.ux13-ext');if(ext)on(ext,b=>{const lin=['S.C. Internacional · Inter+','Extrato do sócio · '+d.ano,'Titular: '+((s.user&&s.user.nome)||'Eduardo Costa'),'Plano: '+d.plano,''].concat(d.rows.map(r=>r.t+' · '+r.sub+' · '+brl(r.v))).concat(['','Total pago: '+brl(d.soma)]);A.busy(b,A.baixar('extrato-socio-'+d.ano+'.txt',lin.join('\n')))});
  };
  bind();
  el.addEventListener('ap:sel',e=>{const c=e.target.closest('.chip');if(!c)return;s.ux13ano=c.textContent.trim();save();box.innerHTML=UX13_S09LIST(UX13_S09(s.ux13ano));bind();const sc=el.querySelector('.sheet>.scrl');if(sc)sc.scrollTop=0});
 });
 /* entradas: S05 (o botão de histórico abre a S09 no lugar da janelinha) e S01 (botão de histórico na fileira de cima) */
 ctl('S05',el=>{$$('.rbtn[data-ic=history]',el).forEach(h=>{const n=h.cloneNode(true);n.dataset.go='S09';n.removeAttribute('data-act');n.setAttribute('role','link');n.tabIndex=0;n.setAttribute('aria-label','Histórico de pagamentos');h.replaceWith(n)})});
 ctl('S01',el=>{if(el.querySelector('.nv-socio'))return;const back=el.querySelector('.scr>.row.sp .rbtn[data-ic=back]');const r=back&&back.parentElement;if(!r||r.querySelector('[data-ic=history]'))return;
  r.insertAdjacentHTML('beforeend',`<span class="rbtn" data-ic="history" data-go="S09" role="link" tabindex="0" aria-label="Histórico de pagamentos">${A.I('history')}</span>`)});

 /* ----- I08 ----- */
 ctl('I08',el=>{
  const s=st(),inp=el.querySelector('input.ap-srch'),body=el.querySelector('.ux13-i8');
  let q=UX13_Q(),tipo=UX13_V()==='loja'?'Loja':'Tudo';
  if(inp){inp.value=q;inp.setAttribute('aria-label','Buscar no Inter+')}
  const draw=()=>{const r=UX13_BUSCA(q).length;const ch=el.querySelector('.ux13-ch');const html=UX13_CHIPS(q,tipo);
   if(ch){if(html)ch.outerHTML=html;else ch.remove()}else if(html){const sr=el.querySelector('.scr>.row.sp');if(sr)sr.insertAdjacentHTML('afterend',html)}
   if(body)body.innerHTML=UX13_I08BODY(q,tipo);wire();const sc=el.querySelector('.sheet>.scrl');if(sc)sc.scrollTop=0};
  const busca=t=>{q=t;tipo='Tudo';s.ux13q=t;save();if(inp)inp.value=t;draw()};
  const wire=()=>{
   $$('[data-pid]',el).forEach(x=>{if(x.dataset.w)return;x.dataset.w=1;x.addEventListener('click',()=>{s.produto=x.dataset.pid;save()},true)});
   $$('.ux13-sg,.ux13-q',el).forEach(x=>on(x,()=>busca(x.dataset.q)));
   $$('.ux13-all',el).forEach(x=>on(x,()=>{tipo=x.dataset.t;draw()}));
  };
  wire();
  el.addEventListener('click',e=>{const c=e.target.closest('.ux13-ch .chip');if(!c)return;e.stopPropagation();tipo=c.dataset.t;draw()},true);
  if(inp){inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const t=inp.value.trim();if(t)busca(t);inp.blur()}});
   inp.addEventListener('input',()=>{const t=inp.value.trim();if(t.length>=3){q=t;s.ux13q=t;save();const b=el.querySelector('.ux13-i8');if(b){tipo='Tudo';draw()}}})}
  const clr=el.querySelector('.ux13-clr');if(clr)on(clr,()=>{nav('back')});
 });
 /* entrada: I04 · Enter, busca recente e "Ver tudo sobre…" abrem a I08 */
 ctl('I04',el=>{const s=st(),inp=el.querySelector('input.ap-srch');
  const vai=t=>{t=String(t||'').trim();if(!t)return;s.ux13q=t;save();nav('I08')};
  el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===inp){e.preventDefault();e.stopImmediatePropagation();vai(inp.value)}},true);
  $$('.sheet .lr',el).forEach(r=>{const b=r.querySelector('b');const t=b?b.textContent.trim():'';if(['Camisa I 2026','Inter x Minuano','Estacionamento'].includes(t)){r.dataset.go='I08';r.addEventListener('click',()=>{s.ux13q=t;save()},true)}});
  if(inp)inp.addEventListener('input',()=>{const res=el.querySelector('.ap-res'),t=inp.value.trim();if(!res||!t)return;
   if(res.querySelector('.ux13-vt'))return;res.insertAdjacentHTML('afterbegin',`<div class="lr ap-in-row ux13-vt" role="link" tabindex="0"><span class="oic sm">${A.I('search','s')}</span><div class="col grow"><b class="ln" style="font-size:14px">Ver tudo sobre “${esc(t)}”</b><span class="pa">Loja, jogos, notícias, atletas e serviços</span></div><span class="chv">${A.I('chev','s')}</span></div>`);
   on(res.querySelector('.ux13-vt'),()=>vai(inp.value))});
 });
})();

window.R13L({"L07": [["@[data-ic=chat]", "A03"], ["@.ux-hlp", "A03"], ["@[data-ux14=loja]", "A03"]], "S09": [], "I08": [], "L05": [["@.ux-or[data-k=\"102587\"]", "L07"], ["Nº 102.587", "L07"], ["Nº 102.587 · Loja", "L07"], ["@.ux-or[data-k=\"084\"]", "D08"], ["Senha 084 · Bar Norte 1", "D08"], ["@.ux-or[data-k=\"101233\"]", "L07"], ["@.ux-or[data-k=\"99870\"]", "L07"], ["@[data-ic=bag]", "L03"]], "L04": [["Ver meus pedidos", "L05"], ["@.ux-hlp", "A03"], ["@.tline", "L07"]], "S01": [["Carteirinha · Eduardo Costa", "S04"], ["@.ui-ban", "S05"], ["@.ui-tile:nth-child(4)", "S08"], ["Trocar de plano", "S06"], ["Cancelar plano", "S07"], ["@[data-ic=history]", "S09"]], "S05": [["Pagar R$ 159,80 com Pix", "C02"], ["@[data-ic=history]", "S09"]], "I04": [["Pedir no bar", "D06"], ["Minha vaga", "D05"], ["Ouvidoria", "A03"], ["Colorada Segura", "G01"], ["Carteirinha", "S04"], ["Tour", "A02"], ["Inter x Minuano", "I08"], ["Camisa I 2026", "I08"], ["Estacionamento", "I08"], ["Bar", "D06"], ["Vaga", "D05"]]});
})();

/* ---------- ui ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* UI · Rodada 13 · Onda 5 · F07 Pessoa da família (versão A com a carteirinha da B no topo, r13-d3), F08 Escolinha · frequência, avaliação e fotos (HF.F08), U11 Consentimentos e veículos (HF.U11).
   Ícones novos (M3 Rounded 400, @material-symbols/svg-400): id_card, event_available, event_busy, cake. */
const UI13_P={"id_card": "M730-450q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H610q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5h120Zm0-120q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H610q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5h120ZM360-434q-38 0-66.64 6.5Q264.73-421 243-407q-20 11-31 28.13-11 17.14-11 36.87 0 9.43 6.68 15.71Q214.35-320 224-320h272q9.65 0 16.32-6.52Q519-333.03 519-343q0-17.69-10.5-34.35Q498-394 478-407q-22-14-51-20.5t-67-6.5Zm51.5-81.42q21.5-21.42 21.5-51.5t-21.42-51.58q-21.42-21.5-51.5-21.5t-51.58 21.42q-21.5 21.42-21.5 51.5t21.42 51.58q21.42 21.5 51.5 21.5t51.58-21.42ZM140-160q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42v520q0 24-18 42t-42 18H140Zm0-60h680v-520H140v520Zm0 0v-520 520Z", "event_available": "m433-313 163-163q9-9 21-8.5t21 9.5q9 9 9 21.2 0 12.19-9 20.8L454-249q-9 9-21 9t-21-9l-96-95q-9-8.61-9-20.8 0-12.2 9-21.2t21-8.5q12 .5 21 8.5l75 73ZM180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z", "event_busy": "m480-318-78 79q-9 9-21 9t-21-9q-9-9-9-21.5t9-21.5l78-78-79-78q-9-9-9-21t9-21q9-9 21.5-9t21.5 9l78 78 78-79q9-9 21-9t21 9q9 9 9 21.5t-9 21.5l-78 78 79 78q9 9 9 21t-9 21q-9 9-21.5 9t-21.5-9l-78-78ZM180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z", "cake": "M160-80q-17 0-28.5-11.5T120-120v-219q0-24.75 17.63-42.38Q155.25-399 180-399h27v-182q0-24.75 17.63-42.38Q242.25-641 267-641h183v-64q-20-14-30.5-30.53-10.5-16.54-10.5-39.88 0-14.59 5.5-28.09T430-827l39-41q1-1 11.29-5 1.71 0 10.71 5l39 41q10 10 16 23.5t6 28.09q0 23.34-11 39.88Q530-719 510-705v64h183q24.75 0 42.38 17.62Q753-605.75 753-581v182h27q24.75 0 42.38 17.62Q840-363.75 840-339v219q0 17-11.5 28.5T800-80H160Zm107-319h426v-182H267v182Zm-87 259h600v-199H180v199Zm87-259h426-426Zm-87 259h600-600Zm600-259H180h600Z"};

const UI13_I=(n,c='')=>UI13_P[n]?`<svg class="i m3 ${c}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${UI13_P[n]}"/></svg>`:i(n,c);
const UI13_S=()=>(window.AP&&window.AP.st)||{};
const UI13_E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const UI13_PERFIL=()=>HF.U06?'U06':'U04';
/* sobrenome da família no cartão: o do titular; se o titular só pôs um nome (conta nova), o da pessoa; sem nenhum, "Família colorada" */
const UI13_SOB=p=>{const w=x=>String(x||'').trim().split(/\s+/),n=w((UI13_S().user||{}).nome||'Eduardo Costa'),m=w(p&&p.nome);return n.length>1?n[n.length-1]:m.length>1?m[m.length-1]:'colorada'};

/* ---------- quem é quem na família (a de exemplo + quem a pessoa cadastrou na F02) ---------- */
const UI13_FIX={
 mariana:{k:'mariana',n:'Mariana',nome:'Mariana Costa',rel:'Tua esposa',idade:'38 anos',av:'av_mariana.jpg',f:1,
  plano:['Sócia Vermelha','Desde 2012 · em dia'],pic:'star',selo:'Inteira',
  est:[['ticket','Ingresso inteira','Vai na mesma compra que o teu'],['door','Portão 7 · Inferior Norte','Cadeira A-14 no próximo jogo']],
  ac:[['phone','Tem o Inter+ dela','Ingresso e carteirinha chegam no celular dela'],['wallet','Paga as próprias contas','Mensalidade R$ 79,90 no cartão dela']],
  doc:[['id_card','CPF conferido','Conferido no cadastro, em 2012']],
  main:['Ver o perfil dela','perfil','user']},
 pedro:{k:'pedro',f:0,n:'Pedro',nome:'Pedro Costa',rel:'Teu filho',idade:'9 anos',av:'av_pedro.jpg',
  plano:['Acesso próprio','R$ 18 de R$ 50 gastos nesta semana'],cc:['Dependente · 9 anos','Acesso próprio na conta do Edu'],pic:'phone',selo:'Meia',
  est:[['ticket','Meia-entrada','Até 12 anos, sempre junto de um adulto'],['ball','Escolinha Sub-9','Terças e quintas, 18h','F06']],
  ac:[['phone','Acesso no celular dele','Ligado · ver o código','F05'],['sliders','Limites no bar e na loja','R$ 18 de R$ 50 gastos nesta semana','F04']],
  doc:[['id_card','CPF conferido','Cadastrado em 2023, com a certidão']],
  main:['Ajustar os limites do Pedro','F04','sliders']},
 ana:{k:'ana',n:'Ana',nome:'Ana Costa',rel:'Tua filha',idade:'5 anos',av:'av_ana.jpg',f:1,
  plano:['Usa a tua conta','Sem CPF · vai sempre contigo'],cc:['Dependente · 5 anos','Usa a conta do Edu · sem CPF'],pic:'user',selo:'Meia',
  est:[['ticket','Meia-entrada','Sempre junto contigo ou com a Mariana'],['cake','Faz 6 anos em 14/03','Até 12 anos, segue na meia']],
  ac:[['phone','Sem celular próprio','O ingresso dela fica no teu celular'],['lock','Bar e loja','Não pede sozinha']],
  doc:[['note','Certidão de nascimento','Tem CPF? Põe aqui e ela pode ter acesso próprio aos 7']],
  main:['Pôr o CPF da Ana','cpf','id_card']},
 carlos:{k:'carlos',f:0,n:'Carlos',nome:'Carlos Costa',rel:'Teu pai',idade:'64 anos',av:'av_carlos.jpg',
  plano:['Sócio Branco','Desde 1998 · em dia'],pic:'star',selo:'Meia 60+',
  est:[['ticket','Meia-entrada 60+','Mostra o RG com foto na catraca'],['door','Portão 7 · Inferior Norte','Cadeira A-16 no próximo jogo']],
  ac:[['phone','Tem o Inter+ dele','Ingresso e carteirinha chegam no celular dele'],['wallet','Paga as próprias contas','Mensalidade R$ 39,90 no cartão dele']],
  doc:[['id_card','RG conferido','Vale pra meia-entrada 60+ · conferido em 03/2024']],
  main:['Ver o perfil dele','perfil','user']}
};
const UI13_ORD=['mariana','pedro','ana','carlos'];
const UI13_INI=n=>String(n||'').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
/* pessoa cadastrada pela F02 (s.familia): o que dá pra saber com nome, nascimento e quem é */
const UI13_ADD=(f)=>{const n=f.nome.split(' ')[0],rec=/recém/i.test(f.idade),anos=parseInt(f.idade)||0,ad=anos>=12,r=String(f.rel||'').trim().toLowerCase();
 /* a F02 pergunta "Filho ou filha / Pai ou mãe / Outro": sem saber se é ele ou ela, o texto fica neutro */
 const fem=r==='filha'||r==='mãe'?1:r==='filho'||r==='pai'?0:null;
 return {k:'+'+f.nome,n,nome:f.nome,rel:rec?'Chegou agora':'Da família',idade:rec?'Recém-chegado':f.idade,av:null,f:fem,add:1,rec,
  plano:['Sem plano de sócio',rec?'Entrou na família pelo app · '+(f.dn||''):'Entrou na família pelo app'],cc:['Sem plano de sócio'+(rec?'':' · '+f.idade),rec?'Nasceu em '+(f.dn||'—'):'Entrou na família pelo app'],pic:'user',selo:ad?'Inteira':'Meia',
  est:[['ticket',ad?'Ingresso inteira':'Meia-entrada',ad?'Acima de 12 anos':'Até 12 anos, sempre junto de um adulto']],
  ac:[['phone','Sem celular próprio','O ingresso fica no teu celular']],
  doc:[['cake','Nasceu em '+(f.dn||'—'),f.cpf?'CPF conferido':'Sem CPF · dá pra pôr depois']],
  main:rec?['Ver o certificado','F03','award']:['Ver os planos de sócio','S02','star']}};
const UI13_LISTA=()=>{const s=UI13_S(),fora=s.ui13Fora||[];
 const fix=s.novo?[]:UI13_ORD.filter(k=>!fora.includes(k)).map(k=>UI13_FIX[k]);
 return fix.concat((s.familia||[]).map(UI13_ADD))};
const UI13_PES=()=>{const s=UI13_S(),l=UI13_LISTA(),k=s.famSel||'carlos';let p=l.find(x=>x.k===k)||l.find(x=>x.k==='carlos')||l[0];
 if(p&&p.k==='ana'&&s.ui13CpfAna){p=Object.assign({},p,{plano:['Usa a tua conta','CPF conferido · acesso próprio aos 7 anos'],cc:['Dependente · 5 anos','Usa a conta do Edu · CPF conferido'],doc:[['id_card','CPF conferido','Posto hoje por ti']],main:['Ver o certificado da Ana','F03','award']})}
 return p};
const UI13_ELE=p=>p.f===1?'dela':p.f===0?'dele':'';
const UI13_ART=p=>p.f===1?'a ':p.f===0?'o ':'';
const UI13_AV=(p,s,st='')=>p.av?AV(p.av,s,st):`<span class="av ui13-ini" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.34)}px;${st}" aria-hidden="true">${UI13_E(UI13_INI(p.nome))}</span>`;
const UI13_GO=g=>g==='perfil'?UI13_PERFIL():g;
/* linha de ficha: com destino, ganha a seta e vira link; sem destino, é só informação (não parece botão) */
const UI13_R=([ic,t,s2,go])=>go?`<div class="ui13-r ui13-go" data-go="${UI13_GO(go)}" role="link" tabindex="0"><span class="oic sm">${UI13_I(ic,'s')}</span><div class="col grow"><b class="ln">${t}</b><span class="pa">${s2}</span></div><span class="chv">${i('chev','s')}</span></div>`
 :`<div class="ui13-r"><span class="oic sm">${UI13_I(ic,'s')}</span><div class="col grow"><b class="ln">${t}</b><span class="pa">${s2}</span></div></div>`;
const UI13_H=t=>`<h3 class="ui13-h">${t}</h3>`;
const UI13_MAIN=(p,st='width:100%')=>{const [t,go,ic]=p.main;const g=UI13_GO(go);return go==='cpf'?`<div class="btn ui13-cpf" role="button" tabindex="0" style="${st}">${UI13_I(ic)}<span>${t}</span></div>`:`<div class="btn" data-go="${g}" role="link" tabindex="0" style="${st}">${UI13_I(ic)}<span>${t}</span></div>`};
const UI13_OUT=p=>`<span class="lnk ui13-tira" role="button" tabindex="0" data-k="${UI13_E(p.k)}">Tirar ${UI13_ART(p)}${UI13_E(p.n)} da família</span>`;
const UI13_BAR=h=>`<div class="ui13-bar">${h}</div>`;

/* ============ F07 · Pessoa da família ============ */
/* Ficha numa folha (versão A, r13-d3) com a carteirinha da pessoa no topo vermelho, no lugar do título.
   A cor segue o nível de sócio: Vermelho = carteirinha vinho (como a do Edu na S01/S04); Branco = carteirinha branca com detalhes vermelhos.
   Quem não tem plano próprio (dependente na conta do titular, ou quem entrou pela F02) ganha um cartão no mesmo formato,
   vazado e sem brasão, que diz a situação e não parece carteirinha de sócio. */
const UI13_NIV=p=>/Vermelh/.test(p.plano[0])?'v':/Branc/.test(p.plano[0])?'b':'n';
/* as duas linhas do cartão: sócio = plano · idade e desde quando; quem não é sócio = a situação */
const UI13_CCL=p=>UI13_NIV(p)==='n'?(p.cc||[p.plano[0],p.plano[1]]):[p.plano[0]+' · '+p.idade,p.plano[1]];
/* celular baixo (a folha tem que aparecer): o cartão vira uma faixa de uma linha só */
const UI13_BAIXO=()=>{const H=+getComputedStyle(document.documentElement).getPropertyValue('--H')||844;return H<740};
const UI13_CARD=(p,lw)=>{const n=UI13_NIV(p),[l1,l2]=UI13_CCL(p),fam=`Família ${UI13_E(UI13_SOB(p))}`;
 const marca=n==='n'?`<span class="ui13-ccu">${i('users','s')}</span>`:CREST(lw?20:26);
 return `<div class="ui13-cc ui13-cc-${n} ${lw?'lw':''}" role="img" aria-label="${UI13_E(p.rel)}: ${UI13_E(p.nome)}. ${UI13_E(l1)}. ${UI13_E(l2)}. ${UI13_E(p.selo)}.">
${lw?`${UI13_AV(p,52,'')}<div class="col grow ui13-ccc"><span class="row ui13-cck">${marca}${fam}</span><b class="ui13-ccn">${UI13_E(p.nome)}</b><span class="ui13-ccp">${UI13_E(l1)}</span></div><span class="ui13-ccs">${p.selo}</span>`
 :`<div class="row sp"><span class="row ui13-cck">${marca}${fam}</span><span class="ui13-ccs">${p.selo}</span></div>
<div class="row" style="gap:14px;margin-top:auto">${UI13_AV(p,64,'')}<div class="col ui13-ccc"><b class="ui13-ccn">${UI13_E(p.nome)}</b><span class="ui13-ccp">${UI13_E(l1)}</span><span class="ui13-cc2">${UI13_E(l2)}</span></div></div>`}</div>`};
HF.F07=()=>{const p=UI13_PES();if(!p)return HF.F01();const lw=UI13_BAIXO(),t=lw?226:302;
 return `<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),RB('share'))}
<div class="tt ui13-sr"><span class="tl"></span><span class="tb">${UI13_E(p.n)}</span></div>
${UI13_CARD(p,lw)}
${SHEET(t,`<div class="col ui13-f" style="padding:${lw?24:30}px 22px 0">
${UI13_H('No Beira-Rio')}${p.est.map(UI13_R).join('')}
${UI13_H('Acesso e conta')}${p.ac.map(UI13_R).join('')}
${UI13_H('Documento')}${p.doc.map(UI13_R).join('')}
${UI13_OUT(p)}
</div>${UI13_BAR(UI13_MAIN(p))}`)}${HI(1)}</div>`};

/* ============ F08 · Escolinha · frequência, avaliação e fotos ============ */
const UI13_TABS=['Aulas','Frequência','Avaliação','Fotos'];
const UI13_CH=on=>`<div class="mo5-chips" role="tablist">${UI13_TABS.map(t=>`<span class="chip mo5-ch ui13-tab ${t===on?'onw':'onr'}" role="tab" aria-selected="${t===on}" tabindex="0">${t}</span>`).join('')}</div>`;
/* novembro de 2026: começa num domingo; aulas às terças e quintas */
const UI13_AULAS={3:'p',5:'p',10:'p',12:'p',17:'p',19:'f',24:'p',26:'p'};
const UI13_CAL=()=>{let h='';['D','S','T','Q','Q','S','S'].forEach(d=>h+=`<span class="ui13-cw">${d}</span>`);
 for(let d=1;d<=30;d++){const a=UI13_AULAS[d];h+=`<span class="ui13-cd ${a?'a '+a:''}" ${a?`aria-label="${d} de novembro, ${a==='p'?'presente':'faltou'}"`:''}>${a==='p'?i('check','s'):a==='f'?i('x','s'):''}<b>${d}</b></span>`}
 return `<div class="ui13-cal" role="group" aria-label="Novembro">${h}</div>`};
const UI13_NOTAS=[['Passe',9],['Domínio',8],['Chute',8],['Atitude',9.5]];
const UI13_N=v=>String(v).replace('.',',');
const UI13_FOTOS=[['criancas.webp','50% 30%','Pedro e a Ana no treino aberto'],['familia.jpg','30% 60%','As famílias na visita ao Beira-Rio'],['vestiario.jpg','50% 40%','A turma no vestiário do Beira-Rio'],['tunel.jpg','50% 50%','Saindo do túnel, como os profissionais'],['estadio.jpg','50% 50%','A turma na arquibancada'],['aerea_v.jpg','50% 50%','O Beira-Rio visto de cima']];
HF.F08=()=>{const s=UI13_S(),tab=UI13_TABS.includes(s.escTab)&&s.escTab!=='Aulas'?s.escTab:'Frequência',av=!!(s.lembretes&&s.lembretes['faltaAmanhã, terça · 18h']);
 let body='',bar='';
 if(tab==='Frequência'){
  body=`<div class="row sp ui13-mh"><h3 class="tw" style="font-size:18px">Novembro</h3><div class="row ui13-leg"><span><i class="p"></i>Veio</span><span><i class="f"></i>Faltou</span></div></div>
<div class="g3 mo5-st"><div class="mo5-sti">${i('check','s')}<b>7 de 8</b><span>aulas no mês</span></div><div class="mo5-sti">${UI13_I('event_available','s')}<b>8 de 8</b><span>em outubro</span></div><div class="mo5-sti">${UI13_I('event_busy','s')}<b>1 falta</b><span>avisada antes</span></div></div>
${UI13_CAL()}
<div class="ui13-r"><span class="oic sm ui13-f1">${i('x','s')}</span><div class="col grow"><b class="ln">Quinta, 19/11 · faltou</b><span class="pa">Tu avisou: consulta no dentista</span></div></div>`;
  bar=`<div class="col" style="flex:none;gap:1px"><span class="pa">Próxima aula</span><b class="ln" style="font-size:14px">Terça, 01/12 · 18h</b></div><div class="btn s2 ui13-falta ${av?'ui13-on':''}" role="button" tabindex="0" style="flex:1;margin-left:14px">${av?i('check'):UI13_I('event_busy')}<span>${av?'Falta avisada':'Avisar falta'}</span></div>`}
 else if(tab==='Avaliação'){
  body=`<div class="ui13-nt"><div class="col ui13-ntb"><b>8,5</b><span>de 10</span></div><div class="col grow" style="min-width:0;gap:2px"><b class="ln">Nota do prof. Leandro</b><span class="pa">Avaliação de 20/11 · a próxima sai em 18/12</span><div class="row ui13-ev"><span>Set 7,5</span><span>Out 8,0</span><span class="on">Nov 8,5</span></div></div></div>
${UI13_H('Por fundamento')}
<div class="col ui13-bars">${UI13_NOTAS.map(([t,v])=>`<div class="ui13-bl" role="img" aria-label="${t}: ${UI13_N(v)} de 10"><span class="ui13-bt">${t}</span><span class="ui13-bk"><i style="width:${v*10}%"></i></span><b>${UI13_N(v)}</b></div>`).join('')}</div>
<div class="ui13-qt"><span class="oic sm ui13-qa2">${i('whistle','s')}</span><p>“O Pedro tá evoluindo muito no passe curto. Próximo foco: chute com a perna esquerda.”<small>Prof. Leandro Brum · 20/11</small></p></div>`;
  bar=BTN('Falar com o prof. Leandro','chat','width:100%')}
 else{
  body=`<div class="row sp ui13-mh"><h3 class="tw" style="font-size:18px">Novembro</h3><span class="pa">12 fotos · visita ao Beira-Rio</span></div>
<div class="ui13-gal">${UI13_FOTOS.map(([f,o,a],k)=>`<span class="ui13-ph ${k===0?'big':''}" role="button" tabindex="0" data-src="img/${f}" data-alt="${a}">${IMG(f,`width:100%;height:100%;object-fit:cover;object-position:${o}`,a)}${k===5?'<b class="ui13-more">+6</b>':''}</span>`).join('')}</div>
<div class="hint" style="margin-top:12px">${i('lock','s')}<span>Só os pais da turma veem. Foto de criança nunca fica pública.</span></div>`;
  bar=BTN('Salvar as 12 fotos','down','width:100%')}
 return `<div class="scr">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Sub-9 · Santa Rosa</span>`)}
${AV('av_pedro.jpg',72,'position:absolute;left:20px;top:122px;border:4px solid #fff')}${TT('Escolinha','do Pedro','top:122px;left:106px')}${R.star('right:24px;top:150px',22)}
${UI13_CH(tab)}
${SHEET(292,`<div class="col ui13-f" style="padding:30px 22px 0;gap:12px">${body}</div>${UI13_BAR(bar)}`)}${HI(1)}</div>`};

/* ============ U11 · Consentimentos e veículos ============ */
const UI13_CONS=[['news','Notícias e avisos de jogo','Escalação, gol e venda de ingresso no teu celular',true],['tag','Ofertas da loja e de parceiros','Desconto da loja e de parceiros do clube',false],['pin','Minha localização no estádio','Só no Beira-Rio: portão, bar e banheiro mais perto',false]];
const UI13_KEY=t=>'E04|'+t;
const UI13_HIST0=[['12/08/2026','Ofertas da loja e de parceiros','Desligou · neste celular'],['03/03/2024','Cadastro','Notícias ligadas, ofertas e localização desligadas']];
const UI13_VEI=()=>{const s=UI13_S();if(Array.isArray(s.veiculos))return s.veiculos;if(s.novo)return [];
 return [{p:(s.form&&s.form['D04|Placa do teu perfil'])||'IHU-2B19',t:'Carro',m:'Prata',pr:1}]};
const UI13_PLACA=(p,sm)=>`<span class="ui13-pl ${sm?'sm':''}" aria-label="Placa ${UI13_E(p)}"><i>BRASIL</i><b>${UI13_E(p)}</b></span>`;
HF.U11=()=>{const s=UI13_S(),tog=s.tog||{},hist=(s.ui13Hist||[]).concat(s.novo?[['Hoje','Cadastro','O que tu escolheu ao criar a conta']]:UI13_HIST0),v=UI13_VEI();
 const nOn=UI13_CONS.filter(c=>tog[UI13_KEY(c[1])]??(s.novo?false:c[3])).length;
 return `<div class="scr">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>${nOn} de 3 ligados</span>`)}
${TT('Consentimentos','e veículos','top:122px')}
${SHEET(236,`<div class="col ui13-f" style="padding:30px 22px 0">
<div class="hint ui13-hint">${i('shield','s')}<span>Tu muda quando quiser. Vale na hora, no app inteiro.</span></div>
${UI13_H('O que tu autoriza')}
${UI13_CONS.map(([ic,t,d,def])=>{const on=tog[UI13_KEY(t)]??(s.novo?false:def);return `<div class="ui13-tg" role="switch" tabindex="0" aria-checked="${on}" data-k="${t}"><span class="oic sm">${i(ic,'s')}</span><div class="col grow" style="min-width:0"><b class="ln">${t}</b><span class="pa">${d}</span></div><span class="toggle ${on?'':'off'}"></span></div>`}).join('')}
<details class="ui13-hs"><summary><span class="oic sm">${i('history','s')}</span><b class="ln grow">Quando mudou</b><span class="pa">${hist.length} ${hist.length>1?'registros':'registro'}</span><span class="ui13-dv">${i('chev','s')}</span></summary>
<div class="col">${hist.map(([d,t,o])=>`<div class="ui13-hi"><span class="ui13-hd">${d}</span><div class="col grow" style="min-width:0"><b>${t}</b><span class="pa">${o}</span></div></div>`).join('')}</div></details>
<div class="row sp ui13-vh" id="ui13-vei">${UI13_H('Veículos')}<span class="pa">Pra reservar vaga</span></div>
${v.length?v.map((x,k)=>`<div class="ui13-v" data-k="${k}">${UI13_PLACA(x.p)}<div class="col grow" style="min-width:0"><b class="ln">${x.t}${x.m?' · '+UI13_E(x.m):''}</b><span class="pa">${x.pr?'Principal · já vem na reserva da vaga':'Toca pra usar como principal'}</span></div><span class="ui13-vx" role="button" tabindex="0" aria-label="Tirar a placa ${UI13_E(x.p)}">${i('trash','s')}</span></div>`).join('')
 :`<div class="col ac tc ui13-vz"><span class="empty" style="width:72px;height:72px">${i('car')}</span><b class="ln">Nenhum veículo ainda</b><span class="pa">Põe a placa e ela já vem pronta quando tu reservar vaga no Beira-Rio.</span></div>`}
</div>${UI13_BAR(BTN2(v.length?'Adicionar outro veículo':'Adicionar veículo','width:100%').replace('<span>',i('plus')+'<span>'))}`)}${HI(1)}</div>`};

/* links da prévia (no app vão pro LINKS de common.js; ver ui.links.json). O F01 e o U02 repetem os que já existiam. */
window.R13L({
 F07:[],
 F08:[],
 U11:[],
 F01:[['Adicionar pessoa','F02'],['Mariana · esposa','F07'],['Pedro · 9 anos','F07'],['Ana · 5 anos','F07'],['Carlos · 64 anos','F07']],
 U02:[['Meus dados','U09'],['Senha e biometria','U10'],['Consentimentos','U11'],['Veículos','U11']]
});

/* ============ comportamento na prévia (no app: ctl('F07'), ctl('F08'), ctl('U11') no flows3.js) ============ */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const {$$,toast,nav,save,sheet,confirmar,refresh,esc}=A;const st=()=>A.st;
 const fresh=x=>{if(!x)return x;const c=x.cloneNode(true);delete c.dataset.act;x.replaceWith(c);return c};
 const act=(x,fn)=>{if(!x)return;x.dataset.act='1';delete x.dataset.go;x.tabIndex=0;if(!x.getAttribute('role'))x.setAttribute('role','button');x.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();fn(x,e)})};

 /* conta nova: a F07 abre pra quem a pessoa cadastrou (F02); sem ninguém, volta pra F01 (que já tem o vazio). A F08 não abre (sem escolinha). */
 const g0=A.guarda;A.guarda=t=>{const s=A.st;if(t==='F07'&&s&&s.novo){return (s.familia||[]).length?'F07':'F01'}return g0?g0(t):t};

 /* F01: cada pessoa (menos o titular) abre a F07 no lugar da janelinha; o Pedro também (os limites, o acesso e a escolinha ficam na ficha dele) */
 A.ctl('F01',el=>{const s=st(),fora=s.ui13Fora||[];
  $$('.wr-p',el).forEach(r=>{const t=r.textContent;if(/titular/.test(t))return;
   const k=UI13_ORD.find(x=>t.includes(UI13_FIX[x].n+' · '))||(()=>{const f=(s.familia||[]).find(f=>t.includes(f.nome.split(' ')[0]+' · '));return f?'+'+f.nome:null})();if(!k)return;
   if(fora.includes(k)){r.remove();return}
   const c=fresh(r);c.dataset.go='F07';c.setAttribute('role','link');c.tabIndex=0;c.addEventListener('click',()=>{s.famSel=k;save()},true)});
  if(fora.length){const tg=$$('.tag',el).find(x=>/\d+ pess/.test(x.textContent));if(tg){const n=$$('.wr-p',el).length;tg.lastChild.textContent=n+(n>1?' pessoas':' pessoa')}}});

 /* F07 */
 A.ctl('F07',el=>{const s=st(),p=UI13_PES();if(!p)return;
  act(el.querySelector('.ui13-cpf'),()=>sheet({t:'CPF da Ana',s:'Pra ela ter acesso próprio quando fizer 7 anos',body:`<div class="fld ap-sfld"><div class="col grow"><small>CPF da Ana</small><input class="ap-in" inputmode="numeric" maxlength="14" placeholder="000.000.000-00" aria-label="CPF da Ana"></div></div><p class="ap-help">Fica só contigo, que é o responsável. Dá pra tirar depois.</p>`,
   open:r=>{const n=r.querySelector('input');n.addEventListener('input',()=>{const d=n.value.replace(/\D/g,'').slice(0,11);n.value=d.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})\.(\d{3})(\d)/,'$1.$2.$3').replace(/\.(\d{3})(\d{1,2})$/,'.$1-$2')})},
   acts:[{t:'Salvar o CPF',ic:'check',fn:(c,r)=>{const d=(r.querySelector('input').value||'').replace(/\D/g,'');if(d.length!==11){toast('O CPF tem 11 números.');return false}s.ui13CpfAna=d;save();c();toast('CPF da Ana salvo.');refresh()}}]}));
  act(el.querySelector('.ui13-tira'),x=>{const k=x.dataset.k,ele=UI13_ELE(p);
   confirmar(`Tirar ${UI13_ART(p)}${p.n} da família?`,`${p.n} sai da tua lista: não aparece mais em "Quem vai contigo" nem nos limites.${p.add?'':' O plano de sócio '+ele+' continua.'}`,'Tirar da família',()=>{
    if(k[0]==='+'){s.familia=(s.familia||[]).filter(f=>'+'+f.nome!==k)}else{s.ui13Fora=(s.ui13Fora||[]).concat(k)}
    s.famSel=null;save();toast(`${p.n} saiu da tua família.`);nav('back')},{no:'Agora não'})});
  const sh=el.querySelector('.scr>.row [data-ic=share]');if(sh)act(sh,()=>A.share(`${p.nome} na família colorada: ${UI13_CCL(p)[0]}.`));
 });

 /* F06: Frequência, Avaliação e Fotos abrem a F08 (a tela inteira), no lugar da janelinha */
 A.ctl('F06',el=>{$$('.mo5-chips .chip',el).forEach(c=>{const t=c.textContent.trim();if(t==='Aulas')return;const n=fresh(c);act(n,()=>{st().escTab=t;save();nav('F08')})})});

 /* F08: os chips trocam a vista ali mesmo; Aulas volta pra Escolinha */
 A.ctl('F08',el=>{const s=st();
  $$('.ui13-tab',el).forEach(c=>{const t=c.textContent.trim();act(c,()=>{if(c.classList.contains('onw'))return;if(t==='Aulas'){nav('back');return}s.escTab=t;save();refresh()})});
  const f=el.querySelector('.ui13-falta');if(f)act(f,()=>{const k='faltaAmanhã, terça · 18h';s.lembretes=s.lembretes||{};s.lembretes[k]=!s.lembretes[k];save();toast(s.lembretes[k]?'O prof. Leandro já sabe que o Pedro falta na terça.':'Aviso de falta cancelado.');refresh()});
  const prof=A.btnByText(el,'Falar com o prof. Leandro');if(prof)act(prof.closest('.btn')||prof,()=>sheet({t:'Mensagem pro prof. Leandro',s:'Sub-9 · Escolinha do Pedro',body:`<textarea class="ap-tx" rows="4" aria-label="Mensagem">Oi, prof. Leandro! Vi a avaliação do Pedro. O que dá pra treinar com ele em casa?</textarea>`,acts:[{t:'Mandar mensagem',ic:'send',fn:()=>toast('Mensagem mandada. O prof. responde pelo app.')}]}));
  $$('.ui13-ph',el).forEach(x=>act(x,()=>A.foto(x.dataset.src,x.dataset.alt)));
  const sv=A.btnByText(el,'Salvar as 12 fotos');if(sv)act(sv.closest('.btn')||sv,b=>A.busy(b,A.wait(700)).then(()=>toast('12 fotos salvas no teu celular.')));
 });

 /* U02: Veículos e Consentimentos abrem a U11 (Veículos já rola até as placas) */
 A.ctl('U02',el=>{$$('.lr',el).forEach(r=>{const t=r.textContent;if(!/Veículos|Consentimentos/.test(t))return;const n=fresh(r);n.dataset.go='U11';n.setAttribute('role','link');n.tabIndex=0;n.addEventListener('click',()=>{st().ui13Foco=/Veículos/.test(t)?'vei':'';save()},true)})});

 /* U11: interruptores com o mesmo dado do cadastro (E04) e da U02; cada mudança entra no "Quando mudou" */
 A.ctl('U11',el=>{const s=st();s.tog=s.tog||{};
  const hoje=()=>{const d=new Date();return 'Hoje, '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
  $$('.ui13-tg',el).forEach(g=>act(g,()=>{const t=g.dataset.k,k=UI13_KEY(t),tg=g.querySelector('.toggle'),on=tg.classList.contains('off');tg.classList.toggle('off',!on);g.setAttribute('aria-checked',on);s.tog[k]=on;
   s.ui13Hist=[[hoje(),t,(on?'Ligou':'Desligou')+' · neste celular']].concat(s.ui13Hist||[]).slice(0,8);save();toast(on?'Ligado. Vale a partir de agora.':'Desligado. A gente para de usar na hora.');setTimeout(refresh,240)}));
  const vs=UI13_VEI().slice();
  $$('.ui13-v',el).forEach(r=>{const k=+r.dataset.k,x=vs[k];
   act(r,()=>{if(x.pr)return;vs.forEach(v=>v.pr=0);x.pr=1;s.veiculos=vs;s.form['D04|Placa do teu perfil']=x.p;save();toast(x.p+' agora é a principal.');refresh()});
   act(r.querySelector('.ui13-vx'),()=>confirmar('Tirar a placa '+x.p+'?','Ela sai da reserva de vaga. As vagas que tu já pagou continuam valendo.','Tirar a placa',()=>{vs.splice(k,1);if(x.pr&&vs[0])vs[0].pr=1;s.veiculos=vs;if(vs[0])s.form['D04|Placa do teu perfil']=vs.find(v=>v.pr).p;else delete s.form['D04|Placa do teu perfil'];save();toast('Placa tirada.');refresh()},{no:'Agora não'}))});
  const add=A.btnByText(el,vs.length?'Adicionar outro veículo':'Adicionar veículo');
  if(add)act(add.closest('.btn')||add,()=>{let tipo='Carro';sheet({t:'Adicionar veículo',s:'A placa vai pronta na reserva da vaga',
   body:`<div class="col ui13-sht"><div class="row ui13-tp" role="radiogroup" aria-label="Tipo">${['Carro','Moto'].map((t,j)=>`<span class="chip ui13-tpb ${j?'':'on'}" role="radio" tabindex="0" aria-checked="${!j}">${i(j?'moto':'car','s')}${t}</span>`).join('')}</div><div class="fld ap-sfld"><div class="col grow"><small>Placa</small><input class="ap-in" maxlength="8" autocapitalize="characters" spellcheck="false" placeholder="ABC-1D23" aria-label="Placa"></div></div></div>`,
   open:r=>{const n=r.querySelector('input');n.addEventListener('input',()=>{const c=n.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,7);n.value=c.length>3?c.slice(0,3)+'-'+c.slice(3):c});
    $$('.ui13-tpb',r).forEach(b=>b.onclick=()=>{$$('.ui13-tpb',r).forEach(o=>{o.classList.toggle('on',o===b);o.setAttribute('aria-checked',o===b)});tipo=b.textContent.trim()})},
   acts:[{t:'Salvar a placa',ic:'check',fn:(c,r)=>{const p=r.querySelector('input').value.trim();if(!/^[A-Z]{3}-\d[A-Z0-9]\d{2}$/.test(p)){toast('Confere a placa. Exemplo: ABC-1D23');return false}
    if(vs.some(v=>v.p===p)){toast('Essa placa já tá aqui.');return false}vs.push({p,t:tipo,m:'',pr:vs.length?0:1});s.veiculos=vs;if(vs.length===1)s.form['D04|Placa do teu perfil']=p;save();c();toast('Placa '+p+' salva.');refresh()}}]})});
  if(s.ui13Foco==='vei'){s.ui13Foco='';save();const v=el.querySelector('#ui13-vei');if(v)setTimeout(()=>{if(document.contains(v))v.scrollIntoView({block:'center',behavior:A.calm()?'auto':'smooth'})},380)}
 });
})();

window.R13L({"F01": [["Adicionar pessoa", "F02"], ["Mariana · esposa", "F07"], ["Pedro · 9 anos", "F07"], ["Ana · 5 anos", "F07"], ["Carlos · 64 anos", "F07"]], "F07": [["@[data-ic=back]", "back"]], "F08": [["@[data-ic=back]", "back"]], "U11": [["@[data-ic=back]", "back"]], "U02": [["Meus dados", "U09"], ["Senha e biometria", "U10"], ["Consentimentos", "U11"], ["Veículos", "U11"]]});
})();

/* ---------- wr ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* ===== UX Writer · Rodada 13 · Onda 5 · prefixo WR13_ / .wr13- =====
   A06 Chat do plantão (principal: A = conversa direto com uma pessoa; B = assunto primeiro, com a resposta que mais resolve na hora)
   A07 Meus chamados · P13 Quiz do Inter · P16 Palpite do bolão
   Estados da prévia por ?v= : A06 novo | fechado · A06b ing · A07 novo · P13 certo | erro | fim · P16 ok
   Conta nova (AP.st.novo): A06 abre com a conversa em branco (o protocolo sai na 1ª mensagem); A07 abre no estado vazio;
   P13 e P16 abrem igual (não dependem de dado: nada respondido, nenhum palpite guardado). Nenhuma das 4 cobra: não passa pelo pagamento. */

const WR13_V=()=>{try{return new URLSearchParams(location.search).get('v')||''}catch(e){return ''}};
const WR13_A=()=>window.AP||{};
const WR13_S=()=>{const A=WR13_A();return (A.D?A.D():A.st)||{}};
const WR13_NV=()=>!!(WR13_A().st&&WR13_A().st.novo);
const WR13_E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const WR13_HH=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const WR13_NUM=n=>Number(n||0).toLocaleString('pt-BR');

/* ======================= A06 · Chat do plantão ======================= */
const WR13_AG=(o={})=>`<div class="wr13-ag" style="top:${o.top||216}px"><span class="wr13-av" aria-hidden="true">${o.ini||'RS'}<i></i></span><div class="col" style="min-width:0"><b>${o.t||'Rita · plantão do Beira-Rio'}</b><span>${o.s||'Responde em até 5 min'}</span></div></div>`;
const WR13_OPEN=(t='Aberto até 21h30')=>TAG(t,'wh wr13-open');
/* conversa de exemplo do Edu (hoje, no portão 7) */
const WR13_PL_EX=()=>({p:'CHA-48230',msgs:[
 {w:'in',t:'Oi, Edu! Aqui é a Rita, do plantão do Beira-Rio. No que eu posso te ajudar?',h:'19:31',n:'Rita'},
 {w:'out',t:'O ingresso do Pedro não passa no portão 7. O meu e o do meu pai passaram.',h:'19:32'},
 {w:'in',t:'Achei: a transferência pro Pedro ficou pela metade. Já liberei. Abre o QR dele de novo e tenta no leitor da direita.',h:'19:34',n:'Rita'},
 {w:'tk',h:'19:34'},
 {w:'out',t:'Passou! Valeu, Rita.',h:'19:36'}]});
const WR13_PL=()=>{const s=WR13_S(),v=WR13_V();
 if(v==='novo')return {p:'',msgs:[],novo:1};
 if(v==='ex'||v==='')if(!s.plantao13)s.plantao13=WR13_NV()?{p:'',msgs:[]}:WR13_PL_EX();
 return s.plantao13||WR13_PL_EX()};
const WR13_TOPICS=['Ingresso não abre','Fila no portão','Pedido do bar','Perdi uma coisa','Estacionamento'];
const WR13_MSG=m=>{
 if(m.w==='tk')return `<div class="wr13-tk" data-go="J08" role="link" tabindex="0" aria-label="Abrir o QR do ingresso do Pedro"><span class="oic sm">${i('ticket','s')}</span><div class="col grow" style="min-width:0"><b class="ln">Ingresso do Pedro</b><span class="pa">Inter x Minuano · Inf. Norte · A-15</span></div><span class="wr13-tkb">${i('qr','s')}Abrir QR</span></div>`;
 if(m.w==='foto')return `<div class="wr13-b out wr13-ft"><span class="wr13-fti">${i('img','s')}</span><span>Foto enviada</span><small>${m.h}${m.lida?' · lida':''}</small></div>`;
 return `<div class="wr13-b ${m.w}">${WR13_E(m.t)}<small>${m.w==='in'?(m.n||'Rita')+' · ':''}${m.h}${m.w==='out'&&m.lida!==false?' · lida':''}</small></div>`};
const WR13_WELCOME=`<div class="wr13-b in">Oi! Aqui é o plantão do Beira-Rio. Conta o que tá acontecendo que a gente resolve contigo.<small>Plantão · agora</small></div>
<div class="wr13-tps" role="group" aria-label="Assuntos mais comuns"><span class="wr13-tpl">Ou toca num assunto</span>${WR13_TOPICS.map(t=>`<span class="wr13-tp" role="button" tabindex="0">${t}</span>`).join('')}</div>`;
const WR13_CMP=(ph='Escreve tua mensagem')=>`<div class="wr13-cmp"><span class="wr13-cam" role="button" tabindex="0" aria-label="Mandar foto">${i('cam','s')}</span><div class="wr13-in"><span>${ph}</span></div><span class="wr13-snd" role="button" tabindex="0" aria-label="Enviar mensagem">${i('send','s')}</span></div>`;
const WR13_LOG=pl=>{const ms=pl.msgs||[];
 const day=`<div class="wr13-day">Hoje · Inter x Minuano${pl.p?' · protocolo '+pl.p:''}</div>`;
 return `<div class="col wr13-log" role="log" aria-label="Conversa com o plantão" aria-live="polite">${day}${ms.length?ms.map(WR13_MSG).join(''):WR13_WELCOME}</div>`};

/* A06 · A: conversa direto com uma pessoa */
const WR13_A06_CHAT=(cls='wr13-a06')=>{const pl=WR13_PL();
 return `<div class="scr ${cls}">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),WR13_OPEN())}
${TT('Plantão','de jogo','top:122px')}
${WR13_AG({s:'Responde em até 5 min'+(pl.p?' · '+pl.p:'')})}
${SHEET(282,`<div class="wr13-lw">${WR13_LOG(pl)}</div>${WR13_CMP()}`)}${HI(1)}</div>`};
/* fora do horário */
const WR13_A06_OFF=()=>`<div class="scr wr13-a06 wr13-off">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),TAG('Fechado agora','wh'))}
${TT('Plantão','de jogo','top:122px')}
${WR13_AG({ini:i('headset','s'),t:'Volta no próximo jogo em casa',s:'Abre 3 h antes e fecha 1 h depois do apito'})}
${SHEET(282,`<div class="col ac tc" style="padding:40px 28px 0;gap:12px"><span class="empty">${i('headset')}</span><h3 class="tw" style="font-size:22px">O plantão tá fechado agora</h3>
<p class="pa" style="font-size:13.5px;max-width:300px">Ele só atende em dia de jogo no Beira-Rio. Fora disso, abre um chamado: a resposta vem em até 2 dias úteis, aqui e no teu e&#8209;mail.</p>
${BTN('Abrir um chamado','doc','width:100%;margin-top:8px')}<span class="lnk wr13-lk" role="link" tabindex="0" data-go="A07">Ver meus chamados</span></div>`)}${HI(1)}</div>`;
/* Rodada 13 · d4: o Mestre escolheu a B (assunto primeiro). A conversa com uma pessoa (o desenho da A) virou o passo 'chat' da B. */

/* A06 · B: assunto primeiro → o que mais resolve na hora → falar com uma pessoa */
const WR13_TEMAS=[['ing','ticket','Ingresso e portão','QR, catraca, transferência'],['bar','food','Bar e pedidos','Senha, troco, demora'],['car','car','Estacionamento','Vaga, entrada, saída'],['per','help','Perdi uma coisa','Achados e perdidos'],['ace','accessible','Acessibilidade','Lugar, rampa, acompanhante'],['out','chat','Outra coisa','Escreve pra gente']];
const WR13_AUTO={
 ing:{t:'Ingresso e portão',d:['Abre o QR pela tua carteira: funciona sem internet.','Ingresso que tu passou pra alguém só abre depois que a pessoa aceita no Inter+ dela.','Tela com pouco brilho atrapalha o leitor: aumenta o brilho e tenta de novo.'],go:['J08','Abrir QR']},
 bar:{t:'Bar e pedidos',d:['A senha aparece em Meus pedidos e chega no aviso quando fica pronto.','Pedido com entrega na cadeira demora até 15 min no intervalo.','Pagou e não saiu? O valor volta pro teu saldo em até 1 h.'],go:['L05','Ver meus pedidos']},
 car:{t:'Estacionamento',d:['A vaga abre com a placa: não precisa de papel.','Chegou e a cancela não abriu? Fala com o fiscal de colete vermelho.','A saída fica liberada até 2 h depois do jogo.'],go:['D05','Ver minha vaga']},
 per:{t:'Perdi uma coisa',d:['Os achados ficam no posto do Portão 5 até 1 h depois do apito.','Depois disso, vão pra secretaria do clube, de segunda a sexta.','Documento achado é avisado pelo e-mail da conta.'],go:null},
 ace:{t:'Acessibilidade',d:['Lugar pra cadeira de rodas e acompanhante fica no Inferior Norte, fileira D.','Tem cadeira de rodas emprestada no Portão 7.','O elevador do Portão 3 vai até o Superior.'],go:null}};
const WR13_B_TEMA=()=>`<div class="scr wr13-b06">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),WR13_OPEN())}
${TT('Plantão','de jogo','top:122px')}
<div class="wr13-ag wr13-wt" style="top:216px"><span class="wr13-av" aria-hidden="true">${i('clock','s')}</span><div class="col"><b>Espera agora: uns 3 min</b><span>4 pessoas no plantão</span></div></div>
${SHEET(282,`<div class="col" style="padding:30px 20px 0;gap:12px">
<div class="col" style="gap:2px"><h3 class="tw" style="font-size:20px">Sobre o que é?</h3><span class="pa">A gente já te mostra o que mais resolve. Se não der, uma pessoa entra na conversa.</span></div>
<div class="wr13-tg" role="list">${WR13_TEMAS.map(([k,ic,t,s])=>`<div class="wr13-tm" data-k="${k}" role="button" tabindex="0"><span class="wr13-tmi">${i(ic,'s')}</span><b>${t}</b><span>${s}</span></div>`).join('')}</div>
<div class="wr13-sos" data-go="G01" role="link" tabindex="0"><span class="wr13-tmi">${i('shield','s')}</span><div class="col grow"><b>Briga, assédio ou alguém passando mal?</b><span>Colorada Segura · a equipe vai até ti</span></div><span class="chv">${i('chev','s')}</span></div>
</div>`)}${HI(1)}</div>`;
const WR13_B_AUTO=(k='ing')=>{const a=WR13_AUTO[k]||WR13_AUTO.ing;return `<div class="scr wr13-b06 wr13-auto">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),WR13_OPEN())}
${TT('Plantão','de jogo','top:122px')}
<div class="wr13-ag wr13-wt" style="top:216px"><span class="wr13-av" aria-hidden="true">${i('clock','s')}</span><div class="col"><b>Espera agora: uns 3 min</b><span>4 pessoas no plantão</span></div></div>
${SHEET(282,`<div class="col" style="padding:28px 20px 0;gap:10px">
<div class="row sp" style="gap:10px"><span class="wr13-crumb">${i('ticket','s')}${a.t}</span><span class="lnk wr13-lk wr13-tr" role="button" tabindex="0">Trocar assunto</span></div>
<div class="wr13-b in wr13-bot"><b>O que mais resolve agora</b>
<ol class="wr13-dicas">${a.d.map(t=>`<li>${t}</li>`).join('')}</ol>
${a.go?`<span class="wr13-tkb wr13-go" data-go="${a.go[0]}" role="link" tabindex="0">${i(a.go[0]==='J08'?'qr':'arrow','s')}${a.go[1]}</span>`:''}<small>Resposta automática do Inter+</small></div>
<b class="ln wr13-q" style="margin-top:4px">Isso resolveu?</b>
<div class="col" style="gap:10px">${BTN('Falar com uma pessoa · uns 3 min','headset','width:100%')}${BTN2('Resolveu, valeu','width:100%')}</div>
</div>`)}${HI(1)}</div>`};
HF.A06=()=>{const v=WR13_V(),s=WR13_S(),b=s.wr13b||{};
 if(v==='fechado')return WR13_A06_OFF();
 if(v==='ing')return WR13_B_AUTO('ing');
 if(b.step==='auto')return WR13_B_AUTO(b.k);
 if(b.step==='chat')return WR13_A06_CHAT('wr13-a06 wr13-b06c');
 return WR13_B_TEMA()};

/* ======================= A07 · Meus chamados ======================= */
const WR13_CH_EX=[
 {g:'tu',k:'ouv',p:'OUV-2026-0153',c:'Ouvidoria',t:'Fila no portão 7',st:'Respondida · avalia até 08/12',v:'ok',go:'A05',act:'Avaliar'},
 {g:'and',k:'ch',p:'CH-48211',c:'Chamado',t:'Reembolso do estacionamento',st:'Em análise · resposta até sex, 04/12',v:'wt',go:'A05'},
 {g:'res',k:'cha',p:'CHA-48230',c:'Plantão de jogo',t:'Ingresso do Pedro no portão 7',st:'Resolvido hoje, 19h36',v:'fim',go:'A06'},
 {g:'res',k:'ch',p:'CH-47102',c:'Chamado',t:'Troca do tamanho da camisa',st:'Resolvido em 12/11',v:'fim',go:'A05'}];
const WR13_CH_IC={ouv:'ear',ch:'doc',cha:'headset'};
const WR13_CHROW=r=>`<div class="wr13-ck" data-g="${r.g}" data-go="${r.go}" role="link" tabindex="0"><span class="oic sm">${i(WR13_CH_IC[r.k]||'doc','s')}</span><div class="col grow" style="min-width:0"><span class="ux6-cd">${r.p} · ${r.c}</span><b class="ln">${WR13_E(r.t)}</b><span class="ux6-st ${r.v==='fim'?'wt':r.v}"><i></i>${WR13_E(r.st)}</span></div>${r.act?`<span class="wr13-act">${r.act}</span>`:`<span class="chv">${i('chev','s')}</span>`}</div>`;
const WR13_CHS=()=>{const s=WR13_S(),nv=WR13_NV()||WR13_V()==='novo';const out=nv?[]:WR13_CH_EX.slice();
 (WR13_V()==='novo'?[]:(s.chamados||[])).forEach(c=>{if(!c||!c.p||out.some(o=>o.p===c.p))return;const k=/^OUV/.test(c.p)?'ouv':/^CHA/.test(c.p)?'cha':'ch';
  out.unshift({g:'and',k,p:c.p,c:k==='ouv'?'Ouvidoria':k==='cha'?'Plantão de jogo':'Chamado',t:k==='ouv'?(c.t||'Manifestação'):(c.t||'Chamado').replace(/^Plantão · /,''),st:c.s||'Aberto · hoje',v:'wt',go:k==='cha'?'A06':'A05'})});
 return out};
const WR13_GRP={tu:'Esperando tua resposta',and:'Em andamento',res:'Resolvidos'};
HF.A07=()=>{const rs=WR13_CHS();const nab=rs.filter(r=>r.g!=='res').length;
 const body=rs.length?`<div class="col" style="padding:26px 22px 0;gap:4px">${['tu','and','res'].map(g=>{const x=rs.filter(r=>r.g===g);return x.length?`<div class="wr13-grp" data-g="${g}"><div class="ux6-hd"><h3 class="tw">${WR13_GRP[g]}</h3><span class="pa">${x.length}</span></div><div class="col">${x.map(WR13_CHROW).join('')}</div></div>`:''}).join('')}
<div class="hint wr13-hint">${i('info','s')}<span>Ouvidoria responde em até 10 dias úteis; chamado, em até 2. O prazo aparece em cada linha.</span></div></div>`
 :`<div class="col ac tc nv-vz" style="padding:40px 28px 0;gap:12px"><span class="empty">${i('chat')}</span><h3 class="tw" style="font-size:22px">Nenhum chamado por aqui</h3><p class="pa" style="font-size:13.5px;max-width:290px">Quando tu falar com o plantão, abrir um chamado ou escrever pra Ouvidoria, o protocolo e o prazo ficam aqui.</p>${BTN('Ver jeitos de falar','headset','width:100%;margin-top:8px')}</div>`;
 return `<div class="scr wr13-a07">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),rs.length?TAG(nab+(nab===1?' em aberto':' em aberto'),'wh'):'')}
${TT('Meus','chamados','top:122px')}
${rs.length?CATR(['Todos','Em aberto','Resolvidos'],'Todos','top:224px'):''}
${SHEET(rs.length?284:236,body)}${HI(1)}</div>`};

/* ======================= P13 · Quiz do Inter ======================= */
/* perguntas e respostas: revisar com o clube [a confirmar com o clube]. Sem nome de jogador e sem time de verdade. */
const WR13_QZ=[
 {q:'Em que ano o Inter foi fundado?',o:['1909','1919','1903'],c:0,x:'Em 4 de abril de 1909, em Porto Alegre, pelos irmãos Poppe.'},
 {q:'Qual é o apelido do Beira-Rio?',o:['Gigante da Beira-Rio','Templo Sul','Casa Vermelha'],c:0,x:'O estádio foi inaugurado em 1969 e ganhou o apelido pelo tamanho.'},
 {q:'Quantas Libertadores o Inter já ganhou?',o:['Uma','Duas','Três'],c:1,x:'Duas: em 2006 e em 2010.'},
 {q:'Em que ano o Inter foi campeão do mundo?',o:['2010','1979','2006'],c:2,x:'Em dezembro de 2006, no Japão.'},
 {q:'Qual é o mascote do Inter?',o:['Leão','Saci','Galo'],c:1,x:'O Saci, de gorro vermelho, é o mascote colorado.'}];
const WR13_PTQ=8;  /* 8 pontos por acerto, até 40 (o mesmo +40 da missão "Mestre da história") */
const WR13_QS=()=>{const s=WR13_S(),v=WR13_V();
 if(v==='certo')return {k:1,a:[0,0],done:0};
 if(v==='erro')return {k:1,a:[0,2],done:0};
 if(v==='fim')return {k:5,a:[0,0,1,0,0],done:1};
 if(!s.quiz13||(s.missoes&&s.missoes.quiz&&!s.quiz13.done))s.quiz13={k:0,a:[],done:0};
 return s.quiz13};
const WR13_QPROG=(k,a)=>`<div class="wr13-qp" role="img" aria-label="Pergunta ${Math.min(k+1,5)} de 5">${WR13_QZ.map((q,j)=>{const r=a[j];const c=r===undefined?(j===k?'cur':''):(r===q.c?'ok':'no');return `<i class="${c}"></i>`}).join('')}</div>`;
const WR13_P13_Q=st=>{const k=st.k,Q=WR13_QZ[k],r=st.a[k],ans=r!==undefined,ok=ans&&r===Q.c,last=k===4;
 return `<div class="scr wr13-p13">${BLOBS(0)}${SB()}
${TOPROW(RB('x'),TAG('Vale até 40 pts','wh'))}
${TT('Quiz','do Inter','top:122px')}
${SHEET(232,`<div class="col" style="padding:30px 22px 0;gap:14px">
${WR13_QPROG(k,st.a)}
<div class="row sp"><span class="ux6-lbl">Pergunta ${k+1} de 5</span><span class="pa">+${WR13_PTQ} por acerto</span></div>
<h3 class="tw wr13-qq">${Q.q}</h3>
<div class="col wr13-qo" role="radiogroup" aria-label="${Q.q}">${Q.o.map((o,j)=>{const c=!ans?'':j===Q.c?'ok':j===r?'no':'';return `<div class="wr13-op ${c}" data-j="${j}" role="radio" aria-checked="${ans&&j===r}" tabindex="0"><span class="wr13-ol">${c==='ok'?i('check','s'):c==='no'?i('x','s'):'ABC'[j]}</span><b>${o}</b>${c==='ok'&&j===r?'<em>+'+WR13_PTQ+' pts</em>':''}</div>`}).join('')}</div>
${ans?`<div class="wr13-qx ${ok?'ok':'no'}" role="status"><b>${ok?'Isso! Mandou bem.':'Quase! Era '+Q.o[Q.c]+'.'}</b><span>${Q.x}</span></div>`
:`<p class="pa tc wr13-tip">Toca na resposta: vale a primeira escolha.</p>`}
</div>${ans?`<div class="ds-bar wr13-bar">${BTN(last?'Ver meu resultado':'Próxima pergunta','arrow','width:100%')}</div>`:''}`)}${HI(1)}</div>`};
const WR13_P13_FIM=st=>{const s=WR13_S();const ac=st.a.filter((r,j)=>r===WR13_QZ[j].c).length,p=st.semPts?0:ac*WR13_PTQ;
 const tt=ac===5?['Mestre da','história!']:ac>=3?['Mandou','bem!']:ac>0?['Valeu a','tentativa!']:['Não foi','dessa vez'];
 const pts=WR13_V()==='fim'?(s.pts||1250)+p:(s.pts||0);
 return `<div class="scr wr13-p13 ${p?'wr13-ok':''}">${BLOBS(0)}${SB()}
${TOPROW(RB('x'),'')}
${TT(tt[0],tt[1],'top:122px')}${p?`<span class="wr13-okc">${OKC(80)}</span>`:''}
${SHEET(250,`<div class="col" style="padding:30px 22px 0;gap:14px">
<div class="row sp"><h3 class="tw" style="font-size:20px">${ac} de 5 acertos</h3>${p?`<span class="ux5-pts ok wr13-pt">+${p} pontos</span>`:''}</div>
<div class="wr13-res" role="list">${WR13_QZ.map((q,j)=>{const ok=st.a[j]===q.c;return `<div class="wr13-rr" role="listitem"><span class="wr13-ol ${ok?'ok':'no'}">${i(ok?'check':'x','s')}</span><div class="col grow" style="min-width:0"><b class="ln">${q.q}</b><span class="pa">${q.o[q.c]}</span></div></div>`}).join('')}</div>
<div class="hint wr13-hint">${i('star','s')}<span>${p?'Os pontos já tão na tua conta. ':''}Quiz novo toda segunda. É grátis e vale só pontos, nunca dinheiro.</span></div>
</div><div class="ds-bar wr13-bar">${BTN('Ver meus '+WR13_NUM(pts)+' pontos','star','width:100%')}</div>`)}${HI(1)}</div>`};
HF.P13=()=>{const st=WR13_QS();return st.done?WR13_P13_FIM(st):WR13_P13_Q(st)};

/* ======================= P16 · Palpite do bolão ======================= */
const WR13_CRAQ=[['TL',9,'Tiago'],['DR',10,'Davi'],['CB',5,'Caio'],['LV',4,'Léo'],['JF',7,'Juca']];
const WR13_STP=(n,nome)=>`<div class="mo6-stp" role="group" aria-label="Gols do ${nome}: ${n}"><span role="button" tabindex="0" aria-label="Tirar um gol do ${nome}">${i('minus','s')}</span><b>${n}</b><span role="button" tabindex="0" aria-label="Pôr mais um gol pro ${nome}">${i('plus','s')}</span></div>`;
const WR13_BP=()=>{const s=WR13_S(),v=WR13_V();if(v==='ok')return {m:0,i:2,cq:'Davi',ok:1,cm:0,ci:2,ccq:'Davi'};
 if(!s.bol16){const b=s.bolao;s.bol16=b?{m:b.m,i:b.i,cq:b.craque||null,ok:1,cm:b.m,ci:b.i,ccq:b.craque||null}:{m:1,i:2,cq:null,ok:0}}
 return s.bol16};
HF.P16=()=>{const b=WR13_BP(),t=b.m+' x '+b.i,mudou=b.ok&&(b.m!==b.cm||b.i!==b.ci||b.cq!==b.ccq);
 const lbl=!b.ok?'Confirmar palpite '+t:mudou?'Mudar palpite pra '+t:'Palpite guardado · '+t;
 return `<div class="scr wr13-p16">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),b.ok&&!mudou?TAG('Palpite guardado','wh wr13-open'):TAG('Grátis','wh'))}
${TT('Palpite da','rodada 38','top:122px')}
<div class="mo6-pal" style="top:224px">
<span class="pa tc" style="font-weight:600">Dom · 06/12 · 16h · fora de casa · fecha sáb, 23h</span>
<div class="mo6-pg"><div class="mo6-pt">${MIN(44)}<b>Minuano</b>${WR13_STP(b.m,'Minuano')}</div><span class="mo6-x">x</span><div class="mo6-pt">${CREST(44)}<b>Inter</b>${WR13_STP(b.i,'Inter')}</div></div></div>
${SHEET(440,`<div class="col" style="padding:28px 22px 0;gap:10px">
<div class="row sp"><h3 class="tw" style="font-size:18px">Ou escolhe rápido</h3><span class="pa">Minuano x Inter</span></div>
<div class="row wr13-qk" style="gap:8px">${['0 x 1','0 x 2','1 x 1','1 x 2'].map(x=>`<span class="chip mo6-qk ${x===t?'on':''}">${x}</span>`).join('')}</div>
<div class="row sp" style="margin-top:8px"><h3 class="tw" style="font-size:18px">Craque da rodada</h3><span class="pa">opcional · +5</span></div>
<div class="mo6-pps wr13-cqs" role="radiogroup" aria-label="Craque da rodada">${WR13_CRAQ.map(([a,n,nm])=>`<div class="mo6-pc wr13-cq ${b.cq===nm?'on':''}" role="radio" aria-checked="${b.cq===nm}" tabindex="0" data-n="${nm}"><span class="mo6-pp" aria-hidden="true">${a}<small>${n}</small></span><b>${nm}</b></div>`).join('')}</div>
<div class="hint wr13-hint">${i('trophy','s')}<span>Placar certo vale 30 pts; só quem vence, 10; o craque, 5. Grátis: vale pontos e lugar no ranking, nunca dinheiro.</span></div>
</div><div class="ds-bar wr13-bar"><div class="btn ${b.ok&&!mudou?'s2':''}" style="width:100%" aria-disabled="${b.ok&&!mudou}">${i('check')}<span>${lbl}</span></div></div>`)}${HI(1)}</div>`};

/* ======================= links da prévia (no app: LINKS de common.js; ver wr.links.json) ======================= */
window.R13L({
 A06:[['Abrir um chamado','A03'],['Ver meus chamados','A07'],['Falar com uma pessoa · uns 3 min','A06']],
 A07:[['Ver jeitos de falar','A03']],
 P13:[['Voltar pras missões','P02']],
 P16:[],
 A03:[['Ouvidoria','A04'],['Chamado','A04'],['@.ux6-ch[data-k=ou]','A04'],['@.ux6-ch[data-k=ch]','A04'],['@.ux6-ck[data-k=ouv]','A05'],['Fila no portão 7','A05'],['Falar com o plantão','A06'],['Ver todos','A07'],['@.ux6-ck[data-k=ch]','A05']],
 P08:[['Palpitar','P16'],['@.ux5-game','P16']],
 P02:[['@.ux5-ms[data-k=jogo]','J01'],['@.ux5-ms[data-k=bolao]','P08'],['1.300 pts','P01'],['Responder o quiz','P13'],['@.ux5-quiz','P13']]});

/* ======================= comportamento (no app: ctl em flows4.js) ======================= */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const $$=(s,r)=>[...r.querySelectorAll(s)];
 const tap=(x,fn)=>{if(!x)return;x.dataset.act='1';delete x.dataset.go;x.tabIndex=0;x.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();fn(x,e)});x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();fn(x,e)}})};
 /* tira o comportamento antigo (janelinha) e manda pra tela nova */
 const reroute=(x,go)=>{if(!x)return null;const n=x.cloneNode(true);delete n.dataset.act;n.querySelectorAll('[data-act]').forEach(k=>delete k.dataset.act);n.dataset.go=go;n.setAttribute('role','link');n.tabIndex=0;x.replaceWith(n);return n};
 const save=()=>A.save();
 const fimDaConversa=el=>{const go=()=>{const sh=el.querySelector('.wr13-lw')||el.querySelector('.sheet>.scrl');if(sh)sh.scrollTop=sh.scrollHeight;const vp=document.querySelector('#vp');if(vp&&vp.classList.contains('mo11-rola'))vp.scrollTop=vp.scrollHeight};requestAnimationFrame(()=>requestAnimationFrame(go))};

 /* ---------- entradas ---------- */
 A.ctl('A03',el=>{
  const pl=el.querySelector('.ux6-pl');if(pl){const n=reroute(pl,'A06');if(n)$$('.btn',n).forEach(b=>{b.dataset.go='A06';b.setAttribute('role','link')})}
  const vt=$$('.lnk',el).find(x=>x.textContent.trim()==='Ver todos');reroute(vt,'A07');
 });
 A.ctl('P08',el=>{const b=$$('.btn',el).find(x=>/Palpitar|Teu palpite/.test(x.textContent));if(b){const n=reroute(b,'P16');if(n&&A.st.bol16&&A.st.bol16.ok){const p=A.st.bol16;n.querySelector('span:last-of-type').textContent='Teu palpite: Minuano '+p.cm+' x '+p.ci+' Inter'}}});
 A.ctl('P02',el=>{const q=$$('.btn',el).find(x=>/quiz/i.test(x.textContent));const qz=el.querySelector('.ux5-quiz');
  const feito=A.st.missoes&&A.st.missoes.quiz;if(q){const n=reroute(q,'P13');if(n&&feito)n.querySelector('span:last-of-type').textContent='Ver resultado do quiz'}reroute(qz,'P13')});

 /* ---------- A06 · conversa ---------- */
 const RESP=t=>/fila/i.test(t)?'Em qual portão? Já aviso a equipe de lá.':/ingresso|qr|catraca|leitor/i.test(t)?'Vou olhar teu ingresso agora. Me diz o portão e o setor?':/bar|pedido|senha|lanche/i.test(t)?'Me passa a senha do pedido que eu falo com o bar.':/perdi|perdido|esqueci|achado/i.test(t)?'Os achados ficam no posto do Portão 5 até 1 h depois do apito. Me conta o que tu perdeu?':/estacion|vaga|carro|cancela/i.test(t)?'Me diz a placa que eu vejo tua vaga.':'Recebido! Já tô vendo isso pra ti.';
 const chat=(el)=>{const scr=el.querySelector('.wr13-a06');if(!scr||scr.classList.contains('wr13-off'))return;
  const s=A.D?A.D():A.st;const v=WR13_V();if(v==='novo'&&!s.plantao13)s.plantao13={p:'',msgs:[]};const pl=s.plantao13||(s.plantao13=WR13_PL_EX());
  const log=scr.querySelector('.wr13-log');
  const box=scr.querySelector('.wr13-in');const inp=document.createElement('input');inp.className='ap-in';inp.placeholder='Escreve tua mensagem';inp.setAttribute('aria-label','Mensagem pro plantão');inp.enterKeyHint='send';inp.maxLength=500;
  box.replaceChildren(inp);box.addEventListener('click',()=>inp.focus());
  const add=m=>{const tps=log.querySelector('.wr13-tps');if(tps)tps.remove();log.insertAdjacentHTML('beforeend',WR13_MSG(m));fimDaConversa(el)};
  const proto=()=>{if(pl.p)return;pl.p='CHA-'+Math.floor(48231+Math.random()*700);const d=log.querySelector('.wr13-day');if(d)d.textContent='Hoje · Inter x Minuano · protocolo '+pl.p;const ag=scr.querySelector('.wr13-ag span:not(.wr13-av)');if(ag)ag.textContent='Responde em até 5 min · '+pl.p};
  const typing=()=>{log.insertAdjacentHTML('beforeend','<div class="wr13-typ" aria-label="Rita tá escrevendo"><i></i><i></i><i></i></div>');fimDaConversa(el)};
  const reply=t=>{typing();setTimeout(()=>{if(!document.contains(log))return;$$('.wr13-typ',log).forEach(x=>x.remove());const m={w:'in',t:RESP(t),h:WR13_HH(),n:'Rita'};pl.msgs.push(m);$$('.wr13-b.out small',log).forEach(sm=>{if(!/lida/.test(sm.textContent))sm.textContent+=' · lida'});pl.msgs.forEach(x=>{if(x.w!=='in')x.lida=true});save();add(m)},1500)};
  const send=(t)=>{t=(t||'').trim();if(!t){A.toast('Escreve tua mensagem antes de enviar.');inp.focus();return}
   const first=!pl.p;proto();const m={w:'out',t,h:WR13_HH(),lida:false};pl.msgs.push(m);
   if(first){s.chamados=s.chamados||[];if(!s.chamados.some(c=>c.p===pl.p))s.chamados.unshift({p:pl.p,t:'Plantão · '+t.slice(0,34),s:'Aberto · hoje '+WR13_HH()})}
   save();add(m);inp.value='';reply(t)};
  tap(scr.querySelector('.wr13-snd'),()=>send(inp.value));
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send(inp.value)}});
  $$('.wr13-tp',scr).forEach(c=>tap(c,()=>send(c.textContent)));
  tap(scr.querySelector('.wr13-cam'),()=>A.sheet({t:'Mandar foto',s:'A Rita vê na hora',acts:[{t:'Tirar foto',ic:'cam',fn:()=>{foto()}},{t:'Escolher da galeria',ic:'img',kind:'sec',fn:()=>{foto()}}]}));
  const foto=()=>{const first=!pl.p;proto();const m={w:'foto',h:WR13_HH()};pl.msgs.push(m);if(first){s.chamados=s.chamados||[];s.chamados.unshift({p:pl.p,t:'Plantão · foto',s:'Aberto · hoje '+WR13_HH()})}save();setTimeout(()=>{add(m);reply('foto')},250)};
  const tg=scr.querySelector('.wr13-open');if(tg){tg.setAttribute('role','button');tap(tg,()=>A.toast('O plantão atende em dia de jogo e fecha 1 h depois do apito final.'))}
  fimDaConversa(el)};
 A.ctl('A06',el=>{
  chat(el);
  /* fechado: abrir chamado */
  const off=el.querySelector('.wr13-off');if(off){const b=$$('.btn',off).pop();tap(b,()=>A.nav('A03'))}
  /* B: escolher o assunto */
  const b=el.querySelector('.wr13-b06');if(!b)return;const s=A.D?A.D():A.st;s.wr13b=s.wr13b||{};
  $$('.wr13-tm',b).forEach(t=>tap(t,()=>{const k=t.dataset.k;if(k==='out'){s.wr13b={step:'chat'};save();A.refresh();return}s.wr13b={step:'auto',k};save();A.refresh()}));
  const tr=b.querySelector('.wr13-tr');if(tr)tap(tr,()=>{s.wr13b={};save();A.refresh()});
  const btns=$$('.btn',b);const pes=btns.find(x=>/pessoa/.test(x.textContent)),ok=btns.find(x=>/Resolveu/.test(x.textContent));
  if(pes)tap(pes,()=>{s.wr13b={step:'chat'};save();A.refresh();A.toast('Tu é o próximo da fila. A Rita já vê o assunto.')});
  if(ok)tap(ok,()=>{s.wr13b={};save();A.toast('Que bom! Bom jogo.');A.nav('back')});
  const tg=b.querySelector('.wr13-open');if(tg){tg.setAttribute('role','button');tap(tg,()=>A.toast('O plantão atende em dia de jogo e fecha 1 h depois do apito final.'))}
 });

 /* ---------- A07 · filtro ---------- */
 A.ctl('A07',el=>{
  el.addEventListener('click',e=>{const r=e.target.closest('[data-go=A06]');if(!r)return;const s=A.D?A.D():A.st;s.wr13b={step:'chat'};save()},true);
  el.addEventListener('ap:sel',e=>{const c=e.target.closest('.chip');if(!c)return;const f=c.textContent.trim();
   $$('.wr13-ck',el).forEach(r=>{r.style.display=f==='Todos'||(f==='Resolvidos')===(r.dataset.g==='res')?'':'none'});
   $$('.wr13-grp',el).forEach(g=>{g.style.display=$$('.wr13-ck',g).some(r=>r.style.display!=='none')?'':'none'})});
  $$('.wr13-act',el).forEach(a=>{const r=a.closest('.wr13-ck');a.setAttribute('aria-hidden','true')});
  const tg=el.querySelector('.tag');if(tg){tg.setAttribute('role','button');tap(tg,()=>A.toast('Em aberto: o que ainda espera resposta tua ou do clube.'))}
 });

 /* ---------- P13 · quiz ---------- */
 A.ctl('P13',el=>{const scr=el.querySelector('.wr13-p13');if(!scr)return;const s=A.D?A.D():A.st;const st=WR13_QS();
  $$('.wr13-op',scr).forEach(o=>tap(o,()=>{if(st.a[st.k]!==undefined){A.toast('Essa já foi. Toca em Próxima pergunta.');return}st.a[st.k]=+o.dataset.j;save();A.refresh()}));
  const nx=$$('.btn',scr).find(x=>/Próxima|resultado/.test(x.textContent));
  if(nx)tap(nx,()=>{if(st.k<4){st.k++;save();A.refresh();return}
   st.done=1;const ac=st.a.filter((r,j)=>r===WR13_QZ[j].c).length,p=ac*WR13_PTQ;s.missoes=s.missoes||{};const ja=s.missoes.quiz;s.missoes.quiz=true;if(ja)st.semPts=1;save();
   if(p&&!ja&&A.ganhar)A.ganhar(p,'Quiz do Inter · '+ac+' de 5');A.refresh()});
  const pts=$$('.btn',scr).find(x=>/Ver meus/.test(x.textContent));if(pts){pts.dataset.go='P01';pts.setAttribute('role','link')}
  const tg=scr.querySelector('.tag');if(tg){tg.setAttribute('role','button');tap(tg,()=>A.toast('São 8 pontos por acerto. O quiz é grátis e vale só pontos.'))}
 });

 /* ---------- P16 · palpite do bolão ---------- */
 A.ctl('P16',el=>{const scr=el.querySelector('.wr13-p16');if(!scr)return;const s=A.D?A.D():A.st;const b=WR13_BP();
  const stp=$$('.mo6-stp',scr);stp.forEach((g,k)=>{const [mn,pl]=$$('span[role=button]',g);const key=k?'i':'m';
   tap(mn,()=>{b[key]=Math.max(0,b[key]-1);save();A.refresh()});tap(pl,()=>{b[key]=Math.min(9,b[key]+1);save();A.refresh()})});
  $$('.mo6-qk',scr).forEach(c=>tap(c,()=>{const [m,i2]=c.textContent.trim().split(' x ').map(Number);b.m=m;b.i=i2;save();A.refresh()}));
  $$('.wr13-cq',scr).forEach(c=>tap(c,()=>{b.cq=b.cq===c.dataset.n?null:c.dataset.n;save();A.refresh()}));
  const btn=$$('.btn',scr).pop();
  tap(btn,x=>{const mudou=b.ok&&(b.m!==b.cm||b.i!==b.ci||b.cq!==b.ccq);if(b.ok&&!mudou){A.toast('Teu palpite já tá guardado. Muda o placar ou o craque se quiser trocar.');return}
   A.busy(x,A.wait(700)).then(()=>{const first=!b.ok;b.ok=1;b.cm=b.m;b.ci=b.i;b.ccq=b.cq;s.bolao={m:b.m,i:b.i,craque:b.cq};save();if(first&&A.ganhar)A.ganhar(10,'Palpite no bolão');
    A.push(first?'Palpite guardado':'Palpite trocado',`Minuano ${b.m} x ${b.i} Inter${b.cq?' · craque: '+b.cq:''}. Dá pra mudar até sáb, 23h.`,'P08');A.refresh()})});
  const tg=scr.querySelector('.tag');if(tg){tg.setAttribute('role','button');tap(tg,()=>A.toast('O bolão é grátis: vale pontos e lugar no ranking, sem prêmio em dinheiro.'))}
 });
})();

window.R13L({"A06": [["@[data-ic=back]", "back"], ["@.wr13-tk", "J08"], ["Abrir um chamado", "A03"], ["Ver meus chamados", "A07"], ["@.wr13-sos", "G01"], ["@.wr13-go[data-go=J08]", "J08"], ["@.wr13-go[data-go=L05]", "L05"], ["@.wr13-go[data-go=D05]", "D05"]], "A07": [["@[data-ic=back]", "back"], ["@.wr13-ck[data-go=A05]", "A05"], ["@.wr13-ck[data-go=A06]", "A06"], ["Ver jeitos de falar", "A03"]], "P13": [["@[data-ic=x]", "back"], ["@.ds-bar .btn", "P01"]], "P16": [["@[data-ic=back]", "back"]], "A03": [["Ouvidoria", "A04"], ["Chamado", "A04"], ["@.ux6-ch[data-k=ou]", "A04"], ["@.ux6-ch[data-k=ch]", "A04"], ["@.ux6-ck[data-k=ouv]", "A05"], ["Fila no portão 7", "A05"], ["Falar com o plantão", "A06"], ["@.ux6-pl", "A06"], ["Ver todos", "A07"], ["@.ux6-ck[data-k=ch]", "A05"]], "P08": [["Palpitar", "P16"], ["@.ux5-game", "P16"]], "P02": [["@.ux5-ms[data-k=jogo]", "J01"], ["@.ux5-ms[data-k=bolao]", "P08"], ["1.300 pts", "P01"], ["Responder o quiz", "P13"], ["@.ux5-quiz", "P13"]]});
})();

/* ---------- dev ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* Dev · Rodada 13 · Onda 5 (prefixo DEV13_ / .dev13-)
   P15 Meus lances · versão A com o ajuste do Mestre (04/12): no topo vermelho, um carrossel de cartões com os lotes que tu tá disputando
     (teu lance é o maior ou passaram teu lance); tocar no cartão abre a área do lote (a P06, a mesma pra todos os lotes), onde tu dá o lance
     digitando o valor ou tocando numa de duas sugestões. Na folha: os lotes que tu arrematou, com até quando pagar, e os outros lotes abertos.
   P14 Ranking e selos (as abas Ranking e Selos das Missões viram tela, no lugar das janelinhas)
   P17 Prefeito de outra cidade (o mural de Porto Alegre, Caxias e Pelotas; Santa Rosa segue na P10)
   As telas leem o que está salvo no aparelho (AP.st): o lance da P06 (st.lance), o sino da P06 (st.lembretes['lote-*'])
   e o que é desta rodada (st.dev13: meu = lances nos outros lotes, lote = qual lote a P06 mostra). Conta nova: P15 e P14 abrem num estado vazio; P17 abre igual (é a página pública da cidade). */

const DEV13_S=()=>(window.AP&&window.AP.st)||{};
const DEV13_D=()=>{const s=DEV13_S();return s.dev13||(s.dev13={})};
const DEV13_NV=()=>!!DEV13_S().novo;
const DEV13_R=v=>'R$ '+Number(v).toLocaleString('pt-BR');
const DEV13_PH=(f,alt,s=64,st='')=>`<span class="dev13-ph" style="width:${s}px;height:${s}px;${st}">${IMG(f,'',alt)}</span>`;
const DEV13_INI=(t,s=42,v='')=>`<span class="dev13-ini ${v}" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.34)}px" aria-hidden="true">${t}</span>`;
const DEV13_HD=(t,r='')=>`<div class="dev13-hd"><h3 class="tw">${t}</h3>${r}</div>`;

/* ---------- P15 · os lotes ---------- */
/* situação de cada lote: maior (teu lance é o maior), passaram (alguém passou), ganhou (tu levou, falta pagar), pago, seg (acompanhando, sem lance), aberto */
const DEV13_ST={maior:['on','Teu lance é o maior','hammer'],passaram:['rd','Passaram teu lance','alert'],ganhou:['ok','Tu levou','trophy'],pago:['pg','Pago','check'],seg:['sg','Acompanhando','bellr'],aberto:['ab','Lance aberto','clock']};
const DEV13_PILL=k=>{const [c,t,ic]=DEV13_ST[k];return `<span class="dev13-st ${c}">${i(ic,'s')}${t}</span>`};
function DEV13_LOTS(){
 const s=DEV13_S(),L=s.lembretes||{},d=s.dev13||{},nv=!!s.novo,all=[];
 /* o lote da P06: o que a pessoa fez lá (lance e sino) vale aqui */
 const cam={k:'camisa',f:'autografada.jpg',alt:'Camisa I autografada pelo elenco',t:'Camisa do gol',sub:'Usada em 29/11, autografada',atual:1600,n:12,fim:'1d 02h',quando:'amanhã, 21h56',h:26.2};
 if(s.lance){cam.atual=s.lance.v;cam.n=12+s.lance.n;cam.teu=s.lance.meu?s.lance.v:s.lance.v-50;cam.st=s.lance.meu?'maior':'passaram'}
 else cam.st=L['lote-camisa']?'seg':'aberto';
 all.push(cam);
 const tun={k:'tunel',f:'tunel.jpg',alt:'Time saindo do túnel do Beira-Rio',t:'Entrar com o time',sub:'Saída do túnel no próximo jogo',sub2:'Experiência · saída do túnel com o elenco',cap:['star','No próximo jogo no Beira-Rio'],atual:2300,n:4,fim:'5d 10h',quando:'ter, 5h42',h:130,soc:1};
 tun.st=L['lote-tunel']?'seg':'aberto';
 all.push(tun);
 if(!nv){ /* conta de exemplo do Edu: lances que ele já tinha dado e o lote que ele levou */
  all.push({k:'vest',f:'vestiario.jpg',alt:'Vestiário do Beira-Rio com as camisas penduradas',t:'Visita ao vestiário',sub:'Antes do jogo, pra 4 pessoas',sub2:'Experiência · antes do jogo, pra 4 pessoas',cap:['users','Pra 4 pessoas, antes do jogo'],teu:1200,atual:1200,n:7,fim:'1h 18min',quando:'hoje, 21h',h:1.3,st:'maior'});
  all.push({k:'bola',f:'bola.jpg',alt:'Bola do jogo autografada, com certificado',t:'Bola do jogo',sub:'Autografada, com certificado',sub2:'Bola de Inter x Minuano · autografada',cap:['ball','Usada no jogo de 29/11'],teu:950,atual:980,n:9,fim:'3d 05h',quando:'dom, 0h56',h:77.2,st:'passaram'});
  all.push({k:'cam2',f:'camisa_away.webp',alt:'Camisa II branca do Inter',t:'Camisa II de jogo',sub:'Usada em 15/11, com certificado',teu:640,atual:640,n:15,fim:'Encerrado',prazo:'sex, 04/12 · 19h',h:-1,st:d.cam2pago?'pago':'ganhou'});
 }
 /* lances dados nos outros lotes (st.dev13.meu, pela P06): o teu passa a ser o maior */
 const meu=d.meu||{};all.forEach(l=>{if(meu[l.k]&&l.k!=='camisa'&&l.h>=0&&meu[l.k]>=l.atual){l.teu=l.atual=meu[l.k];l.n++;l.st='maior'}});
 const by=(a,b)=>a.h-b.h;
 return {all,
  disputa:all.filter(x=>x.st==='maior'||x.st==='passaram').sort(by),
  levou:all.filter(x=>x.st==='ganhou'||x.st==='pago').sort((a,b)=>(a.st==='pago')-(b.st==='pago')),
  outros:all.filter(x=>x.st==='aberto'||x.st==='seg').sort(by)};
}
/* lance mínimo e as duas sugestões (o mínimo e um valor redondo acima) */
const DEV13_MINL=l=>l.atual+50;
const DEV13_SUG=l=>{const m=DEV13_MINL(l);return [m,Math.ceil((m+50)/100)*100]};
/* cartão do carrossel (topo vermelho): foto, nome, situação, valor de agora e o tempo que falta */
const DEV13_CARD=l=>`<div class="dev13-cc ${l.st}" data-k="${l.k}" role="link" tabindex="0" aria-label="${l.t}: ${DEV13_ST[l.st][1]}. Agora ${DEV13_R(l.atual)}, termina em ${l.fim}. Toca pra ver o lote">
<div class="dev13-cct">${DEV13_PH(l.f,l.alt,56)}<div class="col grow" style="min-width:0;gap:6px"><b class="ln dev13-lnm">${l.t}</b>${DEV13_PILL(l.st)}</div><span class="chv">${i('chev','s')}</span></div>
<div class="dev13-ccb"><div class="col" style="gap:1px"><span class="pa">${l.st==='passaram'?'Lance atual · teu '+DEV13_R(l.teu):'Lance atual'}</span><b class="dev13-cv ${l.st==='passaram'?'up':''}">${DEV13_R(l.atual)}</b></div>
<span class="dev13-tm ${l.h<3?'hot':''}">${i('clock','s')}${l.fim}</span></div></div>`;
/* lote arrematado: o mesmo desenho da linha de lote, com até quando pagar e o botão de pagar (janela de pagamento única) */
const DEV13_WON=l=>`<div class="dev13-lt ${l.st}" data-k="${l.k}">
<div class="dev13-ltr">${DEV13_PH(l.f,l.alt,64)}<div class="col grow" style="min-width:0;gap:4px"><b class="ln dev13-lnm">${l.t}</b>${DEV13_PILL(l.st)}
<span class="pa dev13-nums">${l.st==='pago'?'Retira na loja do Beira-Rio, com o certificado':`Pagar até <b>${l.prazo}</b>`}</span></div>
<div class="dev13-rt"><b class="dev13-val">${DEV13_R(l.atual)}</b></div></div>
${l.st==='ganhou'?BTN('Pagar '+DEV13_R(l.atual),'lock','width:100%'):''}</div>`;
/* lote aberto, em grade (o mesmo cartão dos Leilões); quem tá com o sino ligado ganha a etiqueta Acompanhando */
const DEV13_LOT=l=>`<div class="pc ui5-lot dev13-op" data-k="${l.k}"><div class="ui5-lph">${IMG(l.f,'',l.alt)}${l.st==='seg'?`<span class="ui5-soc">${i('bellr','s')}Acompanhando</span>`:l.soc?`<span class="ui5-soc">${i('star','s')}Só sócio até 1/12</span>`:''}</div>
<b class="ln ui5-lt">${l.t}</b><span class="pa ui5-ls">${l.sub}</span>
<div class="row sp ui5-lb"><b class="ui5-lv">${DEV13_R(l.atual)}</b><span class="ui5-tm">${i('clock','s')}${l.fim}</span></div></div>`;
const DEV13_VZ=(ic,t,p,btn,go)=>`<div class="col ac tc dev13-vz nv-vz"><span class="empty">${i(ic)}</span><h3 class="tw" style="font-size:21px">${t}</h3><p class="pa">${p}</p>${btn?`<div class="btn" data-go="${go}" role="link" tabindex="0" style="width:100%;margin-top:4px"><span>${btn}</span></div>`:''}</div>`;
const DEV13_TOPL=n=>TOPROW(RB('back'),n?`<span class="tag wh"><i></i>${n} ${n>1?'lances ativos':'lance ativo'}</span>`:`<span class="tag wh"><i></i>Leilão oficial</span>`);

/* P15 · Meus lances */
HF.P15=()=>{const L=DEV13_LOTS(),n=L.disputa.length,vazio=!n&&!L.levou.length;
return `<div class="scr dev13-p15 ${n?'':'dev13-sem'}">${BLOBS(2)}${SB()}
${DEV13_TOPL(n)}
${TT('Meus','lances','top:122px')}${R.star('right:36px;top:134px',26)}
${n?`<div class="dev13-car" style="top:222px;overflow-x:auto" role="list" aria-label="Lotes que tu tá disputando">${L.disputa.map(l=>`<div role="listitem" class="dev13-ci">${DEV13_CARD(l)}</div>`).join('')}</div>`:''}
${SHEET(n?380:240,`<div class="col dev13-fl" style="padding:30px 20px 0;gap:12px">
${vazio?DEV13_VZ('hammer','Nenhum lance ainda','Quando tu der um lance num lote, ele aparece aqui em cima, com o tempo que falta.','Ver os leilões','P05'):''}
${L.levou.length?`<div class="dev13-sec">${DEV13_HD('Arrematados','<span class="pa">paga em até 48 h</span>')}<div class="col">${L.levou.map(DEV13_WON).join('')}</div></div>`:''}
${L.outros.length?`<div class="dev13-sec">${DEV13_HD('Outros lotes abertos')}<div class="g2" style="gap:12px">${L.outros.map(DEV13_LOT).join('')}</div></div>`:''}
</div>`)}${HI(1)}</div>`};

/* ---------- P14 · Ranking e selos ---------- */
const DEV13_SEM=()=>{const s=DEV13_S();return s.novo?(s.pts||0):610+Math.max(0,(s.pts||1250)-1250)};
const DEV13_RKS={
 Amigos:[['av_carlos.jpg','Carlos Costa','Teu pai',620],['me'],['av_mariana.jpg','Mariana Costa','Tua esposa',480],['RS','Rafael Souza','Amigo',410],['JM','Júlia Martins','Amiga',380],['av_pedro.jpg','Pedro Costa','Teu filho',290]],
 'Santa Rosa':[[1,'LP','Lúcia Prado','Sócia Ouro',1240],[2,'RT','Rogério T.','Prefeito de Santa Rosa',1180],[3,'MV','Marcos Vieira','Sócio Vermelho',1050],[0],[36,'av_carlos.jpg','Carlos Costa','Teu pai',620],['me',37],[38,'NL','Nara Lopes','Torcedora',600]],
 Geral:[[1,'BA','Bruno Alves','Porto Alegre',3420],[2,'FL','Fê Lima','Canoas',3180],[3,'GR','Gui Rocha','Caxias do Sul',2990],[0],[1283,'TS','Tiago Silva','Pelotas',611],['me',1284],[1285,'CM','Cris Melo','Ijuí',609]]};
const DEV13_RK=(n,f,t,s,p,me)=>`<div class="dev13-rk ${me?'me':''} ${n<=3?'pod':''}"><span class="dev13-n">${typeof n!=='number'?n:n<=3?`<i>${n}</i>`:n.toLocaleString('pt-BR')+'º'}</span>${/\./.test(f)?AV(f,42):DEV13_INI(f,42)}<div class="col grow" style="min-width:0"><b class="ln">${t}</b><span class="pa">${s}</span></div><b class="dev13-pt">${Number(p).toLocaleString('pt-BR')}<small>pts</small></b></div>`;
function DEV13_RANK(k){const sem=DEV13_SEM(),me=['av_edu.jpg','Tu','Eduardo Costa',sem];
 if(k==='Amigos'){const l=DEV13_RKS.Amigos.map(x=>x[0]==='me'?me.concat(1):x.concat(0)).sort((a,b)=>b[3]-a[3]);
  return l.map((x,j)=>DEV13_RK(j+1,x[0],x[1],x[2],x[3],x[4])).join('')}
 return DEV13_RKS[k].map(x=>x[0]===0?`<div class="dev13-gap" aria-hidden="true"><i></i><i></i><i></i></div>`:x[0]==='me'?DEV13_RK(x[1],me[0],me[1],me[2],sem,1):DEV13_RK(...x,0)).join('')}
function DEV13_DICA(k){const sem=DEV13_SEM();
 if(k==='Amigos'){const f=620-sem;return f>0?`Faltam <b>${f} pts</b> pra passar o Carlos. Um palpite no bolão já dá +10.`:`Tu passou o Carlos! Agora é segurar até domingo.`}
 if(k==='Santa Rosa')return `Faltam <b>${Math.max(1,621-sem)} pts</b> pra subir uma posição em Santa Rosa.`;
 return `Faltam <b>${Math.max(1,612-sem)} pts</b> pra subir uma posição no geral.`}
const DEV13_SELOS=()=>{const s=DEV13_S(),nv=!!s.novo,g=(m,f,n)=>window.AP?AP.gen(m,f,n):m;
 return [
  ['award','Fiel','10 jogos seguidos no Beira-Rio',!nv,'Faz check-in em 10 jogos em casa seguidos.'],
  ['ball',g('Palpiteiro','Palpiteira','Palpite certeiro'),'5 placares certos no bolão',!nv,'Acerta 5 placares no bolão.'],
  ['users','Família toda','Check-in com 4 pessoas',!nv,'Faz check-in junto com 3 pessoas da família.'],
  ['star','Sócio raiz','Sócio desde 2009',!nv,'Fica sócio por 10 anos.'],
  ['hammer','Leiloeiro','Primeiro lance num leilão',!nv||!!s.lance,'Dá teu primeiro lance num leilão oficial.'],
  ['book','Mestre da história','5 de 5 no quiz do Inter',!!(s.missoes&&s.missoes.quiz),'Acerta as 5 perguntas do quiz da semana.'],
  ['crown',g('Prefeito','Prefeita','Na prefeitura'),'Assumiu uma prefeitura',!!s.prefeito,'Assume a prefeitura de qualquer cidade.'],
  ['bus','Na estrada','Foi num jogo fora de casa',false,'Faz check-in num jogo fora de casa.'],
  ['trophy','Gigante','50 jogos no Beira-Rio',false,nv?'Faz check-in em 50 jogos no Beira-Rio.':'Faltam 12 jogos no Beira-Rio.']]};
HF.P14=()=>{const s=DEV13_S(),nv=!!s.novo,d=s.dev13||{},se=d.p14v==='se',sem=DEV13_SEM(),sel=DEV13_SELOS(),tem=sel.filter(x=>x[3]).length;
 const rk=nv&&!sem?DEV13_VZ('trophy','Tu ainda não tá no ranking','Teu nome aparece aqui com o primeiro ponto da semana. Check-in, palpite e quiz valem ponto.','Ver as missões','P02')
  :`${CROW(['Amigos','Santa Rosa','Geral'],'Amigos','','dev13-rkc')}<div class="col dev13-rkl" style="gap:2px">${nv?DEV13_RK('—','TU','Tu',s.user&&s.user.nome||'Torcedor',sem,1):DEV13_RANK('Amigos')}</div>
<div class="hint dev13-dica">${i('bolt','s')}<span>${nv?'Faz uma missão pra subir.':DEV13_DICA('Amigos')}</span></div>`;
 return `<div class="scr dev13-p14 ${se?'se':'rk'}">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Renova na segunda</span>`)}
<div class="dev13-t rk">${TT('Ranking','da semana','top:122px')}</div><div class="dev13-t se">${TT('Teus','selos','top:122px')}</div>
${R.star('right:40px;top:136px',26)}
${CATR(['Missões','Ranking','Selos'],se?'Selos':'Ranking','top:224px')}
${SHEET(284,`<div class="col" style="padding:30px 20px 0;gap:12px">
<div class="dev13-v rk col" style="gap:12px">${DEV13_HD('Quem fez mais ponto',`<span class="pa">tu: <b style="color:#992132">${sem} pts</b></span>`)}${rk}</div>
<div class="dev13-v se col" style="gap:12px">${DEV13_HD(tem?`${tem} de ${sel.length} selos`:'Nenhum selo ainda','<span class="pa">toca pra ver como ganhar</span>')}
<div class="dev13-sg">${sel.map(([ic,t,sub,ok],k)=>`<div class="dev13-se ${ok?'ok':''}" data-s="${k}" role="button" tabindex="0" aria-label="${t}: ${ok?'ganho':'ainda não'}"><span class="dev13-sei">${i(ic)}${ok?'':`<em>${i('lock','s')}</em>`}</span><b>${t}</b><span>${ok?sub:'Ainda não'}</span></div>`).join('')}</div></div>
</div>`)}${HI(1)}</div>`};

/* ---------- P17 · Prefeito de outra cidade ---------- */
const DEV13_CID={
 poa:{c:'Porto Alegre',ini:'BM',who:'Bia M.',k:'Prefeita colorada',sub:'Sócia desde 2015',fr:'Porto Alegre é vermelha!',v:300,lk:'amanhã, 7h42',lkh:'12 h',hist:[['DK','Davi K.','2 dias · R$ 270'],['LP','Lúcia P.','1 dia · R$ 245']]},
 cx:{c:'Caxias do Sul',ini:'DK',who:'Davi K.',k:'Prefeito colorado',sub:'Torcedor desde 1998',fr:'Da Serra pro Beira-Rio!',v:150,lk:'',hist:[['AF','Ana F.','3 dias · R$ 135']]},
 pel:{c:'Pelotas',ini:'',who:'',k:'',sub:'',fr:'',v:0,est:140,lk:'',hist:[]}};
const DEV13_MIN=c=>c.v?Math.ceil(c.v*1.1/5)*5:c.est;
HF.P17=()=>{const d=DEV13_D(),key=DEV13_CID[d.cid]?d.cid:'poa',c=DEV13_CID[key],min=DEV13_MIN(c),av=(DEV13_S().dev13||{}).avisoCid||{};
 return `<div class="scr dev13-p17" data-c="${key}">${BLOBS(0)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh"><i></i>Título simbólico</span>`)}
${TT('Mural de',c.c,'top:122px')}${R.star('right:30px;top:128px',24)}
${CATR(['Porto Alegre','Caxias do Sul','Pelotas'],c.c,'top:212px')}
<div class="wr5-post dev13-mur" style="top:276px">
${c.who?`<div class="row" style="gap:14px">${DEV13_INI(c.ini,56,'w')}<div class="col" style="gap:3px;min-width:0"><span class="wr5-k">${c.k}</span><b class="wr5-n">${c.who}</b><span class="pa">${c.sub}</span></div></div>
<p class="wr5-q">“${c.fr}”</p>
<div class="wr5-prot ${c.lk?'':'dev13-free'}">${i(c.lk?'lock':'crown','s')}${c.lk?'Protegida até '+c.lk:'Livre: dá pra assumir agora'}</div>`
:`<div class="row" style="gap:14px;align-items:center">${DEV13_INI(i('crown'),56,'e')}<div class="col" style="gap:3px"><span class="wr5-k">Sem prefeito</span><b class="wr5-n" style="font-size:21px">Ninguém assumiu ainda</b></div></div>
<p class="pa" style="font-size:13.5px;margin:0">O primeiro nome no mural de ${c.c} pode ser o teu.</p>
<div class="wr5-prot dev13-free">${i('crown','s')}Livre: dá pra estrear agora</div>`}</div>
${SHEET(478,`<div class="col" style="padding:30px 22px 0;gap:12px">
<div class="dev13-kv"><div><span>${c.v?c.who.replace(/ .*/,'')+' pagou':'Prefeito atual'}</span><b>${c.v?DEV13_R(c.v):'Ninguém'}</b></div><div><span>${c.lk?'Libera em':'Situação'}</span><b class="${c.lk?'':'ok'}">${c.lk?c.lkh:'Livre agora'}</b></div></div>
${c.hist.length?`<div class="col">${DEV13_HD('Já passaram por aqui')}${c.hist.map(([a,b,s2])=>`<div class="dev13-hi">${DEV13_INI(a,36)}<b class="ln grow">${b}</b><span class="pa">${s2}</span></div>`).join('')}</div>`:`<p class="pa" style="font-size:13px;margin:2px">Quem assume ganha o mural por 24 h. Depois, quem oferecer mais leva.</p>`}
<div style="height:100px"></div></div>
<div class="ds-bar"><div class="col" style="flex:none"><span class="pa">${c.v?'Pra assumir':'Pra estrear'}</span><b class="price" style="font-size:26px">${DEV13_R(min)}</b></div>${c.lk?BTN(av[key]?'Aviso ligado':'Avisar às '+c.lk.replace(/^.*, /,''),'bell','flex:1;margin-left:16px'):BTN('Assumir por '+DEV13_R(min),'crown','flex:1;margin-left:16px')}</div>`)}${HI(1)}</div>`};

/* ---------- caminhos (LINKS) · repete os que já existiam ---------- */
window.R13L({
 P15:[['@[data-ic=back]','back'],['Ver os leilões','P05']],
 P14:[['@[data-ic=back]','back'],['Ver as missões','P02']],
 P17:[['@[data-ic=back]','back']],
 P09:[['Ver Santa Rosa','P10'],['Santa Rosa','P10'],['@.wr5-mine','P10'],['@.wr5-city[data-k="poa"]','P17'],['@.wr5-city[data-k="cx"]','P17'],['@.wr5-city[data-k="pel"]','P17']],
 P05:[['@.pc','P06'],['@.dev13-ml','P15']],
 P06:[['Dar lance R$ 1.650','P05'],['Certificado público de autenticidade','P07']]
});

/* ---------- comportamento ---------- */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const {ctl,$$,toast,push,nav,save,busy,refresh,sheet,confirmar}=A;
 const D=()=>A.st.dev13||(A.st.dev13={});
 const on=(x,fn)=>{if(!x)return;x.dataset.act='1';delete x.dataset.go;x.tabIndex=0;if(!x.getAttribute('role'))x.setAttribute('role','button');x.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();fn(x,e)})};
 /* pagamento único (papel pag): usa AP.pagar se existir; senão, a janela de pagamento de hoje (J05) */
 const pagar=o=>window.R13PAG(o);
 const lot=k=>DEV13_LOTS().all.find(x=>x.k===k);
 const pagarLote=l=>pagar({ctx:'leilao',t:l.t,s:'Leilão oficial · tu levou',itens:[[l.t,l.atual]],total:l.atual,volta:'P15',
  ok:()=>{D().cam2pago=true;save();push('Lote pago!',l.t+' te espera na loja do Beira-Rio, com o certificado.','P15')}});
 /* abrir a área do lote: a P06 mostra o lote escolhido (st.dev13.lote); a Camisa do gol é o lote de sempre da P06 */
 const abrir=k=>{if(k==='camisa')delete D().lote;else D().lote=k;save();nav('P06')};
 /* a escolha do lote só vale enquanto a pessoa tá no lote (P06) ou no certificado dele (P07); qualquer outra tela volta pra Camisa do gol */
 ctl(window.SCREENS.map(s=>s.id).filter(x=>x!=='P06'&&x!=='P07').join(','),()=>{const d=A.st.dev13;if(d&&d.lote){delete d.lote;save()}});

 ctl('P15',el=>{const scr=el.querySelector('.scr');if(!scr)return;
  $$('.dev13-cc,.dev13-op',el).forEach(r=>{if(lot(r.dataset.k))on(r,()=>abrir(r.dataset.k))});
  $$('.dev13-lt .btn',el).forEach(b=>on(b,()=>{const l=lot(b.closest('[data-k]').dataset.k);if(l)pagarLote(l)}));
  $$('.dev13-lt.pago',el).forEach(r=>on(r,()=>toast('Pago! Retira na loja do Beira-Rio com teu documento. O certificado vai junto.')));
  const tg=el.querySelector('.tag');if(tg)on(tg,()=>toast(/ativo/.test(tg.textContent)?'Lote com lance ativo: teu lance é o maior ou alguém passou e ainda dá tempo de cobrir.':'Sócio pode dar lance 24 h antes de todo mundo.'));
 });

 /* entradas da P15 */
 ctl('P05',el=>{const row=$$('.sheet .row.sp',el).find(r=>/Termina antes/.test(r.textContent));if(!row||el.querySelector('.dev13-ml'))return;const pa=row.querySelector('.pa');
  const n=DEV13_LOTS().disputa.length;const a=document.createElement('span');a.className='lnk dev13-ml';a.dataset.go='P15';a.setAttribute('role','link');a.tabIndex=0;
  a.innerHTML=`Meus lances${n?` <em>${n}</em>`:''}${i('chev','s')}`;a.setAttribute('aria-label','Meus lances'+(n?', '+n+' ativos':''));if(pa)pa.replaceWith(a);else row.appendChild(a)});

 /* P06 · a área do lote (vale pra todos os lotes, aberta pelo cartão da P15 ou pela P05):
    o lance é digitado em reais (mínimo = lance atual + R$ 50) ou escolhido numa de duas sugestões; o sino acompanha o lote */
 ctl('P06',el=>{const scr=el.querySelector('.scr');if(!scr)return;scr.classList.add('dev13-p06');
  const k=(A.st.dev13||{}).lote||'camisa',l=lot(k)||lot('camisa');if(!l)return;const cam=l.k==='camisa';
  const sh=el.querySelector('.sheet')||el;
  if(!cam){ /* troca a camisa pelo lote escolhido */
   const im=el.querySelector('.ui5-pola img');if(im){im.src='img/'+l.f;im.alt=l.alt}
   const cp=el.querySelector('.ui5-pola>span');if(cp&&l.cap)cp.innerHTML=i(l.cap[0],'s')+l.cap[1];
   const h3=sh.querySelector('h3.tw');if(h3){h3.textContent=l.t;const sb=h3.parentElement.querySelector('.pa');if(sb)sb.textContent=l.sub2||l.sub}
   const nl=$$('.pa',sh).find(x=>/\d+ lances$/.test(x.textContent.trim()));if(nl)nl.textContent=l.n+' lances';
   const pr=sh.querySelector('.ui5-bid .price');if(pr)pr.textContent=DEV13_R(l.atual);
   /* contagem do lote (troca a peça pra a contagem da Camisa do gol parar de escrever nela) */
   const cd=sh.querySelector('.ui5-cd');if(cd){let t=Math.max(0,Math.round(l.h*3600));const nw=document.createElement('div');nw.className='ui5-cd';
    const par=()=>{const dd=Math.floor(t/86400),hh=Math.floor(t%86400/3600),mm=Math.floor(t%3600/60),ss=t%60;return dd?[[dd,dd>1?'dias':'dia'],[hh,'h'],[mm,'min']]:[[hh,'h'],[mm,'min'],[ss,'s']]};
    const pinta=()=>{const v=par();nw.setAttribute('aria-label','Termina em '+l.fim);nw.innerHTML=v.map(([a,b])=>`<div><b>${String(a).padStart(2,'0')}</b><span>${b}</span></div>`).join('')};pinta();cd.replaceWith(nw);
    const tm=setInterval(()=>{if(!document.contains(nw)){clearInterval(tm);return}t=Math.max(0,t-1);const v=par();$$('b',nw).forEach((b,j)=>b.textContent=String(v[j][0]).padStart(2,'0'))},1000)}
   const ce=sh.querySelector('.ui5-cert');if(ce)ce.remove();
   const tg=el.querySelector('.tag');if(tg){const n2=tg.cloneNode(true);tg.replaceWith(n2);on(n2,()=>toast('Lote oficial do clube: o que tu arrematar sai com o certificado do Inter.'))}
   /* sino do lote escolhido (o da P06 liga o da Camisa do gol) */
   const bl=el.querySelector('.rbtn[data-ic=bell]');if(bl){const nb=bl.cloneNode(true);bl.replaceWith(nb);const key='lote-'+l.k,LM=A.st.lembretes;
    const pt=()=>{const o=!!LM[key];nb.classList.toggle('ap-on',o);nb.setAttribute('aria-pressed',o);nb.setAttribute('aria-label',o?'Parar de acompanhar o lote':'Acompanhar o lote')};pt();
    on(nb,()=>{LM[key]=!LM[key];save();pt();toast(LM[key]?'Pronto: tu fica sabendo se passarem teu lance e quando faltar 1 hora.':'Tu parou de acompanhar o lote.')})}
  }else{const b=el.querySelector('.rbtn[data-ic=bell]');if(b)b.addEventListener('click',()=>setTimeout(()=>{if(A.st.lembretes['lote-camisa']&&!A.st.lance)push('Tá nos teus lances','A Camisa do gol aparece com o sino em Meus lances. Toca pra ver.','P15')},60))}
  /* situação do teu lance */
  $$('.ux-st',sh).forEach(x=>x.remove());
  if(l.st==='maior'||l.st==='passaram'){const hd=sh.querySelector('h3.tw');const row=hd&&hd.closest('.row');if(row&&!sh.querySelector('.dev13-p6s')){const s2=document.createElement('div');s2.className='dev13-p6s';
   s2.innerHTML=DEV13_PILL(l.st)+`<span class="pa">Teu lance: <b>${DEV13_R(l.teu)}</b></span>`;row.after(s2)}}
  /* campo + duas sugestões no lugar dos três valores */
  const min=DEV13_MINL(l),sug=DEV13_SUG(l),rg=sh.querySelector('[role=radiogroup]');if(!rg)return;
  const box=document.createElement('div');box.className='dev13-lb';
  box.innerHTML=`<div class="dev13-in"><label class="fld dev13-fv"><div class="col grow" style="min-width:0"><small>Teu lance</small><input class="ap-in" id="dev13-v" type="text" inputmode="numeric" autocomplete="off" aria-describedby="dev13-er" value="${DEV13_R(sug[0])}"></div></label>
${sug.map((v,j)=>`<span class="chip dev13-sg ${j?'':'on'}" data-v="${v}" role="button" aria-label="Usar ${DEV13_R(v)}${j?'':', o mínimo'}">${DEV13_R(v)}</span>`).join('')}</div>
<p class="dev13-er" id="dev13-er" aria-live="polite">Lance mínimo: ${DEV13_R(min)}</p>`;
  rg.replaceWith(box);
  const inp=box.querySelector('input'),er=box.querySelector('.dev13-er'),sgs=$$('.dev13-sg',box);
  const ob=$$('.btn',sh).find(b=>/lance/i.test(b.textContent))||$$('.btn',sh).pop();if(!ob)return;const btn=ob.cloneNode(true);ob.replaceWith(btn);
  const val=()=>+inp.value.replace(/\D/g,'')||0;
  const up=(fmt)=>{const v=val(),ok=v>=min;if(fmt)inp.value=v?DEV13_R(v):'';
   sgs.forEach(c=>{const m=+c.dataset.v===v;c.classList.toggle('on',m);c.setAttribute('aria-pressed',m)});
   er.classList.toggle('bad',!ok&&!!v);er.textContent=!v?'Digita o valor do teu lance. Mínimo '+DEV13_R(min)+'.':ok?'Lance mínimo: '+DEV13_R(min):'Abaixo do mínimo. O lance tem que ser de '+DEV13_R(min)+' pra cima.';
   inp.setAttribute('aria-invalid',!ok);inp.closest('.fld').classList.toggle('dev13-bad',!ok&&!!v);btn.classList.toggle('dev13-off',!ok);btn.setAttribute('aria-disabled',!ok);
   btn.querySelector('span:last-of-type').textContent=ok?'Dar lance de '+DEV13_R(v):'Dar lance';return ok?v:0};
  inp.addEventListener('input',()=>up(true));inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();btn.click()}});
  sgs.forEach(c=>on(c,()=>{inp.value=DEV13_R(+c.dataset.v);up()}));up();
  on(btn,b=>{const v=up();if(!v){er.classList.add('bad');inp.focus();return}
   confirmar('Dar lance de '+DEV13_R(v)+'?','Se ninguém passar até '+l.quando+', o lote é teu e tu tem 48 h pra pagar. O lance não dá pra desfazer.','Dar lance',()=>busy(b,A.wait(900)).then(()=>{
    if(cam){const s=A.st;s.lance={v,n:(s.lance?s.lance.n:0)+1,meu:true};save();A.ganhar(5,'Lance no leilão');push('Teu lance é o maior!',DEV13_R(v)+' na Camisa do gol. Tá em Meus lances.','P15');refresh();
     setTimeout(()=>{if(A.st.lance&&A.st.lance.v===v){A.st.lance={v:v+50,n:A.st.lance.n+1,meu:false};save();push('Alguém passou teu lance','Agora tá '+DEV13_R(v+50)+'. Quer cobrir?','P06');if(A.cur==='P06'&&!(A.st.dev13||{}).lote)refresh()}},25000)}
    else{(D().meu||(D().meu={}))[l.k]=v;save();A.ganhar(5,'Lance no leilão');push('Teu lance é o maior!',DEV13_R(v)+' em '+l.t+'. Tá em Meus lances.','P15');refresh()}}),{ic:'hammer'})});
 });

 /* P14 */
 ctl('P14',el=>{const scr=el.querySelector('.scr');if(!scr)return;
  el.addEventListener('ap:sel',e=>{const c=e.target.closest('.chip');if(!c)return;const t=c.textContent.trim();
   if(c.closest('.ds5-catr')){if(t==='Missões'){if(D().p14de==='P02'){delete D().p14de;save();nav('back')}else nav('P02',{replace:true,mode:'tab'});return}
    const se=t==='Selos';scr.classList.toggle('se',se);scr.classList.toggle('rk',!se);D().p14v=se?'se':'rk';save();const sc=el.querySelector('.scrl');if(sc)sc.scrollTop=0;return}
   if(c.closest('.dev13-rkc')){const l=el.querySelector('.dev13-rkl'),h=el.querySelector('.dev13-dica span');if(l)l.innerHTML=DEV13_RANK(t);if(h)h.innerHTML=DEV13_DICA(t)}});
  const sel=DEV13_SELOS();$$('.dev13-se',el).forEach(x=>on(x,()=>{const [ic,t,sub,ok,como]=sel[+x.dataset.s];
   sheet({t,s:ok?'Selo ganho':'Ainda não',body:`<div class="col ac tc" style="gap:10px;padding:6px 0 4px"><span class="dev13-sei big ${ok?'ok':''}">${i(ic)}</span><p class="ap-p" style="margin:0">${ok?sub+'.':como}</p></div>`,acts:ok?[{t:'Mostrar no perfil',ic:'user',fn:()=>toast('O selo '+t+' aparece no teu perfil.')}]:[{t:'Ver as missões',ic:'bolt',fn:()=>nav('P02')}]})}));
  const h=el.querySelector('.dev13-dica');if(h)on(h,()=>nav('P02'));
 });
 /* P02: as abas Ranking e Selos abrem a P14 (antes, uma janelinha) */
 ctl('P02',el=>{el.addEventListener('ap:sel',e=>{const c=e.target.closest('.chip');if(!c||!c.closest('.ds5-catr'))return;const t=c.textContent.trim();if(t!=='Ranking'&&t!=='Selos')return;
  e.stopPropagation();D().p14v=t==='Selos'?'se':'rk';D().p14de='P02';save();nav('P14')},true)});

 /* P17 */
 ctl('P17',el=>{const c=DEV13_CID[el.querySelector('.scr').dataset.c],key=el.querySelector('.scr').dataset.c;
  el.addEventListener('ap:sel',e=>{const ch=e.target.closest('.ds5-catr .chip');if(!ch)return;const k=Object.keys(DEV13_CID).find(x=>DEV13_CID[x].c===ch.textContent.trim());if(k&&k!==key){D().cid=k;save();refresh()}});
  const b=el.querySelector('.ds-bar .btn');
  if(c.lk)on(b,()=>{const av=D().avisoCid||(D().avisoCid={});av[key]=!av[key];save();toast(av[key]?'Combinado: a gente te avisa quando '+c.c+' liberar.':'Aviso desligado.');refresh()});
  else on(b,()=>{D().p10=key;save();nav('P10')});
  const tg=el.querySelector('.tag');if(tg)on(tg,()=>toast('Prefeito colorado é um título simbólico, não é cargo de verdade.'));
  $$('.dev13-hi',el).forEach(r=>r.setAttribute('aria-label',r.textContent.trim()));
 });
 /* P09: as outras cidades abrem a P17 (antes, só um aviso) */
 ctl('P09',el=>{el.addEventListener('click',e=>{const r=e.target.closest('.wr5-city[data-k]');if(r&&DEV13_CID[r.dataset.k]){D().cid=r.dataset.k;delete D().p10;save()}else if(e.target.closest('.wr5-mine,[data-go=P10]')){delete D().p10;save()}},true)});
 /* P10 vinda da P17: a mesma tela de assumir, com a cidade e os valores dela */
 ctl('P10',el=>{const k=(A.st.dev13||{}).p10,c=DEV13_CID[k];if(!c)return;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.nodeValue.includes('Santa Rosa'))n.nodeValue=n.nodeValue.split('Santa Rosa').join(c.c);
  const at=$$('.sheet .pa',el).find(x=>/^Atual:/.test(x.textContent.trim()));if(at)at.textContent=c.v?'Atual: '+DEV13_R(c.v):'Primeiro prefeito';
  const m=DEV13_MIN(c),vs=[m,Math.ceil(m*1.15/5)*5,Math.ceil(m*1.35/5)*5];
  $$('.wr5-val',el).forEach((o,j)=>{const b=o.querySelector(':scope>b');if(b)b.textContent=DEV13_R(vs[j]);const eb=o.querySelector('em b');if(eb)eb.textContent=DEV13_R(Math.ceil(vs[j]*1.1))});
  const btn=$$('.btn',el).pop(),val=()=>{const o=el.querySelector('.wr5-val.on');return o?+o.querySelector(':scope>b').textContent.replace(/\D/g,''):m};
  const up=()=>{if(btn)btn.querySelector('span:last-of-type').textContent='Assumir por '+DEV13_R(val())};el.addEventListener('ap:sel',()=>setTimeout(up,0));up();
  if(btn)btn.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();const v=val();
   pagar({ctx:'prefeito2',t:'Prefeitura de '+c.c,s:'Título simbólico · 24 h no mural',itens:[['Prefeitura de '+c.c,v]],total:v,volta:'P17',ok:()=>{push(A.gen('Tu é o prefeito colorado!','Tu é a prefeita colorada!','Tu assumiu a prefeitura!'),c.c+' · teu nome tá no mural por 24 h.','P17')}})},true);
 });
})();

window.R13L({"P15": [["@[data-ic=back]", "back"], ["Ver os leilões", "P05"]], "P14": [["@[data-ic=back]", "back"], ["Ver as missões", "P02"]], "P17": [["@[data-ic=back]", "back"]], "P09": [["Ver Santa Rosa", "P10"], ["Santa Rosa", "P10"], ["@.wr5-mine", "P10"], ["@.wr5-city[data-k=\"poa\"]", "P17"], ["@.wr5-city[data-k=\"cx\"]", "P17"], ["@.wr5-city[data-k=\"pel\"]", "P17"]], "P05": [["@.pc", "P06"], ["@.dev13-ml", "P15"]], "P06": [["Dar lance R$ 1.650", "P05"], ["Certificado público de autenticidade", "P07"]]});
})();

/* ---------- mo ---------- */
(function(){
const {i,IMG,MIN,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,MENU,CATR,CROW,AV,VS,OKC,TICKET,KV,CREST,QR,BARCODE,OKT}=FC.H;
const S=FC.S;const {FLD,TOG,ROW,PROG,TOPROW,WB}=window.HFH;
/* Motion · Rodada 13 · Onda 5 · prefixo MO13_ / .mo13-
   U06 Perfil de outro torcedor (versão A, aprovada): no jeito do teu perfil (U01): números, descrição em linha própria,
     Seguir de largura toda logo embaixo, "Vocês dois" e a grade 4:5 de memórias públicas.
   U07 Memória de outro torcedor (A): a foto inteira, largura total, cor normal; curtir, guardar, compartilhar; "Mais do Rafael".
   P18 Oferta do parceiro (A): preço, o que o Inter ganha, como funciona, regras; "Ativar oferta" deixa o topo verde com um ✓ só.
   Movimento (tudo some com "reduzir movimento"):
     - grade → memória: a foto cresce do quadradinho até o lugar dela (300 ms), o resto da tela aparece por baixo;
     - seguir, curtir, guardar: o botão troca de cor (180 ms), o ícone dá um pulo e o número rola (230 ms);
     - ativar oferta: o vermelho do topo vira verde (280 ms) e o ✓ aparece com o mesmo pulo das outras telas de sucesso.
   Estados só pra Mesa (?v=): ?v=ok (P18 já ativada), ?v=novo (conta nova). */

const MO13_ST=()=>{try{return window.AP&&AP.st||{}}catch(e){return {}}};
const MO13_NV=()=>!!MO13_ST().novo;
const MO13_ESC=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MO13_V=()=>{try{return new URLSearchParams(location.search).get('v')||''}catch(e){return ''}};

/* ícones M3 que faltam (Material Symbols Rounded 400) */
const MO13_P={
 thumb:'M855-632q24 0 42 18t18 42v81.84q0 7.16 1.5 14.66T915-461L789-171q-8.88 21.25-29.59 36.12Q738.69-120 716-120H272v-512l225-238q13.6-14 32.19-16.5Q547.77-889 565-879q17 10 25.5 27.5t4.2 36.5L556-632h299Zm-523 25v427h397l126-299v-93H482l53-249-203 214ZM139-120q-24.75 0-42.37-17.63Q79-155.25 79-180v-392q0-24.75 17.63-42.38Q114.25-632 139-632h133v60H139v392h133v60H139Zm193-60v-427 427Z',
 thumbf:'M860-632q23 0 41.5 18.5T920-572v82q0 11-2.5 25.5T910-439L794-171q-9 21-29.5 36T721-120H314q-25 0-42.5-17.5T254-180v-428q0-11 4.5-22t12.5-19l207-218q14-14 33.5-17t36.5 7q17 10 25.5 28t4.5 37l-38 180h320ZM137-120q-23 0-40-17t-17-40v-398q0-23 17-40t40-17q23 0 40 17t17 40v398q0 23-17 40t-40 17Z',
 open:'M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h249q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H180v600h600v-249q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v249q0 24-18 42t-42 18H180Zm600-617L403-360q-9 9-21 8.5t-21-9.5q-9-9-9-21t9-21l377-377H549q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h261q12.75 0 21.38 8.62Q840-822.75 840-810v261q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-188Z'
};
const MO13_SVG=(d,c='')=>`<svg class="i m3 ${c}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${d}"/></svg>`;
/* curtir: contorno e cheio no mesmo desenho (o .ap-on liga o cheio, igual ao guardar do app) */
const MO13_THUMB=`<svg class="i m3" viewBox="0 -960 960 960" aria-hidden="true"><path class="m3o" d="${MO13_P.thumb}"/><path class="m3f" d="${MO13_P.thumbf}"/></svg>`;

/* ---------- quem é quem (fotos só da pasta img, nenhuma pessoa nova) ---------- */
/* memória: [arquivo, descrição, largura, altura, jogo, data, legenda, curtidas, juntos (tu tava no mesmo jogo), tipo] */
const MO13_PE={
 rafa:{nome:'Rafael Souza',pn:'Rafael',doa:'do Rafael',ele:'ele',ini:'RS',ar:'rafa.colorado',cid:'Santa Rosa',
  bio:'Consulado de Santa Rosa. Desço pro Beira-Rio de ônibus com a turma, sempre no Inferior Norte.',
  rel:'Tu indicou ele',nm:46,seg:212,jj:9,
  mem:[['fachada_noite.jpg','Fachada do Beira-Rio à noite',900,502,'Inter 2 x 0 Serrano','22/11/2025','Primeira noite de jogo como sócio. Valeu cada hora de estrada.',31,1,'jogo'],
   ['estadio.jpg','Bandeirão passando no Beira-Rio lotado',800,447,'Inter 2 x 0 Serrano','22/11/2025','O bandeirão passando por cima da gente no Inferior Norte.',57,1,'jogo'],
   ['aerea_v.jpg','Beira-Rio visto de cima, no fim da tarde',768,1376,'Inter 1 x 1 Litoral','08/11/2025','Pôr do sol no Guaíba antes do jogo. Foto do drone do consulado.',48,1,'jogo'],
   ['autografada.jpg','Camisa autografada pelo elenco',600,600,'','Setembro de 2025','Ganhei no leilão do Inter+. Já tá na parede da sala.',64,0,'item'],
   ['tunel.jpg','Time saindo do túnel',900,502,'Tour do Beira-Rio','2024','Tour com o consulado. Arrepia ver de perto.',22,0,'tour'],
   ['coletiva.jpg','Sala de imprensa no tour',800,447,'Tour do Beira-Rio','2024','Sentei na cadeira do técnico.',12,0,'tour']]},
 julia:{nome:'Júlia Martins',pn:'Júlia',doa:'da Júlia',ele:'ela',ini:'JM',ar:'ju.martins',cid:'Santa Rosa',
  bio:'Gurias Coloradas e consulado de Santa Rosa. Falta pouco pra virar sócia.',
  rel:'Do teu consulado',nm:18,seg:97,jj:2,
  mem:[['tunel.jpg','Time saindo do túnel',900,502,'Inter 2 x 0 Serrano','22/11/2025','Da grade, a saída do time. Que noite.',40,1,'jogo'],
   ['coletiva.jpg','Sala de imprensa no tour',800,447,'Tour do Beira-Rio','2025','Tour das Gurias. Agora quero a coletiva de verdade.',19,0,'tour'],
   ['vestiario.jpg','Vestiário no tour do Beira-Rio',800,447,'Tour do Beira-Rio','2025','A camisa de cada uma no lugar.',27,0,'tour']]}
};
const MO13_WHO=()=>{const s=MO13_ST();return MO13_PE[s.torcedor]?s.torcedor:'rafa'};
const MO13_MEM=()=>{const s=MO13_ST(),o=s.memOutra||{},p=MO13_PE[o.p]?o.p:MO13_WHO(),k=Math.max(0,Math.min(MO13_PE[p].mem.length-1,+o.k||0));return {p,k}};
const MO13_SEGUE=p=>!!(MO13_ST().segue||{})[MO13_PE[p].nome];
/* jogos juntos (conta nova: nenhum) */
const MO13_JJ=p=>MO13_NV()?0:MO13_PE[p].jj;
const MO13_NUM=n=>Number(n).toLocaleString('pt-BR');

/* bolinha de iniciais (não temos foto dessas pessoas) com anel */
const MO13_INI=(p,s,ring='')=>{const P=MO13_PE[p];const inner=`<span class="mo13-ini" style="font-size:${Math.round(s*.34)}px" aria-hidden="true">${P.ini}</span>`;
 return ring?`<span class="mo13-ring ${ring}" style="width:${s+12}px;height:${s+12}px">${inner}</span>`:`<span class="mo13-ini" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.34)}px" aria-hidden="true">${P.ini}</span>`};
/* botão seguir: pílula de 44 px (a cor do "Seguir" da U04); 'w' = largura toda, embaixo da descrição (U06) */
const MO13_FO=(p,sm='')=>{const on=MO13_SEGUE(p);return `<span class="mo13-fo ${sm} ${on?'on':''}" role="button" tabindex="0" aria-pressed="${on}" data-p="${p}">${i(on?'check':'userplus')}<span>${on?'Seguindo':'Seguir'}</span></span>`};
/* foto da grade 4:5 */
const MO13_SQ=(p,k,cls='')=>{const m=MO13_PE[p].mem[k];return `<div class="mo13-sq ${cls}" role="button" tabindex="0" data-p="${p}" data-k="${k}" aria-label="Abrir: ${MO13_ESC(m[1])}">${IMG(m[0],'',m[1])}</div>`};
const MO13_GRID=(p,cls='')=>`<div class="mo13-grid ${cls}">${MO13_PE[p].mem.map((m,k)=>MO13_SQ(p,k)).join('')}</div>`;

/* topo padrão do perfil: fileira (voltar · compartilhar · mais), título, avatar à direita, @ e cidade */
const MO13_TOP=p=>{const P=MO13_PE[p],[a,...b]=P.nome.split(' ');return `${TOPROW(RB('back'),`<div class="row" style="gap:10px">${RB('share')}${RB('more')}</div>`)}
<span class="mo13-av" style="top:122px">${MO13_INI(p,60,'w')}</span>
${TT(a,b.join(' '),'top:122px;left:106px')}
<p class="mo13-hd" style="top:214px;left:106px">@${P.ar} · ${P.cid}</p>`};

/* "Vocês dois": jogos em comum (conta nova: vazio) */
const MO13_VC=p=>{const P=MO13_PE[p],n=MO13_JJ(p);
 if(!n)return `<div class="mo13-vc vz" role="link" tabindex="0" data-go="J01"><span class="mo13-vci">${i('ticket')}</span><div class="col grow" style="gap:2px;min-width:0"><b class="ln" style="font-size:14px">Nenhum jogo juntos ainda</b><span class="pa">Quando vocês dois fizerem check-in no mesmo jogo, aparece aqui.</span></div><span class="chv">${i('chev','s')}</span></div>`;
 const ult=P.mem.find(m=>m[8]);return `<div class="mo13-vc" role="button" tabindex="0"><span class="mo13-vci">${i('ticket')}</span><div class="col grow" style="gap:2px;min-width:0"><b class="ln" style="font-size:14px">${n} jogos juntos no Beira-Rio</b><span class="pa">${P.rel} · o último: <span class="mo13-nw">${ult[4]}, ${ult[5].slice(0,5)}</span></span></div><span class="chv">${i('chev','s')}</span></div>`};

/* ============ U06 · A · no jeito do teu perfil ============ */
HF.U06=()=>{const p=MO13_WHO(),P=MO13_PE[p];return `<div class="scr mo13-u6">${BLOBS(1)}${SB()}
${MO13_TOP(p)}
${SHEET(258,`<div class="col" style="padding:28px 22px 0;gap:14px">
<div class="mo13-nums">${[[P.nm,'memórias'],[P.seg+(MO13_SEGUE(p)?1:0),'seguidores','seg'],[MO13_JJ(p),'jogos juntos']].map(([a,b,k])=>`<div><b ${k?'class="mo13-seg"':''}>${MO13_NUM(a)}</b><span>${b}</span></div>`).join('')}</div>
<p class="mo13-bio">${MO13_ESC(P.bio)}</p>
${MO13_FO(p,'w')}
${MO13_VC(p)}
<div class="row sp" style="margin-top:4px"><h3 class="tw" style="font-size:18px">Memórias</h3><span class="pa">só as públicas</span></div>
${MO13_GRID(p)}
<p class="pa tc" style="padding:4px 0 26px">${i('globe','s')} ${P.pn} escolheu deixar essas pra todo mundo.</p>
</div>`)}${HI(1)}</div>`};

/* ============ a memória aberta (U07) ============ */
const MO13_LK=(p,k)=>{const s=MO13_ST(),c=s.curt||{},m=MO13_PE[p].mem[k];return {on:!!c[p+k],n:m[7]+(c[p+k]?1:0)}};
const MO13_GU=(p,k)=>!!(MO13_ST().guardado||{})['o'+p+k];
const MO13_POST=(p,k,o={})=>{const P=MO13_PE[p],m=P.mem[k],lk=MO13_LK(p,k),gu=MO13_GU(p,k);return `<article class="mo13-post" data-p="${p}" data-k="${k}">
<div class="mo13-by"><span class="mo13-who" role="link" tabindex="0" aria-label="Ver o perfil ${P.doa}">${MO13_INI(p,40)}<span class="col" style="gap:1px;min-width:0"><b>@${P.ar}</b><span class="pa">${m[4]?m[4]+' · ':''}${m[5]}</span></span></span>${o.fo?MO13_FO(p,'sm'):''}</div>
<div class="mo13-media"><img class="mo13-photo" src="img/${m[0]}" width="${m[2]}" height="${m[3]}" alt="${MO13_ESC(m[1])}, foto inteira"></div>
<div class="mo13-acts"><span class="mo13-lk ${lk.on?'ap-on':''}" role="button" tabindex="0" aria-pressed="${lk.on}" aria-label="Curtir">${MO13_THUMB}<b class="mo13-n">${MO13_NUM(lk.n)}</b></span><span class="mo13-gu ${gu?'ap-on':''}" role="button" tabindex="0" aria-pressed="${gu}" aria-label="Guardar">${i('bookmark')}</span><span class="mo13-sh" role="button" tabindex="0" aria-label="Compartilhar">${i('share')}</span>${o.more?`<span class="r mo13-mr" role="button" tabindex="0" aria-label="Mais opções">${i('more')}</span>`:''}</div>
<p class="mo13-txt"><b>${P.ar}</b> ${MO13_ESC(m[6])}</p>
${m[4]?`<div class="ds7-tags">${m[9]==='jogo'?`<span>${i('ticket')}${m[4]}</span>`:''}<span>${i('pin')}Beira-Rio</span>${m[8]&&!MO13_NV()?`<span>${i('users')}Tu tava lá</span>`:''}</div>`:''}
</article>`};

/* ============ U07 · Memória de outro torcedor ============ */
HF.U07=()=>{const {p,k}=MO13_MEM(),P=MO13_PE[p],outras=P.mem.map((m,j)=>j).filter(j=>j!==k).slice(0,3);return `<div class="scr mo13-u7">${BLOBS(2)}${SB()}
${TOPROW(RB('back'),RB('more'))}
${TT('Memória',P.doa,'top:122px')}
${SHEET(220,`<div class="col" style="padding:26px 22px 0;gap:14px">
${MO13_POST(p,k,{fo:1})}
<div class="ds7-sep"></div>
<div class="row sp"><h3 class="tw" style="font-size:18px">Mais ${P.doa}</h3><span class="lnk mo13-vp" role="link" tabindex="0">Ver perfil</span></div>
<div class="mo13-grid mo13-more">${outras.map(j=>MO13_SQ(p,j)).join('')}</div>
<div style="height:22px"></div>
</div>`)}${HI(1)}</div>`};

/* ============ P18 · Oferta do parceiro ============ */
/* parceiros fictícios: ícone no lugar da marca, como na P12 */
const MO13_PAR={
 'Conecta Sul':{ic:'sim',bg:'var(--rose)',ramo:'telefonia',of:'Chip 20 GB',preco:'R$ 39,90',per:'por mês',pts:'+300 pts',
  desc:'20 GB de internet, ligação à vontade pra todo o Brasil e WhatsApp sem gastar a franquia.',clube:'R$ 4 de cada mês vão pro Inter.',
  passos:[['Ativa aqui','O Inter+ manda teu CPF pra Conecta Sul, só isso.'],['Contrata na Conecta Sul','No site ou numa loja, em até 7 dias.'],['Ganha os pontos','Os 300 pontos caem depois da primeira conta paga.']],
  regras:[['Vale até','31/12/2026'],['Pra quem','Quem tem CPF e conta no Inter+'],['Pontos','Uma vez por CPF']]},
 'Seguro Pampa':{ic:'shield',bg:'var(--soft)',ramo:'seguros',of:'Seguro auto',preco:'Cotação na hora',per:'',pts:'+500 pts',
  desc:'Seguro do carro com guincho de 400 km e carro reserva por 7 dias.',clube:'R$ 60 de cada seguro vão pro Inter.',
  passos:[['Ativa aqui','O Inter+ manda teu CPF pra Seguro Pampa.'],['Faz a cotação','Com a placa do carro, no site deles.'],['Ganha os pontos','Os 500 pontos caem quando o seguro começar.']],
  regras:[['Vale até','31/12/2026'],['Pra quem','Dono do carro, com CNH'],['Pontos','Uma vez por carro']]},
 'Cartão Raiz':{ic:'card',bg:'var(--line)',ramo:'cartão de crédito',of:'Sem anuidade',preco:'R$ 0',per:'no 1º ano',pts:'2 pts por real',
  desc:'Cartão de crédito sem anuidade no primeiro ano. Cada real gasto vira 2 pontos no Inter+.',clube:'Uma parte de cada compra vai pro Inter.',
  passos:[['Ativa aqui','O Inter+ manda teu CPF pro Cartão Raiz.'],['Pede o cartão','No app do Cartão Raiz, com análise na hora.'],['Ganha os pontos','Todo mês, pelo que tu gastou no cartão.']],
  regras:[['Vale até','31/12/2026'],['Pra quem','Maiores de 18 anos'],['Pontos','Caem todo dia 10']]},
 'Rota Gaúcha':{ic:'plane',bg:'#EDEDED',ramo:'viagens',of:'Excursão',preco:'A partir de R$ 690',per:'',pts:'+200 pts',
  desc:'Pacotes pros jogos fora de casa: ônibus ou avião, hotel e o ingresso no setor visitante.',clube:'R$ 30 de cada pacote vão pro Inter.',
  passos:[['Ativa aqui','O Inter+ manda teu CPF pra Rota Gaúcha.'],['Escolhe o pacote','No site deles, pelo jogo que tu quer.'],['Ganha os pontos','Os 200 pontos caem depois da viagem.']],
  regras:[['Vale até','31/12/2026'],['Pra quem','Sócios e torcedores com CPF'],['Pontos','Uma vez por viagem']]}
};
const MO13_PNOW=()=>{const s=MO13_ST();return MO13_PAR[s.parceiro]?s.parceiro:'Conecta Sul'};
const MO13_ATIVA=n=>!!((MO13_ST().ofertas||{})[n])||MO13_V()==='ok';
const MO13_PTS=()=>MO13_NUM(MO13_ST().pts??1250)+' pts';
HF.P18=()=>{const n=MO13_PNOW(),o=MO13_PAR[n],ok=MO13_ATIVA(n);const curto=o.pts.length<10;return `<div class="scr mo13-p18 ${ok?'mo13-ok':''}">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),`<span class="tag wh mo13-pts"><i></i>${MO13_PTS()}</span>`)}
${ok?`<div class="mo13-okt" style="top:122px">${TT('Oferta','ativada!','position:relative;left:0;top:0')}${OKC(80)}</div>`:TT(n,o.of,'top:122px')}
${SHEET(234,`<div class="col" style="padding:30px 22px 0;gap:14px">
<div class="row" style="gap:12px"><span class="mo13-lg" style="background:${o.bg}"><span>${i(o.ic)}</span></span><div class="col grow" style="gap:2px;min-width:0"><b class="ln" style="font-size:15px">${n}</b><span class="pa">Parceiro do Inter+ · ${o.ramo}</span></div><span class="tag w2 mo13-tg">${o.pts}</span></div>
${ok?`<p class="mo13-okp">${i('check','s')}<span><b>Tá ativada.</b> Agora contrata na ${n} com o teu CPF até 10/12 pra ganhar os pontos.</span></p>`:''}
<div class="mo13-pr"><b class="price">${o.preco}</b>${o.per?`<span class="pa">${o.per}</span>`:''}</div>
<p class="pb" style="margin-top:-6px">${o.desc}</p>
<div class="hint">${i('ball','s')}<span>${o.clube}</span></div>
<h3 class="tw" style="font-size:18px;margin-top:4px">Como funciona</h3>
<ol class="mo13-st">${o.passos.map(([a,b],k)=>`<li class="${ok&&!k?'ok':''}"><span class="mo13-sn">${ok&&!k?i('check','s'):k+1}</span><div class="col" style="gap:2px"><b class="ln" style="font-size:14px">${a}</b><span class="pa">${b}</span></div></li>`).join('')}</ol>
<h3 class="tw" style="font-size:18px;margin-top:4px">Regras</h3>
<div class="mo13-kv">${o.regras.map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('')}</div>
<p class="pa" style="padding-bottom:118px">Quem cobra e atende é a ${n}. O Inter+ só passa teu CPF quando tu ativa.</p>
</div>
<div class="mo13-bar">${ok?`<div class="btn mo13-go" role="button" tabindex="0" style="width:100%">${MO13_SVG(MO13_P.open)}<span>Abrir a ${n}</span></div>`:`<div class="btn mo13-go" role="button" tabindex="0" style="width:100%">${i('gift')}<span>Ativar oferta${curto?' · '+o.pts:''}</span></div>`}</div>`)}${HI(1)}</div>`};

/* ============ navegação nova (as listas antigas de U04 e P12 repetidas inteiras) ============ */
window.R13L({
 U06:[['@.mo13-sq','U07'],['@.mo13-vc.vz','J01']],
 U07:[['@.mo13-who','U06'],['Ver perfil','U06'],['@.mo13-more .mo13-sq','U07']],
 P18:[['@.mo13-pts','P01']],
 U04:[['@.ds7-sug:first-child','F01'],['@.ds7-sug:nth-child(3)','P09'],['@.ds7-sr','I04'],['@.ds7-sug:nth-child(2) .ds7-ring','U06'],['Rafael Souza','U06'],['@.ds7-exp>span:not(:nth-child(3))','U07']],
 P12:[['@.dev5-pts','P01'],['@.dev5-ban','P11'],['@.dev5-of','P18']]
});

/* ============ comportamento (no app: ctl em flows4.js) ============ */
(()=>{const A=window.AP;if(!A||!A.ctl)return;
 const {$$,on,toast,nav,save,sheet,share,calm,refresh,busy}=A;
 const EZ='cubic-bezier(.2,.8,.2,1)';
 /* prévia: ?v=novo mostra a conta nova */
 if(MO13_V()==='novo'&&!A.st.novo){A.contaNova({logged:true,adversario:'min'})}
 const st=()=>{const s=A.st;s.segue=s.segue||{};s.guardado=s.guardado||{};s.curt=s.curt||{};s.ofertas=s.ofertas||{};return s};
 const pop=x=>{if(!x||calm())return;x.classList.remove('ap-pop');void x.offsetWidth;x.classList.add('ap-pop')};
 /* número que rola: o velho sobe e some, o novo vem de baixo (230 ms) */
 const roll=(el,txt)=>{if(!el)return;if(calm()||!el.animate){el.textContent=txt;return}
  el.animate([{transform:'none',opacity:1},{transform:'translateY(-7px)',opacity:0}],{duration:90,easing:'linear'}).onfinish=()=>{el.textContent=txt;el.animate([{transform:'translateY(7px)',opacity:0},{transform:'none',opacity:1}],{duration:140,easing:EZ})}};
 /* a foto cresce do quadradinho até o lugar dela na memória aberta */
 const voa=(from,src)=>{if(calm())return;window.__mo13z={r:from.getBoundingClientRect(),src}};
 const pousa=el=>{const z=window.__mo13z;window.__mo13z=null;if(!z||calm())return;
  requestAnimationFrame(()=>{const vp=el.parentElement;if(!vp)return;
   const olds=[...vp.children].filter(c=>c!==el);olds.forEach(o=>o.getAnimations().forEach(a=>{a.onfinish=null;a.oncancel=null;a.cancel()}));
   [el,...el.querySelectorAll('*')].forEach(x=>x.getAnimations().forEach(a=>a.finish()));
   const t=el.querySelector('.mo13-photo');if(!t){olds.forEach(o=>o.remove());return}
   const r=t.getBoundingClientRect();if(!r.width||!r.height){olds.forEach(o=>o.remove());return}
   const c=document.createElement('div');c.className='mo13-fly';c.setAttribute('aria-hidden','true');c.innerHTML=`<img src="${z.src}" alt="" style="display:block;width:100%;height:100%;object-fit:cover">`;
   Object.assign(c.style,{position:'fixed',zIndex:9999,overflow:'hidden',pointerEvents:'none',margin:0,left:z.r.left+'px',top:z.r.top+'px',width:z.r.width+'px',height:z.r.height+'px'});document.body.appendChild(c);
   t.style.visibility='hidden';
   el.animate([{opacity:0},{opacity:1}],{duration:200,easing:'linear'});
   const a=c.animate([{left:z.r.left+'px',top:z.r.top+'px',width:z.r.width+'px',height:z.r.height+'px'},{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'}],{duration:300,easing:EZ,fill:'forwards'});
   const fim=()=>{t.style.visibility='';c.remove();olds.forEach(o=>o.remove())};a.onfinish=fim;a.oncancel=fim})};
 const abre=(q,replace)=>{const p=q.dataset.p,k=+q.dataset.k;const s=st();s.memOutra={p,k};s.torcedor=p;save();const im=q.querySelector('img');if(im)voa(im,im.getAttribute('src'));nav('U07',replace?{replace:true}:{})};
 /* seguir (U06 e U07) */
 const seguir=(el,b)=>{const p=b.dataset.p,P=MO13_PE[p],s=st(),on=!s.segue[P.nome];s.segue[P.nome]=on;save();
  $$('.mo13-fo[data-p="'+p+'"]',el).forEach(x=>{x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);x.lastElementChild.textContent=on?'Seguindo':'Seguir';const ic=x.querySelector('svg');if(ic)ic.outerHTML=A.I(on?'check':'userplus');pop(x.querySelector('svg'))});
  $$('.mo13-seg',el).forEach(n=>roll(n,MO13_NUM(P.seg+(on?1:0))));
  toast(on?'Tu tá seguindo '+P.pn+'. As memórias novas aparecem no teu Início.':'Deixou de seguir '+P.pn+'.')};
 /* curtir, guardar, compartilhar, mais (cada memória) */
 const post=(el,a)=>{const p=a.dataset.p,k=+a.dataset.k,P=MO13_PE[p],m=P.mem[k],s=st();
  const lk=a.querySelector('.mo13-lk'),gu=a.querySelector('.mo13-gu'),sh=a.querySelector('.mo13-sh'),mr=a.querySelector('.mo13-mr');
  const curtir=(forca)=>{const was=!!s.curt[p+k];if(forca&&was){pop(lk.querySelector('svg'));return}const now=!was;s.curt[p+k]=now;save();lk.classList.toggle('ap-on',now);lk.setAttribute('aria-pressed',now);pop(lk.querySelector('svg'));roll(lk.querySelector('.mo13-n'),MO13_NUM(m[7]+(now?1:0)))};
  if(lk)on(lk,()=>curtir());
  if(gu)on(gu,()=>{const key='o'+p+k,now=!s.guardado[key];s.guardado[key]=now;save();gu.classList.toggle('ap-on',now);gu.setAttribute('aria-pressed',now);pop(gu.querySelector('svg'));toast(now?'Guardada nas tuas salvas.':'Tirada das salvas.')});
  if(sh)on(sh,()=>share('Olha essa memória '+P.doa+' no Inter+','https://inter.plus/@'+P.ar));
  if(mr)on(mr,()=>maisPost(P));
  /* dois toques na foto também curtem */
  const ph=a.querySelector('.mo13-media');let t0=0;if(ph&&lk)ph.addEventListener('click',e=>{const t=Date.now();if(t-t0<320){curtir(true);t0=0}else t0=t});
  const who=a.querySelector('.mo13-who');if(who&&!who.dataset.go)on(who,()=>{s.torcedor=p;save();nav('U06')})};
 const maisPost=P=>sheet({t:'Memória '+P.doa,body:`<button class="ap-row" data-a="d"><span class="ic">${A.I('alert')}</span><span class="grow"><b>Denunciar memória</b><small>A equipe do Inter+ olha em até 24 h</small></span></button><button class="ap-row" data-a="s"><span class="ic">${A.I('eyeoff')}</span><span class="grow"><b>Não mostrar mais ${P.doa}</b><small>Some do teu Início, sem avisar ${P.ele}</small></span></button>`,open:(r,c)=>$$('[data-a]',r).forEach(b=>b.onclick=()=>{c();toast(b.dataset.a==='d'?'Denúncia enviada. Obrigado por avisar.':'Pronto. As memórias '+P.doa+' não aparecem mais no teu Início.')})});
 const maisPerfil=P=>sheet({t:P.nome,s:'@'+P.ar,body:`<button class="ap-row" data-a="s"><span class="ic">${A.I('eyeoff')}</span><span class="grow"><b>Silenciar ${P.pn}</b><small>Some do teu Início, sem avisar ${P.ele}</small></span></button><button class="ap-row" data-a="d"><span class="ic">${A.I('alert')}</span><span class="grow"><b>Denunciar perfil</b><small>A equipe do Inter+ olha em até 24 h</small></span></button><button class="ap-row" data-a="b"><span class="ic">${A.I('lock')}</span><span class="grow"><b>Bloquear</b><small>${P.ele==='ele'?'Ele':'Ela'} não vê mais o teu perfil</small></span></button>`,open:(r,c)=>$$('[data-a]',r).forEach(b=>b.onclick=()=>{c();toast({s:P.pn+' silenciad'+(P.ele==='ele'?'o':'a')+'.',d:'Denúncia enviada. Obrigado por avisar.',b:P.pn+' bloquead'+(P.ele==='ele'?'o':'a')+'.'}[b.dataset.a])})});
 const jogos=p=>{const P=MO13_PE[p],js=[];P.mem.forEach(m=>{if(m[8]&&!js.find(x=>x[0]===m[4]))js.push([m[4],m[5]])});const extra=[['Inter 3 x 1 Baía','25/10/2025'],['Inter 2 x 1 Minuano','04/10/2025'],['Inter 2 x 2 Serrano','13/09/2025']];
  sheet({t:'Últimos jogos juntos',s:'Tu e '+(P.ele==='ele'?'o ':'a ')+P.pn+': '+MO13_JJ(p)+' jogos no Beira-Rio',body:js.concat(extra).slice(0,Math.min(5,MO13_JJ(p))).map(([a,b])=>`<button class="ap-row" data-go="J01"><span class="ic">${A.I('ticket')}</span><span class="grow"><b>${a}</b><small>${b} · Inferior Norte</small></span></button>`).join(''),open:(r,c)=>$$('[data-go]',r).forEach(b=>b.onclick=()=>{c();toast('Esse jogo já passou. As memórias dele ficam no perfil.')})})};

 /* U06 */
 A.ctl('U06',el=>{const scr=el.querySelector('.mo13-u6');if(!scr)return;const p=MO13_WHO(),P=MO13_PE[p];
  $$('.mo13-fo',el).forEach(b=>on(b,()=>seguir(el,b)));
  $$('.mo13-sq',el).forEach(q=>on(q,()=>abre(q)));
  const vc=el.querySelector('.mo13-vc:not(.vz)');if(vc)on(vc,()=>jogos(p));
  on(el.querySelector('.rbtn[data-ic=share]'),()=>share('Segue '+(P.ele==='ele'?'o ':'a ')+P.pn+' no Inter+','https://inter.plus/@'+P.ar));
  on(el.querySelector('.rbtn[data-ic=more]'),()=>maisPerfil(P));
  /* entrada: as fotos da grade aparecem em sequência (só opacidade) */
  if(!calm())$$('.mo13-grid .mo13-sq',el).slice(0,9).forEach((q,k)=>q.animate([{opacity:0},{opacity:1}],{duration:200,delay:180+k*28,easing:'linear',fill:'backwards'}));
 });
 /* U07 */
 A.ctl('U07',el=>{const {p}=MO13_MEM(),P=MO13_PE[p];
  $$('.mo13-fo',el).forEach(b=>on(b,()=>seguir(el,b)));
  $$('.mo13-post',el).forEach(a=>post(el,a));
  $$('.mo13-more .mo13-sq',el).forEach(q=>on(q,()=>abre(q,true)));
  const vp=el.querySelector('.mo13-vp');if(vp)on(vp,()=>{st().torcedor=p;save();nav('U06')});
  on(el.querySelector('.rbtn[data-ic=more]'),()=>maisPost(P));
  pousa(el);
 });
 /* P18 */
 A.ctl('P18',el=>{const n=MO13_PNOW(),o=MO13_PAR[n],s=st(),b=el.querySelector('.mo13-go');
  if(window.__mo13ok){window.__mo13ok=false;if(!calm()){const ok=el.querySelector('.okc');if(ok)ok.animate([{transform:'scale(.4)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.3,1.4,.5,1)'});
   const sn=el.querySelector('.mo13-st li.ok .mo13-sn');if(sn)sn.animate([{transform:'scale(.5)'},{transform:'scale(1.15)',offset:.6},{transform:'none'}],{duration:360,delay:220,easing:EZ,fill:'backwards'});
   const tt=el.querySelector('.mo13-okt .tt');if(tt)tt.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:EZ})}}
  if(!b)return;
  if(MO13_ATIVA(n)){on(b,()=>toast('Abrindo a '+n+'… (na versão final, abre o site ou o app deles)'));return}
  on(b,()=>{if(b.classList.contains('busy'))return;busy(b,A.wait?A.wait(650):new Promise(r=>setTimeout(r,650))).then(()=>{s.ofertas[n]=true;save();
   const fim=()=>{window.__mo13ok=true;refresh();toast('Oferta ativada! Os pontos caem quando tu contratar.')};
   const scr=el.querySelector('.scr');if(calm()||!scr){fim();return}
   /* v1.14: o topo segue vermelho; o título sai e volta com o ✓ verde */
   const tt=scr.querySelector('.tt');if(!tt){fim();return}
   tt.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).onfinish=fim})});
 });

 /* entradas: U04 → U06/U07 e P12 → P18 (no app, trocam as janelinhas de hoje) */
 const solta=x=>{const c=x.cloneNode(true);x.replaceWith(c);return c};
 A.ctl('U04',el=>{
  $$('.ds7-sug',el).forEach(c=>{const nm=(c.querySelector('b')||{}).textContent||'';const p=Object.keys(MO13_PE).find(k=>MO13_PE[k].nome===nm);if(!p)return;
   [c.querySelector('.ds7-ring'),c.querySelector('b')].forEach(x=>{if(!x)return;const y=solta(x);on(y,()=>{st().torcedor=p;save();nav('U06')})})});
  const map={'aerea_v.jpg':'rafa','fachada_noite.jpg':'rafa','tunel.jpg':'julia','coletiva.jpg':'julia'};
  $$('.ds7-exp>span',el).forEach(sp=>{const im=sp.querySelector('img');if(!im)return;const f=im.getAttribute('src').replace('img/',''),p=map[f];if(!p)return;const k=MO13_PE[p].mem.findIndex(m=>m[0]===f);if(k<0)return;
   const y=solta(sp);y.dataset.p=p;y.dataset.k=k;y.setAttribute('aria-label','Abrir: '+MO13_PE[p].mem[k][1]);on(y,()=>abre(y))});
 });
 A.ctl('P12',el=>{$$('.dev5-of',el).forEach(c=>{const n=(c.querySelector('.dev5-ofn')||{}).textContent||'';if(!MO13_PAR[n])return;const y=solta(c);on(y,()=>{st().parceiro=n;save();nav('P18')})})});
})();

window.R13L({"U06": [["@.mo13-sq", "U07"], ["@.mo13-vc.vz", "J01"]], "U07": [["@.mo13-who", "U06"], ["Ver perfil", "U06"], ["@.mo13-more .mo13-sq", "U07"]], "P18": [["@.mo13-pts", "P01"]], "U04": [["@.ds7-sug:first-child", "F01"], ["@.ds7-sug:nth-child(3)", "P09"], ["@.ds7-sr", "I04"], ["@.ds7-sug:nth-child(2) .ds7-ring", "U06"], ["Rafael Souza", "U06"], ["@.ds7-exp>span:not(:nth-child(3))", "U07"]], "P12": [["@.dev5-pts", "P01"], ["@.dev5-ban", "P11"], ["@.dev5-of", "P18"]]});
})();

/* ======================= Rodada 16 · d2 C (UX) · Início mais completo, com rolagem =======================
   Pedido do Mestre (07/12): "A home pode ser melhor explorada carregando mais informações habilitando a rolagem".
   Versão C aprovada: no vermelho só o jogo; a folha branca (que rola como as outras telas compridas, Rodada 11 · d1 C)
   começa logo abaixo com "Pra ti agora" (pendências com prazo, deslizando pro lado), pontos e os 4 atalhos, uma fileira
   por assunto (Ganha pontos, Na Loja, Pra ver e ouvir), Teu clube em 4 quadrados e "Tudo do Inter no Mais".
   Só telas que já existem; cada peça leva a uma delas (data-go + R13L). Conta nova (novo.js): nada da conta de exemplo,
   "Pra ti agora" com os primeiros passos (palpite, primeiros pontos, virar sócio).
   No Mapa (sem o app.js) a folha mostra a conta de exemplo, fixa. */
(function(){
'use strict';
const A=window.AP||{},H=FC.H,{i,IMG,SHEET}=H;
const esc=A.esc||(t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const num=A.num||(v=>Number(v).toLocaleString('pt-BR'));
const brl=A.brl||(v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}));
const brl0=A.brl0||(v=>Number.isInteger(+v)?'R$ '+Number(v).toLocaleString('pt-BR'):brl(v));
/* Mapa: conta de exemplo (a mesma do SEED do app) e os 4 produtos da fileira */
const MAPA_ST={pts:1250,palpite:{ok:false},contas:[{t:'Mensalidade · outubro',s:'Venceu 05/11',v:79.9,k:'men'},{t:'Mensalidade · novembro',s:'Vence 05/12',v:79.9,k:'men'}],
 cart:[{p:389,q:1},{p:349,q:1},{p:249,q:1}]};
const MAPA_P={cam1:{t:'Camisa I 2026',card:'camisa_home.webp',p:349,socio:297},cam2:{t:'Camisa II 2026',card:'camisa_away.webp',p:349,socio:297},
 inf:{t:'Camisa I Infantil',card:'camisa_home.webp',p:249,socio:212},bola:{t:'Bola oficial',ic:'ball',p:199,socio:169}};
const DD=()=>A.D?A.D():(A.st||MAPA_ST);
const GO=(g,lbl,k)=>`data-go="${g}" data-r16="${k}" role="link" tabindex="0" aria-label="${esc(lbl)}"`;
const HD=(t,mais)=>`<div class="r16h-hd"><h3>${t}</h3>${mais?`<span class="r16h-mais" ${GO(mais[1],mais[2]||mais[0],mais[3]||'mais-'+mais[1])}>${mais[0]}${i('chev','s')}</span>`:''}</div>`;

/* ---------- o que tem pra mostrar (lê a conta: exemplo do Edu ou conta nova) ---------- */
function dados(){
 const s=DD(),nv=!!s.novo,soc=!!(s.socio&&s.socio.ativo);
 const men=(s.contas||[]).filter(c=>c.k==='men'),mtot=men.reduce((t,c)=>t+(+c.v||0),0),atr=men.find(c=>/Venceu/.test(c.s));
 const cart=s.cart||[],nc=cart.reduce((t,c)=>t+(c.q||1),0),ctot=cart.reduce((t,c)=>t+c.p*(c.q||1),0);
 const pal=s.palpite||{},quiz=!!(s.quiz13&&s.quiz13.done);
 const pend=[];
 if(men.length){const mes=atr?String(atr.t.split('·')[1]||'').trim():'';pend.push({k:'men',ic:'user',t:atr?'Mensalidade atrasada':'Mensalidade do sócio',s:(atr?(mes.charAt(0).toUpperCase()+mes.slice(1))+' venceu '+atr.s.replace(/^Venceu /,''):men[0].s)+' · '+(men.length>1?men.length+' em aberto, ':'')+brl(mtot),pz:atr?'Atrasada':'Vence logo',urg:!!atr,go:'S05'})}
 if(!pal.ok)pend.push({k:'pal',ic:'ball',t:'Teu palpite pro domingo',s:'Acertou o placar, ganha 30 pontos',pz:'Fecha no apito',go:'J12'});
 if(nc)pend.push({k:'sac',ic:'bag',t:(nc===1?'1 produto':nc+' produtos')+' na sacola',s:brl0(ctot)+' · falta só pagar',pz:'Guardado',go:'L03'});
 if(nv&&!s.pts&&!quiz)pend.push({k:'pts1',ic:'help',t:'Teus primeiros pontos',s:'Quiz do Inter: 5 perguntas, até 40 pontos',pz:'Rapidinho',go:'P13'});
 if(nv&&!soc)pend.push({k:'soc',ic:'star',t:'Vira sócio do Inter',s:'Compra ingresso 48 h antes e paga menos',pz:'Ver planos',go:'S02'});
 if(!nv)pend.push({k:'lei',ic:'hammer',t:'Leilão da camisa do gol',s:'Lance atual R$ 1.600 · 12 lances',pz:'Termina em 1d 02h',go:'P06'});
 const ganha=[];
 if(!quiz&&!pend.some(p=>p.k==='pts1'))ganha.push({k:'quiz',ic:'help',t:'Quiz do Inter',s:'5 perguntas · até 40 pontos',go:'P13'});
 ganha.push({k:'mis',ic:'trophy',t:'Missões da semana',s:nv?'Vá ao Beira-Rio, palpite e mais':'3 missões até domingo',go:'P02'});
 ganha.push({k:'bol',ic:'ball',t:'Bolão colorado',s:'Rodada 38 · fecha sáb, 23h',go:'P08'});
 ganha.push({k:'ind',ic:'userplus',t:'Indique e ganhe',s:'Ganha a cada amigo que vira sócio',go:'P11'});
 const P=A.PRODUTOS||MAPA_P,prod=['cam1','cam2','inf','bola'].filter(k=>P[k]).map(k=>({k,...P[k],pr:soc?P[k].socio:P[k].p}));
 const clube=nv?[
  {k:'c-soc',ic:'star',t:'Planos de sócio',s:'Escolhe o teu e compra antes',go:'S02'},
  {k:'c-fam',ic:'users',t:'Tua família',s:'Cadastra quem vai contigo',go:'F02'},
  {k:'c-mem',ic:'cam',t:'Tua história',s:'Conta tua primeira memória',go:'U03'},
  {k:'c-par',ic:'tag',t:'Ofertas pra colorados',s:'Parceiros que dão pontos',go:'P12'}]:[
  {k:'c-soc',ic:'star',t:'Sócio Vermelho',s:'Carteirinha e benefícios',go:'S01'},
  {k:'c-fam',ic:'users',t:'Minha família',s:'5 pessoas na conta',go:'F01'},
  {k:'c-mem',ic:'cam',t:'Minha história',s:'Tuas memórias no Beira-Rio',go:'U01'},
  {k:'c-par',ic:'tag',t:'Ofertas pra colorados',s:'Parceiros que dão pontos',go:'P12'}];
 return {s,nv,soc,pend,ganha,prod,clube,pts:+s.pts||0}}

/* ---------- peças ---------- */
const PZ=p=>p.pz?`<span class="r16h-pz${p.urg?' urg':''}">${p.pz}</span>`:'';
const KCARD=p=>`<div class="r16h-k" ${GO(p.go,p.t+'. '+p.s+(p.pz?'. '+p.pz:''),p.k)}><div class="row sp"><span class="oic">${i(p.ic)}</span>${PZ(p)}</div><b>${p.t}</b><span class="pa">${p.s}</span></div>`;
const GCARD=p=>`<div class="r16h-g" ${GO(p.go,p.t+'. '+p.s,p.k)}><span class="oic">${i(p.ic)}</span><b>${p.t}</b><span class="pa">${p.s}</span></div>`;
const PROD=(p,soc)=>`<div class="r16h-p" ${GO('L02',p.t+', '+brl0(p.pr)+(soc?' pra sócio':''),'p-'+p.k)} data-pid="${p.k}"><div class="r16h-pf">${p.card?IMG(p.card,'',p.t):i(p.ic||'bag')}</div><b>${p.t}</b><span class="r16h-pr">${brl0(p.pr)}${soc?' <small>sócio</small>':''}</span></div>`;
const MEDIA=(f,alt,t,s,go,k,tag)=>`<div class="r16h-m" ${GO(go,t+'. '+s,k)}><div class="r16h-mf">${f?IMG(f,'',alt):`<span class="r16h-mi">${i(alt)}</span>`}${tag||''}</div><b>${t}</b><span class="pa">${s}</span></div>`;
const AOVIVO=`<span class="tag rd r16h-live"><i></i>Ao vivo</span>`;
const PTS=d=>{const p=d.pts;return `<div class="r16h-pts" ${GO('P01',num(p)+(p===1?' ponto':' pontos')+(p?'. Faltam '+num(Math.max(0,1300-p))+' pra bola do jogo':'. Faz o quiz ou o check-in pra começar'),'pts')}><span class="oic">${i('star')}</span><div class="col grow"><b>${num(p)+(p===1?' ponto':' pontos')}</b><span class="pa">${p?'Faltam '+num(Math.max(0,1300-p))+' pra bola do jogo':'Faz o quiz ou o check-in pra começar'}</span></div><span class="chv">${i('chev','s')}</span></div>`};
const ATALHOS=d=>`<div class="g4 r16h-at">${[['Ingresso','ticket',d.nv?'J01':'J07'],['Check-in','qr','D01'],['Prêmios','gift','P03'],['Loja','bag','L01']].map(([t,ic,g])=>`<div class="tile r" ${GO(g,t,'at-'+g)}>${i(ic)}<span>${t}</span></div>`).join('')}</div>`;
const FIM=`<div class="r16h-fim" ${GO('I03','Ver tudo do Inter no Mais','fim')}>${i('grid','s')}<span>Tudo do Inter no Mais</span>${i('chev','s')}</div>`;

function folha(d){
 return `<div class="r16h r16h-c">
${HD('Pra ti agora')}<div class="row r16h-car" role="list">${d.pend.map(KCARD).join('')}</div>
${PTS(d)}${ATALHOS(d)}
${HD('Ganha pontos',['Missões','P02','Ver as missões','mis-mais'])}<div class="row r16h-car">${d.ganha.map(GCARD).join('')}</div>
${HD('Na Loja',['Ver a loja','L01'])}<div class="row r16h-car">${d.prod.map(p=>PROD(p,d.soc)).join('')}</div>
${HD('Pra ver e ouvir',['Notícias','N04','Ver todas as notícias'])}<div class="row r16h-car">
${MEDIA('tunel.jpg','Túnel do Beira-Rio','Bastidores: a preparação','Inter TV · 3.214 assistindo','N01','tv',AOVIVO)}
${MEDIA('fachada_noite.jpg','Fachada do Beira-Rio à noite','Treino aberto no Beira-Rio no sábado','Notícia · há 2 min','N05','n1')}
${MEDIA('','radio','Rádio Inter ao vivo','A resenha de hoje','N02','radio')}
${MEDIA('','ball','Gurias jogam a semifinal em casa','Gurias Coloradas · há 1 h','N06','n3')}
${MEDIA('autografada.jpg','Camisa autografada pelo elenco','Leilão: camisa do gol','Termina em 1d 02h','P06','lei2')}</div>
${HD('Teu clube')}<div class="g2 r16h-cl">${d.clube.map(GCARD).join('')}</div>
${FIM}</div>`}

/* ---------- o Início: o jogo no vermelho + a folha ---------- */
const I01_0=HF.I01;
HF.I01=()=>{const h=I01_0();
 try{const d=dados(),t=document.createElement('template');t.innerHTML=h;const f=t.content,scr=f.querySelector('.scr');if(!scr)return h;
  scr.classList.add('r16h-scr','r16h-c');
  /* no vermelho fica só o jogo: pontos e atalhos descem pra folha */
  const col=[...scr.children].find(k=>k.querySelector&&k.querySelector('.g4'));if(col){[...col.children].forEach(k=>{if(k.matches('.g4')||/pontos/.test(k.textContent)&&!k.classList.contains('card'))k.remove()})}
  const menu=scr.querySelector(':scope>.menu');const box=document.createElement('template');box.innerHTML=SHEET(450,folha(d));
  scr.insertBefore(box.content,menu||null);
  const o=document.createElement('div');o.appendChild(f);return o.innerHTML}
 catch(e){console.error('r16d2',e);return h}};

/* a folha começa logo abaixo do jogo; produto abre o Produto (L02) desse item */
if(A.ctl)A.ctl('I01',el=>{const scr=el.querySelector('.scr'),sh=scr&&scr.querySelector(':scope>.sheet');if(!sh)return;
 const col=[...scr.children].find(k=>k!==sh&&k.querySelector&&k.querySelector('.card'));if(col)sh.style.top=Math.round(col.offsetTop+col.offsetHeight+18)+'px';
 A.$$('[data-pid]',sh).forEach(c=>c.addEventListener('click',()=>{A.st.produto=c.dataset.pid;A.save()}));});

/* caminhos novos do Início (somam com os que já existiam) */
window.R13L({I01:[['@[data-r16=men]','S05'],['@[data-r16=pal]','J12'],['@[data-r16=sac]','L03'],['@[data-r16=pts1]','P13'],['@[data-r16=soc]','S02'],['@[data-r16=lei]','P06'],['@[data-r16=lei2]','P06'],
 ['@[data-r16=quiz]','P13'],['@[data-r16=mis]','P02'],['@[data-r16=bol]','P08'],['@[data-r16=ind]','P11'],['@[data-r16^=p-]','L02'],['@[data-r16=n1]','N05'],['@[data-r16=n3]','N06'],
 ['@[data-r16=tv]','N01'],['@[data-r16=radio]','N02'],['@[data-r16=pts]','P01'],['@[data-r16=fim]','I03'],['@[data-r16=mais-L01]','L01'],['@[data-r16=mais-N04]','N04'],
 ['@[data-r16=mis-mais]','P02'],['@[data-r16=c-par]','P12']]});
})();

/* ======================= v1.18 · Inter+ Operação (app separado, pedido direto de 09/12) =======================
   O07 abertura e O08 entrar: as mesmas telas do torcedor (E01/E02), no vinho (.op-vinho troca o --red da tela pelo vinho).
   O personagem da capa (O07) vai ser trocado num segundo momento: pendência na Mesa.
   O09 escolher o posto: provisória. No app nativo, a lista mostra só os postos liberados pro login (perfil de acesso, a confirmar
   com a equipe de integração); aqui aparecem os quatro pra navegar no protótipo.
   O10 painel do clube no celular: o O05 (computador) refeito em coluna; a versão web só do painel vem depois, com o mesmo login. */
(function(){
const {i,IMG,R,SB,BLOBS,SHEET,HI,TT,BTN,BTN2,RB,TAG,CREST}=FC.H;const {FLD,TOPROW}=window.HFH;
const ESC=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DK='background:rgba(255,255,255,.12);color:#fff';

HF.O07=()=>`<div class="scr op-vinho">${BLOBS(0)}${SB()}
${CREST(46,'position:absolute;left:20px;top:58px')}
${IMG('casal.webp','position:absolute;left:50%;transform:translateX(-50%);top:110px;height:420px;width:auto','Personagem da capa (provisório)')}
${R.burst('left:22px;top:180px',-20)}${R.star('right:40px;top:150px',32)}${R.ast('right:28px;top:330px')}${R.arc('left:150px;top:110px')}
${SHEET(500,`<div class="col ac tc" style="padding:42px 30px 0;gap:12px"><h2 class="tw" style="font-size:32px">Inter+ Operação</h2><p class="pa" style="max-width:300px;font-size:13.5px">Portão, bar, segurança e painel do clube num app só, pra quem faz o jogo acontecer.</p>${BTN('Entrar','','width:100%;margin-top:10px')}<span class="pa" style="font-size:12px">Acesso só pra quem trabalha no clube.</span></div>`)}${HI(1)}</div>`;

HF.O08=()=>`<div class="scr op-vinho">${BLOBS(1)}${SB()}
${TOPROW(RB('back'),CREST(46,'margin-top:3px'))}${R.star('right:90px;top:74px',26)}
${TT('Bem-vindo','de volta','top:122px')}
${SHEET(250,`<div class="col" style="padding:40px 22px 0;gap:12px">
${FLD('E-mail ou matrícula','jorge.silva · 048273')}${FLD('Senha','••••••••','eye')}
<span class="lnk" style="align-self:flex-end;margin:-2px 4px 4px">Esqueci minha senha</span>
<div class="or"><i></i><span>ou</span><i></i></div>
<div class="row" style="gap:10px">${BTN2('Google','flex:1')}${BTN2('Apple','flex:1')}</div>
<div class="hint">${i('lock','s')}<span>Na próxima vez, tu entra com a digital ou o rosto.</span></div>
<p class="pa tc" style="margin-top:4px">Ainda sem acesso? <b style="color:#992132">Fala com o teu gestor</b></p>
${BTN('Entrar','','width:100%')}</div>`)}${HI(1)}</div>`;

const POSTOS=[['O01','qr','Portão','Ler os ingressos na entrada'],['O03','food','Bar e loja','Fila de pedidos e entregas'],['O04','shield','Central de segurança','Pedidos de ajuda ao vivo'],['O10','grid_view','Painel do clube','Vendas, sócios e presença']];
HF.O09=()=>`<div class="scr" style="background:#4D0F1A">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px;color:#fff"><div class="row" style="gap:12px"><span class="op9-av">JS</span><div class="col"><b style="font:800 15px Montserrat">Jorge Silva</b><span style="font:500 12.5px Montserrat;opacity:.8">Equipe de jogo · Beira-Rio</span></div></div>${RB('logout',DK)}</div>
${TT('Onde tu','trabalha hoje?','top:122px')}
<div class="op9-list" style="top:222px">${POSTOS.map(([go,ic,t,s])=>`<div class="op9-row" data-op="${go}" role="link" tabindex="0"><span class="op9-ic">${i(ic)}</span><div class="col grow"><b>${t}</b><span>${s}</span></div><span class="op9-go">${i('chev','s')}</span></div>`).join('')}
<p class="op9-note">${i('lock','s')}<span>Na versão final, aparecem só os postos liberados pro teu login.</span></p></div>${HI()}</div>`;

const KPI=[['Check-ins','38.412','de 46.300 vendidos',83],['Vendas do dia','R$ 1,2 mi','ingressos, bar e loja',0],['Pedidos no bar','4.210','12 min de espera média',0],['Sócios em dia','91.768','de 126.947',72]];
const PORT=[['Portão 3',72],['Portão 5',88],['Portão 7',94],['Portão 8',61],['Portão 10',45]];
const VEND=[['Ingresso · Inf. Norte','R$ 60'],['Camisa I 2026','R$ 349'],['Combo bar','R$ 42'],['Vaga A','R$ 40']];
HF.O10=()=>`<div class="scr" style="background:#4D0F1A">${SB()}
<div class="row sp" style="position:absolute;left:20px;right:20px;top:58px">${RB('back',DK)}<span class="tag wh"><i></i>Ao vivo</span></div>
${TT('Painel','do clube','top:122px')}
${SHEET(226,`<div class="col op10" style="padding:28px 20px 0;gap:14px">
<div class="row sp" style="gap:10px"><div class="col"><span class="pa">Dia de jogo · hoje, 18h30</span><b class="op10-jg">Inter x Minuano</b></div>${TAG('Portões abertos','rd')}</div>
<div class="op10-kpis">${KPI.map(([a,b,c,p])=>`<div class="op10-kpi"><span>${a}</span><b>${b}</b><small>${c}</small>${p?`<div class="pbar"><i style="width:${p}%"></i></div>`:''}</div>`).join('')}</div>
<div class="op10-pnl"><b class="ln">Entradas por portão</b>${PORT.map(([p,v])=>`<div class="op10-hb"><span>${p}</span><div class="pbar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join('')}</div>
<div class="op10-pnl"><b class="ln">Últimas vendas</b>${VEND.map(([a,b])=>`<div class="row sp op10-tr"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<p class="op9-note dk">${i('pc','s')}<span>No computador, o mesmo painel abre pela web, com o mesmo login.</span></p>
</div>`)}${HI()}</div>`;

window.R13L({O07:[['Entrar','O08']],O08:[['@[data-ic=back]','O07']],O09:[['@[data-op=O01]','O01'],['@[data-op=O03]','O03'],['@[data-op=O04]','O04'],['@[data-op=O10]','O10']],O10:[['@[data-ic=back]','back']]});

const A=window.AP;if(!A||!A.ctl)return;
const {ctl,on,btnByText,busy,toast,nav,save}=A;
/* entrar: qualquer login entra (simulado) e vai pra escolha do posto */
ctl('O08',el=>{const entrar=b=>busy(b,A.API&&A.API.entrar?A.API.entrar():Promise.resolve()).then(()=>{A.st.logged=true;save();nav('O09',{root:true})});
 ['Entrar','Google','Apple'].forEach(t=>on(btnByText(el,t),entrar));
 const es=[...el.querySelectorAll('.lnk')].find(x=>x.textContent.includes('Esqueci'));if(es)es.addEventListener('click',e=>{e.stopPropagation();toast('A troca de senha é com a TI do clube. Fala com o teu gestor.')});});
/* sair do posto: volta pra abertura */
ctl('O09',el=>{const b=el.querySelector('[data-ic=logout]');if(b){b.setAttribute('role','button');b.setAttribute('aria-label','Sair');b.tabIndex=0;b.addEventListener('click',e=>{e.stopPropagation();A.st.logged=false;save();nav('O07',{root:true})})}});
/* nos postos, voltar leva pra escolha do posto */
ctl('O01,O03,O04',el=>{const b=el.querySelector('[data-ic=back]');if(!b)return;b.addEventListener('click',e=>{if(A.cur!=='O09'&&window.APP_OP){e.stopPropagation();nav('O09',{root:true})}},true)});
})();
