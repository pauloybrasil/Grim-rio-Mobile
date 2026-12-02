// ===== v95 — menu novo, escolha de modo, História (rota do Guerreiro), Coleção, Ranking e Ajustes =====
(function(){
const SB='https://jayfrrquibicrkhcezlk.supabase.co';
const SBK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpheWZycnF1aWJpY3JraGNlemxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NzcwMDIsImV4cCI6MjEwOTA1MzAwMn0.OxkSyMsO1jd82416c0gjqe6xF2fHlIBY8fxseABTzlM';
const D=window.HXD,S=D.S,q=id=>document.getElementById(id);
const IMG=(f,w,h)=>`${SB}/storage/v1/render/image/public/gemini/referencias/xadrez/historia-v1/${f}.png?width=${w||720}&height=${h||1280}&resize=cover&quality=72`;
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
const FLAT=[];D.acts.forEach((a,ai)=>a.b.forEach((b,bi)=>FLAT.push({ai,bi,opp:b[0],t:b[1],lv:b[2],rule:b[3]||'pod',fin:!!a.fin})));
const TOTAL=FLAT.length;
const preDe=(ai,bi)=>{const a=D.acts[ai];if(a.fin)return bi===0?['F-00','F-BR.1']:['F-BR.'+(bi+1)];return [bi===0?`BR-${ai+1}.00`:`BR-${ai+1}.${String(bi+1).padStart(2,'0')}`]};
const posDe=ai=>D.acts[ai].fin?['F-BR','F-99']:[`BR-${ai+1}.FIM`];
const RULE={sem:'sem poder',mag:'com mágicas',pod:'com poder do líder'};
const atoDe=i=>i>=TOTAL?D.acts.length-1:FLAT[i].ai;
function resumo(){if(P.br>=TOTAL)return 'Brasão · história concluída';const f=FLAT[P.br];const a=D.acts[f.ai];return `Brasão · ${a.n} · ${P.br}/${TOTAL}`}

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
const atualizaMenu=()=>{q('mHist').textContent=resumo();const f=FLAT[Math.min(P.br,TOTAL-1)];const c=preDe(f.ai,f.bi)[0];q('histBtn').style.setProperty('--hxa',`url("${IMG(S[c].i[0],480,300)}")`)};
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

function telaModo(){const f=FLAT[Math.min(P.br,TOTAL-1)];
 tela('modo',`${topo('Jogar')}<div class="hx-body"><div class="hx-modo">
 <button class="hx-mc" id="mdH" style="--img:url('${IMG(S[preDe(f.ai,f.bi)[0]].i[0],720,420)}')"><b>História</b><small>${resumo()}</small></button>
 <button class="hx-mc" id="mdL" style="--img:url('${IMG('P-00-4-tabuleiro-vazio',720,420)}')"><b>Partida livre</b><small>Contra a máquina · escolha o planeta</small></button>
 <button class="hx-mc sm" id="md2" style="--img:url('${IMG('P-00-5-quatro-mundos',720,240)}')"><b>2 jogadores</b><small>No mesmo aparelho</small></button></div></div>`);
 q('mdH').onclick=entraHist;q('mdL').onclick=()=>{HX.run=null;openLado()};q('md2').onclick=()=>{HX.run=null;ME='w';autoPick('2p')}}

function entraHist(){if(!P.pro){cenas(['P-00'],()=>{P.pro=1;salva();abre('hist')},'Prólogo');return}abre('hist')}
function telaHist(){const rot=[['brasao','Guerreiro','Brasão'],['verdelia','Elfa','Verdélia'],['ossario','Necromante','Ossário'],['nexo','Ciborgue','Nexo']];
 tela('hist',`${topo('História','Escolha a rota')}<div class="hx-body">
 <button class="hx-pro" id="hPro" style="background-image:url('${IMG('P-00-1-galaxia',720,300)}')"><span class="hx-play">${ICO.play}</span><span><b>Prólogo</b><small>O Ano da Convocação</small></span></button>
 <div class="hx-rg">${rot.map(([id,cl,n])=>{const on=id==='brasao',pc=on?Math.round(P.br/TOTAL*100):0;return `<button class="hx-rc ${on?'on':'lk'}" data-rota="${id}" style="--ts:${RG[id][1]};background-image:url('${cartaDe(id)}')">${on?'':`<span class="hx-lock">${ICO.lock}</span>`}<b>${cl}</b><small>${on?(P.br>=TOTAL?'Concluída':`${n} · ${P.br}/${TOTAL}`):`${n} · em breve`}</small>${on?`<div class="bar"><i style="width:${pc}%"></i></div>`:''}</button>`}).join('')}</div></div>`);
 q('hPro').onclick=()=>cenas(['P-00'],()=>abre('hist'),'Prólogo');
 q('hist').querySelectorAll('[data-rota]').forEach(b=>b.onclick=()=>{if(b.dataset.rota==='brasao')abre('trilha');else toast('Esta rota chega nas próximas versões')})}

function telaTrilha(){let h=topo('Brasão','A Espada na Parede · Guerreiro','hist')+'<div class="hx-body" id="trB">';let k=0;
 D.acts.forEach((a,ai)=>{const lk=k>P.br;const c0=preDe(ai,0);h+=`<div class="hx-act ${lk?'lk':''}" style="background-image:url('${IMG(S[c0[c0.length-1]].i[0],720,360)}')"><small>${a.n}</small><b>${a.t}</b></div><div class="hx-nodes">`;
  a.b.forEach((b,bi)=>{const i=k++;const st=i<P.br?'ok':i===P.br?'cur':'lk';const tag=a.fin?['Primeiro rei','Segundo rei','Último rei'][bi]:(ai===0?RULE[b[3]]:'Batalha '+(bi+1));
   h+=`<button class="hx-n ${st}" data-i="${i}"><span class="c">${st==='ok'?ICO.ok.replace('<svg','<svg width="20" height="20"'):bi+1}</span><span class="x"><b>${b[1]}</b><small>${tag}</small></span>${st==='cur'?'<span class="go">LUTAR</span>':st==='ok'?`<span class="ar">${ICO.play}</span>`:''}</button>`});
  h+='</div>'});
 h+=`<div class="hx-end">${P.br>=TOTAL?'Rota concluída':'Fim da rota de Brasão'}</div></div>`;
 const s=tela('trilha',h);
 s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>noTrilha(+b.dataset.i));
 setTimeout(()=>{const c=s.querySelector('.hx-n.cur'),bd=q('trB');if(c&&bd)bd.scrollTop+=c.getBoundingClientRect().top-bd.getBoundingClientRect().top-bd.clientHeight/2},60)}
function noTrilha(i){if(i>P.br){toast('Vença a batalha anterior para liberar');return}const f=FLAT[i];
 if(i===P.br){cenas(preDe(f.ai,f.bi),()=>lutar(i),D.acts[f.ai].n+' · '+f.t);return}
 pop(`<h4>${f.t}</h4><button class="primary" data-o="c">Rever a cena</button><button class="sec" data-o="j">Jogar de novo</button>${f.bi===D.acts[f.ai].b.length-1?'<button class="sec" data-o="f">Rever o fim do ato</button>':''}<button class="sec" data-o="x">Fechar</button>`,o=>{if(o==='c')cenas(preDe(f.ai,f.bi),()=>abre('trilha'),D.acts[f.ai].n);else if(o==='j')lutar(i);else if(o==='f')cenas(posDe(f.ai),()=>abre('trilha'),D.acts[f.ai].n)})}
function pop(html,fn){const d=document.createElement('div');d.className='hx-pop';d.innerHTML=`<div>${html}</div>`;document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('[data-o]');if(b||e.target===d){d.remove();if(b&&b.dataset.o!=='x')fn(b.dataset.o)}}}

// ---------- batalha da história ----------
let LV0=null;
function lutar(i){const f=FLAT[i];HX.run={i,rule:f.rule,opp:f.opp};if(LV0===null)LV0=LV;LV=Math.min(4,f.lv);ME='w';MODE='ai';PICK={step:2,w:'brasao',b:f.opp,cur:null};startGame();
 setTimeout(()=>dia(D.acts[f.ai].n+' · Batalha '+(f.bi+1),f.t+(f.ai===0?' · '+RULE[f.rule]:'')),400)}
{const o=newGame;newGame=function(pw,pb){const s=o(pw,pb);if(HX.run){const r=HX.run.rule;if(r==='sem'){s.deck=s.deck.filter(c=>c.k==='n');for(const c of['w','b']){const n=s.hand[c].length;s.hand[c]=s.hand[c].filter(x=>x.k==='n');draw(s,c,n-s.hand[c].length)}}if(r==='sem'||r==='mag')s.np={w:1,b:1}}return s}}
{const o=endScreen;endScreen=function(st){const r=o.apply(this,arguments);const fim=q('fim');fim.classList.toggle('hxm',!!HX.run);
 if(HX.run){const ganhou=q('fimT').textContent==='Vitória';const i=HX.run.i,f=FLAT[i];
  if(!HX.run.reg){HX.run.reg=1;if(ganhou){P.vit++;if(i===P.br)P.br++}else P.der++;salva()}
  let b=q('hxCont');if(!b){b=document.createElement('button');b.id='hxCont';b.className='primary hx-fb';b.style.maxWidth='280px';fim.insertBefore(b,q('denovo'))}
  b.style.display=ganhou?'':'none';b.textContent=i+1>=TOTAL&&ganhou?'VER O FINAL':'CONTINUAR';
  q('denovo').textContent=ganhou?'JOGAR DE NOVO':'TENTAR DE NOVO';q('voltar').textContent='Trilha';
  b.onclick=()=>{vfClear();OVER=true;const fimAto=f.bi===D.acts[f.ai].b.length-1;const seg=()=>{if(i+1<TOTAL&&P.br===i+1){const n=FLAT[i+1];cenas(preDe(n.ai,n.bi),()=>lutar(i+1),D.acts[n.ai].n+' · '+n.t)}else{HX.run=null;abre('trilha')}};
   if(fimAto)cenas(posDe(f.ai),()=>{if(D.acts[f.ai].fin){P.fim=1;salva();HX.run=null;abre('trilha')}else seg()},D.acts[f.ai].n+' · fim');else seg()};
 }else{q('denovo').textContent='REVANCHE';q('voltar').textContent='Menu'}
 return r}}
{const v=q('voltar');const o=v.onclick;v.onclick=function(){if(HX.run){vfClear();OVER=true;HX.run=null;restauraLV();abre('trilha');return}return o&&o.apply(this,arguments)}}
function restauraLV(){if(LV0!==null){LV=LV0;LV0=null}}
{const o=show;show=function(id){if((id==='menu'||id==='lado'||id==='escolha')&&!HX.run)restauraLV();return o.apply(this,arguments)}}

// ---------- cena narrada ----------
let CZ=null;
function frases(t){return (t.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g)||[t]).map(x=>x.trim()).filter(Boolean)}
function cenas(codes,done,tag){if(CZ)CZ.stop();const s=tela('cena',`<div class="cz" id="cz0"></div><div class="cz" id="cz1"></div><div class="cz-sh"></div><div class="hx-ld" id="czL">CARREGANDO</div>
 <div class="cz-top"><span class="cz-tg" id="czT"></span><button class="cz-sk" id="czS">Pular</button></div>
 <div class="cz-sub" id="czP"></div><div class="cz-pb"><i id="czB"></i></div><div class="cz-pause">${ICO.play}</div><button class="primary cz-go" id="czG">CONTINUAR</button>`);
 s.className='scr';show('cena');
 let ix=0,au=null,raf=0,lay=0,fim=false;const st={};
 const termina=()=>{if(fim)return;fim=true;CZ.stop();done&&done()};
 CZ={stop(){cancelAnimationFrame(raf);if(au){au.pause();au.src=''}au=null;CZ=null}};
 q('czS').onclick=e=>{e.stopPropagation();termina()};
 q('czG').onclick=e=>{e.stopPropagation();termina()};
 s.onclick=()=>{if(!au||fim)return;if(au.paused){au.play().catch(()=>{});s.classList.remove('pz')}else{au.pause();s.classList.add('pz')}};
 function mostra(f){const a=q('cz'+lay),b=q('cz'+(lay^1));b.style.backgroundImage=`url("${IMG(f)}")`;b.classList.remove('kb');void b.offsetWidth;b.classList.add('on','kb');a.classList.remove('on');lay^=1}
 function toca(){const c=codes[ix],sc=S[c];if(!sc){proxima();return}
  q('czT').textContent=tag||'';const fs=frases(sc.t),tot=fs.reduce((x,y)=>x+y.length,0);let acc=0;const cut=fs.map(f=>{const a=acc/tot;acc+=f.length;return a});
  sc.i.forEach(f=>{const im=new Image();im.src=IMG(f)});
  const nx=codes[ix+1];if(nx&&S[nx])S[nx].i.forEach(f=>{const im=new Image();im.src=IMG(f)});
  let imgI=-1,frI=-1;mostra(sc.i[0]);imgI=0;q('czL').style.display='none';
  au=new Audio(AUD(c));au.preload='auto';let dur=Math.max(8,sc.t.length/15),t0=performance.now(),semAudio=false;
  au.onloadedmetadata=()=>{if(isFinite(au.duration))dur=au.duration};
  au.onerror=()=>{semAudio=true;t0=performance.now()};
  au.onended=()=>proxima();
  au.play().catch(()=>{semAudio=true;t0=performance.now()});
  const loop=()=>{const t=semAudio?(performance.now()-t0)/1000:au?au.currentTime:0,p=Math.min(1,t/dur);
   q('czB').style.width=(p*100)+'%';
   const ni=Math.min(sc.i.length-1,Math.floor(p*sc.i.length));if(ni!==imgI){imgI=ni;mostra(sc.i[ni])}
   let fi=0;for(let k=0;k<cut.length;k++)if(p>=cut[k]-.005)fi=k;if(fi!==frI){frI=fi;q('czP').innerHTML=`<p>${fs[fi]}</p>`}
   if(semAudio&&p>=1){proxima();return}raf=requestAnimationFrame(loop)};
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  if(!P.vistas.includes(c)){P.vistas.push(c);salva()}}
 function proxima(){cancelAnimationFrame(raf);if(au){au.onended=null;au.pause()}ix++;if(ix<codes.length)toca();else{s.classList.add('fim');q('czS').style.display='none'}}
 toca()}
window.hxCenas=cenas;
window.__hx={get G(){return G},mut(fn){G=fn(G);refresh()},get LV(){return LV},get P(){return P}};

// ---------- coleção ----------
function telaCol(){const ord=['brasao','ossario','verdelia','nexo','aurea','feralia','arcania','ignea','pelagia','micora','terrania','saharion','corsaria','infernia','dracaria','mercantia'];
 const todas=Object.keys(S),vis=todas.filter(c=>P.vistas.includes(c));const pc=Math.round(P.br/TOTAL*100);
 tela('colecao',`${topo('Coleção',`${vis.length} de ${todas.length} cenas`)}<div class="hx-body">
 <div class="hx-pr"><b>Rota do Guerreiro</b><small>${P.br} de ${TOTAL} batalhas · ${P.vit} vitórias · ${P.der} derrotas</small><div class="bar"><i style="width:${pc}%"></i></div></div>
 <div class="hx-sec">Planetas</div><div class="hx-g4">${ord.map(id=>{const on=ACTIVE.includes(id);return `<button class="hx-pc ${on?'':'lk'}" data-pl="${id}" style="background-image:url('${CARTA(NUMS[id]+'-'+id,200,300)}')"><small>${PM[id].n}</small></button>`}).join('')}</div>
 <div class="hx-sec">Cenas da história</div><div class="hx-g3">${todas.map(c=>{const on=P.vistas.includes(c);return `<button class="hx-sc ${on?'':'lk'}" data-sc="${c}" ${on?`style="background-image:url('${IMG(S[c].i[0],240,426)}')"`:''}></button>`}).join('')}</div></div>`);
 const s=q('colecao');
 s.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const id=b.dataset.pl;if(!ACTIVE.includes(id)){toast(PM[id].n+' chega nas próximas versões');return}zoom(CARTA(NUMS[id]+'-'+id,720,1080))});
 s.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const c=b.dataset.sc;if(!P.vistas.includes(c)){toast('Cena ainda não liberada');return}cenas([c],()=>abre('colecao'),'Coleção')})}
function zoom(src){const d=document.createElement('div');d.className='hx-zoom';d.innerHTML=`<img src="${src}" alt="">`;d.onclick=()=>d.remove();document.body.appendChild(d)}

// ---------- ajustes ----------
window.hxAjMz=()=>{if(q('ajustes')&&q('ajustes').classList.contains('on'))telaAj()};
function telaAj(){const it=[['pcs','Temas das peças',ICO.pcs],['tab','Tabuleiro',ICO.tab],['niv','Nível do oponente',ICO.niv],['som','Som e música',ICO.som],['log','Log de partida',ICO.log]];
 tela('ajustes',`${topo('Ajustes')}<div class="hx-body"><div class="hx-aj">${window.hxMzHTML?window.hxMzHTML():''}${it.map(([k,n,i])=>`<button data-aj="${k}">${i}${n}</button>`).join('')}<button id="ajZera">${ICO.back}Recomeçar a história</button></div></div>`);
 q('ajustes').querySelectorAll('[data-aj]').forEach(b=>b.onclick=()=>{try{openPanel(b.dataset.aj)}catch(e){toast('Abra uma partida para ver este ajuste')}});
 q('ajZera').onclick=()=>pop('<h4>Recomeçar a história de Brasão?</h4><button class="primary" data-o="s">Recomeçar</button><button class="sec" data-o="x">Cancelar</button>',()=>{P={pro:0,br:0,vit:0,der:0,vistas:[],fim:0};salva();atualizaMenu();toast('História recomeçada')})}

// ---------- ranking (login com Google) ----------
const LG={user:null,lista:null};
function sb(){try{if(!window.supabase)return null;return window.__sb||(window.__sb=supabase.createClient(SB,SBK))}catch(e){return null}}
const pontos=()=>P.br*20+P.vit*5+(P.fim?200:0);
async function lgEntrar(){const c=sb();if(!c){toast('Sem conexão com o servidor');return}const {error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast('Não deu para entrar: '+error.message)}
async function lgSobe(){const c=sb();if(!c||!LG.user)return;const m=LG.user.user_metadata||{};await c.from('gm_xadrez_jogadores').upsert({id:LG.user.id,nome:String(m.full_name||m.name||'Jogador').slice(0,40),foto:m.avatar_url||null,pontos:pontos(),vit:P.vit,der:P.der,batalhas:P.br,atos:P.br>=6?(P.br>=18?(P.br>=30?3:2):1):0,progresso:P,atualizado:new Date().toISOString()})}
let lgT=0;function lgSobeLogo(){clearTimeout(lgT);lgT=setTimeout(()=>lgSobe().catch(()=>{}),1200)}
async function lgBaixa(){const c=sb();if(!c||!LG.user)return;const {data}=await c.from('gm_xadrez_jogadores').select('progresso').eq('id',LG.user.id).maybeSingle();
 if(data&&data.progresso){const r=data.progresso;if((r.br||0)>P.br){P.br=r.br;P.pro=1}P.vit=Math.max(P.vit,r.vit||0);P.der=Math.max(P.der,r.der||0);P.fim=P.fim||r.fim||0;P.vistas=[...new Set([...P.vistas,...(r.vistas||[])])];try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}atualizaMenu()}await lgSobe()}
async function lgLista(){const c=sb();if(!c)return;const {data}=await c.from('gm_xadrez_jogadores').select('id,nome,foto,pontos,vit,batalhas').order('pontos',{ascending:false}).limit(50);LG.lista=data||[];if(q('ranking').classList.contains('on'))telaRank()}
function telaRank(){let h=topo('Ranking','Pontos da História');
 if(!LG.user)h+=`<div class="hx-body"><div class="hx-vz"><b>Entre para aparecer no ranking</b><p>Com a conta Google, seu progresso na História fica salvo e você vê a sua posição entre os outros jogadores.</p><button class="primary" id="rkE" style="max-width:300px;height:50px;font-size:17px">ENTRAR COM GOOGLE</button></div><div class="hx-pr"><b>${pontos()} pontos</b><small>${P.br} batalhas da história · ${P.vit} vitórias</small></div></div>`;
 else{const l=LG.lista||[];h+=`<div class="hx-body"><div class="hx-rk">${l.length?l.map((x,i)=>`<div class="hx-rr ${x.id===LG.user.id?'eu':''}"><span>${i+1}</span><i ${x.foto?`style="background-image:url(${x.foto})"`:''}></i><b>${String(x.nome||'Jogador').replace(/</g,'')}<br><small>${x.batalhas||0} batalhas · ${x.vit||0} vitórias</small></b><em>${x.pontos||0}</em></div>`).join(''):'<div class="hx-vz">Carregando…</div>'}</div><button class="sec" id="rkS" style="width:100%;margin-top:14px">Sair da conta</button></div>`}
 tela('ranking',h);const e=q('rkE');if(e)e.onclick=lgEntrar;const x=q('rkS');if(x)x.onclick=async()=>{const c=sb();if(c)await c.auth.signOut();LG.user=null;telaRank()};if(LG.user&&!LG.lista)lgLista()}
(function(){const c=sb();if(!c)return;try{c.auth.onAuthStateChange((ev,s)=>{const u=s&&s.user||null,novo=u&&(!LG.user||LG.user.id!==u.id);LG.user=u;if(novo)setTimeout(async()=>{await lgBaixa();await lgLista()},0)})}catch(e){}})();

// teste rápido: ?hx=N libera até a batalha N
try{const m=location.search.match(/[?&]hx=(\d+)/);if(m){P.br=Math.min(TOTAL,+m[1]);P.pro=1;salva();atualizaMenu()}}catch(e){}
})();

// ===== v96 — mesa viva de Brasão e Ossário no jogo (fundo, moldura, casas, elementos e peças novas) =====
(function(){
const q=id=>document.getElementById(id);
const MZA={brasao:{mesa:'mz/mesa-bra-v6.webp',mold:'mz/mold-bra.webp',a:'mz/sq-bra-a.webp',b:'mz/sq-bra-b.webp'},ossario:{mesa:'mz/mesa-oss.webp',mold:'mz/mold-oss.webp',a:'mz/sq-oss-a.webp',b:'mz/sq-oss-b.webp'}};
const MZH={k:94,q:90,r:80,b:86,n:84,p:70};
const NOMES=['Escudo','Estátua','Clássica'];
let MZ={on:1,t:0};try{Object.assign(MZ,JSON.parse(localStorage.getItem('xg-mz')||'{}'))}catch(e){}
const salva=()=>{try{localStorage.setItem('xg-mz',JSON.stringify(MZ))}catch(e){}};
const lados=()=>{if(!G)return null;const top=MODE==='ai'?OP(ME):'b';return{top,bot:OP(top)}};
window.MZIMG=p=>{if(!MZ.on||!G||!G.th||!p||!p.t||!p.c)return null;const pl=G.th[p.c];
 if(pl==='ossario')return{h:`mz/pc-oss1${p.t}.webp`,z:MZH[p.t],sx:1.25};
 if(pl==='brasao'){let v=MZ.t;const o=G.th[OP(p.c)]==='brasao';let d=0;if(o){const L=lados();if(L&&p.c===L.top)d=1}return{h:`mz/pc-bra${v+1}${p.t}.webp`,z:MZH[p.t],sx:v===2?1.15:1.25,d}}
 return null};
function mesa(){const d=q('duelo');if(!d)return;const on=MZ.on&&G&&G.th&&d.classList.contains('on');document.body.classList.toggle('mz',!!on);
 let bg=q('mzBg');if(!on){if(bg)bg.style.display='none';const f=q('mzFr');if(f)f.style.display='none';return}
 const L=lados(),T=MZA[G.th[L.top]],B=MZA[G.th[L.bot]];
 document.body.classList.toggle('mzT',!!T);document.body.classList.toggle('mzB',!!B);
 const st=document.body.style;if(T){st.setProperty('--mzTa',`url(${T.a})`);st.setProperty('--mzTb',`url(${T.b})`)}if(B){st.setProperty('--mzBa',`url(${B.a})`);st.setProperty('--mzBb',`url(${B.b})`)}
 const key=G.th[L.top]+'|'+G.th[L.bot];
 if(!bg){bg=document.createElement('div');bg.id='mzBg';d.insertBefore(bg,d.firstChild)}bg.style.display='';
 if(bg.dataset.k!==key){bg.dataset.k=key;const vel=pl=>pl==='brasao'?`<img class="mzEl" src="mz/el-vela.webp" style="left:.5%;top:57%;width:16.5%;animation:tilt 5s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-vela.webp" style="left:82.5%;top:58%;width:16.5%;transform:scaleX(-1);animation:tilt 6s ease-in-out infinite reverse" alt=""><i class="mzGl" style="left:-2%;top:60%"></i><i class="mzGl" style="left:80%;top:61%"></i>`:'';
  bg.innerHTML=`<div class="mzH mzTop">${T?`<img class="mzM" src="${T.mesa}" alt="">${vel(G.th[L.top])}`:''}</div><div class="mzH mzBot">${B?`<img class="mzM" src="${B.mesa}" alt="">${vel(G.th[L.bot])}`:''}</div>`}
 const w=d.querySelector('.bwrap'),b=q('board');if(!w||!b)return;let fr=q('mzFr');
 if(!fr){fr=document.createElement('div');fr.id='mzFr';w.insertBefore(fr,w.firstChild)}fr.style.display='';
 if(fr.dataset.k!==key){fr.dataset.k=key;const els=pl=>pl==='brasao'?`<img class="mzEl" src="mz/el-estandarte.webp" style="left:43%;top:86%;width:14%;transform-origin:50% 0;animation:sway 3.6s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-elmo-canto.webp" style="left:-.5%;top:83.5%;width:17%;animation:glint 4s linear infinite" alt=""><img class="mzEl" src="mz/el-elmo-canto.webp" style="left:83.5%;top:83.5%;width:17%;animation:glint 4s linear infinite;animation-delay:-2s" alt=""><img class="mzEl" src="mz/el-corneta.webp" style="left:28%;top:88%;width:16%;animation:tilt 5.5s ease-in-out infinite" alt=""><img class="mzEl" src="mz/el-corneta.webp" style="left:56%;top:88%;width:16%;transform:scaleX(-1);animation:tilt 5s ease-in-out infinite reverse" alt="">`:'';
  fr.innerHTML=`${T?`<img class="mzF mzFT" src="${T.mold}" alt="">`:''}${B?`<img class="mzF mzFB" src="${B.mold}" alt="">`:''}${els(G.th[L.bot])}`}
 const rw=w.getBoundingClientRect(),rb=b.getBoundingClientRect(),S=rb.width/0.788;
 fr.style.width=S+'px';fr.style.height=S+'px';fr.style.left=(rb.left-rw.left+rb.width/2-S/2)+'px';fr.style.top=(rb.top-rw.top+rb.height/2-S/2)+'px'}
window.mzMesa=mesa;
{const o=render;render=function(){const r=o.apply(this,arguments);try{mesa()}catch(e){}return r}}
{const o=show;show=function(id){const r=o.apply(this,arguments);try{mesa()}catch(e){}return r}}
addEventListener('resize',()=>{try{mesa()}catch(e){}});
// ajustes: liga/desliga e escolhe as peças de Brasão
document.addEventListener('click',e=>{const b=e.target.closest('[data-mz]');if(!b)return;if(b.dataset.mz==='on'){MZ.on=MZ.on?0:1}else MZ.t=(MZ.t+1)%3;salva();b.closest('.hx-aj')&&window.hxAjMz&&window.hxAjMz();if(G)render();toast(b.dataset.mz==='on'?(MZ.on?'Mesa viva ligada':'Mesa viva desligada'):'Peças de Brasão: '+NOMES[MZ.t])});
window.hxMzHTML=()=>`<button data-mz="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 12h18"/></svg>Mesa viva dos planetas<b style="margin-left:auto;color:var(--gold);font-size:13px">${MZ.on?'Ligada':'Desligada'}</b></button><button data-mz="t"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 20h6M8 17h8l-1-4h-6zM12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"/></svg>Peças de Brasão<b style="margin-left:auto;color:var(--gold);font-size:13px">${NOMES[MZ.t]}</b></button>`;
})();
