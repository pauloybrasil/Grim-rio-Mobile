// ===== v95 — menu novo, escolha de modo, História (rota do Guerreiro), Coleção, Ranking e Ajustes =====
(function(){
const SB='https://jayfrrquibicrkhcezlk.supabase.co';
const SBK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpheWZycnF1aWJpY3JraGNlemxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NzcwMDIsImV4cCI6MjEwOTA1MzAwMn0.OxkSyMsO1jd82416c0gjqe6xF2fHlIBY8fxseABTzlM';
const D=window.HXD,S=D.S,q=id=>document.getElementById(id);
const IMG=(f,w,h)=>f.startsWith('g:')?`${SB}/storage/v1/render/image/public/gemini/${f.slice(2)}.png?width=${w||720}&height=${h||1280}&resize=cover&quality=72`:f.startsWith('w:')?`${SB}/storage/v1/render/image/public/gemini/${f.slice(2)}?width=1600&quality=75`:`${SB}/storage/v1/render/image/public/gemini/referencias/xadrez/historia-v1/${f}.png?width=${w||720}&height=${h||1280}&resize=cover&quality=72`;
const AUD=c=>`${SB}/storage/v1/object/public/gemini/referencias/xadrez/historia-v1/narracoes/${c}.mp3`;
const CARTA=(n,w,h)=>`${SB}/storage/v1/render/image/public/gemini/referencias/xadrez/cartas-planeta-v1/${n}.png?width=${w||360}&height=${h||540}&resize=cover&quality=72`;
const NUMS={verdelia:'01',aurea:'02',brasao:'03',feralia:'04',nexo:'05',arcania:'06',ossario:'07',ignea:'08',pelagia:'09',micora:'10',terrania:'11',saharion:'12',corsaria:'13',infernia:'14',dracaria:'15',mercantia:'16'};
const cartaDe=id=>CARTA(NUMS[id]+'-'+id);
const ICO={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 col:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="11" height="15" rx="1"/><path d="M8.5 20.5H19V6.5"/><path d="M10.5 8.5l2 2.5-2 2.5-2-2.5z"/></svg>',
 rank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8.5 20h7"/></svg>',
 reg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/></svg>',
 aj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 pcs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 20h6M8 17h8l-1-4h-6zM12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM10 9l-1 4M14 9l1 4"/></svg>',
 tab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16"/><path d="M4 12h16M12 4v16M8 4v16M16 4v16M4 8h16M4 16h16" opacity=".5"/></svg>',
 niv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 20V14M10 20V10M15 20V7M20 20V4"/></svg>',
 som:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
 log:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>'};

// ---------- progresso ----------
const KEY='xg-hist-v1';
let P;try{P=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){P=null}
P=Object.assign({pro:0,br:0,vit:0,der:0,vistas:[],fim:0},P||{});
const salva=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}lgSobeLogo()};
// sequência linear das 33 batalhas da rota de Brasão
// v119 — rotas: Brasão (dados-historia) + Verdélia, Ossário e Nexo (dados-rotas)
P.rp=P.rp||{};P.fr=P.fr||{};P.tu=P.tu||{};
const HR=window.HXR||{};for(const id in HR)Object.assign(S,HR[id].S);Object.assign(S,window.HXS2||{});
if(window.HXBRF){D.acts[D.acts.length-1]=window.HXBRF.fin}
const ACTS0=D.acts;let RID='brasao',ACTS=ACTS0,PRE='BR',FLAT=[],TOTAL=0;
const RNOME=()=>RID==='brasao'?'Brasão':HR[RID].nome,RSUB=()=>RID==='brasao'?'A Espada na Parede · Guerreiro':HR[RID].sub;
const PRof=id=>id==='brasao'?P.br:(P.rp[id]||0),PR=()=>PRof(RID),PRset=v=>{if(RID==='brasao')P.br=v;else P.rp[RID]=v};
const FIMof=id=>id==='brasao'?P.fim:P.fr[id],FIMset=()=>{if(RID==='brasao')P.fim=1;else P.fr[RID]=1};
const TUOK=k=>RID==='brasao'?(k==='magia'?P.tm:P.tl):P.tu[RID+k],TUSET=k=>{if(RID==='brasao'){if(k==='magia')P.tm=1;else P.tl=1}else P.tu[RID+k]=1};
const TOTof=id=>(id==='brasao'?ACTS0:HR[id].acts).reduce((n,a)=>n+a.b.length,0);
function setRota(id){if(id!=='brasao'&&!HR[id])id='brasao';RID=id;P.rota=id;ACTS=id==='brasao'?ACTS0:HR[id].acts;PRE=id==='brasao'?'BR':HR[id].pre;
 FLAT=[];ACTS.forEach((a,ai)=>a.b.forEach((b,bi)=>FLAT.push({ai,bi,opp:b[0],t:b[1],lv:b[2],rule:b[3]||'pod',me:b[4]||null,fin:!!a.fin})));TOTAL=FLAT.length}
setRota(P.rota||'brasao');
const FBM={VE:'verdelia',OS:'ossario',NX:'nexo',BR:'brasao',BR2:'brasao',UD:'verdelia'};
const BGU=(f,w,h)=>{const m=f.match(/^(?:F-)?(VE|OS|NX|BR2|UD)/);return `url("${IMG(f,w,h)}")`+(m?`,url("${CARTA(NUMS[FBM[m[1]]]+'-'+FBM[m[1]],w||720,h||1280)}")`:'')};
const BTI=(i,ph,w,h)=>RID==='duelo'?'':`url("${IMG('g:referencias/xadrez/batalhas-v1/'+RID+'-'+String(i+1).padStart(2,'0')+'-'+ph,w||720,h||1280)}")`;
const preDe=(ai,bi)=>{const a=ACTS[ai];if(a.fin)return bi===0?['F-00','F-'+PRE+'.1']:['F-'+PRE+'.'+(bi+1)];return [bi===0?`${PRE}-${ai+1}.00`:`${PRE}-${ai+1}.${String(bi+1).padStart(2,'0')}`]};
const posDe=ai=>ACTS[ai].fin?(RID==='duelo'?['F-UD','F-99']:['F-'+PRE,'F-98']):[`${PRE}-${ai+1}.FIM`];
const RULE={sem:'sem poder',mag:'com mágicas',pod:'com poder do líder',lid:'com poder do líder',tud:'com mágicas e poder'};
const INV=()=>RID!=='brasao'&&RID!=='duelo'&&HR[RID]&&!!HR[RID].inv,INVI=()=>INV()&&!!HR[RID].invimg,K1=()=>INV()?'lider':'magia',K2=()=>INV()?'magia':'lider';
const atoDe=i=>i>=TOTAL?ACTS.length-1:FLAT[i].ai;
function resumo(){if(PR()>=TOTAL)return RNOME()+' · história concluída';const f=FLAT[PR()];const a=ACTS[f.ai];return `${RNOME()} · ${a.n} · ${PR()}/${TOTAL}`}

// ---------- menu novo ----------
const menu=q('menu');
menu.innerHTML=`<div class="topbar"><button class="ico" id="mPerfil" aria-label="Perfil">${ICO.user}</button><button class="ico" id="mAj" aria-label="Ajustes">${ICO.aj}</button><button id="mRegras" hidden></button></div>
 <div class="mA-art"></div>
 <div class="mA"><div class="xm-k">XADREZ DE</div><h1 class="xm-t">Grimório</h1><div class="xm-l"></div>
  <button class="xm-p" id="jogar">Jogar</button>
  <button class="xm-h" id="histBtn"><b>História</b><small id="mHist"></small></button>
  <button class="xm-o" id="jogar2">2 jogadores no mesmo aparelho</button>
  <div class="xm-b"><button id="colBtn">${ICO.col}Coleção</button><button id="rankBtn">${ICO.rank}Ranking</button><button id="mRegras2">${ICO.reg}Regras</button><button id="ajBtn">${ICO.aj}Ajustes</button></div>
 </div>`;
const atualizaMenu=()=>{q('mHist').textContent=resumo();const f=FLAT[Math.min(PR(),TOTAL-1)];const c=preDe(f.ai,f.bi)[0];q('histBtn').style.setProperty('--hxa',BGU(S[c].i[0],480,300))};
atualizaMenu();
q('mRegras2').onclick=()=>openPanel('regras');q('mRegras').onclick=()=>openPanel('regras');
q('jogar2').onclick=()=>{HX.run=null;ME='w';autoPick('2p')};
q('jogar').onclick=()=>abre('modo');
q('histBtn').onclick=entraHist;
q('colBtn').onclick=()=>abre('colecao');
q('rankBtn').onclick=()=>abre('ranking');q('mPerfil').onclick=()=>abre('ranking');
q('ajBtn').onclick=()=>abre('ajustes');q('mAj').onclick=()=>abre('ajustes');

// ---------- telas ----------
const phone=q('phone');
function tela(id,html){let s=q(id);if(!s){s=document.createElement('section');s.className='scr hx-scr';s.id=id;phone.appendChild(s)}s.innerHTML=html;return s}
const topo=(t,sub,back)=>`<div class="hx-top"><button class="ico" data-bk="${back||'menu'}" aria-label="Voltar">${ICO.back}</button><div class="tt"><h2>${t}</h2>${sub?`<small>${sub}</small>`:''}</div><span style="width:44px"></span></div>`;
phone.addEventListener('click',e=>{const b=e.target.closest('[data-bk]');if(b){e.stopPropagation();const k=b.dataset.bk;if(k==='menu'){HX.run=null;show('menu')}else abre(k)}});
const HX=window.HX={run:null};
function abre(k){({modo:telaModo,hist:telaHist,trilha:telaTrilha,colecao:telaCol,ranking:telaRank,ajustes:telaAj})[k]();show(k)}
{const o=show;show=function(id){const r=o.apply(this,arguments);if(['modo','hist','trilha','colecao','ranking','ajustes'].includes(id))music('menu');else if(id==='cena')muStop(.8);if(id==='menu')atualizaMenu();return r}}

const DUO=window.DUO=(a,b)=>`background:url('${CARTA(NUMS[a]+'-'+a,400,600)}') left 32%/50.4% auto no-repeat,url('${CARTA(NUMS[b]+'-'+b,400,600)}') right 32%/50.4% auto no-repeat,#10262e`;
const CAPA=()=>{try{return localStorage.getItem('xg-capa')||''}catch(e){return''}};
function capaApply(){const c=CAPA(),u=c&&NUMS[c]?CARTA(NUMS[c]+'-'+c,720,1080):'';const e=document.getElementById('entrar');if(e)e.style.backgroundImage=u?`url('${u}')`:'';const m=q('modo');if(m)m.style.setProperty('--capa',`url('${u||CARTA(NUMS.brasao+'-brasao',720,1080)}')`)}
setTimeout(capaApply,0);
function telaModo(){const f=FLAT[Math.min(PR(),TOTAL-1)];
 tela('modo',`${topo('Jogar')}<div class="hx-body"><div class="hx-modo">
 <button class="hx-mc" id="mdH" style='--img:${BGU(S[preDe(f.ai,f.bi)[0]].i[0],720,420)}'><b>História</b><small>${resumo()}</small></button>
 <button class="hx-mc" id="mdL" style="--img:url('${IMG('P-00-4-tabuleiro-vazio',720,420)}')"><b>Partida livre</b><small>Contra a máquina · escolha o planeta</small></button>
 <button class="hx-mc sm" id="md2" style="${DUO('brasao','ossario')}"><b>2 jogadores</b><small>No mesmo aparelho</small></button></div></div>`);
 capaApply();q('mdH').onclick=entraHist;q('mdL').onclick=()=>{HX.run=null;openLado()};q('md2').onclick=()=>{HX.run=null;ME='w';autoPick('2p')}}

function entraHist(){if(!P.pro){cenas(['P-00'],()=>{P.pro=1;salva();abre('hist')},'Prólogo');return}abre('hist')}
function telaHist(){const rot=[['brasao','Guerreiro','Brasão'],['verdelia','Elfa','Verdélia'],['ossario','Necromante','Ossário'],['nexo','Ciborgue','Nexo']];
 tela('hist',`${topo('História','Escolha a rota')}<div class="hx-body">
 <button class="hx-pro" id="hPro" style="background-image:url('${IMG('P-00-1-galaxia',720,300)}')"><span class="hx-play">${ICO.play}</span><span><b>Prólogo</b><small>O Ano da Convocação</small></span></button>
 ${(()=>{const ok4=['brasao','verdelia','ossario','nexo'].every(id=>FIMof(id));const pr=PRof('duelo');return `<button class="hx-pro hx-ud ${ok4?'':'lk'}" id="hUD" style="background-image:url('${IMG('UD-1-v2',720,300)}')"><span class="hx-play">${ok4?ICO.play:ICO.lock}</span><span><b>O Último Duelo</b><small>${ok4?(pr>=1?'Concluído':'Verdélia contra Nexo'):'Termine as quatro rotas'}</small></span></button>`})()}<div class="hx-rg">${rot.map(([id,cl,n])=>{const on=id==='brasao'||!!HR[id],T0=on?TOTof(id):1,pr=on?PRof(id):0,pc=Math.round(pr/T0*100);return `<button class="hx-rc ${on?'on':'lk'} ${id===RID?'cur':''}" data-rota="${id}" style="--ts:${RG[id][1]};background-image:url('${cartaDe(id)}')">${on?'':`<span class="hx-lock">${ICO.lock}</span>`}<b>${cl}</b><small>${on?(pr>=T0?'Concluída':`${n} · ${pr}/${T0}`):`${n} · em breve`}</small>${on?`<div class="bar"><i style="width:${pc}%"></i></div>`:''}</button>`}).join('')}</div></div>`);
 q('hPro').onclick=()=>cenas(['P-00'],()=>abre('hist'),'Prólogo');q('hUD').onclick=()=>{if(!['brasao','verdelia','ossario','nexo'].every(id=>FIMof(id))){toast('Termine as quatro rotas para liberar');return}setRota('duelo');salva();atualizaMenu();abre('trilha')};
 q('hist').querySelectorAll('[data-rota]').forEach(b=>b.onclick=()=>{const id=b.dataset.rota;if(id==='brasao'||HR[id]){setRota(id);salva();atualizaMenu();abre('trilha')}else toast('Esta rota chega nas próximas versões')})}

function telaTrilha(){let h=topo(RNOME(),RSUB(),'hist')+'<div class="hx-body" id="trB"><div class="hx-tut"'+(RID==='duelo'?' hidden':'')+'><button data-tu="magia"><b>A J Q K</b><span>Cartas mágicas</span></button><button data-tu="lider"><b>+1</b><span>Poder do líder</span></button></div>';let k=0;
 ACTS.forEach((a,ai)=>{const lk=k>PR();const c0=preDe(ai,0);h+=`<div class="hx-act ${lk?'lk':''}" style='background-image:${BGU(S[c0[c0.length-1]].i[0],720,360)}'><small>${a.n}</small><b>${a.t}</b></div><div class="hx-nodes">`;
  a.b.forEach((b,bi)=>{const i=k++;const st=i<PR()?'ok':i===PR()?'cur':'lk';const tag=a.fin?(RID==='duelo'?'Último duelo':['Primeiro rei','Segundo rei','Último rei'][bi]):(ai===0?RULE[b[3]]:'Batalha '+(bi+1));
   h+=`<button class="hx-n ${st}" data-i="${i}"><span class="c">${st==='ok'?ICO.ok.replace('<svg','<svg width="20" height="20"'):bi+1}</span><span class="x"><b>${b[1]}</b><small>${tag}</small></span>${st==='cur'?'<span class="go">LUTAR</span>':st==='ok'?`<span class="ar">${ICO.play}</span>`:''}</button>`});
  h+='</div>'});
 h+=`<div class="hx-end">${PR()>=TOTAL?(RID==='duelo'?'Fim do ano':'Rota concluída'):(RID==='duelo'?'O último duelo do ano':'Fim da rota de '+RNOME())}</div></div>`;
 const s=tela('trilha',h);
 s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>noTrilha(+b.dataset.i));s.querySelectorAll('[data-tu]').forEach(b=>b.onclick=()=>tutorial(b.dataset.tu,()=>abre('trilha')));
 setTimeout(()=>{const c=s.querySelector('.hx-n.cur'),bd=q('trB');if(c&&bd)bd.scrollTop+=c.getBoundingClientRect().top-bd.getBoundingClientRect().top-bd.clientHeight/2},60)}
function noTrilha(i){if(i>PR()){toast('Vença a batalha anterior para liberar');return}const f=FLAT[i];
 if(i===PR()){cenas(XB(preDe(f.ai,f.bi),i,0),()=>missao(i),ACTS[f.ai].n+' · '+f.t);return}
 pop(`<h4>${f.t}</h4><button class="primary" data-o="c">Rever a cena</button><button class="sec" data-o="j">Jogar de novo</button>${f.bi===ACTS[f.ai].b.length-1?'<button class="sec" data-o="f">Rever o fim do ato</button>':''}<button class="sec" data-o="x">Fechar</button>`,o=>{if(o==='c')cenas(XB(preDe(f.ai,f.bi),i,0),()=>abre('trilha'),ACTS[f.ai].n);else if(o==='j')missao(i);else if(o==='f')cenas(XB(posDe(f.ai),i,1),()=>abre('trilha'),ACTS[f.ai].n)})}
function pop(html,fn){const d=document.createElement('div');d.className='hx-pop';d.innerHTML=`<div>${html}</div>`;document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('[data-o]');if(b||e.target===d){d.remove();if(b&&b.dataset.o!=='x')fn(b.dataset.o)}}}

// ---------- batalha da história ----------
let LV0=null;
const MOTIVO=["Skarn, chefe dos Bárbaros, subiu a escadaria e exigiu o Grimório de Brasão. Pela lei antiga, quem vencer no tabuleiro fica com o livro. Defenda o Grimório sem tirar a espada da parede.", "A Pele e Pintura voltou com o dobro de guerreiros, envergonhada da derrota. Vença de novo, ainda sem tirar a espada da parede.", "O Grimório entregou à Escrivã as cartas mágicas de Brasão. O Gelo Vivo desce o fiorde: pela primeira vez, lute com as mágicas. Elas chegam à sua mão quando você captura uma peça.", "O Gelo Vivo não sente as mágicas e ataca de novo. Segure a muralha enquanto Tibo descobre por que os Bárbaros olham o céu com medo.", "O Grimório revelou o poder do líder: os guerreiros lutam juntos. Skarn vem com os Corvos ver se Aldren é mesmo um líder. Ataque com mais de uma peça no mesmo alvo para somar as forças.", "Com o poder do líder desperto, Aldren chamou as cinco tribos para a última partida. Vença para unir Bárbaros e castelo contra a Fome.", "Mortos de Ossário marcham pelas geleiras com Vaelith, o Profeta, que quer oferecer o Grimório de Brasão à Fome. Detenha os mortos no fiorde.", "Morvane, a Necromante-Mor, apareceu no gelo dizendo que caça o Profeta. Para Brasão, quem anda com os mortos é inimigo: vença e prenda Morvane.", "Vaelith voltou com ainda mais mortos. Com Morvane presa na cripta, Brasão defende o castelo sozinho.", "Aldren libertou Morvane para lutar ao lado de Brasão por uma tarde. Enfrente Vaelith e o exército dos mortos e expulse o Profeta do fiorde.", "Os drones de Nexo encheram o céu: a Diretora Sora-7 quer comprar o Grimório e Aldren recusou. Derrube os drones antes que varram Brasão.", "Os drones voltaram de noite e levaram Bram, o gigante. Lute contra eles antes que levem mais alguém.", "Nexo quer trocar Bram pelo Grimório. Pelo drone caído, Tibo achou o caminho: enfrente a guarda de Nexo e descubra onde o gigante está preso.", "Bram está vivo nos porões da Diretora. Com os túneis dos Mutantes de Kesh, vença a guarda e traga o gigante de volta.", "Uma comitiva de Verdélia desceu no fiorde. Os Bárbaros viram os Anões de machado e atacaram antes de qualquer palavra. Vença para fazer todos pararem e conversar.", "Ysolde, a Voz da Árvore, diz que veio em paz, mas Skarn lembra que o Profeta também falou de paz. Enfrente Ysolde para medir a palavra dela.", "O teste da honra: Bram por Brasão contra Durgan, o ferreiro dos Anões, sem truques. Vença para mostrar a força de Brasão.", "O Grimório foi achado aberto, com uma folha verde entre as páginas. Os Bárbaros culpam Verdélia, e Aldren cede ao medo do povo: expulse a comitiva.", "Com a espada na mão, Aldren abriu o portal atrás dos drones. Derrube as estações de Nexo que espionam Brasão.", "Na última estação, Eco, a mente do Grimório de Nexo, avisa que a Chave não vai salvar ninguém. Vença a guarda da estação para ouvir o resto.", "A Chave precisa dos quatro Grimórios e entregaria os outros mundos à Fome. Ataque os tubos e máquinas que alimentam a Chave.", "A guarda da Diretora persegue Kesh e os Mutantes. Brasão deve o gigante a eles: fique na frente e proteja os Mutantes.", "Aldren foi a Verdélia pedir perdão a Ysolde, mas os Orcs não aceitam. Vença sem humilhar ninguém e mostre que o rei veio em paz.", "Grosha Dente-de-Musgo desafia Aldren: só um rei que luta de frente pode ser perdoado. Vença o duelo com honra.", "Brasão e Verdélia marcham juntos contra os tubos que sugam a seiva da Árvore-Mãe. Derrube a guarda de Nexo que protege os tubos.", "Sora-7 descobriu a aliança e mandou a guarda defender o último tubo. Destrua-o e devolva a seiva à Árvore-Mãe.", "Vaelith vendeu a Nexo a página roubada, e Morvane chamou Aldren às criptas. Os mortos que guardam as escadas não deixam ninguém passar: abra caminho.", "Os Cultistas que sobraram defendem as escadas de osso. Vença-os para chegar até Morvane.", "Morvane revelou o segundo verso: no fim do ano, os quatro reis vão se enfrentar e o mundo do último a cair será devorado. Ela quer testar se Aldren foge do fim.", "Antes de partir, Morvane pediu uma última partida com todo o poder de Ossário, a mesma que jogarão no Tabuleiro Vazio. Mostre que Brasão está pronto.", "No Tabuleiro Vazio, o mundo do rei que cair por último será devorado. Aldren começa por Sora-7, para provar que um povo unido vale mais que um cálculo.", "Agora Ysolde. Aldren deve a ela um perdão e uma vida, e ela avisou que não vai facilitar.", "Só resta Morvane. Se ela cair por último, Ossário será devorado, e ela exige que Aldren lute como quem honra."];
if(window.HXBRF&&MOTIVO.length===33)MOTIVO.splice(30,3,...window.HXBRF.mot);
function missao(i,ok){const fG=FLAT[i];if(fG&&fG.me&&fG.me!==RID&&RID!=='duelo'&&!P.tu['g:'+fG.me]&&ok!==2){tutorial('convidado',()=>{P.tu['g:'+fG.me]=1;salva();missao(i,2)},fG.me);return}if(ok===2)ok=1;if(!ok&&!fG.me&&RID!=='duelo'){const k=(i>=2&&!TUOK(K1()))?K1():(i>=4&&!TUOK(K2()))?K2():null;if(k){tutorial(k,()=>{TUSET(k);salva();missao(i,(k===K2()||i<4||TUOK(K2()))?1:0)});return}}const f=FLAT[i],a=ACTS[f.ai],cs=preDe(f.ai,f.bi),sc=S[cs[cs.length-1]],img=sc&&sc.i[sc.i.length-1];
 const tag=a.fin?(RID==='duelo'?'Último duelo':['Primeiro rei','Segundo rei','Último rei'][f.bi]):(f.ai===0?RULE[f.rule]:'');
 const s=tela('missao',`<div class="ms-bg" style='background-image:${[BTI(i,'antes'),img?BGU(img,720,1280):''].filter(Boolean).join(',')||'none'}'></div><div class="ms-sh"></div>
 <div class="ms-c"><small>${a.n} · Batalha ${f.bi+1} de ${a.b.length}</small><h2>${f.t}</h2>${tag?`<span class="ms-tg">${tag}</span>`:''}<p>${(RID==='brasao'?MOTIVO:HR[RID].MOT)[i]||''}</p>
 <button class="primary" id="msGo">LUTAR</button><button class="sec" id="msVt">Trilha</button></div>`);
 s.className='scr';show('missao');q('msGo').onclick=()=>lutar(i);q('msVt').onclick=()=>abre('trilha')}

// ---------- tutorial em lâminas: cartas mágicas e poder do líder ----------
const TIMG=f=>`${SB}/storage/v1/render/image/public/gemini/referencias/xadrez/historia-v1/tutorial/${f}.png?width=720&height=1280&resize=cover&quality=72`;
const PCI=t=>`mz/pc-bra1${t}.webp`;
const mini=(rows)=>`<div class="tu-mb">${rows.map((r,y)=>r.split('').map((c,x)=>{const dk=(x+y)%2,lw=c.toLowerCase(),up=c!==lw&&c!=='T',cls=c==='T'?'tg':up?(c==='N'?'sl':'hl'):'';const pc='pnbrq'.includes(lw)&&c!=='.'?`<img src="${PCI(lw)}" alt="">`:c==='T'?`<img class="en" src="mz/pc-oss1p.webp" alt="">`:'';return `<i class="${dk?'d':'l'} ${cls}">${pc}</i>`}).join('')).join('')}</div>`;
const TUT={
 magia:[
  {img:'magia-intro',k:'Cartas mágicas',h:'O Grimório guarda as mágicas',p:'Cada Grimório guarda nas suas cartas as mágicas do próprio mundo. Quando o mundo é convocado, ele as entrega ao povo. Elas chegam à sua mão quando você captura uma peça.'},
  {img:'carta-a',k:'Ás · instantânea',h:'Arena da Glória',p:'Jogue durante uma batalha, atacando ou defendendo. O seu lado ganha +1 já nessa batalha. Se vencer, todas as suas peças que lutaram ganham +1 de ataque para sempre.',tag:'A'},
  {img:'carta-j',k:'Valete · equipamento',h:'Lâmina do Duelista',p:'No seu turno, equipe uma peça. A cada batalha que ela vencer, atacando ou defendendo, ganha +1 de ataque e +1 de defesa para sempre. O número aparece no selo da peça.',tag:'J'},
  {img:'carta-q',k:'Dama · feitiço',h:'Carga de Guerra',p:'No seu turno: até o fim do turno, cada peça sua que estiver no lado do adversário do tabuleiro ganha +1 de ataque. Avance antes de usar.',tag:'Q'},
  {img:'carta-k',k:'Rei · encantamento',h:'Estandarte de Guerra',p:'Fica ativo no campo. Todo ataque em conjunto seu ganha +2. Quebra quando um ataque em conjunto seu perde.',tag:'K'},
  {k:'Como usar',h:'Uma mágica por turno',p:'As mágicas chegam à sua mão quando você captura uma peça. Toque na carta para ver o efeito. Valete, Dama e Rei só no seu turno, uma por turno, sem perder a jogada. O Ás é o único que entra no meio da batalha.',demo:'cartas'}],
 lider:[
  {img:'lider-intro',k:'Poder do líder',h:'Quando o rei chama',p:'Cada Grimório guarda o poder do seu líder. O de Brasão é o ataque em grupo: os guerreiros lutam juntos e somam as forças.'},
  {img:'lider-poder',k:'Ataque em grupo',h:'+1 por peça no ataque',p:'Quando duas ou mais peças suas atacam o mesmo alvo, o ataque soma a força de todas e ganha +1 para cada peça: 2 peças, +2; 3 peças, +3.'},
  {k:'Passo 1',h:'Escolha a peça e o alvo',p:'Toque numa peça sua e depois na peça inimiga que ela alcança. O alvo fica marcado.',demo:'p1'},
  {k:'Passo 2',h:'Chame mais peças',p:'As suas peças que também alcançam o alvo começam a piscar. Toque nelas para entrar no ataque. Depois toque em Atacar.',demo:'p2'},
  {k:'Na batalha',h:'Todos somam, todos arriscam',p:'O ataque em grupo vence com mais facilidade. Mas, se a batalha for perdida, todas as peças que atacaram caem juntas. Escolha bem quando chamar o grupo.',demo:'p3'}]};
function tuDemo(d){if(d==='p1')return mini(['....','..T.','....','.N..']);if(d==='p2')return mini(['....','..T.','.P.P','.N..']);
 if(d==='p3')return `<div class="tu-sum"><span><img src="${PCI('n')}">3</span><b>+</b><span><img src="${PCI('p')}">1</span><b>+</b><span><img src="${PCI('p')}">1</span><b>+3</b><b>=</b><em>8</em></div>`;
 if(d==='cartas')return `<div class="tu-cs">${['A','J','Q','K'].map(x=>`<span>${x}</span>`).join('')}</div>`;return ''}
function tutorial(k,done,pl){const L=k==='convidado'?tutG(pl):RID==='brasao'?TUT[k]:tutR(k);let ix=0;const s=tela('tutor',`<div class="tu-bg" id="tuBg"></div><div class="tu-sh"></div><button class="cz-sk tu-sk" id="tuSk">Pular</button><div class="tu-c" id="tuC"></div>`);s.className='scr';show('tutor');
 const fim=()=>{done&&done()};q('tuSk').onclick=fim;
 const pinta=()=>{const L2=L[ix],bg=q('tuBg');const u0=L2.gc?`url("${cartaDe(L2.gc)}")`:L2.img?`url("${TIMG(L2.img)}")`:L2.img0&&S[PRE+((k==='magia')!==INVI()?'-1.03':'-1.05')]?BGU(S[PRE+((k==='magia')!==INVI()?'-1.03':'-1.05')].i[0]):'';bg.style.backgroundImage=u0;bg.classList.toggle('vz',!u0);
  q('tuC').innerHTML=`<div class="tu-dots">${L.map((_,i)=>`<i class="${i===ix?'on':''}"></i>`).join('')}</div>${L2.tag?`<span class="tu-tag">${L2.tag}</span>`:''}<small>${L2.k}</small><h2>${L2.h}</h2>${L2.demo?tuDemo(L2.demo):''}<p>${L2.p}</p><div class="tu-bt">${ix>0?'<button class="sec" id="tuV">Voltar</button>':''}<button class="primary" id="tuN">${ix<L.length-1?'PRÓXIMO':'ENTENDI'}</button></div>`;
  q('tuN').onclick=()=>{if(ix<L.length-1){ix++;pinta()}else fim()};const v=q('tuV');if(v)v.onclick=()=>{ix--;pinta()};
  q('tuC').classList.remove('in');void q('tuC').offsetWidth;q('tuC').classList.add('in')};pinta()}
window.hxTutorial=tutorial;
function tutG(pl){const c=(typeof CD!=='undefined'&&CD[pl])||{},pm=PM[pl]||{},nm=pm.n||pl;const sl=(x,tag,kk)=>{const m=c[x]||{};return {k:kk,h:m.n||'',p:m.d||'',tag}};
 return [{gc:pl,k:'Participação especial',h:nm,p:`Nesta batalha você comanda as peças de ${nm}. Antes, conheça as mágicas e o poder do líder deste mundo.`},
  sl('A','A','Ás · instantânea'),sl('V','J','Valete · equipamento'),sl('D','Q','Dama · feitiço'),sl('R','K','Rei · encantamento'),
  {gc:pl,k:'Poder do líder',h:pm.pn||'Poder do líder',p:pm.pd||''}]}
function tutR(k){const pl=RID,c=(typeof CD!=='undefined'&&CD[pl])||{},pm=PM[pl]||{},nm=RNOME();
 const sl=(x,tag,kk)=>{const m=c[x]||{};return {k:kk,h:m.n||'',p:m.d||'',tag}};
 if(k==='magia')return [{img0:1,k:'Cartas mágicas',h:'O Grimório guarda as mágicas',p:`O Grimório de ${nm} guarda nas suas cartas as mágicas do próprio mundo. Quando o mundo é convocado, ele as entrega ao povo. Elas chegam à sua mão quando você captura uma peça.`},
  sl('A','A','Ás · instantânea'),sl('V','J','Valete · equipamento'),sl('D','Q','Dama · feitiço'),sl('R','K','Rei · encantamento'),
  {k:'Como usar',h:'Uma mágica por turno',p:'Toque na carta para ver o efeito. Valete, Dama e Rei só no seu turno, uma por turno, sem perder a jogada. O Ás é o único que entra no meio da batalha.',demo:'cartas'}];
 return [{img0:1,k:'Poder do líder',h:pm.pn||'Poder do líder',p:pm.pd||''},
  {k:'No tabuleiro',h:'O poder fica sempre ligado',p:`O poder de ${nm} vale em toda batalha desta rota a partir de agora. Toque no selo do planeta durante a partida para ver de novo o que ele faz.`}]}
{const o0=cenas;cenas=function(codes,done,tag){const k=codes.includes(PRE+'-1.03')?K1():codes.includes(PRE+'-1.05')?K2():null;
 if(!k)return o0.apply(this,arguments);return o0.call(this,codes,()=>tutorial(k,()=>{TUSET(k);salva();done&&done()}),tag)}}


function lutar(i){const f=FLAT[i];HX.run={i,rule:f.rule,opp:f.opp};if(LV0===null)LV0=LV;LV=Math.min(4,f.lv);ME='w';MODE='ai';PICK={step:2,w:f.me||(RID==='duelo'?'verdelia':RID),b:f.opp,cur:null};startGame();
 setTimeout(()=>dia(ACTS[f.ai].n+' · Batalha '+(f.bi+1),f.t+(f.ai===0?' · '+RULE[f.rule]:'')),400)}
{const o=newGame;newGame=function(pw,pb){const s=o(pw,pb);if(HX.run){HX.run.reg=0;const r=HX.run.rule;if(r==='sem'||r==='lid'){s.deck=s.deck.filter(c=>c.k==='n');for(const c of['w','b']){const n=s.hand[c].length;s.hand[c]=s.hand[c].filter(x=>x.k==='n');draw(s,c,n-s.hand[c].length)}}if(r==='sem'||r==='mag')s.np={w:1,b:1}}return s}}
{const o=endScreen;endScreen=function(st){const r=o.apply(this,arguments);const fim=q('fim');fim.classList.toggle('hxm',!!HX.run);
 if(HX.run){const ganhou=q('fimT').textContent==='Vitória';const i=HX.run.i,f=FLAT[i];{const fa=q('fArt'),u=fa&&BTI(i,ganhou?'depois':'antes');if(u)fa.style.setProperty('background',u+' 50% 30%/cover no-repeat,#15100d','important');else if(fa)fa.style.removeProperty('background')}
  if(!HX.run.reg){HX.run.reg=1;if(ganhou){P.vit++;if(i===PR())PRset(PR()+1)}else P.der++;salva()}
  let b=q('hxCont');if(!b){b=document.createElement('button');b.id='hxCont';b.className='primary hx-fb';b.style.maxWidth='280px';fim.insertBefore(b,q('denovo'))}
  b.style.display=ganhou?'':'none';b.textContent=i+1>=TOTAL&&ganhou?'VER O FINAL':'CONTINUAR';
  q('denovo').textContent=ganhou?'JOGAR DE NOVO':'TENTAR DE NOVO';q('voltar').textContent='Trilha';
  b.onclick=()=>{vfClear();OVER=true;const fimAto=f.bi===ACTS[f.ai].b.length-1;const seg=()=>{if(i+1<TOTAL&&PR()===i+1){const n=FLAT[i+1];cenas(XB(preDe(n.ai,n.bi),i+1,0),()=>missao(i+1),ACTS[n.ai].n+' · '+n.t)}else{HX.run=null;abre('trilha')}};
   if(fimAto)cenas(XB(posDe(f.ai),i,1),()=>{if(ACTS[f.ai].fin){FIMset();salva();HX.run=null;abre('trilha')}else seg()},ACTS[f.ai].n+' · fim');else seg()};
 }else{q('denovo').textContent='REVANCHE';q('voltar').textContent='Menu';q('fArt')&&q('fArt').style.removeProperty('background')}
 return r}}
{const v=q('voltar');const o=v.onclick;v.onclick=function(){if(HX.run){vfClear();OVER=true;HX.run=null;restauraLV();abre('trilha');return}return o&&o.apply(this,arguments)}}
function restauraLV(){if(LV0!==null){LV=LV0;LV0=null}}
{const o=show;show=function(id){if((id==='menu'||id==='lado'||id==='escolha')&&!HX.run)restauraLV();return o.apply(this,arguments)}}

// ---------- cena narrada ----------
let CZ=null;
// sincroniza legenda com a voz: acha as pausas reais do áudio e casa com o fim de cada frase
const CZT=(()=>{try{return JSON.parse(localStorage.getItem('xg-czt4'))||{}}catch(e){return {}}})();
async function pausas(c,fs){if(CZT[c]&&CZT[c].n===fs.length)return CZT[c];
 const buf=await (await fetch(AUD((S[c]&&S[c].a)||c))).arrayBuffer();const AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;const ac=new AC(1,44100,44100);
 const ab=await new Promise((ok,no)=>{const r=ac.decodeAudioData(buf,ok,no);if(r&&r.then)r.then(ok,no)});
 const d=ab.getChannelData(0),sr=ab.sampleRate,F=Math.round(sr*.02),n=Math.floor(d.length/F),e=new Float32Array(n);
 for(let i=0;i<n;i++){let s=0;for(let j=i*F,k=j+F;j<k;j++)s+=d[j]*d[j];e[i]=Math.sqrt(s/F)}
 const srt=Array.from(e).sort((a,b)=>a-b),thr=Math.max(.004,srt[Math.floor(n*.95)]*.09);
 let a=0;while(a<n&&e[a]<thr)a++;let z=n-1;while(z>0&&e[z]<thr)z--;const ini=a*.02,fimV=(z+1)*.02,dur=n*.02;
 const gaps=[];let g=-1;for(let i=a;i<=z;i++){if(e[i]<thr){if(g<0)g=i}else if(g>=0){if(i-g>=8)gaps.push([g*.02,i*.02]);g=-1}}
 const tot=fs.reduce((x,y)=>x+y.length,0);let acc=0;const exp=fs.slice(0,-1).map(f=>{acc+=f.length;return ini+(fimV-ini)*acc/tot});
 // programação dinâmica: cada fim de frase pega uma pausa, em ordem, perto do esperado e preferindo pausas longas
 const K=exp.length,M=gaps.length,INF=1e9,L=fimV-ini||1;let best=[];
 if(K&&M){const C=(k,j)=>Math.abs((gaps[j][0]+gaps[j][1])/2-exp[k])/L-.08*Math.min(1,(gaps[j][1]-gaps[j][0])/.6),SK=.6;
  const dp=Array.from({length:K+1},()=>new Float64Array(M+1).fill(INF)),bk=Array.from({length:K+1},()=>new Int8Array(M+1));
  for(let j=0;j<=M;j++)dp[0][j]=0;
  for(let k=1;k<=K;k++){dp[k][0]=dp[k-1][0]+SK;bk[k][0]=2;for(let j=1;j<=M;j++){
   let v=dp[k][j-1],w=0;const u=dp[k-1][j-1]+C(k-1,j-1);if(u<v){v=u;w=1}const s=dp[k-1][j]+SK;if(s<v){v=s;w=2}dp[k][j]=v;bk[k][j]=w}}
  const pick=new Array(K).fill(-1);let k=K,j=M;while(k>0){const w=bk[k][j];if(w===0&&j>0)j--;else if(w===1){pick[k-1]=j-1;k--;j--}else k--}
  best=exp.map((x,i)=>pick[i]>=0?Math.max(gaps[pick[i]][0]+.05,gaps[pick[i]][1]-.12):x)}else best=exp;
 const r={n:fs.length,ini:Math.max(0,ini-.1),b:best.map(x=>+x.toFixed(2)),dur};CZT[c]=r;try{localStorage.setItem('xg-czt4',JSON.stringify(CZT))}catch(e){}return r}
window.__czP=(c,fs)=>pausas(c,fs);
function frases(t){return (t.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g)||[t]).map(x=>x.trim()).filter(Boolean)}
let CZX=null;
const XI=(i,ph)=>'g:referencias/xadrez/batalhas-v1/'+RID+'-'+String(i+1).padStart(2,'0')+'-'+ph;
function XB(codes,i,pos){CZX=null;if(RID==='duelo'||i<0||i>=32||!codes||!codes.length)return codes;let im;if(pos)im=[XI(i,'depois')];else{im=[XI(i,'antes')];const f=FLAT[i];if(i>0&&f&&f.bi>0){let d=i-1;if(INVI()&&(d===1||d===3))d=4-d;im.unshift(XI(d,'depois'))}}CZX={c:codes[codes.length-1],im};return codes}
function cenas(codes,done,tag){const X=CZX;CZX=null;if(CZ)CZ.stop();const s=tela('cena',`<div class="cz" id="cz0"></div><div class="cz" id="cz1"></div><div class="cz-sh"></div><div class="hx-ld" id="czL">CARREGANDO</div>
 <div class="cz-top"><span class="cz-tg" id="czT"></span><button class="cz-sk" id="czS">Pular</button></div>
 <div class="cz-sub" id="czP"></div><div class="cz-pb"><i id="czB"></i></div><div class="cz-pause">${ICO.play}</div><button class="primary cz-go" id="czG">CONTINUAR</button>`);
 s.className='scr';show('cena');
 let ix=0,au=null,raf=0,lay=0,fim=false;const st={};
 const termina=()=>{if(fim)return;fim=true;CZ.stop();done&&done()};
 CZ={stop(){cancelAnimationFrame(raf);if(au){au.pause();au.src=''}au=null;CZ=null}};
 q('czS').onclick=e=>{e.stopPropagation();termina()};
 q('czG').onclick=e=>{e.stopPropagation();termina()};
 s.onclick=()=>{if(!au||fim)return;if(au.paused){au.play().catch(()=>{});s.classList.remove('pz')}else{au.pause();s.classList.add('pz')}};
 function mostra(f){const a=q('cz'+lay),b=q('cz'+(lay^1));const w=f.startsWith('w:');b.classList.toggle('wd',w);b.style.setProperty('--bg',BGU(f));b.style.backgroundImage=BGU(f);b.classList.remove('kb');void b.offsetWidth;b.classList.add('on','kb');a.classList.remove('on');lay^=1}
 function toca(){const c=codes[ix],sc=S[c];if(!sc){proxima();return}const IM=(X&&X.c===c)?X.im:sc.i;
  q('czT').textContent=tag||'';const fs=frases(sc.t),tot=fs.reduce((x,y)=>x+y.length,0);let acc=0;const cut=fs.map(f=>{const a=acc/tot;acc+=f.length;return a});let tb=null;pausas(c,fs).then(r=>{if(codes[ix]===c)tb=r}).catch(()=>{});
  IM.forEach(f=>{const im=new Image();im.src=IMG(f)});
  const nx=codes[ix+1];if(nx&&S[nx])S[nx].i.forEach(f=>{const im=new Image();im.src=IMG(f)});
  let imgI=-1,frI=-1;mostra(IM[0]);imgI=0;q('czL').style.display='none';
  au=new Audio(AUD(sc.a||c));au.preload='auto';let dur=Math.max(8,sc.t.length/15),t0=performance.now(),semAudio=false;
  au.onloadedmetadata=()=>{if(isFinite(au.duration))dur=au.duration};
  au.onerror=()=>{semAudio=true;t0=performance.now()};
  au.onended=()=>proxima();
  au.play().catch(()=>{semAudio=true;t0=performance.now()});
  const loop=()=>{const t=semAudio?(performance.now()-t0)/1000:au?au.currentTime:0,p=Math.min(1,t/dur);
   q('czB').style.width=(p*100)+'%';
   const ni=Math.min(IM.length-1,Math.floor(p*IM.length));if(ni!==imgI){imgI=ni;mostra(IM[ni])}
   let fi=0;if(tb&&!semAudio){for(let k=0;k<tb.b.length;k++)if(t>=tb.b[k])fi=k+1}else for(let k=0;k<cut.length;k++)if(p>=cut[k]-.005)fi=k;if(fi!==frI){frI=fi;q('czP').innerHTML=`<p>${fs[fi]}</p>`}
   if(semAudio&&p>=1){proxima();return}raf=requestAnimationFrame(loop)};
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  if(!P.vistas.includes(c)){P.vistas.push(c);salva()}}
 function proxima(){cancelAnimationFrame(raf);if(au){au.onended=null;au.pause()}ix++;if(ix<codes.length)toca();else{s.classList.add('fim');q('czS').style.display='none'}}
 toca()}
window.hxCenas=cenas;
window.__hx={get G(){return G},mut(fn){G=fn(G);refresh()},get LV(){return LV},get P(){return P}};

// ---------- coleção ----------
function telaCol(){const ord=['brasao','ossario','verdelia','nexo','aurea','feralia','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','infernia','dracaria','mercantia'];
 const todas=Object.keys(S),vis=todas.filter(c=>P.vistas.includes(c));const pc=Math.round(PR()/TOTAL*100);
 tela('colecao',`${topo('Coleção',`${vis.length} de ${todas.length} cenas`)}<div class="hx-body">
 <div class="hx-pr"><b>Rota de ${RNOME()}</b><small>${PR()} de ${TOTAL} batalhas · ${P.vit} vitórias · ${P.der} derrotas</small><div class="bar"><i style="width:${pc}%"></i></div></div>
 <div class="hx-sec">Planetas</div><div class="hx-g4">${ord.map(id=>{const on=ACTIVE.includes(id);return `<button class="hx-pc ${on?'':'lk'}" data-pl="${id}" style="background-image:url('${CARTA(NUMS[id]+'-'+id,200,300)}')"><small>${PM[id].n}</small></button>`}).join('')}</div>
 <div class="hx-sec">Cenas da história</div><div class="hx-g3">${todas.map(c=>{const on=P.vistas.includes(c);return `<button class="hx-sc ${on?'':'lk'}" data-sc="${c}" ${on?`style='background-image:${BGU(S[c].i[0],240,426)}'`:''}></button>`}).join('')}</div></div>`);
 const s=q('colecao');
 s.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const id=b.dataset.pl;if(!ACTIVE.includes(id)){toast(PM[id].n+' chega nas próximas versões');return}zoom(CARTA(NUMS[id]+'-'+id,720,1080),id)});
 s.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const c=b.dataset.sc;if(!P.vistas.includes(c)){toast('Cena ainda não liberada');return}cenas([c],()=>abre('colecao'),'Coleção')})}
function zoom(src,pl){const d=document.createElement('div');d.className='hx-zoom';const on=pl&&CAPA()===pl;d.innerHTML=`<img src="${src}" alt="">${pl?`<button class="zcapa ${on?'on':''}">${on?'Capa atual · voltar à padrão':'Usar como capa'}</button>`:''}`;d.onclick=e=>{const b=e.target.closest('.zcapa');if(b){try{if(on)localStorage.removeItem('xg-capa');else localStorage.setItem('xg-capa',pl)}catch(_){}capaApply();toast(on?'Capa padrão de volta':PM[pl].n+' agora é a capa')}d.remove()};document.body.appendChild(d)}

// ---------- ajustes ----------
window.hxAjMz=()=>{if(q('ajustes')&&q('ajustes').classList.contains('on'))telaAj()};
function telaAj(){const it=[['pcs','Peças: tamanho, temas e visual',ICO.pcs],['tab','Tabuleiro',ICO.tab],['niv','Nível do oponente',ICO.niv],['som','Som e música',ICO.som],['log','Log de partida',ICO.log]];
 tela('ajustes',`${topo('Ajustes')}<div class="hx-body"><div class="hx-aj">${window.hxMzHTML?window.hxMzHTML():''}${it.map(([k,n,i])=>`<button data-aj="${k}">${i}${n}</button>`).join('')}<button id="ajZera">${ICO.back}Recomeçar a história</button></div></div>`);
 q('ajustes').querySelectorAll('[data-aj]').forEach(b=>b.onclick=()=>{try{openPanel(b.dataset.aj)}catch(e){toast('Abra uma partida para ver este ajuste')}});
 q('ajZera').onclick=()=>pop('<h4>Recomeçar todas as histórias?</h4><button class="primary" data-o="s">Recomeçar</button><button class="sec" data-o="x">Cancelar</button>',()=>{P={pro:0,br:0,vit:0,der:0,vistas:[],fim:0,rp:{},fr:{},tu:{}};setRota(RID);salva();atualizaMenu();toast('História recomeçada')})}

// ---------- ranking (login com Google) ----------
const LG={user:null,lista:null};
function sb(){try{if(!window.supabase)return null;return window.__sb||(window.__sb=supabase.createClient(SB,SBK))}catch(e){return null}}
const pontos=()=>(P.br+Object.values(P.rp||{}).reduce((a,b)=>a+b,0))*20+P.vit*5+(P.fim?200:0)+Object.values(P.fr||{}).filter(Boolean).length*200;
async function lgEntrar(){const c=sb();if(!c){toast('Sem conexão com o servidor');return}const {error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast('Não deu para entrar: '+error.message)}
async function lgSobe(){const c=sb();if(!c||!LG.user)return;const m=LG.user.user_metadata||{};await c.from('gm_xadrez_jogadores').upsert({id:LG.user.id,nome:String(m.full_name||m.name||'Jogador').slice(0,40),foto:m.avatar_url||null,pontos:pontos(),vit:P.vit,der:P.der,batalhas:P.br,atos:P.br>=6?(P.br>=18?(P.br>=30?3:2):1):0,progresso:P,atualizado:new Date().toISOString()})}
let lgT=0;function lgSobeLogo(){clearTimeout(lgT);lgT=setTimeout(()=>lgSobe().catch(()=>{}),1200)}
async function lgBaixa(){const c=sb();if(!c||!LG.user)return;const {data}=await c.from('gm_xadrez_jogadores').select('progresso').eq('id',LG.user.id).maybeSingle();
 if(data&&data.progresso){const r=data.progresso;if((r.br||0)>P.br){P.br=r.br;P.pro=1}P.vit=Math.max(P.vit,r.vit||0);P.der=Math.max(P.der,r.der||0);P.fim=P.fim||r.fim||0;if(r.rp)for(const k in r.rp)P.rp[k]=Math.max(P.rp[k]||0,r.rp[k]);if(r.fr)Object.assign(P.fr,r.fr);P.vistas=[...new Set([...P.vistas,...(r.vistas||[])])];try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}atualizaMenu()}await lgSobe()}
async function lgLista(){const c=sb();if(!c)return;const {data}=await c.from('gm_xadrez_jogadores').select('id,nome,foto,pontos,vit,batalhas').order('pontos',{ascending:false}).limit(50);LG.lista=data||[];if(q('ranking').classList.contains('on'))telaRank()}
function telaRank(){let h=topo('Ranking','Pontos da História');
 if(!LG.user)h+=`<div class="hx-body"><div class="hx-vz"><b>Entre para aparecer no ranking</b><p>Com a conta Google, seu progresso na História fica salvo e você vê a sua posição entre os outros jogadores.</p><button class="primary" id="rkE" style="max-width:300px;height:50px;font-size:17px">ENTRAR COM GOOGLE</button></div><div class="hx-pr"><b>${pontos()} pontos</b><small>${P.br} batalhas da história · ${P.vit} vitórias</small></div></div>`;
 else{const l=LG.lista||[];h+=`<div class="hx-body"><div class="hx-rk">${l.length?l.map((x,i)=>`<div class="hx-rr ${x.id===LG.user.id?'eu':''}"><span>${i+1}</span><i ${x.foto?`style="background-image:url(${x.foto})"`:''}></i><b>${String(x.nome||'Jogador').replace(/</g,'')}<br><small>${x.batalhas||0} batalhas · ${x.vit||0} vitórias</small></b><em>${x.pontos||0}</em></div>`).join(''):'<div class="hx-vz">Carregando…</div>'}</div><button class="sec" id="rkS" style="width:100%;margin-top:14px">Sair da conta</button></div>`}
 tela('ranking',h);const e=q('rkE');if(e)e.onclick=lgEntrar;const x=q('rkS');if(x)x.onclick=async()=>{const c=sb();if(c)await c.auth.signOut();LG.user=null;telaRank()};if(LG.user&&!LG.lista)lgLista()}
(function(){const c=sb();if(!c)return;try{c.auth.onAuthStateChange((ev,s)=>{const u=s&&s.user||null,novo=u&&(!LG.user||LG.user.id!==u.id);LG.user=u;if(novo)setTimeout(async()=>{await lgBaixa();await lgLista()},0)})}catch(e){}})();

// teste rápido: ?hx=N libera até a batalha N
try{const m=location.search.match(/[?&]hx=(\d+)/);if(m){const r2=location.search.match(/[?&]rota=(\w+)/);if(r2)setRota(r2[1]);PRset(Math.min(TOTAL,+m[1]));P.pro=1;salva();atualizaMenu()}}catch(e){}
})();

// ===== v96 — mesa viva de Brasão e Ossário no jogo (fundo, moldura, casas, elementos e peças novas) =====
(function(){
const q=id=>document.getElementById(id);
const MZA={brasao:{mesa:'mz/mesa-bra-v6.webp',mold:'mz/mold-bra.webp',a:'mz/sq-bra-a.webp',b:'mz/sq-bra-b.webp'},ossario:{mesa:'mz/mesa-oss.webp',mold:'mz/mold-oss.webp',a:'mz/sq-oss-a.webp',b:'mz/sq-oss-b.webp'}};
const MZH={k:106,q:102,r:90,b:97,n:95,p:80};
// v112 — recortes limpos (fundo removido no ElevenLabs) e mesa, moldura, casas e peças dos 16 planetas
const SBR='https://jayfrrquibicrkhcezlk.supabase.co/storage/v1/render/image/public/gemini/referencias/xadrez/';
const PNUM={verdelia:'01-verdelia',aurea:'02-aurea',brasao:'03-brasao',feralia:'04-feralia',nexo:'05-nexo',arcania:'06-arcania',ossario:'07-ossario',ignea:'08-ignea',pelagia:'09-pelagia',micora:'10-micora',terrania:'11-terrania',saharion:'12-saharion',corsaria:'13-corsaria',infernia:'14-infernia',dracaria:'15-dracaria',mercantia:'16-mercantia'};
const RC=SBR+'recortes-v1/',RQ='.png?width=1024&quality=90',RX='.png?width=1600&quality=90';
const MZS={};for(const pl in PNUM)MZS[pl]=[{n:'Temático',u:RC+'tema1/'+PNUM[pl]+RQ,sx:1.25},{n:'Estátua',u:RC+'tema2/'+PNUM[pl]+RQ,sx:1.25},{n:'Clássica',u:RC+'tema3/'+PNUM[pl]+RQ,sx:1.2}];
MZS.brasao[0].n='Escudo';MZS.brasao.push({n:'Gelo',u:RC+'extra/bra4'+RX,sx:1.15},{n:'Real',u:RC+'extra/bra5'+RX,sx:1.15});
MZS.ossario[0].n='Caveira';MZS.ossario.push({n:'Lich',u:RC+'extra/oss2'+RX,sx:1.15},{n:'Ossos',u:RC+'extra/oss3'+RX,sx:1.15},{n:'Espectro',u:RC+'extra/oss4'+RX,sx:1.15},{n:'Cripta',u:RC+'extra/oss5'+RX,sx:1.15});
const NOMES=MZS.brasao.map(s=>s.n);
let MZ={on:1,t:0,o:0,pc:1,sq:1};try{Object.assign(MZ,JSON.parse(localStorage.getItem('xg-mz')||'{}'))}catch(e){}
if(!MZ.s)MZ.s={brasao:MZ.t||0,ossario:[0,3,4,5,6][MZ.o||0]||0};if(!MZ.v)MZ.v={m:'',a:''};
const salva=()=>{try{localStorage.setItem('xg-mz',JSON.stringify(MZ))}catch(e){}};
const lados=()=>{if(!G)return null;const top=MODE==='ai'?OP(ME):'b';return{top,bot:OP(top)}};
const vp=c=>{const L=lados();const o=L?(c===L.bot?MZ.v.m:MZ.v.a):'';return o&&PNUM[o]?o:(G&&G.th?G.th[c]:'')};
window.mzVp=vp;
const nomePl=pl=>(typeof PM!=='undefined'&&PM[pl]?PM[pl].n:pl);
// recorta as 6 peças de cada folha no próprio aparelho (folhas já sem fundo: corta pelo alfa)
const FL={};
function folha(s){if(FL[s.u])return FL[s.u];return FL[s.u]=new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.onerror=no;im.onload=()=>{try{
 const W=im.naturalWidth,H=im.naturalHeight,cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);
 const D=cx.getImageData(0,0,W,H),d=D.data;const A=i=>d[i*4+3];const TH=48;
 const col=new Uint32Array(W);for(let y=0;y<H;y++){const r=y*W;for(let x=0;x<W;x++)if(A(r+x)>TH)col[x]++}
 let runs=[],a=-1;const mn=Math.max(2,H*.006);for(let x=0;x<=W;x++){const f=x<W&&col[x]>mn;if(f&&a<0)a=x;if(!f&&a>=0){runs.push([a,x]);a=-1}}
 runs=runs.filter(r=>r[1]-r[0]>W*.02);
 while(runs.length>6){let bi=0,bg=1e9;for(let i=0;i<runs.length-1;i++){const g=runs[i+1][0]-runs[i][1];if(g<bg){bg=g;bi=i}}runs[bi][1]=runs[bi+1][1];runs.splice(bi+1,1)}
 if(runs.length<6){// peças encostadas: corta nos vales da coluna
  const x0=runs.length?runs[0][0]:0,x1=runs.length?runs[runs.length-1][1]:W,cuts=[x0];for(let k=1;k<6;k++){const c=x0+(x1-x0)*k/6,r=(x1-x0)/14;let bx=Math.round(c),bv=1e9;for(let x=Math.round(c-r);x<=c+r;x++)if(col[x]<bv){bv=col[x];bx=x}cuts.push(bx)}cuts.push(x1);runs=[0,1,2,3,4,5].map(i=>[cuts[i],cuts[i+1]])}
 const out={};'kqrbnp'.split('').forEach((tp,i)=>{let[x0,x1]=runs[i];let y0=H,y1=0,xa=x1,xb=x0;
  for(let y=0;y<H;y++)for(let x=x0;x<x1;x++)if(A(y*W+x)>TH){if(y<y0)y0=y;if(y>y1)y1=y;if(x<xa)xa=x;if(x>xb)xb=x}
  x0=Math.max(0,xa-3);x1=Math.min(W,xb+4);y0=Math.max(0,y0-3);y1=Math.min(H,y1+4);const w=x1-x0,h=y1-y0,c2=document.createElement('canvas');c2.width=w;c2.height=h;
  const g=c2.getContext('2d');const O=cx.getImageData(x0,y0,w,h),o=O.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const gx=x+x0;if(gx<runs[i][0]-1||gx>runs[i][1]+1)o[(y*w+x)*4+3]=0}
  g.putImageData(O,0,0);out[tp]=c2.toDataURL('image/webp',.92);(out.ar||(out.ar={}))[tp]=w/h});ok(out)}catch(e){no(e)}};im.src=s.u})}
function pcImg(s,t){if(s.k)return `mz/pc-${s.k}${t}.webp`;const f=FL[s.u];if(f&&f.v)return f.v[t];if(!f)folha(s).then(v=>{FL[s.u].v=v;if(G)render();const pr=document.querySelector('.mzsG');if(pr)pr.outerHTML=mzsHTML();clearTimeout(FL._r);FL._r=setTimeout(()=>window.mzLadoRe&&mzLadoRe(),120)}).catch(()=>{});return null}
const temaDe=pl=>{const L=MZS[pl];return L?L[MZ.s[pl]||0]||L[0]:null};
window.MZIMG=p=>{if(!MZ.on||!MZ.pc||!G||!G.th||!p||!p.t||!p.c)return null;const pl=vp(p.c),s=temaDe(pl);if(!s)return null;
 const h=pcImg(s,p.t);if(!h)return null;let d=0;if(vp(OP(p.c))===pl){const L=lados();if(L&&p.c===L.top)d=1}const f=FL[s.u],ar=f&&f.v&&f.v.ar?f.v.ar[p.t]:0;return{h,z:MZH[p.t],sx:s.sx,d,ar}};
// mesa, moldura e casas dos planetas sem arte própria: vêm das folhas mesas-v1, molduras-v1 e tabuleiros-v1
const XA={};
function assets(pl){if(MZA[pl])return MZA[pl];if(!PNUM[pl])return null;if(XA[pl])return XA[pl];const n=PNUM[pl];
 const A=XA[pl]={mesa:SBR+'mesas-v1/'+n+'.png?width=1000&quality=85',band:SBR+'molduras-v1/'+n+'.png?width=700&quality=90',strip:SBR+'tabuleiros-v1/'+n+'.png?width=400&quality=90',lx:100,ok:0};
 const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
  const d=g.getImageData(0,0,W,H).data,px=(x,y)=>{const i=(y*W+x)*4;return[d[i],d[i+1],d[i+2]]},bg=px(W>>1,H>>1);
  const rd=y=>{let s=0;for(let x=0;x<W;x+=3){const i=(y*W+x)*4;s+=Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2])}return s/(W/3)};
  const band=(y0,y1,st)=>{let a=-1,b=-1;for(let y=y0;st>0?y<y1:y>y1;y+=st){const v=rd(y)>38;if(v&&a<0)a=y;if(a>=0&&v)b=y;if(a>=0&&!v&&Math.abs(y-a)>H*.03)break}return a<0?null:[Math.min(a,b),Math.max(a,b)]};
  const cut=r=>{if(!r)return null;const h=r[1]-r[0]+1,k=document.createElement('canvas');k.width=W;k.height=h;k.getContext('2d').drawImage(c,0,r[0],W,h,0,0,W,h);return k.toDataURL('image/webp',.9)};
  A.t=cut(band(0,H>>1,1));A.b=cut(band(H-1,H>>1,-1))||A.t;A.ok=1;const f=q('mzFr');if(f)f.dataset.k='';mesa()}catch(e){}};im.src=A.band;
 const is=new Image();is.crossOrigin='anonymous';is.onload=()=>{try{const W=is.naturalWidth,H=is.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(is,0,0);
  const lum=(x0)=>{const D=g.getImageData(x0,Math.round(H*2/8),Math.round(W/2),Math.round(H/8)).data;let s=0;for(let i=0;i<D.length;i+=16)s+=D[i]+D[i+1]+D[i+2];return s};
  A.lx=lum(Math.round(W/2))>=lum(0)?100:0;mesa()}catch(e){}};is.src=A.strip;return A}
function mzsHTML(){const bt=(pl,s,i,on)=>{const h=pcImg(s,'k'),n=pcImg(s,'n');return `<button class="mzsB ${on?'on':''}" data-mzs="${pl}:${i}">${h?`<img src="${h}" alt=""><img src="${n||h}" alt="">`:'<i class="mzsL"></i>'}<small>${s.n}</small></button>`};
 const L=G&&G.th?lados():null,pls=L?[...new Set([vp(L.bot),vp(L.top)])]:['brasao','ossario'];
 const op=(v)=>`<option value="">Planeta da partida</option>${Object.keys(PNUM).map(pl=>`<option value="${pl}" ${v===pl?'selected':''}>${nomePl(pl)}</option>`).join('')}`;
 return `<div class="mzsG"><div class="mzsV"><label>Seu lado<select data-mzv="m">${op(MZ.v.m)}</select></label><label>Adversário<select data-mzv="a">${op(MZ.v.a)}</select></label></div>${pls.filter(pl=>MZS[pl]).map(pl=>`<h4>Peças de ${nomePl(pl)}</h4><div class="mzsR">${MZS[pl].map((s,i)=>bt(pl,s,i,MZ.pc&&(MZ.s[pl]||0)===i)).join('')}</div>`).join('')}<button class="vol ${MZ.sq?'on':''}" data-mzsq="1">Casas da mesa do planeta</button></div>`}
window.mzsHTML=mzsHTML;
document.addEventListener('change',e=>{const sl=e.target.closest('[data-mzv]');if(!sl)return;MZ.v[sl.dataset.mzv]=sl.value;MZ.on=1;salva();const g=document.querySelector('.mzsG');if(g)g.outerHTML=mzsHTML();if(G)render()});
window.mzVisual=(m,a)=>{MZ.v={m:m||'',a:a||''};salva();if(G)render()};
function mesa(){const d=q('duelo');if(!d)return;const on=MZ.on&&G&&G.th&&d.classList.contains('on');document.body.classList.toggle('mz',!!on);
 let bg=q('mzBg');if(!on){if(bg)bg.style.display='none';const f=q('mzFr');if(f)f.style.display='none';return}
 const L=lados(),PT=vp(L.top),PB=vp(L.bot),T=assets(PT),B=assets(PB);
 document.body.classList.toggle('mzT',!!T&&!!MZ.sq);document.body.classList.toggle('mzB',!!B&&!!MZ.sq);
 const st=document.body.style,sq=(A,k)=>A.a?`url(${A[k]}) center/cover`:`url(${A.strip}) ${k==='a'?A.lx:100-A.lx}% 28.57%/200% 800%`;if(T){st.setProperty('--mzTa',sq(T,'a'));st.setProperty('--mzTb',sq(T,'b'))}if(B){st.setProperty('--mzBa',sq(B,'a'));st.setProperty('--mzBb',sq(B,'b'))}
 const key=PT+'|'+PB;
 if(!bg){bg=document.createElement('div');bg.id='mzBg';d.insertBefore(bg,d.firstChild)}bg.style.display='';
 if(bg.dataset.k!==key){bg.dataset.k=key;const vel=pl=>pl==='brasao'?`<img class="mzEl" src="mz/el-vela.webp" style="left:.5%;top:57%;width:16.5%;animation:tilt 5s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-vela.webp" style="left:82.5%;top:58%;width:16.5%;transform:scaleX(-1);animation:tilt 6s ease-in-out infinite reverse" alt=""><i class="mzGl" style="left:-2%;top:60%"></i><i class="mzGl" style="left:80%;top:61%"></i>`:'';
  bg.innerHTML=`<div class="mzH mzTop">${T?`<img class="mzM" src="${T.mesa}" alt="">${vel(PT)}`:''}</div><div class="mzH mzBot">${B?`<img class="mzM" src="${B.mesa}" alt="">${vel(PB)}`:''}</div>`}
 const w=d.querySelector('.bwrap'),b=q('board');if(!w||!b)return;let fr=q('mzFr');
 if(!fr){fr=document.createElement('div');fr.id='mzFr';w.insertBefore(fr,w.firstChild)}fr.style.display='';
 if(fr.dataset.k!==key+(T&&T.ok?1:0)+(B&&B.ok?1:0)){fr.dataset.k=key+(T&&T.ok?1:0)+(B&&B.ok?1:0);const els=pl=>pl==='brasao'?`<img class="mzEl" src="mz/el-estandarte.webp" style="left:43%;top:86%;width:14%;transform-origin:50% 0;animation:sway 3.6s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-elmo-canto.webp" style="left:-.5%;top:83.5%;width:17%;animation:glint 4s linear infinite" alt=""><img class="mzEl" src="mz/el-elmo-canto.webp" style="left:83.5%;top:83.5%;width:17%;animation:glint 4s linear infinite;animation-delay:-2s" alt=""><img class="mzEl" src="mz/el-corneta.webp" style="left:28%;top:88%;width:16%;animation:tilt 5.5s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-corneta.webp" style="left:56%;top:88%;width:16%;transform:scaleX(-1);animation:tilt 5s ease-in-out infinite reverse" alt="">`:'';
  const fb=(A,top)=>{if(!A)return'';if(A.mold)return `<img class="mzF ${top?'mzFT':'mzFB'}" src="${A.mold}" alt="">`;if(!A.ok||!A.t)return'';const t=top?A.t:A.b;
   return `<div class="mzBd ${top?'t':'b'}" style="background-image:url(${t})"></div><div class="mzBs l ${top?'t':'b'}" style="background-image:url(${t})"></div><div class="mzBs r ${top?'t':'b'}" style="background-image:url(${t})"></div>`};
  fr.innerHTML=`${fb(T,1)}${fb(B,0)}${els(PB)}`}
 const rw=w.getBoundingClientRect(),rb=b.getBoundingClientRect(),S=rb.width/0.788;
 fr.style.width=S+'px';fr.style.height=S+'px';fr.style.left=(rb.left-rw.left+rb.width/2-S/2)+'px';fr.style.top=(rb.top-rw.top+rb.height/2-S/2)+'px'}
window.mzMesa=mesa;
// v113 — caixa da batalha com a moldura do planeta de cada lado
function caixa(){const bs=document.querySelectorAll('#bat .bc');if(!bs.length)return;bs.forEach(el=>{const c=el.classList.contains('w')?'w':el.classList.contains('b')?'b':null;const pl=MZ.on&&G&&c?vp(c):'';
 if(!pl||!PNUM[pl]){el.classList.remove('cxp');return}const u=`url("${SBR}caixa-batalha-v1/${PNUM[pl]}.png?width=640&height=954&resize=contain&quality=88")`;if(el.dataset.cx!==pl){el.dataset.cx=pl;el.style.setProperty('--cx',u)}el.classList.add('cxp');const w=el.getBoundingClientRect().width;if(w>40){const r=2528/1696,T=.22*r*w,Bm=.13*r*w,S=.15*w,oT=Math.max(0,T-w*.42),oB=Math.max(0,Bm-w*.3),f=x=>x.toFixed(1)+'px';
  const k=[f(T),f(S),f(Bm),f(oT),f(oB)].join();if(el.dataset.bw!==k){el.dataset.bw=k;el.style.setProperty('border-width',`${f(T-oT)} 6px ${f(Bm-oB)}`,'important');el.style.setProperty('border-image-width',`${f(T)} ${f(S)} ${f(Bm)}`,'important');el.style.setProperty('border-image-outset',`${f(oT)} 0 ${f(oB)}`,'important')}const bx=el.closest('.bx');if(bx)bx.style.setProperty('margin',`${f(oT)} 0 ${f(oB)}`,'important')}})}
const CXR={};function cxLoad(pl){if(CXR['_'+pl])return;CXR['_'+pl]=1;const im=new Image();im.onload=()=>{if(im.naturalWidth){CXR[pl]=im.naturalHeight/im.naturalWidth;try{caixa()}catch(e){}}};im.src=`${SBR}caixa-batalha-v1/${PNUM[pl]}.png?width=160&quality=40`}
window.mzCaixa=caixa;
// v117 — paleta do planeta na tela de escolha: peças e casas ligadas ao planeta escolhido
const sqp=(A,k)=>A.a?`url(${A[k]}) center/cover`:`url(${A.strip}) ${k==='a'?A.lx:100-A.lx}% 28.57%/200% 800%`;
window.mzPal=(who,pl)=>{if(!MZS[pl])return'';const A=assets(pl);
 const pc=MZS[pl].map((s,i)=>{const k=pcImg(s,'k'),n=pcImg(s,'n'),on=(MZ.s[pl]||0)===i;return `<button class="lpb ${on?'on':''}" data-mzp="${pl}:${i}" aria-label="${s.n}">${k?`<img src="${k}" alt=""><img src="${n||k}" alt="">`:'<i class="mzsL"></i>'}</button>`}).join('');
 const sq=A?`<button class="lpt ${MZ.sq?'on':''}" data-mzpq="1" aria-label="Casas do planeta"><i style="background:${sqp(A,'a')}"></i><i style="background:${sqp(A,'b')}"></i><i style="background:${sqp(A,'b')}"></i><i style="background:${sqp(A,'a')}"></i></button>`:'';
 const tb=`<button class="lpt cl ${MZ.sq?'':'on'}" data-mzpq="0" aria-label="Cores do tabuleiro"><i></i><i class="d"></i><i class="d"></i><i></i></button>`;
 return `<div class="lpal" data-pal="${who}">${pc}<span class="lpsep"></span>${sq}${tb}</div>`};
const ladoRe=()=>{const sc=q('lado');if(sc&&sc.querySelector('.lpal')&&typeof ladoHTML==='function'){const y=sc.querySelector('.lbody')?sc.querySelector('.lbody').scrollTop:0;sc.innerHTML=ladoHTML();const b=sc.querySelector('.lbody');if(b)b.scrollTop=y}};
window.mzLadoRe=ladoRe;
document.addEventListener('click',e=>{const b=e.target.closest('[data-mzp],[data-mzpq]');if(b){e.stopPropagation();if(b.dataset.mzp){const[pl,i]=b.dataset.mzp.split(':');MZ.s[pl]=+i}else MZ.sq=+b.dataset.mzpq;MZ.on=1;MZ.pc=1;salva();ladoRe();return}
 if(e.target.closest('#lGo')){MZ.v={m:'',a:''};MZ.on=1;MZ.pc=1;salva()}},true);
{const o=render;render=function(){const r=o.apply(this,arguments);try{mesa()}catch(e){}try{caixa()}catch(e){}return r}}
{const o=show;show=function(id){const r=o.apply(this,arguments);try{mesa()}catch(e){}return r}}
addEventListener('resize',()=>{try{mesa()}catch(e){}});
// ajustes: liga/desliga e escolhe as peças de Brasão
document.addEventListener('click',e=>{const b=e.target.closest('[data-mz]');if(!b)return;if(b.dataset.mz==='on'){MZ.on=MZ.on?0:1}else{MZ.s.brasao=((MZ.s.brasao||0)+1)%MZS.brasao.length;MZ.pc=1}salva();b.closest('.hx-aj')&&window.hxAjMz&&window.hxAjMz();if(G)render();toast(b.dataset.mz==='on'?(MZ.on?'Mesa viva ligada':'Mesa viva desligada'):'Peças de Brasão: '+NOMES[MZ.s.brasao||0])});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mzs]');if(b){e.stopPropagation();const[pl,i]=b.dataset.mzs.split(':');MZ.s[pl]=+i;MZ.pc=1;MZ.on=1;salva();const g=document.querySelector('.mzsG');if(g)g.outerHTML=mzsHTML();if(G)render();toast('Peças de '+nomePl(pl)+': '+MZS[pl][+i].n);return}
 const q2=e.target.closest('[data-mzsq]');if(q2){e.stopPropagation();MZ.sq=MZ.sq?0:1;salva();q2.classList.toggle('on',!!MZ.sq);if(G)render();return}
 if(e.target.closest('[data-pcs]')){MZ.pc=0;salva()}if(e.target.closest('[data-tab]')){MZ.sq=0;salva()}},true);
window.hxMzHTML=()=>`<button data-mz="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 12h18"/></svg>Mesa viva dos planetas<b style="margin-left:auto;color:var(--gold);font-size:13px">${MZ.on?'Ligada':'Desligada'}</b></button><button data-mz="t"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 20h6M8 17h8l-1-4h-6zM12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"/></svg>Peças de Brasão<b style="margin-left:auto;color:var(--gold);font-size:13px">${NOMES[MZ.s.brasao||0]}</b></button>`;
})();

// ===== v97 — efeitos da mesa viva: capacete que se joga, manopla que esmaga, espada no dano do Rei =====
(function(){
const q=id=>document.getElementById(id);
const on=()=>document.body.classList.contains('mz')&&G&&!window.__mzOff;
function camada(){const d=q('duelo');let L=q('mzFx');if(!L){L=document.createElement('div');L.id='mzFx';L.innerHTML='<canvas id="mzCv"></canvas><img id="mzEsp" src="mz/el-espada.webp" alt="" draggable="false">';d.appendChild(L)}return L}
function fr(){const f=q('mzFr');return f&&f.style.display!=='none'?f.getBoundingClientRect():null}
// ---- posiciona capacete e manopla perto da moldura ----
const E3D=false; // v114: elementos 3D (elmo, manopla, espada) desligados por enquanto
function posElems(){const d=q('duelo');if(!d)return;let E=q('mzElmo'),M=q('mzLuva');const ok=E3D&&on()&&G.th&&(G.th.w==='brasao'||G.th.b==='brasao');
 if(!ok){if(E)E.style.display='none';if(M)M.style.display='none';const hn=q('hint');if(hn)hn.style.paddingLeft='';return}
 camada();if(!E){E=document.createElement('img');E.id='mzElmo';E.src='mz/el-elmo.webp';E.draggable=false;E.alt='';d.appendChild(E);elmo(E)}
 if(!M){M=document.createElement('img');M.id='mzLuva';M.src='mz/el-luva.webp';M.draggable=false;M.alt='';d.appendChild(M)}
 E.style.display='';M.style.display='';const r=fr(),dr=d.getBoundingClientRect();if(!r)return;
 const W=r.width,ew=W*.13,lw=W*.18;
 const bb=q('board').getBoundingClientRect(),hn=q('hint');Object.assign(E.style,{left:Math.max(2,r.left+W*.01)+'px',top:(bb.bottom+2)+'px',width:ew+'px'});if(hn)hn.style.paddingLeft=(ew*.95)+'px';
 if(!M.dataset.busy)Object.assign(M.style,{left:(r.right-lw*.78)+'px',top:(r.bottom-lw*1.0)+'px',width:lw+'px'})}
{const o=render;render=function(){const r=o.apply(this,arguments);try{posElems()}catch(e){}return r}}
addEventListener('resize',()=>{try{posElems()}catch(e){}});
// ---- capacete: balança como balde, arrasta e joga derrubando peças; depois tudo volta ----
function elmo(E){let a=0,v=0,x=0,y=0,vx=0,vy=0,spin=0,drag=null,last=0,mode='home',still=0,ret=null;const P=new Map(),hist=[];
 E.addEventListener('pointerdown',e=>{if(mode==='return')return;e.preventDefault();E.setPointerCapture(e.pointerId);drag={sx:e.clientX,sy:e.clientY,x0:x,y0:y};hist.length=0;vx=vy=0;v=0;mode='drag'});
 E.addEventListener('pointermove',e=>{if(!drag)return;const t=performance.now();x=drag.x0+e.clientX-drag.sx;y=drag.y0+e.clientY-drag.sy;hist.push([t,e.clientX,e.clientY]);while(hist.length>6)hist.shift();a=Math.max(-30,Math.min(30,(e.clientX-drag.sx)*.2))});
 const up=()=>{if(!drag)return;drag=null;if(hist.length>1){const h0=hist[0],h1=hist[hist.length-1],dt=Math.max(16,h1[0]-h0[0]);vx=(h1[1]-h0[1])/dt*16;vy=(h1[2]-h0[2])/dt*16}
  const sp=Math.hypot(vx,vy);if(sp>2){mode='fly';spin=(Math.random()<.5?-1:1)*Math.min(18,sp*.6)}else if(Math.hypot(x,y)<30){mode='home';x=y=0;if(Math.abs(a)<2)v=9}else{mode='fly';spin=0}still=0};
 E.addEventListener('pointerup',up);E.addEventListener('pointercancel',up);
 const cen=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width]};
 function hit(cx,cy,R,svx,svy,src){document.querySelectorAll('#board .pc').forEach(pc=>{if(pc===src)return;const[px,py]=cen(pc),dd=Math.hypot(px-cx,py-cy);if(dd<R){let s=P.get(pc);if(!s){s={x:0,y:0,vx:0,vy:0,r:0,vr:0};P.set(pc,s)}const nx=(px-cx)/(dd||1),ny=(py-cy)/(dd||1),sp=Math.hypot(svx,svy);if(Math.hypot(s.vx,s.vy)<sp*.5){s.vx=svx*.7+nx*sp*.6;s.vy=svy*.7+ny*sp*.6;s.vr=(Math.random()-.5)*30+(nx>0?12:-12);pc.style.zIndex=8;pc.style.position='relative'}}})}
 const ease=k=>1-Math.pow(1-k,3),back=k=>1+2.70158*Math.pow(k-1,3)+1.70158*Math.pow(k-1,2);
 function step(t){const dt=Math.min(32,t-(last||t))/16.67;last=t;const S=q('duelo').getBoundingClientRect();
  if(mode==='home'){v+=(-0.045*a)*dt;v*=Math.pow(.955,dt);a+=v*dt;if(Math.abs(a)<.3&&Math.abs(v)<.05){a=0;v=0}if(Math.random()<.002*dt&&Math.abs(a)<1)v+=(Math.random()<.5?-1:1)*3}
  if(mode==='fly'){x+=vx*dt;y+=vy*dt;vx*=Math.pow(.96,dt);vy*=Math.pow(.96,dt);a+=spin*dt;spin*=Math.pow(.95,dt);const r=E.getBoundingClientRect();
   if(r.left<S.left&&vx<0||r.right>S.right&&vx>0)vx*=-.6;if(r.top<S.top&&vy<0||r.bottom>S.bottom&&vy>0)vy*=-.6;const sp=Math.hypot(vx,vy);
   if(sp>1){const[cx,cy,w]=cen(E);hit(cx,cy,w*.5,vx,vy,null)}if(sp<.25&&Math.abs(spin)<.3){still+=dt*16.67;if(still>900){mode='return';ret={t0:performance.now(),x,y,a:a%360}}}else still=0}
  if(mode==='drag'){const[cx,cy,w]=cen(E),n=hist.length;if(n>1){const qq=hist[n-1],p=hist[n-2],d=Math.max(8,qq[0]-p[0]);hit(cx,cy,w*.5,(qq[1]-p[1])/d*16,(qq[2]-p[2])/d*16,null)}}
  P.forEach((s,pc)=>{if(ret||!pc.isConnected)return;if(Math.abs(s.vx)+Math.abs(s.vy)+Math.abs(s.vr)<.05)return;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;s.vx*=Math.pow(.93,dt);s.vy*=Math.pow(.93,dt);s.vr*=Math.pow(.92,dt);
   if(Math.hypot(s.vx,s.vy)>2){const[cx,cy,w]=cen(pc);hit(cx,cy,w*.7,s.vx*.8,s.vy*.8,pc)}pc.style.translate=`${s.x}px ${s.y}px`;pc.style.rotate=`${s.r}deg`});
  if(ret){const k=Math.min(1,(t-ret.t0)/700);x=ret.x*(1-ease(k));y=ret.y*(1-ease(k));a=ret.a*(1-ease(k));let i=0,done=k>=1;
   P.forEach((s,pc)=>{const kk=Math.max(0,Math.min(1,(t-ret.t0-500-i*45)/550));i++;if(kk<1)done=false;const e=back(kk);pc.style.translate=`${s.x*(1-e)}px ${s.y*(1-e)}px`;pc.style.rotate=`${(s.r%360)*(1-e)}deg`});
   if(done){P.forEach((s,pc)=>{pc.style.translate='';pc.style.rotate='';pc.style.zIndex=''});P.clear();ret=null;mode='home';x=y=0;a=0;v=7}}
  const lift=mode==='home'?Math.abs(a)*.12:0,sc=mode==='fly'?1+Math.min(.25,Math.hypot(vx,vy)*.01):mode==='drag'?1.08:1;
  E.style.transformOrigin=mode==='home'?(a<0?'10% 92%':'90% 92%'):'50% 55%';E.style.transform=`translate(${x}px,${y-lift}px) rotate(${a}deg) scale(${sc})`;requestAnimationFrame(step)}
 requestAnimationFrame(step)}
// ---- partículas na camada ----
let PS=[],rodando=false;function pfx(){const L=camada(),cv=q('mzCv'),r=L.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(r.width*d)){cv.width=r.width*d;cv.height=r.height*d}const cx=cv.getContext('2d');cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,r.width,r.height);
 PS=PS.filter(p=>(p.l-=1)>0);for(const p of PS){p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.vx*=.98;cx.globalAlpha=Math.min(1,p.l/30);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill()}cx.globalAlpha=1;if(PS.length)requestAnimationFrame(pfx);else rodando=false}
const solta=(x,y,cores,n)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=2+Math.random()*7;PS.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-3,s:1+Math.random()*3.5,l:40+Math.random()*40,c:cores[i%cores.length]})}if(!rodando){rodando=true;requestAnimationFrame(pfx)}};
// ---- manopla esmaga a peça capturada (usa uma cópia da peça, o jogo segue normalmente) ----
let fila=Promise.resolve();
function esmaga(box,html,cor){fila=fila.then(()=>esmaga0(box,html,cor)).catch(()=>{})}
async function esmaga0(box,html,cor){const M=q('mzLuva'),L=camada();if(!M||M.style.display==='none')return;const lr=L.getBoundingClientRect();
 const K=document.createElement('div');K.className='mzClone';K.innerHTML=html;Object.assign(K.style,{left:(box.left-lr.left)+'px',top:(box.top-lr.top)+'px',width:box.width+'px',height:box.height+'px'});L.appendChild(K);
 M.dataset.busy=1;const mr=M.getBoundingClientRect(),tx=box.left+box.width/2-(mr.left+mr.width/2)-mr.width*.12,ty=box.top+box.height*.35-(mr.top+mr.height/2);
 M.style.animation='none';M.style.zIndex=32;
 const fly=M.animate([{transform:'translate(0,0) rotate(0deg) scale(1)'},{transform:`translate(${tx*.3}px,${ty*.25-40}px) rotate(-25deg) scale(1.35)`,offset:.35},{transform:`translate(${tx}px,${ty-60}px) rotate(-160deg) scale(1.25)`,offset:.75},{transform:`translate(${tx}px,${ty-70}px) rotate(-175deg) scale(1.3)`}],{duration:900,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'});await fly.finished;
 const slam=M.animate([{transform:`translate(${tx}px,${ty-70}px) rotate(-175deg) scale(1.3)`},{transform:`translate(${tx}px,${ty}px) rotate(-180deg) scale(.95)`}],{duration:140,easing:'cubic-bezier(.6,0,1,1)',fill:'forwards'});await slam.finished;
 q('duelo').animate([{transform:'translate(0,0)'},{transform:'translate(-7px,4px)'},{transform:'translate(6px,-5px)'},{transform:'translate(-4px,3px)'},{transform:'translate(0,0)'}],{duration:320});
 K.animate([{transform:'scale(1,1)'},{transform:'scale(1.6,.25)'}],{duration:120,fill:'forwards'});
 solta(box.left-lr.left+box.width/2,box.top-lr.top+box.height*.7,cor,60);
 await M.animate([{transform:`translate(${tx}px,${ty}px) rotate(-180deg) scale(.95)`},{transform:`translate(${tx+3}px,${ty+2}px) rotate(-186deg) scale(.9)`},{transform:`translate(${tx-3}px,${ty}px) rotate(-176deg) scale(.92)`},{transform:`translate(${tx}px,${ty}px) rotate(-180deg) scale(.95)`}],{duration:500,fill:'forwards'}).finished;
 K.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'});
 await M.animate([{transform:`translate(${tx}px,${ty}px) rotate(-180deg) scale(.95)`},{transform:`translate(${tx*.4}px,${ty*.4-30}px) rotate(-60deg) scale(1.2)`,offset:.5},{transform:'translate(0,0) rotate(0deg) scale(1)'}],{duration:800,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished;
 fly.cancel();slam.cancel();M.getAnimations().forEach(a=>a.cancel());M.style.animation='';M.style.zIndex='';delete M.dataset.busy;K.remove()}
// ---- espada: entra vista de cima, corta os pontos de vida do Rei e sai ----
let espB=false;window.__mzEsm=(r,h)=>esmaga0(r,h,['#fff','#c8262f']);
async function espada(V,n){if(!E3D||espB||!V)return;espB=true;try{const L=camada(),E=q('mzEsp'),st=L.getBoundingClientRect(),vr=V.getBoundingClientRect();
 E.style.width=(st.width*.78)+'px';const w=E.offsetWidth,h=E.offsetHeight||w*.36,Lr=w*.8,hx=vr.right-vr.width*.18-st.left,hy=vr.top+vr.height/2-st.top,Px=hx,Py=hy+Lr*.72;
 const T=(x,y,a,sc)=>`translate(${x-w*.15}px,${y-h*.5}px) rotate(${a}deg) scale(${sc})`,sh=d=>`drop-shadow(${d*.6}px ${d}px ${d*.6}px rgba(0,0,0,.55))`,a0=-15,a1=-165;
 const en=E.animate([{opacity:0,transform:T(st.width+w*.6,Py-Lr*.4,60,.8),filter:sh(30)},{opacity:1,transform:T(st.width+w*.2,Py-Lr*.2,25,.85),filter:sh(26),offset:.25},{opacity:1,transform:T(Px+Lr*.12,Py,a0,1),filter:sh(14)}],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});await en.finished;
 const D=320,t0=performance.now(),cv=q('mzCv'),d=Math.min(devicePixelRatio||1,2);cv.width=st.width*d;cv.height=st.height*d;const cx=cv.getContext('2d');cx.setTransform(d,0,0,d,0,0);
 const sl=E.animate([{transform:T(Px+Lr*.12,Py,a0,1),filter:sh(14)},{transform:T(Px,Py-6,(a0+a1)/2,1.12),filter:sh(34),offset:.5},{transform:T(Px-Lr*.12,Py,a1,1),filter:sh(14)}],{duration:D,easing:'cubic-bezier(.55,0,.45,1)',fill:'forwards'});
 const ang=k=>(a0+(a1-a0)*k)*Math.PI/180;let ok=false;
 const draw=(e0,e1,al)=>{cx.clearRect(0,0,st.width,st.height);const g=cx.createRadialGradient(Px,Py,Lr*.3,Px,Py,Lr*1.05);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.75,'rgba(205,232,255,.5)');g.addColorStop(1,'rgba(255,255,255,.95)');cx.globalAlpha=al;cx.fillStyle=g;cx.beginPath();cx.arc(Px,Py,Lr*1.05,ang(e0),ang(e1),true);cx.arc(Px,Py,Lr*.4,ang(e1),ang(e0),false);cx.closePath();cx.fill();cx.globalAlpha=1};
 (function tr(){const k=Math.min(1,(performance.now()-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;draw(Math.max(0,e-.4),e,1);
  if(!ok&&e>.45){ok=true;q('duelo').animate([{transform:'translate(0,0)'},{transform:'translate(7px,-3px)'},{transform:'translate(-5px,4px)'},{transform:'translate(0,0)'}],{duration:280});
   V.animate([{transform:'rotate(0) scale(1)',filter:'brightness(1)'},{transform:'rotate(4deg) scale(1.12)',filter:'brightness(2.2) hue-rotate(-30deg)'},{transform:'rotate(0) scale(1)',filter:'brightness(1)'}],{duration:480});
   const f=document.createElement('div');f.className='mzDn';f.textContent='-'+n;Object.assign(f.style,{left:(vr.right-st.left-40)+'px',top:(vr.bottom-st.top+2)+'px'});L.appendChild(f);f.animate([{transform:'translateY(0) scale(1.4)',opacity:1},{transform:'translateY(14px) scale(1)',opacity:1,offset:.3},{transform:'translateY(26px)',opacity:0}],{duration:1100}).finished.then(()=>f.remove())}
  if(k<1)requestAnimationFrame(tr);else{let fa=1;(function fade(){fa-=.07;if(fa>0){draw(.6,1,fa);requestAnimationFrame(fade)}else cx.clearRect(0,0,st.width,st.height)})()}})();
 await sl.finished;const ex=E.animate([{opacity:1,transform:T(Px-Lr*.12,Py,a1,1),filter:sh(14)},{opacity:1,transform:T(-w*.3,Py-Lr*.5,a1-70,.9),filter:sh(26),offset:.8},{opacity:0,transform:T(-w*.7,Py-Lr*.6,a1-110,.85),filter:sh(30)}],{duration:420,easing:'cubic-bezier(.4,0,.8,.6)',fill:'forwards'});
 await ex.finished;en.cancel();sl.cancel();ex.cancel()}finally{espB=false}}
window.mzEspada=(c,n)=>espada(hudEl(c)&&hudEl(c).querySelector('.clk'),n||2);
// ---- liga nos eventos do jogo ----
{const o=commit;commit=function(ns){const prev=G;try{if(on()&&prev&&ns&&prev!==ns){const mover=prev.turn;
  for(let i=0;i<64;i++){const p=prev.b[i];if(!p||p.t==='k')continue;if(ns.b.some(z=>z&&z.id===p.id))continue;if(p.c===mover)continue;if(prev.th[mover]!=='brasao')continue;
   const el=document.querySelector(`#board [data-i="${i}"] svg.pc`);if(!el)continue;const r=el.getBoundingClientRect();esmaga(r,el.outerHTML,['#1c1a17','#3a3530','#d9d0bd','#c8262f','#a8a090'])}
  for(const c of['w','b']){const dn=(prev.hp[c]||0)-(ns.hp[c]||0);if(dn>0&&ns.hp[c]>0&&prev.th[OP(c)]==='brasao')setTimeout(()=>espada(hudEl(c)&&hudEl(c).querySelector('.clk'),dn),300)}}}catch(e){console.error(e)}
 return o.apply(this,arguments)}}
if(window.__hx)window.__hx.cm=ns=>commit(ns);
// ---- tamanho das peças (largura e altura) ----
const PSZ=Object.assign({w:1,h:1},(()=>{try{return JSON.parse(localStorage.getItem('xg-psz'))||{}}catch(e){return {}}})());
const pszAp=()=>{document.body.style.setProperty('--pW',PSZ.w);document.body.style.setProperty('--pH',PSZ.h);document.querySelectorAll('[data-psz]').forEach(r=>{const k=r.dataset.psz;if(k!=='a')r.value=PSZ[k];const v=r.parentNode.querySelector('b');if(v)v.textContent=Math.round((k==='a'?(PSZ.w+PSZ.h)/2:PSZ[k])*100)+'%'})};
const pszSalva=()=>{try{localStorage.setItem('xg-psz',JSON.stringify(PSZ))}catch(e){}};
{const o=pcsHTML;pcsHTML=function(){const r=(k,n,v)=>`<label class="vrow psz"><span>${n}</span><input type="range" min=".6" max="1.8" step=".02" value="${v}" data-psz="${k}"><b>${Math.round(v*100)}%</b></label>`;
 return `<div class="vis pszb"><h4>Tamanho das peças</h4>${r('a','Tamanho',(PSZ.w+PSZ.h)/2)}${r('w','Largura',PSZ.w)}${r('h','Altura',PSZ.h)}<button class="vol" data-psz0="1">Voltar ao padrão</button></div>`+(window.mzsHTML?window.mzsHTML():'')+o.apply(this,arguments)}}
document.addEventListener('input',e=>{const r=e.target.closest('[data-psz]');if(!r)return;const v=+r.value,k=r.dataset.psz;if(k==='a'){const m=(PSZ.w+PSZ.h)/2||1;PSZ.w=+(PSZ.w*v/m).toFixed(3);PSZ.h=+(PSZ.h*v/m).toFixed(3)}else PSZ[k]=v;pszSalva();pszAp()},true);
document.addEventListener('click',e=>{if(!e.target.closest('[data-psz0]'))return;e.stopPropagation();PSZ.w=1;PSZ.h=1;pszSalva();document.querySelectorAll('[data-psz="a"]').forEach(r=>r.value=1);pszAp()},true);
pszAp();
})();

// ===== v115 — os 16 planetas jogáveis no jogo livre: mágicas do planeta e poder do planeta ligado =====
(function(){
const NEW=['verdelia','aurea','feralia','nexo','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','infernia','dracaria','mercantia'];
const isNew=pl=>NEW.includes(pl);
const ORD=['brasao','ossario','verdelia','aurea','feralia','nexo','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','infernia','dracaria','mercantia'];
for(const pl of NEW)if(!ACTIVE.includes(pl))ACTIVE.push(pl);
const PWR={verdelia:['Raízes Vivas','No começo do seu turno, seu Rei ganha 1 de vida para cada 4 peças suas no tabuleiro (até 20).'],
 aurea:['Eco Celestial','Quando uma peça sua cai, seu Rei recupera 2 de vida (até 20).'],
 feralia:['Instinto de Caça','Toda peça sua que derruba outra ganha +1 de ataque para sempre.'],
 nexo:['Módulo Caído','Quando uma peça sua cai, deixa um módulo na casa. A primeira peça que parar ali pega o módulo: +1 de ataque e +1 de defesa.'],
 arcania:['Grimório Aberto','Pode guardar até 9 cartas na mão.'],
 ignea:['Pele de Magma','Todas as suas peças têm +1 de defesa.'],
 pelagia:['Recuo da Maré','Uma vez por partida, a primeira peça sua que cairia volta para a casa onde começou, se estiver livre.'],
 micora:['Fusão','Uma vez por turno, junte duas peças suas (menos o Rei): fica a de maior poder, que soma o poder da outra para sempre.'],
 terrania:['Blindagem','As cartas do adversário não podem ter as suas peças como alvo.'],
 saharion:['Areia nos Olhos','Os peões do adversário não atacam as suas peças com a defesa cheia enquanto a Miragem do Deserto estiver ativa; e suas cartas de areia enfraquecem o ataque inimigo.'],
 corsaria:['Saque','Quando uma peça sua derruba outra, você rouba 1 carta da mão do adversário.'],
 infernia:['Sedução','Quando uma peça sua derruba uma peça mais fraca, ela não morre: passa para o seu lado.'],
 dracaria:['Voo do Dragão','Torre, Bispo e Dama voam por cima das peças. O Cavalo também salta mais longe (3 e 1).'],
 mercantia:['Imposto','A cada 3 turnos seus, compra 1 carta a mais.']};
for(const pl of NEW){const p=PM[pl];if(!p)continue;p.pn=PWR[pl][0];p.pd=PWR[pl][1];FAC[pl]=p.r;FINFO[pl]=`<b>${PWR[pl][0]}.</b> ${PWR[pl][1]}`}
if(PM.brasao){PM.brasao.pn='Ataque em grupo';PM.brasao.pd=FINFO.brasao}if(PM.ossario){PM.ossario.pn='Força do cemitério';PM.ossario.pd=FINFO.ossario}
// poder do planeta ligado na partida
{const o=newGame;newGame=function(pw,pb){const s=o.apply(this,arguments);const pl={...s.pl};for(const c of['w','b'])if(isNew(s.th[c])&&!(s.np&&s.np[c]))pl[c]=s.th[c];s.pl=pl;return s}}
{const o=endTurn;endTurn=function(ns){const me=ns.turn;const r=o.apply(this,arguments);try{if(r.pl[me]==='mercantia'&&r.tn[me]%3===0)draw(r,me,1);if(r.pl[me]==='mercantia'&&EN(r,me)&&r.tn[me]%2===0)draw(r,me,1);if(r.pl[me]==='arcania'&&EN(r,me))draw(r,me,1)}catch(e){}return r}}
// mágicas dos planetas (texto e efeito do CD)
function ctx(s,me){const en=OP(me),b=s.b,mine=[],theirs=[],shield=s.pl&&s.pl[en]==='terrania';for(let i=0;i<64;i++){const p=b[i];if(!p)continue;if(p.c===me)mine.push(i);else if(!shield)theirs.push(i)}
 return{s,me,en,b,mine,theirs,free:i=>i>=0&&i<64&&!b[i]&&s.bar[i]===undefined,rows:me==='w'?[7,6]:[0,1],prow:me==='w'?6:1,adjMine:i=>adjOwn(s,i,me)}}
function cdOpts(s,me,c){const pl=s.th[me],d=CD[pl]&&CD[pl][c.k];if(!d)return[];const out=[],x=ctx(s,me),mk=(label,steps,fn)=>out.push({label,steps:steps||[],fn});
 if(c.k==='R'){if(!s.ench[me])mk('encantamento ativo',[],ns=>{ns.ench={...ns.ench,[me]:1}});return out}
 if(c.k==='V'){if(d.cond&&!d.cond(x))return out;for(const i of x.mine){const p=s.b[i];if(p.t==='k'||p.eq||(d.ok&&!d.ok(p)))continue;mk(`equipad${FEM[p.t]?'a':'o'} ${FEM[p.t]?'na':'no'} ${NM[p.t]} ${SQN(i)}`,['s'+i],ns=>{const q=ns.b[i];ns.b[i]={...q,eq:d.eq,a:(q.a||0)+(d.a||0),l:(q.l||0)+(d.l||0)};if(d.fx)d.fx(ns,i,x);ns.fx.push(i)})}return out}
 if(d.g){try{d.g(x,mk)}catch(e){}}return out}
window.cdOpts=cdOpts;window.__cd={ng:(a,b)=>newGame(a,b),ok:(...a)=>magOK(...a),pm:(...a)=>playMagic(...a),ai:s=>aiMagic(s),et:s=>endTurn(s),dm:(s,m)=>doMove(s,m),lg:s=>legal(s)};
{const o=magOK;magOK=function(s,side,c){const pl=s.th&&s.th[side];if(!isNew(pl))return o.apply(this,arguments);if(!c||c.k==='n'||c.k==='trio'||!CD[pl]||!CD[pl][c.k])return false;if(s.turn!==side||s.mgu===side)return false;if(c.k==='R'&&s.ench[side])return false;return cdOpts(s,side,c).length>0}}
{const o=playMagic;playMagic=function(s,side,cid,arg){const pl=s.th[side];if(!isNew(pl))return o.apply(this,arguments);const c=s.hand[side].find(z=>z.id===cid);if(!c||!magOK(s,side,c))return null;
 const opts=cdOpts(s,side,c),op=typeof arg==='number'?opts[arg]:opts[0];if(!op)return null;const ns=cl(s);ns.fx=[];const k=ns.hand[side].findIndex(z=>z.id===cid);ns.disc.push(ns.hand[side].splice(k,1)[0]);
 try{op.fn(ns)}catch(e){return null}const nm=CD[pl][c.k].n;ns.msg=`${nm}: ${op.label}`;ns.mgu=side;ns.mg={side,k:c.k,pl,arg:null};ns.san=RANK[c.k]+'·'+nm;ns.actor=side;return ns}}
{const o=btAvail;btAvail=function(side){const L=o.apply(this,arguments);return G&&G.th&&isNew(G.th[side])?L.filter(c=>c.k!=='A'):L}}
{const o=aiMagic;aiMagic=function(s){const me=s.turn,pl=s.th[me];if(!isNew(pl))return o.apply(this,arguments);let best=null,bv=ev(s)+12;
 for(const c of s.hand[me]){if(c.k==='n'||!magOK(s,me,c))continue;const n=Math.min(40,cdOpts(s,me,c).length);for(let j=0;j<n;j++){const r=playMagic(s,me,c.id,j);if(!r)continue;let v=ev(r);if(c.k==='R')v+=30;if(c.k==='V')v+=20;if(v>bv){bv=v;best=r}}}return best}}
// escolha do alvo em uma ou duas etapas
function cdUse(c){const me=handSide(),pl=G.th[me],opts=cdOpts(G,me,c);if(!opts.length){toast('Agora não dá para usar esta carta');return}
 const sq=o=>o.steps.filter(z=>z[0]==='s');if(opts.length===1||!sq(opts[0]).length){mgApply(playMagic(G,me,c.id,0));return}
 const L=opts.map((o,j)=>({j,s:sq(o)})).filter(o=>o.s.length);UI.mg={id:c.id,k:'X',opts:L,n:0,T:[...new Set(L.map(o=>+o.s[0].slice(1)))]};toast('Toque no alvo de '+CD[pl][c.k].n);render()}
{const o=mgOpen;mgOpen=function(c){const r=o.apply(this,arguments);const me=handSide();if(G&&isNew(G.th[me])){const d=document.getElementById('mgo'),u=d&&d.querySelector('[data-mgu]');if(u)u.addEventListener('click',e=>{e.stopPropagation();mgClose();cdUse(c)},true);
  const em=d&&d.querySelector('em');if(em&&c.k==='A'&&!UI.bt&&G.turn===me&&G.mgu!==me)em.textContent='Agora não há alvo para esta carta'}return r}}
{const o=onSq;onSq=function(i){const M=UI.mg;if(M&&M.k==='X'&&!UI.bt){const me=handSide();if(!M.T.includes(i)){UI.mg=null;render();return}const n=M.n,rest=M.opts.filter(z=>z.s[n]==='s'+i),done=rest.filter(z=>z.s.length===n+1);
  if(done.length||!rest.length){mgApply(playMagic(G,me,M.id,(done[0]||rest[0]||M.opts[0]).j));return}M.opts=rest;M.n=n+1;M.T=[...new Set(rest.map(z=>+z.s[n+1].slice(1)))];toast('Agora toque no segundo alvo');render();return}return o.apply(this,arguments)}}
// tela de escolha: os 16 planetas
const CART=pl=>`https://jayfrrquibicrkhcezlk.supabase.co/storage/v1/render/image/public/gemini/referencias/xadrez/cartas-planeta-v1/${NUMS16[pl]}-${pl}.png?width=240&height=320&resize=cover&quality=70`;
const NUMS16={verdelia:'01',aurea:'02',brasao:'03',feralia:'04',nexo:'05',arcania:'06',ossario:'07',ignea:'08',pelagia:'09',micora:'10',terrania:'11',saharion:'12',corsaria:'13',infernia:'14',dracaria:'15',mercantia:'16'};
ladoHTML=function(){const card=(who,k)=>`<button class="lfc sm ${LADO[who]===k?'on':''}" data-who="${who}" data-f="${k}" aria-label="${PM[k].n}"><img src="${k==='brasao'?'s/CGUE.webp':k==='ossario'?'s/CNEC.webp':CART(k)}" alt=""><b>${PM[k].n}</b><i class="lin" data-info="${k}">i</i></button>`;
 return `<div class="topbar"><button class="ico" id="lBack" aria-label="Voltar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2 class="esct">1 jogador</h2><span style="width:40px"></span></div>
 <div class="lbody l16"><div class="lcor">${['w','b'].map(c=>`<button class="lk ${c} ${LADO.me===c?'on':''}" data-me="${c}" aria-label="${c==='w'?'Brancas':'Pretas'}">${pSVG({t:'k',c},null,'a')}</button>`).join('')}</div>
 <div class="lsec"><span class="ltag">Você</span><div class="lrow r16">${ORD.map(k=>card('mine',k)).join('')}</div>${window.mzPal?mzPal('mine',LADO.mine):''}</div>
 <div class="lsec ai"><span class="ltag">IA</span><div class="lrow r16">${ORD.map(k=>card('ai',k)).join('')}</div>${window.mzPal?mzPal('ai',LADO.ai):''}</div></div>
 <div class="escf"><button class="primary" id="lGo">COMEÇAR</button></div><div class="ltip" id="lTip"></div>`};
ladoTip=function(k,el){const t=document.getElementById('lTip');if(!t)return;t.innerHTML=`<b>${PM[k].n} · ${FAC[k]||PM[k].r}</b>${FINFO[k]||''}`;const r=el.getBoundingClientRect();t.style.left=Math.min(innerWidth-250,Math.max(10,r.left+r.width/2-120))+'px';t.style.top=Math.max(10,r.top-10)+'px';t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),4200)};
})();

// ===== v116 — mágicas e poderes ALINHADOS PARA O XADREZ (conversa de 02/12) =====
(function(){
const AL=['verdelia','aurea','feralia','nexo','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','mercantia','infernia'];
const isAL=pl=>AL.includes(pl),PLKEEP=['feralia','nexo','arcania','infernia'];
const half=(c,i)=>c==='w'?i>=32:i<32,cheb=(a,b)=>Math.max(Math.abs(R_(a)-R_(b)),Math.abs(C_(a)-C_(b)));
const all=(s,f)=>{const L=[];for(let i=0;i<64;i++){const p=s.b[i];if(p&&f(p,i))L.push(i)}return L};
const own=(s,me)=>all(s,p=>p.c===me&&p.t!=='k');
const enemyT=(s,me)=>s.th[OP(me)]==='terrania'?[]:all(s,p=>p.c!==me&&p.t!=='k');
const KMAX=(s,c)=>s.th&&s.th[c]==='aurea'?KHP+10:KHP;
const heal=(ns,c,n)=>{ns.hp={...ns.hp,[c]:Math.min(KMAX(ns,c),ns.hp[c]+n)}};
const spores=(s,c)=>all(s,p=>p.c===c&&p.sp);
const bsq=B=>B.m.ep!==undefined?B.m.ep:B.m.t;
const btIds=(B,side)=>side===B.at?[B.m.f,...(B.m.al||[])]:[bsq(B),...(B.dal||[])];
function sporeX(ns,c){const rows=c==='w'?[48,40]:[8,16];for(const row of rows)for(let k=0;k<8;k++){const j=row+k;if(!ns.b[j]&&ns.bar[j]===undefined){ns.b[j]={...mkP('p',c,j,true),sp:1};ns.fx.push(j);return 1}}return 0}
function colonia(r,c){const L=own(r,c);if(!L.length)return;const mn=Math.min(...L.map(i=>r.b[i].kb||0));const C=L.filter(i=>(r.b[i].kb||0)===mn).sort((x,y)=>(c==='w'?R_(x)-R_(y):R_(y)-R_(x))||(C_(x)-C_(y)));const i=C[0],q=r.b[i];r.b[i]={...q,a:(q.a||0)+1,l:(q.l||0)+1,kb:mn+1};r.fx.push(i);r.msg=(r.msg?r.msg+' · ':'')+`Colônia: ${NM[q.t]} ${SQN(i)} +1`}
function fundir(s,c,i,j){const A=s.b[i],B=s.b[j];if(!A||!B||A.c!==c||B.c!==c||A.t==='k'||B.t==='k'||i===j)return null;const va=ATK(s,A,i),vb=ATK(s,B,j),ki=va>=vb?i:j,oi=ki===i?j:i,K=s.b[ki],O=s.b[oi],v=Math.max(va,vb)===va?vb:va;
 const ns=cl(s);ns.fx=[ki];ns.b[oi]=null;ns.b[ki]={...K,a:(K.a||0)+v,l:(K.l||0)+v,fs:(K.fs||O.fs||O.sp||K.sp)?1:K.fs};ns.fu={c,ply:s.ply};ns.msg=`Fusão: ${NM[K.t]} ${SQN(ki)} absorve ${FEM[O.t]?'a':'o'} ${O.sp?'Peão-Esporo':NM[O.t]} ${SQN(oi)} e ganha +${v} para sempre`;return ns}
function simbionte(s,m,ns){const ids=[m.f,...(m.al||[]),m.ep!==undefined?m.ep:m.t,...(m.dal||[])].map(j=>s.b[j]).filter(Boolean).map(q=>q.id);const at=id=>ns.b.findIndex(q=>q&&q.id===id);
 for(const id of ids){const e=at(id);if(e<0)continue;const E=ns.b[e];if(E.eq!=='simbionte')continue;let bj=-1,bv=1e9;for(const id2 of ids){if(id2===id)continue;const j=at(id2);if(j<0)continue;const q=ns.b[j];if(q.t==='k')continue;const v=ATK(ns,q,j);if(v<bv){bv=v;bj=j}}
  if(bj<0)continue;const Q=ns.b[bj];ns.b[bj]=null;if(Q.c!==E.c)onDeath(ns,Q,bj);const e2=at(id),E2=ns.b[e2];ns.b[e2]={...E2,a:(E2.a||0)+bv,l:(E2.l||0)+bv,fs:1};ns.fx.push(e2);ns.msg=(ns.msg?ns.msg+' · ':'')+`Simbionte absorve ${NM[Q.t]} (+${bv})`}}
function spawnSpore(ns,c){const row=c==='w'?48:8;for(let k=0;k<8;k++){const j=row+k;if(!ns.b[j]&&ns.bar[j]===undefined){ns.b[j]={...mkP('p',c,j,true),sp:1};ns.fx.push(j);return 1}}
 for(let k=0;k<8;k++){const j=row+k,q=ns.b[j];if(q&&q.c===c&&q.sp){ns.b[j]={...q,a:(q.a||0)+2,l:(q.l||0)+2};ns.fx.push(j);return 1}}return 0}
function freeBack(s,c){for(const r of(c==='w'?[56,48]:[0,8]))for(let k=0;k<8;k++){const j=r+k;if(!s.b[j]&&s.bar[j]===undefined)return j}return -1}
const POR=(s,c)=>(s.porao&&s.porao[c])||[];
function freePris(ns,c,first){const L=POR(ns,c);if(!L.length)return null;const t=(first?['p','n','b','r','q']:['q','r','b','n','p']).find(x=>L.includes(x)),j=freeBack(ns,c);if(j<0)return null;const k=L.indexOf(t);
 ns.porao={...(ns.porao||{w:[],b:[]}),[c]:L.filter((_,x)=>x!==k)};ns.b[j]=mkP(t,c,j,true);ns.fx.push(j);return t}
const porVal=(s,c)=>{const L=POR(s,c);let v=0;for(const t of L)v=Math.max(v,BASE[t].a);return v};
const modsIn=(s,side,B)=>btIds(B,side).reduce((x,j)=>x+((s.b[j]&&s.b[j].mods)||0),0);
const pawnOut=(s,side,B)=>{const ids=btIds(B,side);return all(s,(p,i)=>p.c===side&&p.t==='p'&&!ids.includes(i))};
function brk(ns,c){if(ns.ench[c]){ns.ench={...ns.ench,[c]:0};ns.brk=c}}
const NMq=t=>NM[t];
const COIN=(s,c)=>(s.coin&&s.coin[c])||0;
const addCoin=(ns,c,n)=>{ns.coin={...(ns.coin||{w:0,b:0}),[c]:Math.max(0,COIN(ns,c)+n)}};
// ---- as cartas de cada planeta ----
const T={
verdelia:{A:{n:'Seiva das Elfas',d:'Na batalha: +1 para cada peça sua na batalha, e o seu Rei recupera 2 de vida.',v:(s,side,B)=>btIds(B,side).length,on:side=>{G.hp={...G.hp,[side]:Math.min(KMAX(G,side),G.hp[side]+2)}}},
 V:{n:'Coração de Âmbar',d:'Cada batalha que a peça equipada vencer devolve 1 de vida ao seu Rei.',eq:'ambar'},
 D:{n:'Elo com a Vida',d:'Até o começo do seu próximo turno, cada peça que cair, sua ou do adversário, dá 1 de vida ao seu Rei.',fx:(ns,me)=>{ns.elo={c:me,ply:ns.ply}}},
 R:{n:'Árvore-Mãe',d:'Enquanto ativo, seu Rei ganha 1 de vida no começo de cada turno seu. Quebra quando qualquer peça sua cai.'}},
aurea:{A:{n:'Resgate',d:'Na batalha: se o seu lado perder, a sua peça principal não cai: volta para a casa dela com 1 de defesa.',v:()=>0},
 V:{n:'Lança da Aurora',d:'A peça equipada aguenta 1 batalha perdida: em vez de cair, fica de pé com 1 de defesa, e a lança some.',eq:'lanca',fx:(ns,me,i)=>{ns.b[i]={...ns.b[i],lan:1}}},
 D:{n:'Trégua Celestial',d:'A luz cobre o campo: até o seu próximo turno, ninguém ataca ninguém.',fx:ns=>{ns.truce=ns.ply+2}},
 R:{n:'Livro da Lei',d:'Enquanto ativo, peça sua que cai volta 3 turnos depois na casa onde começou (ou na casa livre mais perto). Quebra quando você derruba uma peça do adversário.'}},
feralia:{A:{n:'Bote',d:'Na batalha: +2 se a sua peça for mais fraca que a do adversário.',v:(s,side,B)=>{const a=ATK(s,B.A,B.m.f),d=dVal(s,B.D);return side===B.at?(a<d?2:0):(d<a?2:0)},ok:(s,side,B)=>{const a=ATK(s,B.A,B.m.f),d=dVal(s,B.D);return side===B.at?a<d:d<a}},
 V:{n:'Presa do Primeiro Lobo',d:'Depois de derrubar uma peça, a equipada pode jogar de novo uma vez no mesmo turno.',eq:'presa'},
 D:{n:'Marca da Presa',tg:'enemy',d:'Marque uma peça do adversário: neste turno, cada peça sua que atacar ela ganha +1.',fx:(ns,me,i)=>{ns.mark={id:ns.b[i].id,ply:ns.ply}}},
 R:{n:'Uivo da Matilha',d:'Enquanto ativo, atacando juntas, suas peças ganham +1 por companheira. Quebra quando um ataque em conjunto seu perde.'}},
nexo:{A:{n:'Sobrecarga',d:'Na batalha: +1 por módulo acoplado nas suas peças da batalha (no mínimo +1).',v:(s,side,B)=>Math.max(1,modsIn(s,side,B))},
 V:{n:'Instalar Módulo',d:'A peça equipada ganha +1 de ataque para cada módulo acoplado nela.',eq:'chip'},
 D:{n:'Sincronizar',d:'Passa todos os módulos de uma peça sua para outra peça sua.',two:1,ok:(s,me)=>own(s,me).some(i=>s.b[i].mods),fx:(ns,me,i,j)=>{const a=ns.b[i],b=ns.b[j],n=a.mods||0,g=a.mb||n;ns.b[i]={...a,mods:0,mb:0,a:(a.a||0)-g,l:(a.l||0)-g};ns.b[j]={...b,mods:(b.mods||0)+n,mb:(b.mb||0)+g,a:(b.a||0)+g,l:(b.l||0)+g};ns.fx.push(i,j)}},
 R:{n:'Código-Fonte',d:'Enquanto ativo, cada módulo pego dá +2/+2 em vez de +1/+1. Quebra quando uma peça sua com módulo cai.'}},
arcania:{A:{n:'Vidência',d:'Na batalha: compra 2 cartas na hora, que já podem entrar na mesma batalha.',v:()=>0,on:side=>draw(G,side,2)},
 V:{n:'Tomo Encantado',d:'A peça equipada ganha +1 de ataque para cada carta na sua mão.',eq:'tomo'},
 D:{n:'Lição Arcana',d:'Traz para a sua mão a última carta que foi para o cemitério, letra ou número.',ok:s=>s.disc.length>0,fx:(ns,me)=>{ns.hand[me].push(ns.disc.pop())}},
 R:{n:'Biblioteca de Arcânia',d:'Enquanto ativo, compra 1 carta no começo de cada turno seu. Quebra quando a sua mão chega a 8 cartas.'}},
ignea:{A:{n:'Casca de Pedra',d:'Na batalha, quando você defende: +3.',v:(s,side,B)=>side===B.df?3:0},
 V:{n:'Couraça de Magma',d:'Cada vez que a equipada é atacada e fica de pé, ganha +1 de defesa para sempre.',eq:'couraca'},
 D:{n:'Avanço do Colosso',d:'Neste turno, suas peças atacam usando a defesa no lugar do ataque.',fx:(ns,me)=>{ns.colo={c:me,ply:ns.ply}}},
 R:{n:'Grande Forja',d:'Enquanto ativo, no começo de cada turno seu todas as suas peças ganham +1 de defesa para sempre. Quebra quando uma peça sua cai.'}},
pelagia:{A:{n:'Redemoinho',d:'Na batalha: a carta mais forte que o adversário jogou volta para a mão dele e não pode voltar nesta batalha.',v:()=>0,ok:(s,side,B)=>(side===B.at?B.cd:B.ca).length>0,on:(side,B)=>{const L=side===B.at?B.cd:B.ca;if(!L.length)return;let k=0;L.forEach((c,x)=>{if(c.v>L[k].v)k=x});const c=L.splice(k,1)[0];if(side===B.at)B.d-=c.v;else B.a-=c.v;B.lock=[...(B.lock||[]),c.id];toast('Redemoinho: '+c.v+' volta para a mão do adversário')}},
 V:{n:'Pérola da Maré',d:'Se a equipada perder a batalha, as cartas que você jogou nela voltam para a sua mão.',eq:'perola'},
 D:{n:'Maré Alta',tg:'any',d:'Qualquer peça, sua ou do adversário (menos o Rei), volta para a casa onde começou, se estiver livre.',ok:(s,me,i)=>{const p=s.b[i];return p.home!=null&&p.home!==i&&!s.b[p.home]&&s.bar[p.home]===undefined},fx:(ns,me,i)=>{const p=ns.b[i];ns.b[p.home]=p;ns.b[i]=null;ns.fx.push(p.home)}},
 R:{n:'Águas Cristalinas',d:'Enquanto ativo, o adversário joga de mão aberta. Quebra quando ele derruba uma peça sua.'}},
micora:{A:{n:'Chuva de Esporos',d:'Na batalha: quando a luta acaba, nasce 1 Peão-Esporo seu para cada peça que morreu nela, sua ou do adversário.',v:()=>0},
 V:{n:'Simbionte',d:'Equipada: depois de cada luta em que ela estiver, absorve a peça mais fraca que lutou (menos o Rei) e ganha o poder dela para sempre. Ao absorver, ela vira peça de esporo fundido.',eq:'simbionte'},
 D:{n:'Florada',d:'Todas as suas peças com esporo fundido e todos os seus Peões-Esporo ganham +1 de ataque e +1 de defesa para sempre.',ok:(s,me)=>all(s,p=>p.c===me&&(p.sp||p.fs)).length>0,fx:(ns,me)=>{for(const i of all(ns,p=>p.c===me&&(p.sp||p.fs))){const q=ns.b[i];ns.b[i]={...q,a:(q.a||0)+1,l:(q.l||0)+1};ns.fx.push(i)}}},
 R:{n:'Colônia',d:'Enquanto ativo, no começo de cada turno seu uma peça sua ganha +1 de ataque e +1 de defesa, da esquerda para a direita. Quando todas tiverem +1, recomeça para +2, e assim por diante. Quebra quando um Peão-Esporo seu cai.'}},
terrania:{A:{n:'Detonar',d:'Na batalha: um peão seu que está fora da luta é sacrificado e o seu lado ganha +3.',v:(s,side,B)=>pawnOut(s,side,B).length?3:0},
 V:{n:'Granada',d:'Se a equipada for derrubada, a peça que derrubou cai junto.',eq:'granada'},
 D:{n:'Ordem do General',d:'Neste turno, todas as suas peças ganham +2 de ataque.',fx:(ns,me)=>{for(const i of own(ns,me)){const q=ns.b[i];ns.b[i]={...q,ta:(q.ta||0)+2}}}},
 R:{n:'Campo Minado',d:'Enquanto ativo, cada peça do adversário que você derrubar tira 1 de vida do Rei dele. Quebra quando ele derruba uma peça sua.'}},
saharion:{A:{n:'Miragem',d:'Na batalha na sua metade do tabuleiro: as cartas do adversário valem metade.',v:()=>0,ok:(s,side,B)=>half(side,bsq(B)),on:(side,B)=>{const L=side===B.at?B.cd:B.ca,h=Math.floor(L.reduce((x,c)=>x+c.v,0)/2);if(side===B.at)B.d-=h;else B.a-=h;B.mira={...(B.mira||{}),[side]:1};toast('Miragem: as cartas do adversário valem metade')}},
 V:{n:'Manto de Areia',d:'Enquanto estiver na sua metade do tabuleiro, a equipada não pode ser atacada.',eq:'manto'},
 D:{n:'Tempestade de Areia',d:'Até o seu próximo turno, na sua metade do tabuleiro, as peças do adversário não se juntam para defender.',fx:(ns,me)=>{ns.storm={c:me,ply:ns.ply}}},
 R:{n:'Areia Movediça',d:'Enquanto ativo, na sua metade do tabuleiro as peças do adversário andam só 1 casa. Quebra quando uma peça sua cai.'}},
corsaria:{A:{n:'Abordagem',d:'Na batalha: o prisioneiro mais forte do porão luta do seu lado, soma a força dele e depois vai para o cemitério.',v:(s,side)=>porVal(s,side),ok:(s,side)=>POR(s,side).length>0},
 V:{n:'Gancho do Saqueador',d:'A equipada ganha +1 de ataque por prisioneiro no seu porão.',eq:'gancho2'},
 D:{n:'Recrutar Prisioneiro',d:'O prisioneiro mais forte do porão entra como peça sua numa casa livre das suas duas primeiras fileiras.',ok:(s,me)=>POR(s,me).length>0&&freeBack(s,me)>=0,fx:(ns,me)=>{freePris(ns,me)}},
 R:{n:'Bandeira Negra',d:'Enquanto ativo, no começo de cada turno seu um prisioneiro entra do seu lado: primeiro os peões, depois cavalos e bispos, depois torres e por último a dama. Quebra quando o porão fica vazio.'}},
mercantia:{A:{n:'Suborno',d:'Na batalha: você paga todas as suas moedas e cada moeda vale +1 para o seu lado.',v:(s,side)=>COIN(s,side),ok:(s,side)=>COIN(s,side)>0,on:side=>{G.coin={...(G.coin||{w:0,b:0}),[side]:0}}},
 V:{n:'Balança de Ouro',d:'Toda vez que a peça equipada vence uma batalha, você ganha 2 moedas.',eq:'balanca2'},
 D:{n:'Contratar Mercenário',d:'Neste turno, tudo na loja custa metade.',fx:(ns,me)=>{ns.merc={c:me,ply:ns.ply}}},
 R:{n:'Rota Comercial',d:'Enquanto ativo, você ganha 1 moeda no começo de cada turno seu. Quebra quando você perde uma peça de valor 3 ou mais.'}},
infernia:{A:{n:'Barganha',d:'Na batalha: o seu Rei paga 2 de vida e o seu lado ganha +4.',v:(s,side)=>4,ok:(s,side)=>s.hp[side]>3,on:side=>{G.hp={...G.hp,[side]:Math.max(1,G.hp[side]-2)}}},
 V:{n:'Garra de Kharos',d:'No começo de cada turno seu, o seu Rei paga 1 de vida e a peça equipada ganha +1 de ataque para sempre (se o Rei tiver mais de 3).',eq:'garra'},
 D:{n:'Contrato Infernal',d:'O Rei do adversário perde 3 de vida e o seu perde 1.',ok:(s,me)=>s.hp[me]>2,fx:(ns,me)=>{const e=OP(me);ns.hp={...ns.hp,[e]:Math.max(1,ns.hp[e]-3),[me]:Math.max(1,ns.hp[me]-1)}}},
 R:{n:'Inferno',d:'Enquanto ativo, cada peça do adversário que cai tira 1 de vida do Rei dele. Quebra quando o seu Rei leva dano.'}},};
for(const pl of AL)for(const k of['A','V','D','R'])if(CD[pl]&&CD[pl][k]){CD[pl][k]={...CD[pl][k],n:T[pl][k].n,d:T[pl][k].d};delete CD[pl][k].g}
window.__XT=T;
const PW={verdelia:['Seiva do Rei','O seu Rei começa com 15 de vida. No seu turno, ele pode passar pontos de vida para as suas peças: cada ponto dá +1 de ataque e +1 de defesa para sempre (botão de raiz ao lado da mão).'],
 aurea:['Bênção da Aurora','Seu Rei começa com 30 de vida (10 a mais).'],
 feralia:['Instinto de Caça','Toda peça sua que derruba outra ganha +1 de ataque para sempre.'],
 nexo:['Módulo Caído','Quando uma peça sua cai, deixa um módulo na casa. A primeira peça sua que pisar ali acopla o módulo: +1/+1.'],
 arcania:['Grimório Aberto','Pode ter até 8 cartas na mão.'],
 ignea:['Muralha de Magma','Suas peças trocam ataque por defesa: peão 0 de ataque e +1 de defesa; cavalo e bispo −1/+1; torre −2/+2; dama −3/+3; Rei −5 no ataque e +5 na defesa.'],
 pelagia:['Maré Vista','No começo do seu turno, você vê a carta do topo do baralho e escolhe deixar ou mandar para o fundo.'],
 micora:['Fusão','Uma vez por turno, junte duas peças suas (menos o Rei): fica a de maior poder, que soma o poder da outra para sempre. Se uma delas for Peão-Esporo ou já tiver esporo, a que fica passa a ter esporo fundido.'],
 terrania:['Explosão','Peça sua derrubada explode: a peça que derrubou perde 1 de ataque para sempre.'],
 saharion:['Calor do Deserto','Peças do adversário na sua metade do tabuleiro perdem 1 de ataque.'],
 mercantia:['Imposto','Você ganha 1 moeda por peça do adversário que derrubar e 1 moeda a cada 3 turnos seus. As moedas compram cartas, peças e força na loja (botão de moeda ao lado da mão).'],
 infernia:['Sedução','Quando uma peça sua derruba uma peça mais fraca, ela não cai: passa para o seu lado.'],
 corsaria:['Porão','As peças do adversário que você derruba vão para o seu porão, não para o cemitério dele. Algumas cartas soltam os prisioneiros para lutar do seu lado.']};
for(const pl of AL){const p=PM[pl];if(!p)continue;p.pn=PW[pl][0];p.pd=PW[pl][1];FINFO[pl]=`<b>${PW[pl][0]}.</b> ${PW[pl][1]}`}
// ---- partida ----
{const o=newGame;newGame=function(){const s=o.apply(this,arguments);const pl={...s.pl},hp={...s.hp};for(const c of['w','b']){const t=s.th[c];if(isAL(t)&&!PLKEEP.includes(t))pl[c]='nenhum';if(t==='aurea'&&!(s.np&&s.np[c]))hp[c]=KHP+10;if(t==='verdelia'&&!(s.np&&s.np[c]))hp[c]=15}s.coin={w:0,b:0};s.pl=pl;s.hp=hp;s.porao={w:[],b:[]};s.ret=[];return s}}
{const o=ATK;ATK=function(s,p,i){let a=o.apply(this,arguments);if(!p||p.t==='k'||!s.th)return a;const c=p.c,e=OP(c);
 if(s.th[c]==='ignea')a-={p:1,n:1,b:1,r:2,q:3}[p.t]||0;
 if(i!=null&&s.th[e]==='saharion'&&half(e,i))a-=1;
 if(p.eq==='chip')a+=(p.mods||0);if(p.eq==='tomo')a+=Math.max(0,s.hand[c].length-3);if(p.eq==='gancho2')a+=Math.min(3,POR(s,c).length);
 if(s.colo&&s.colo.c===c&&s.colo.ply===s.ply)a=Math.max(a,LIFE(s,p));return Math.max(0,a)}}
{const o=MXL;MXL=function(s,p){let l=o.apply(this,arguments);if(p&&p.t!=='k'&&s.th&&s.th[p.c]==='ignea')l+={p:1,n:1,b:1,r:2,q:3}[p.t]||0;return l}}
{const o=bBase;bBase=function(s,m){const r=o.apply(this,arguments);const A=r.A,D=r.D;if(!A||!D||!s.th)return r;const at=A.c,n=1+(m.al||[]).filter(j=>s.b[j]).length;
 if(A.t==='k'&&s.th[at]==='ignea')r.a=Math.max(0,r.a-5);if(D.t==='k'&&s.th[D.c]==='ignea')r.d+=5;
 if(s.th[at]==='feralia'){if(s.mark&&s.mark.id===D.id&&s.mark.ply===s.ply)r.a+=n;if(EN(s,at)&&n>1)r.a+=n-1}return r}}
const tgtEnemy=(s,m)=>{const d=m.ep!==undefined?m.ep:m.t,q=s.b[d];return q&&q.c!==s.turn};
{const o=legal;legal=function(s){let L=o.apply(this,arguments);if(!s.th)return L;const me=s.turn,e=OP(me);
 if(s.truce&&s.truce>s.ply)L=L.filter(m=>!tgtEnemy(s,m));
 if(s.th[e]==='saharion'&&EN(s,e))L=L.filter(m=>m.cs||!(half(e,m.f)||half(e,m.t))||cheb(m.f,m.t)<=1);
 L=L.filter(m=>{const d=m.ep!==undefined?m.ep:m.t,q=s.b[d];return!(q&&q.c!==me&&q.eq==='manto'&&half(q.c,d))});return L}}
{const o=defOpts;defOpts=function(s,m){const r=o.apply(this,arguments);const dsq=m.ep!==undefined?m.ep:m.t,D=s.b[dsq];if(D&&s.storm&&s.storm.c!==D.c&&s.ply<=s.storm.ply+1&&half(s.storm.c,dsq))return[];return r}}
{const o=onDeath;onDeath=function(ns,p,sq){const c=p.c,e=OP(c),b1=ns.cap[c].length,b2=ns.cap[e].length;o.apply(this,arguments);if(!ns.th||p.t==='k')return;if(ns.elo&&ns.ply<=ns.elo.ply+1)heal(ns,ns.elo.c,1);
 if(ns.th[e]==='corsaria'){ns.cap[c]=ns.cap[c].slice(0,b1);ns.cap[e]=ns.cap[e].slice(0,b2);ns.porao={...(ns.porao||{w:[],b:[]}),[e]:[...POR(ns,e),p.t]}}

 if(ns.th[c]==='aurea'&&EN(ns,c)&&p.home!=null)ns.ret=[...(ns.ret||[]),{c,t:p.t,home:p.home,at:ns.ply+6}]}}
function post(s,m,ns){const at=s.turn,df=OP(at),A=s.b[m.f],dsq=m.ep!==undefined?m.ep:m.t,D=s.b[dsq];
 if(s.mod&&s.mod[m.t]!==undefined&&ns.mod[m.t]===undefined&&ns.b[m.t]){const q=ns.b[m.t],ow=s.mod[m.t],g=ns.pl[ow]==='nexo'&&EN(s,ow)?2:1;ns.b[m.t]={...q,mods:(q.mods||0)+1,mb:(q.mb||0)+g}}
 if(!D||D.c===at||m.cs)return;
 const ids=new Set(ns.b.filter(Boolean).map(q=>q.id)),lost={w:[],b:[]};for(let i=0;i<64;i++){const q=s.b[i];if(q&&q.t!=='k'&&!ids.has(q.id))lost[q.c].push(q)}
 const atkOn=ns.b[m.t]&&A&&ns.b[m.t].id===A.id,won=m.bt==='win'||(m.bt===undefined&&lost[df].some(q=>q.id===D.id));
 const spentA=c=>(m.spend&&m.spend[c]||[]).filter(id=>{const z=s.hand[c].find(q=>q.id===id);return z&&z.k==='A'}).length;
 for(const c of['w','b']){const n=spentA(c);if(!n||!isAL(s.th[c]))continue;const t=s.th[c],sw=c===at?won:!won;
  if(t==='aurea'&&!sw){const P=c===at?A:D,ok0=c===at?m.f:(P&&P.home!=null&&!ns.b[P.home]&&ns.bar[P.home]===undefined?P.home:freeBack(ns,c));if(P&&P.t!=='k'&&ok0>=0&&!ns.b[ok0]&&!ns.b.some(q=>q&&q.id===P.id)){ns.b[ok0]={...P,d:Math.max(0,MXL(ns,P)-1)};const cp=ns.cap[c],k2=cp.lastIndexOf(P.t);if(k2>=0)ns.cap[c]=cp.filter((_,x)=>x!==k2);else{const pr=POR(ns,OP(c)),k3=pr.lastIndexOf(P.t);if(k3>=0)ns.porao={...ns.porao,[OP(c)]:pr.filter((_,x)=>x!==k3)}}ns.fx.push(ok0);ns.msg+=' · Resgate: a peça volta para casa'}}
  if(t==='micora'){const n=lost.w.length+lost.b.length;for(let k=0;k<n*spentA(c);k++)sporeX(ns,c)}
  if(t==='terrania'){const B={at,m,dal:m.dal||[]};const P=pawnOut(ns,c,B);if(P.length){const j=P[0],q=ns.b[j];ns.b[j]=null;onDeath(ns,q,j)}}
  if(t==='corsaria'){const Lp=POR(ns,c);if(Lp.length){const tt=['q','r','b','n','p'].find(x=>Lp.includes(x)),k=Lp.indexOf(tt);ns.porao={...ns.porao,[c]:Lp.filter((_,x)=>x!==k)};ns.cap[OP(c)]=[...ns.cap[OP(c)],tt]}}}
 // equipamentos
 if(won&&A&&A.eq==='ambar')heal(ns,at,1);if(!won&&D.eq==='ambar')heal(ns,df,1);if(won&&A&&A.eq==='balanca2')addCoin(ns,at,2);if(!won&&D.eq==='balanca2')addCoin(ns,df,2);if(s.th[at]==='feralia'&&EN(s,at)&&(m.al||[]).length&&!won)brk(ns,at);
 if(!won&&D.eq==='couraca'){for(let i=0;i<64;i++){const q=ns.b[i];if(q&&q.id===D.id){ns.b[i]={...q,l:(q.l||0)+1};break}}}
 const back=(c,ids2)=>{for(const id of ids2){const k=ns.disc.findIndex(z=>z.id===id);if(k>=0)ns.hand[c].push(ns.disc.splice(k,1)[0])}};
 if(!won&&A&&A.eq==='perola')back(at,(m.spend&&m.spend[at])||[]);if(won&&D.eq==='perola')back(df,(m.spend&&m.spend[df])||[]);
 if(won&&A&&A.eq==='primordial')spawnSpore(ns,at);
 try{simbionte(s,m,ns)}catch(e){}
 // perdas e poderes
 for(const c of['w','b']){if(!lost[c].length)continue;const o=OP(c);
  if(s.th[c]==='terrania'&&c===df&&atkOn){const q=ns.b[m.t];ns.b[m.t]={...q,a:(q.a||0)-1}}
  if(c===df&&atkOn&&lost[c].some(q=>q.eq==='granada')){const q=ns.b[m.t];ns.b[m.t]=null;onDeath(ns,q,m.t)}
  if(s.th[o]==='terrania'&&EN(s,o)&&o===at)ns.hp={...ns.hp,[c]:Math.max(1,ns.hp[c]-lost[c].length)};
  if(['ignea','saharion','pelagia','terrania','verdelia'].includes(s.th[c]))brk(ns,c);
  if(s.th[c]==='nexo'&&lost[c].some(q=>q.mods))brk(ns,c);if(s.th[c]==='mercantia'&&lost[c].some(q=>VAL[q.t]>=3))brk(ns,c);if(s.th[o]==='mercantia')addCoin(ns,o,lost[c].length);
  if(s.th[c]==='micora'&&lost[c].some(q=>q.sp))brk(ns,c);
  if(s.th[o]==='aurea'&&o===at)brk(ns,o)}
 for(const c of['w','b'])if(['infernia'].includes(s.th[c])&&ns.hp[c]<s.hp[c])brk(ns,c)}
{const o=doMove;doMove=function(s,m){const ns=o.apply(this,arguments);if(s.th&&(isAL(s.th.w)||isAL(s.th.b)))try{post(s,m,ns)}catch(e){console.error('post',e)}return ns}}
{const o=endTurn;endTurn=function(ns){const me=ns.turn;
 if(ns.th&&ns.th[me]==='verdelia'&&!human(me)&&ns.hp[me]>12&&ns.vg!==ns.ply){let bi=-1,bv=-1;for(const i of own(ns,me)){const v=ATK(ns,ns.b[i],i);if(v>bv){bv=v;bi=i}}if(bi>=0){const q=ns.b[bi];ns.b[bi]={...q,a:(q.a||0)+1,l:(q.l||0)+1};ns.hp={...ns.hp,[me]:ns.hp[me]-1}}}
 if(ns.th&&ns.th[me]==='mercantia'&&!human(me))aiShop(ns,me);
 if(ns.th&&ns.th[me]==='micora'&&!human(me)&&!(ns.fu&&ns.fu.ply===ns.ply)){const S=spores(ns,me),O=own(ns,me).filter(i=>!ns.b[i].sp);if(S.length&&O.length){let bi=O[0],bv=-1;for(const i of O){const v=ATK(ns,ns.b[i],i);if(v>bv){bv=v;bi=i}}const r2=fundir(ns,me,bi,S[0]);if(r2)Object.assign(ns,{b:r2.b,fu:r2.fu})}}const hp0=ns.hp[me];
 const r=o.apply(this,arguments);if(!r.th)return r;const en=r.turn,t=r.th[en];
 try{if(EN(r,en)){if(t==='verdelia')heal(r,en,1);
  if(t==='ignea'){for(const i of own(r,en)){const q=r.b[i];r.b[i]={...q,l:(q.l||0)+1}}}
  if(t==='mercantia')addCoin(r,en,1);
  if(t==='micora')colonia(r,en);if(t==='corsaria'){freePris(r,en,1);if(!POR(r,en).length)brk(r,en)}if(t==='arcania'){draw(r,en,1);if(r.hand[en].length>=8)brk(r,en)}}
  if(t==='mercantia'&&r.tn[en]%3===0)addCoin(r,en,1);
  for(const i of own(r,en)){const q=r.b[i];if(q.eq==='garra'&&r.hp[en]>3){r.b[i]={...q,a:(q.a||0)+1};r.hp={...r.hp,[en]:r.hp[en]-1}}}
  if(['verdelia','infernia'].includes(r.th[me])&&r.hp[me]<hp0)brk(r,me);
  if(r.ret&&r.ret.length){const keep=[];for(const z of r.ret){if(z.c!==en||z.at>r.ply){keep.push(z);continue}let j=!r.b[z.home]&&r.bar[z.home]===undefined?z.home:-1;if(j<0){let bd=99;for(let i=0;i<64;i++)if(!r.b[i]&&r.bar[i]===undefined){const d=cheb(i,z.home);if(d<bd){bd=d;j=i}}}if(j>=0){r.b[j]=mkP(z.t,en,z.home,true);r.fx.push(j)}}r.ret=keep}
  if(t==='pelagia'&&!human(en)&&r.deck.length>1){const c=r.deck[r.deck.length-1];if(c.k==='n'&&c.v<6)r.deck.unshift(r.deck.pop())}}catch(e){console.error('fim',e)}return r}}
// ---- cartas: quando dá para usar, alvos e efeito ----
function xOpts(s,me,c){const sp=T[s.th[me]]&&T[s.th[me]][c.k];if(!sp)return[];const out=[];
 if(c.k==='R'){if(!s.ench[me])out.push({label:'encantamento ativo',sq:null});return out}
 if(c.k==='V'){for(const i of own(s,me)){const p=s.b[i];if(!p.eq)out.push({label:`equipad${FEM[p.t]?'a':'o'} ${FEM[p.t]?'na':'no'} ${NM[p.t]} ${SQN(i)}`,sq:i})}return out}
 if(c.k==='D'&&sp.two){if(sp.ok&&!sp.ok(s,me))return out;const O=own(s,me);for(const i of O)if(s.b[i].mods)for(const j of O)if(j!==i)out.push({label:`${NM[s.b[i].t]} ${SQN(i)} → ${NM[s.b[j].t]} ${SQN(j)}`,sq:i,sq2:j});return out}
 if(c.k==='D'){const L=sp.tg==='enemy'?enemyT(s,me):sp.tg==='mine'?own(s,me):sp.tg==='any'?[...own(s,me),...enemyT(s,me)]:null;
  if(!L){if(!sp.ok||sp.ok(s,me))out.push({label:'',sq:null});return out}for(const i of L)if(!sp.ok||sp.ok(s,me,i))out.push({label:`${NM[s.b[i].t]} ${SQN(i)}`,sq:i});return out}return out}
{const o=magOK;magOK=function(s,side,c){const pl=s.th&&s.th[side];if(!isAL(pl))return o.apply(this,arguments);if(!c||c.k==='n'||c.k==='trio'||c.k==='A')return false;if(s.turn!==side||s.mgu===side)return false;return xOpts(s,side,c).length>0}}
{const o=playMagic;playMagic=function(s,side,cid,arg){const pl=s.th[side];if(!isAL(pl))return o.apply(this,arguments);const c=s.hand[side].find(z=>z.id===cid);if(!c||!magOK(s,side,c))return null;
 const L=xOpts(s,side,c),op=typeof arg==='number'?L[arg]:L[0];if(!op)return null;const sp=T[pl][c.k],ns=cl(s);ns.fx=[];const k=ns.hand[side].findIndex(z=>z.id===cid);ns.disc.push(ns.hand[side].splice(k,1)[0]);
 try{if(c.k==='R')ns.ench={...ns.ench,[side]:1};else if(c.k==='V'){const q=ns.b[op.sq];ns.b[op.sq]={...q,eq:sp.eq};if(sp.fx)sp.fx(ns,side,op.sq);ns.fx.push(op.sq)}else sp.fx(ns,side,op.sq,op.sq2)}catch(e){console.error(e);return null}
 ns.msg=`${sp.n}${op.label?': '+op.label:''}`;ns.mgu=side;ns.mg={side,k:c.k,pl,arg:null};ns.san=RANK[c.k]+'·'+sp.n;ns.actor=side;return ns}}
{const o=btAvail;btAvail=function(side){const B=UI.bt;if(!B||!G||!isAL(G.th[side]))return o.apply(this,arguments);const u=[...B.ca,...B.cd].map(c=>c.id),lk=B.lock||[];const sp=T[G.th[side]].A;
 return G.hand[side].filter(c=>!u.includes(c.id)&&!lk.includes(c.id)&&(c.k==='n'||(c.k==='A'&&(!sp.ok||sp.ok(G,side,B))))).map(c=>{if(c.k==='A')c.v=sp.v(G,side,B);return c})}}
{const o=btPlay;btPlay=function(side,id){const B=UI.bt,c=B&&G.hand[side].find(z=>z.id===id),opp=OP(side);o.apply(this,arguments);if(!B||!c)return;
 if(c.k==='n'&&B.mira&&B.mira[opp]){const h=Math.floor(c.v/2);if(side===B.at)B.a-=h;else B.d-=h}
 if(c.k==='A'&&isAL(G.th[side])){const sp=T[G.th[side]].A;if(sp.on)try{sp.on(side,B)}catch(e){}}}}
{const o=aiMagic;aiMagic=function(s){const me=s.turn;if(!isAL(s.th[me]))return o.apply(this,arguments);let best=null,bv=ev(s)+12;
 for(const c of s.hand[me]){if(c.k==='n'||!magOK(s,me,c))continue;const n=Math.min(30,xOpts(s,me,c).length);for(let j=0;j<n;j++){const r=playMagic(s,me,c.id,j);if(!r)continue;let v=ev(r);if(c.k==='R')v+=35;if(c.k==='V')v+=20;if(v>bv){bv=v;best=r}}}return best}}
// ---- tela: escolher alvo, botão de Raízes (Verdélia), Maré Vista e mão aberta ----
function xUse(c){const me=handSide(),L=xOpts(G,me,c);if(!L.length){toast('Agora não dá para usar esta carta');return}if(L.length===1||L[0].sq==null){mgApply(playMagic(G,me,c.id,0));return}
 UI.mg={id:c.id,k:'Y',L,T:[...new Set(L.map(z=>z.sq))]};toast('Toque no alvo de '+T[G.th[me]][c.k].n);render()}
{const o=mgOpen;mgOpen=function(c){const r=o.apply(this,arguments);const me=handSide();if(G&&isAL(G.th[me])){const d=document.getElementById('mgo'),u=d&&d.querySelector('[data-mgu]');if(u)u.addEventListener('click',e=>{e.stopPropagation();mgClose();xUse(c)},true);
  const em=d&&d.querySelector('em');if(em&&c.k==='A')em.textContent='O Ás se joga dentro da batalha'}return r}}
{const o=onSq;onSq=function(i){const M=UI.mg;if(M&&M.k==='Y'&&!UI.bt&&M.st2){const me=handSide(),j=M.all.findIndex(z=>z.sq===M.st2&&z.sq2===i);UI.mg=null;if(j<0){render();return}mgApply(playMagic(G,me,M.id,j));return}
 if(M&&M.k==='Y'&&!UI.bt&&M.L.some(z=>z.sq2!=null)){const R2=M.L.filter(z=>z.sq===i);if(!R2.length){UI.mg=null;render();return}UI.mg={...M,st2:i,all:M.L,T:R2.map(z=>z.sq2)};toast('Agora toque na peça que recebe os módulos');render();return}
 if(M&&M.k==='Y'&&!UI.bt){const me=handSide(),j=M.L.findIndex(z=>z.sq===i);if(j<0){UI.mg=null;render();return}mgApply(playMagic(G,me,M.id,j));return}
 if(M&&M.k==='FU'&&!UI.bt){const me=handSide();if(!M.T.includes(i)){UI.mg=null;render();return}if(M.st==null){UI.mg={...M,st:i,T:M.T.filter(j=>j!==i)};toast('Agora toque na peça para juntar');render();return}const ns=fundir(G,me,M.st,i);UI.mg=null;if(!ns){render();return}window.__LM={mg:1};commit(ns);return}
 if(M&&M.k==='RZ'&&!UI.bt){const me=handSide();if(!M.T.includes(i)){UI.mg=null;render();return}const ns=cl(G),q=ns.b[i];ns.b[i]={...q,a:(q.a||0)+1,l:(q.l||0)+1};ns.hp={...ns.hp,[me]:ns.hp[me]-1};ns.fx=[i];ns.msg=`Seiva do Rei: o Rei passa 1 de vida para ${FEM[q.t]?'a':'o'} ${NM[q.t]} ${SQN(i)} (+1 de ataque e +1 de defesa)`;UI.mg=null;window.__LM={mg:1};commit(ns);return}
 return o.apply(this,arguments)}}
let PRESA=null;
{const o=doMove;doMove=function(s,m){const A=s.b[m.f],dsq=m.ep!==undefined?m.ep:m.t,D=s.b[dsq];PRESA=A&&A.eq==='presa'&&D&&D.c!==A.c&&D.t!=='k'&&m.bt!=='lose'&&!(s.inv&&s.inv.presa)?{c:A.c,id:A.id}:null;try{return o.apply(this,arguments)}finally{PRESA=null}}}
{const o=finish;finish=function(ns){if(PRESA&&ns.b.some(q=>q&&q.id===PRESA.id)){ns.ml=2;ns.inv={c:PRESA.c,id:PRESA.id,presa:1};ns.msg+=' · Presa do Primeiro Lobo: joga de novo';PRESA=null}return o.apply(this,arguments)}}
// ---- loja de Mercantia ----
const SHOP=[{k:'carta',n:'Comprar 1 carta',c:2},{k:'cem',n:'Última carta do cemitério',c:3},{k:'atk',n:'+1 de ataque para sempre numa peça',c:3},{k:'p',n:'Peão novo na primeira fileira',c:4},{k:'nb',n:'Cavalo ou Bispo novo na primeira fileira',c:6},{k:'mag',n:'Carta mágica do cemitério, para usar já',c:8}];
const price=(s,c,it)=>s.merc&&s.merc.c===c&&s.merc.ply===s.ply?Math.ceil(it.c/2):it.c;
function row1(s,c){const r=c==='w'?56:0,L=[];for(let k=0;k<8;k++){const j=r+k;if(!s.b[j]&&s.bar[j]===undefined)L.push(j)}return L}
function shopOK(s,c,it){if(COIN(s,c)<price(s,c,it))return false;if(it.k==='cem')return s.disc.length>0;if(it.k==='atk')return own(s,c).length>0;if(it.k==='p'||it.k==='nb')return row1(s,c).length>0;if(it.k==='mag')return s.disc.some(z=>z.k!=='n'&&z.k!=='trio');return s.deck.length>0}
function shopDo(s,c,it,arg){if(!shopOK(s,c,it))return null;const ns=cl(s);ns.fx=[];addCoin(ns,c,-price(s,c,it));
 if(it.k==='carta'){ns.hand[c].push(ns.deck.pop());ns.msg='Loja: compra 1 carta'}
 else if(it.k==='cem'){ns.hand[c].push(ns.disc.pop());ns.msg='Loja: a última carta do cemitério volta para a mão'}
 else if(it.k==='atk'){const q=ns.b[arg];if(!q||q.c!==c||q.t==='k')return null;ns.b[arg]={...q,a:(q.a||0)+1};ns.fx.push(arg);ns.msg=`Loja: ${NM[q.t]} ${SQN(arg)} ganha +1 de ataque para sempre`}
 else if(it.k==='p'||it.k==='nb'){const sq=arg&&arg.sq,tp=it.k==='p'?'p':(arg&&arg.t)||'n';if(!row1(s,c).includes(sq))return null;ns.b[sq]=mkP(tp,c,sq,true);ns.fx.push(sq);ns.msg=`Loja: ${NM[tp]} novo em ${SQN(sq)}`}
 else if(it.k==='mag'){for(let k=ns.disc.length-1;k>=0;k--)if(ns.disc[k].k!=='n'&&ns.disc[k].k!=='trio'){ns.hand[c].push(ns.disc.splice(k,1)[0]);break}if(ns.mgu===c)ns.mgu=null;ns.msg='Loja: carta mágica do cemitério volta e já pode ser usada'}
 ns.actor=c;return ns}
function aiShop(ns,c){for(let g=0;g<4;g++){const O=own(ns,c);let done=false;
  if(COIN(ns,c)>=price(ns,c,SHOP[2])&&O.length){let bi=O[0],bv=-1;for(const i of O){const v=ATK(ns,ns.b[i],i);if(v>bv){bv=v;bi=i}}const r=shopDo(ns,c,SHOP[2],bi);if(r){Object.assign(ns,{b:r.b,coin:r.coin});done=true}}
  if(!done)break}}
let shB=null;
function shRender(){if(!G||OVER){if(shB)shB.style.display='none';return}const me=handSide();const on=G.th[me]==='mercantia'&&human(me);
 if(!shB){shB=document.createElement('button');shB.id='shB';shB.setAttribute('aria-label','Loja de Mercantia');shB.onclick=e=>{e.stopPropagation();shOpen()};}{const host=document.querySelector('#duelo .dock'),h=document.getElementById('hint');if(host&&shB.parentElement!==host)host.appendChild(shB);if(h&&host)shB.style.top=(h.offsetTop+(h.offsetHeight-26)/2)+'px'}
 shB.style.display=on?'grid':'none';if(on)shB.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M14.4 9.4c0-1.1-1-1.7-2.4-1.7s-2.4.7-2.4 1.8c0 2.5 4.9 1.5 4.9 4 0 1.2-1.1 1.8-2.5 1.8s-2.4-.6-2.4-1.8"/></svg><b>'+COIN(G,me)+'</b>'}
function shOpen(){const me=handSide();const old=$('shO');if(old)old.remove();const my=G.turn===me&&!UI.bt&&!OVER&&!BUSY;const d=document.createElement('div');d.id='shO';
 d.innerHTML=`<div class="sho"><b>Loja de Mercantia</b><small>${COIN(G,me)} moeda${COIN(G,me)===1?'':'s'}${G.merc&&G.merc.c===me&&G.merc.ply===G.ply?' · tudo pela metade neste turno':''}</small>${SHOP.map((it,k)=>`<button data-sh="${k}" ${my&&shopOK(G,me,it)?'':'disabled'}><span>${it.n}</span><i>${price(G,me,it)}</i></button>`).join('')}${my?'':'<em>A loja abre no seu turno</em>'}<button class="sec" data-shx="1">Fechar</button></div>`;
 document.body.appendChild(d);d.onclick=e=>{if(e.target===d||e.target.closest('[data-shx]')){d.remove();return}const b=e.target.closest('[data-sh]');if(!b||b.disabled)return;const it=SHOP[+b.dataset.sh];d.remove();
  if(it.k==='atk'){UI.mg={k:'SH',it,T:own(G,me)};toast('Toque na peça que ganha +1 de ataque');render();return}
  if(it.k==='p'||it.k==='nb'){const go=t=>{UI.mg={k:'SH',it,tp:t,T:row1(G,me)};toast('Toque na casa da primeira fileira');render()};if(it.k==='p')go('p');else{const q=document.createElement('div');q.id='shO';q.innerHTML=`<div class="sho"><b>Escolha a peça</b>${['n','b'].map(t=>`<button data-tp="${t}"><span>${NM[t]}</span></button>`).join('')}</div>`;document.body.appendChild(q);q.onclick=ev=>{const z=ev.target.closest('[data-tp]');q.remove();if(z)go(z.dataset.tp)}}return}
  const r=shopDo(G,me,it);if(r){window.__LM={mg:1};commit(r)}}}
{const o=onSq;onSq=function(i){const M=UI.mg;if(M&&M.k==='SH'&&!UI.bt){const me=handSide();UI.mg=null;if(!M.T.includes(i)){render();return}const r=shopDo(G,me,M.it,M.it.k==='atk'?i:{sq:i,t:M.tp});if(r){window.__LM={mg:1};commit(r)}else render();return}return o.apply(this,arguments)}}
window.__x={atk:(s,p,i)=>ATK(s,p,i),mxl:(s,p)=>MXL(s,p),lg:s=>legal(s),bb:(s,m)=>bBase(s,m)};
let pwB=null;
function pwRender(){if(!G||OVER){if(pwB)pwB.style.display='none';return}const me=handSide(),mi=G.th[me]==='micora',ok=G.turn===me&&human(me)&&!UI.bt&&(G.th[me]==='verdelia'&&G.hp[me]>2||mi&&!(G.fu&&G.fu.ply===G.ply)&&own(G,me).length>1);if(pwB&&pwB.dataset.pl!==G.th[me]){pwB.remove();pwB=null}
 if(!pwB){pwB=document.createElement('button');pwB.id='pwB';pwB.setAttribute('aria-label','Seiva do Rei');pwB.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 14c0-3-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z"/><path d="M12 21c-2 0-3.5-1-4.5-2M12 21c2 0 3.5-1 4.5-2"/></svg>';
  pwB.dataset.pl=G.th[handSide()];if(pwB.dataset.pl==='micora'){pwB.setAttribute('aria-label','Fusão');pwB.classList.add('mi');pwB.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M12 8.6v6.8"/></svg>'}
  pwB.onclick=e=>{e.stopPropagation();const me=handSide();const L=own(G,me);if(!L.length)return;if(G.th[me]==='micora'){UI.mg={k:'FU',T:L};toast('Fusão: toque na primeira peça');render();return}UI.mg={k:'RZ',T:L};toast('Seiva do Rei: toque na peça que recebe 1 de vida do Rei (+1 de ataque e +1 de defesa)');render()};0}{const host=document.querySelector('#duelo .dock'),h=document.getElementById('hint');if(host&&pwB.parentElement!==host)host.appendChild(pwB);if(h&&host)pwB.style.top=(h.offsetTop+(h.offsetHeight-40)/2)+'px'}
 pwB.style.display=ok?'grid':'none'}
let mvB=null;
function mareVista(){if(!G||OVER||UI.bt)return;const me=G.turn;if(G.th[me]!=='pelagia'||!human(me)||G.mvp===G.ply||!G.deck.length)return;G.mvp=G.ply;const c=G.deck[G.deck.length-1],ci=cardInfo(G.th[me],c);
 if(mvB)mvB.remove();mvB=document.createElement('div');mvB.id='mvB';mvB.innerHTML=`<div class="mvc"><small>Maré Vista · topo do baralho</small><b>${ci.n}</b><div><button data-k="1">Deixar</button><button data-k="0">Para o fundo</button></div></div>`;
 mvB.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k==='0'){G.deck.unshift(G.deck.pop());toast('A carta desceu para o fundo do baralho')}mvB.remove();mvB=null;render()};document.body.appendChild(mvB)}
function maoAberta(){if(!G||MODE==='2p')return;const me=ME,o=OP(me);if(G.th[me]!=='pelagia'||!EN(G,me))return;const h=$('oHand');if(!h)return;const L=G.hand[o];
 h.innerHTML=L.slice(0,9).map((c,i)=>`<i class="aberta" style="--k:${i-(Math.min(9,L.length)-1)/2}"><b>${c.k==='n'?c.v:RANK[c.k]||'?'}</b></i>`).join('')}
{const o=render;render=function(){const r=o.apply(this,arguments);try{pwRender();shRender();maoAberta();setTimeout(mareVista,400)}catch(e){}return r}}
})();

// ===== v126 — 2 jogadores no mesmo aparelho: sem código; tela de passar a vez e tabuleiro virado =====
(function(){
let P2C={w:null,b:null};window.P2V=null;let LOCK=null;
const PLN=c=>(G&&PM[G.th[c]]?PM[G.th[c]].n:'');
function passBox(title,sub,onOk){const o=document.getElementById('p2k');if(o)o.remove();const d=document.createElement('div');d.id='p2k';
 d.innerHTML=`<div class="p2c"><b>${title}</b><small>${sub}</small><button class="primary" id="p2ok">Abrir</button></div>`;
 document.body.appendChild(d);document.getElementById('p2ok').onclick=()=>{d.remove();onOk()};return d}
document.addEventListener('click',e=>{const b=e.target.closest('#md2,#jogar2');if(!b)return;e.stopPropagation();e.preventDefault();HX.run=null;ME='w';P2C={w:1,b:1};window.P2V=null;startPick('2p')},true);
let LAFT=null;function lockFor(side,after){if(after)LAFT=after;if(LOCK===side)return;LOCK=side;const d=passBox(`Vez das ${side==='w'?'Claras':'Escuras'}`,`${PLN(side)} · passe o aparelho. Pode abrir?`,()=>{LOCK=null;window.P2V=side;const f=LAFT;LAFT=null;if(f)f();else try{render()}catch(e){}});d.classList.add('cover')}
{const o=mullOpen;mullOpen=function(c){if(MODE==='2p'&&P2C[c]&&window.P2V!==c){const m=document.getElementById('mul');if(m)m.remove();return lockFor(c,()=>o(c))}return o.apply(this,arguments)}}
{const o=render;render=function(){const r=o.apply(this,arguments);try{if(MODE==='2p'&&G&&!OVER&&!MULL&&P2C.w&&P2C.b){const hs=handSide();if(hs!==window.P2V)lockFor(hs)}}catch(e){}return r}}
{const o=startGame;startGame=function(){window.P2V=null;LOCK=null;const k=document.getElementById('p2k');if(k)k.remove();return o.apply(this,arguments)}}
})();

// ===== v127 — modo online: sala com código de 4 letras, cada um no seu aparelho (Supabase) =====
(function(){
const q=id=>document.getElementById(id);
const PLS=['brasao','ossario','verdelia','aurea','feralia','nexo','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','infernia','dracaria','mercantia'];
let ON=null;window.ONL=null; // {code,me,ver,last,poll}
const db=()=>{const c=window.__sb||(window.supabase&&(window.__sb=window.supabase.createClient('https://jayfrrquibicrkhcezlk.supabase.co',SBK)));if(!c)throw new Error('sem conexão');return c.from('xadrez_salas')};
const gerar=()=>{const L='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let r='';for(let i=0;i<4;i++)r+=L[Math.floor(Math.random()*L.length)];return r};
function caixa(html){let o=q('onlB');if(!o){o=document.createElement('div');o.id='onlB';document.body.appendChild(o)}o.innerHTML=`<div class="onc">${html}</div>`;o.style.display='grid';return o}
const fecha=()=>{const o=q('onlB');if(o)o.style.display='none'};
function escolhe(tit,cb){const o=caixa(`<b>${tit}</b><small>Escolha o seu planeta</small><div class="onG">${PLS.filter(id=>PM[id]&&RG[id]).map(id=>`<button data-onp="${id}" style="background-image:url(s/${RG[id][2]}.webp)"><span>${PM[id].n}</span></button>`).join('')}</div><button class="sec" id="onX">Voltar</button>`);
 o.querySelectorAll('[data-onp]').forEach(b=>b.onclick=()=>cb(b.dataset.onp));q('onX').onclick=fecha}
function abrir(){caixa(`<b>Jogar online</b><small>Cada jogador no seu aparelho</small><button class="primary" id="onC">Criar sala</button><input id="onI" maxlength="4" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="primary" id="onE" disabled>Entrar na sala</button><em id="onErr"></em><button class="sec" id="onX">Voltar</button>`);
 const i=q('onI');i.oninput=()=>{i.value=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);q('onE').disabled=i.value.length!==4};
 q('onX').onclick=fecha;q('onC').onclick=()=>escolhe('Criar sala',criar);q('onE').onclick=()=>{const c=i.value;escolhe('Entrar na sala '+c,pl=>entrar(c,pl))}}
async function criar(pl){try{let code,err;for(let k=0;k<5;k++){code=gerar();({error:err}=await db().insert({codigo:code,w_pl:pl}));if(!err)break}if(err)throw err;
  caixa(`<b>Sala criada</b><small>Mande este código para o outro jogador</small><div class="onCode">${code}</div><small>Aguardando o oponente entrar…</small><button class="sec" id="onX">Cancelar</button>`);
  let vivo=true;q('onX').onclick=()=>{vivo=false;fecha()};
  const esp=async()=>{if(!vivo)return;try{const {data}=await db().select('b_pl').eq('codigo',code).single();if(data&&data.b_pl){fecha();inicia(code,'w',pl,data.b_pl);return}}catch(e){}setTimeout(esp,1200)};esp()}
 catch(e){toast('Não deu para criar a sala. Verifique a internet.')}}
async function entrar(code,pl){try{const {data,error}=await db().select('codigo,w_pl,b_pl').eq('codigo',code).maybeSingle();if(error||!data){abrir();q('onErr').textContent='Sala não encontrada';return}
  if(data.b_pl){abrir();q('onErr').textContent='Essa sala já tem dois jogadores';return}
  const {error:e2}=await db().update({b_pl:pl,atualizado:new Date().toISOString()}).eq('codigo',code).is('b_pl',null);if(e2)throw e2;
  caixa(`<b>Sala ${code}</b><small>Esperando o anfitrião começar a partida…</small><button class="sec" id="onX">Sair</button>`);let vivo=true;q('onX').onclick=()=>{vivo=false;fecha()};
  const esp=async()=>{if(!vivo)return;try{const {data:d}=await db().select('ver,estado').eq('codigo',code).single();if(d&&d.estado&&d.ver>0){fecha();ON={code,me:'b',ver:0,last:''};window.ONL=ON;aplica(d.estado,d.ver,true);poll();return}}catch(e){}setTimeout(esp,1200)};esp()}
 catch(e){toast('Não deu para entrar. Verifique a internet.')}}
function snap(){const B=UI.bt?{...UI.bt}:null;if(B)delete B.anim;return JSON.stringify({G,bt:B,dally:!!UI.dally,dc:UI.dc||null,fim:ON&&ON.fim||null})}
let push_t=null;
function envia(){if(!ON||ON.aplicando)return;const s=snap();if(s===ON.last)return;ON.last=s;ON.ver++;const v=ON.ver;
 db().update({estado:JSON.parse(s),ver:v,atualizado:new Date().toISOString()}).eq('codigo',ON.code).then(({error})=>{if(error)toast('Falha ao enviar a jogada')})}
function ator(){if(UI.dc)return UI.dc;if(UI.bt)return UI.bt.turn||G.turn;return G.turn}
function cobre(){if(!ON||!G)return;let w=q('onW');const minha=OVER||ator()===ON.me;
 if(!w){w=document.createElement('div');w.id='onW';q('duelo').appendChild(w)}w.style.display=minha?'none':'flex';w.innerHTML=`<span class="onDot"></span>Vez do oponente · sala ${ON.code}`}
function aplica(est,ver,primeira){ON.aplicando=true;try{const prev=G;
  if(primeira){MODE='2p';PICK={step:2,w:est.G.th.w,b:est.G.th.b,cur:null};G=est.G;H=[];OVER=false;BUSY=false;resetUI();const d=q('duelo');d.style.setProperty('--cw',RG[G.th.w][1]);d.style.setProperty('--cb',RG[G.th.b][1]);show('duelo');applyTheme(G.th.w);setSkin();window.P2V=ON.me}
  else G=est.G;
  UI.bt=est.bt;UI.dally=!!est.dally;UI.dc=est.dc;UI.sel=-1;UI.mv=[];UI.pm=false;UI.pre=[];UI.acts=[];UI.zc=null;UI.selC=[];H=[];ON.ver=ver;if(est.fim)ON.fim=est.fim;ON.last=snap();
  if(est.fim&&!OVER){OVER=true;render();ON.aplicando=false;try{endScreen(est.fim)}catch(e){}return}
  if(!UI.bt&&!UI.dc&&G.turn===ON.me){ON.aplicando=false;refresh()}else{UI.L=UI.bt?[]:legal(G);render()}
  setTimeout(()=>{try{mullConv()}catch(e){}},300);if(prev&&prev!==G)requestAnimationFrame(()=>{try{animMove(prev,G);fxExtra(prev,G)}catch(e){}})}finally{ON.aplicando=false;cobre()}}
function poll(){if(!ON)return;const me=ON;db().select('ver,estado').eq('codigo',ON.code).gt('ver',ON.ver).maybeSingle().then(({data})=>{if(ON!==me)return;if(data&&data.estado&&data.ver>ON.ver)aplica(data.estado,data.ver)}).catch(()=>{}).finally(()=>{if(ON===me)setTimeout(poll,900)})}
function inicia(code,me,pw,pb){ON={code,me,ver:0,last:''};window.ONL=ON;MODE='2p';PICK={step:2,w:pw,b:pb,cur:null};startGame();window.P2V=me;H=[];render();envia();poll()}
window.onlSair=()=>{ON=null;window.ONL=null;const w=q('onW');if(w)w.remove()};
// sem mulligan no online
// troca de mão: cada um no próprio aparelho; o convidado troca na primeira vez dele
{const o=mullOpen;mullOpen=function(c){if(ON&&c!==ON.me){MULL=null;const m=q('mul');if(m)m.remove();refresh();return}return o.apply(this,arguments)}}
function mullConv(){if(!ON||ON.me!=='b'||!G||OVER||G.mlb||MULL||UI.bt||UI.dc||G.turn!=='b')return;G={...G,mlb:1};mullOpen('b')}
{const o=render;render=function(){const r=o.apply(this,arguments);if(ON){H=[];if(!OVER)envia();cobre()}return r}}
{const o=endScreen;endScreen=function(st){if(ON&&!ON.aplicando&&!ON.fim){ON.fim=st;envia()}return o.apply(this,arguments)}}
// não deixa mexer na vez do oponente
document.addEventListener('click',e=>{if(!ON||!G||OVER)return;const d=q('duelo');if(!d.classList.contains('on')||!d.contains(e.target))return;if(e.target.closest('#maisBtn,.expl,#pn,.pwi,[data-info],.encT'))return;if(ator()!==ON.me){e.stopPropagation();e.preventDefault()}},true);
// sair da partida online ao voltar ao menu
{const o=show;show=function(id){if(ON&&id==='menu')window.onlSair();const r=o.apply(this,arguments);try{botoes()}catch(e){}return r}}
function botoes(){const a=q('jogar2');if(a&&!q('jogarOn')){const b=document.createElement('button');b.id='jogarOn';b.className=a.className;b.innerHTML=a.classList.contains('mA-i')?'<b>Online</b><small>cada um no seu aparelho</small>':'Jogar online';a.after(b);b.onclick=e=>{e.stopPropagation();abrir()}}
 const m=q('md2');if(m&&!q('mdOn')){const b=document.createElement('button');b.id='mdOn';b.className=m.className;b.style.cssText=window.DUO?window.DUO('nexo','arcania'):(m.getAttribute('style')||'');b.innerHTML='<b>Online</b><small>Cada um no seu aparelho</small>';m.after(b);b.onclick=e=>{e.stopPropagation();abrir()}}}
setTimeout(()=>{try{botoes()}catch(e){}},600);
window.__onl={abrir,aplica:(e,v)=>aplica(e,v),snap,get ON(){return ON}};
})();
