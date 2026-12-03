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

function telaTrilha(){let h=topo('Brasão','A Espada na Parede · Guerreiro','hist')+'<div class="hx-body" id="trB"><div class="hx-tut"><button data-tu="magia"><b>A J Q K</b><span>Cartas mágicas</span></button><button data-tu="lider"><b>+1</b><span>Poder do líder</span></button></div>';let k=0;
 D.acts.forEach((a,ai)=>{const lk=k>P.br;const c0=preDe(ai,0);h+=`<div class="hx-act ${lk?'lk':''}" style="background-image:url('${IMG(S[c0[c0.length-1]].i[0],720,360)}')"><small>${a.n}</small><b>${a.t}</b></div><div class="hx-nodes">`;
  a.b.forEach((b,bi)=>{const i=k++;const st=i<P.br?'ok':i===P.br?'cur':'lk';const tag=a.fin?['Primeiro rei','Segundo rei','Último rei'][bi]:(ai===0?RULE[b[3]]:'Batalha '+(bi+1));
   h+=`<button class="hx-n ${st}" data-i="${i}"><span class="c">${st==='ok'?ICO.ok.replace('<svg','<svg width="20" height="20"'):bi+1}</span><span class="x"><b>${b[1]}</b><small>${tag}</small></span>${st==='cur'?'<span class="go">LUTAR</span>':st==='ok'?`<span class="ar">${ICO.play}</span>`:''}</button>`});
  h+='</div>'});
 h+=`<div class="hx-end">${P.br>=TOTAL?'Rota concluída':'Fim da rota de Brasão'}</div></div>`;
 const s=tela('trilha',h);
 s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>noTrilha(+b.dataset.i));s.querySelectorAll('[data-tu]').forEach(b=>b.onclick=()=>tutorial(b.dataset.tu,()=>abre('trilha')));
 setTimeout(()=>{const c=s.querySelector('.hx-n.cur'),bd=q('trB');if(c&&bd)bd.scrollTop+=c.getBoundingClientRect().top-bd.getBoundingClientRect().top-bd.clientHeight/2},60)}
function noTrilha(i){if(i>P.br){toast('Vença a batalha anterior para liberar');return}const f=FLAT[i];
 if(i===P.br){cenas(preDe(f.ai,f.bi),()=>missao(i),D.acts[f.ai].n+' · '+f.t);return}
 pop(`<h4>${f.t}</h4><button class="primary" data-o="c">Rever a cena</button><button class="sec" data-o="j">Jogar de novo</button>${f.bi===D.acts[f.ai].b.length-1?'<button class="sec" data-o="f">Rever o fim do ato</button>':''}<button class="sec" data-o="x">Fechar</button>`,o=>{if(o==='c')cenas(preDe(f.ai,f.bi),()=>abre('trilha'),D.acts[f.ai].n);else if(o==='j')missao(i);else if(o==='f')cenas(posDe(f.ai),()=>abre('trilha'),D.acts[f.ai].n)})}
function pop(html,fn){const d=document.createElement('div');d.className='hx-pop';d.innerHTML=`<div>${html}</div>`;document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('[data-o]');if(b||e.target===d){d.remove();if(b&&b.dataset.o!=='x')fn(b.dataset.o)}}}

// ---------- batalha da história ----------
let LV0=null;
const MOTIVO=["Skarn, chefe dos Bárbaros, subiu a escadaria e exigiu o Grimório de Brasão. Pela lei antiga, quem vencer no tabuleiro fica com o livro. Defenda o Grimório sem tirar a espada da parede.", "A Pele e Pintura voltou com o dobro de guerreiros, envergonhada da derrota. Vença de novo, ainda sem tirar a espada da parede.", "O Grimório entregou à Escrivã as cartas mágicas de Brasão. O Gelo Vivo desce o fiorde: pela primeira vez, lute com as mágicas. Elas chegam à sua mão quando você captura uma peça.", "O Gelo Vivo não sente as mágicas e ataca de novo. Segure a muralha enquanto Tibo descobre por que os Bárbaros olham o céu com medo.", "O Grimório revelou o poder do líder: os guerreiros lutam juntos. Skarn vem com os Corvos ver se Aldren é mesmo um líder. Ataque com mais de uma peça no mesmo alvo para somar as forças.", "Com o poder do líder desperto, Aldren chamou as cinco tribos para a última partida. Vença para unir Bárbaros e castelo contra a Fome.", "Mortos de Ossário marcham pelas geleiras com Vaelith, o Profeta, que quer oferecer o Grimório de Brasão à Fome. Detenha os mortos no fiorde.", "Morvane, a Necromante-Mor, apareceu no gelo dizendo que caça o Profeta. Para Brasão, quem anda com os mortos é inimigo: vença e prenda Morvane.", "Vaelith voltou com ainda mais mortos. Com Morvane presa na cripta, Brasão defende o castelo sozinho.", "Aldren libertou Morvane para lutar ao lado de Brasão por uma tarde. Enfrente Vaelith e o exército dos mortos e expulse o Profeta do fiorde.", "Os drones de Nexo encheram o céu: a Diretora Sora-7 quer comprar o Grimório e Aldren recusou. Derrube os drones antes que varram Brasão.", "Os drones voltaram de noite e levaram Bram, o gigante. Lute contra eles antes que levem mais alguém.", "Nexo quer trocar Bram pelo Grimório. Pelo drone caído, Tibo achou o caminho: enfrente a guarda de Nexo e descubra onde o gigante está preso.", "Bram está vivo nos porões da Diretora. Com os túneis dos Mutantes de Kesh, vença a guarda e traga o gigante de volta.", "Uma comitiva de Verdélia desceu no fiorde. Os Bárbaros viram os Anões de machado e atacaram antes de qualquer palavra. Vença para fazer todos pararem e conversar.", "Ysolde, a Voz da Árvore, diz que veio em paz, mas Skarn lembra que o Profeta também falou de paz. Enfrente Ysolde para medir a palavra dela.", "O teste da honra: Bram por Brasão contra Durgan, o ferreiro dos Anões, sem truques. Vença para mostrar a força de Brasão.", "O Grimório foi achado aberto, com uma folha verde entre as páginas. Os Bárbaros culpam Verdélia, e Aldren cede ao medo do povo: expulse a comitiva.", "Com a espada na mão, Aldren abriu o portal atrás dos drones. Derrube as estações de Nexo que espionam Brasão.", "Na última estação, Eco, a mente do Grimório de Nexo, avisa que a Chave não vai salvar ninguém. Vença a guarda da estação para ouvir o resto.", "A Chave precisa dos quatro Grimórios e entregaria os outros mundos à Fome. Ataque os tubos e máquinas que alimentam a Chave.", "A guarda da Diretora persegue Kesh e os Mutantes. Brasão deve o gigante a eles: fique na frente e proteja os Mutantes.", "Aldren foi a Verdélia pedir perdão a Ysolde, mas os Orcs não aceitam. Vença sem humilhar ninguém e mostre que o rei veio em paz.", "Grosha Dente-de-Musgo desafia Aldren: só um rei que luta de frente pode ser perdoado. Vença o duelo com honra.", "Brasão e Verdélia marcham juntos contra os tubos que sugam a seiva da Árvore-Mãe. Derrube a guarda de Nexo que protege os tubos.", "Sora-7 descobriu a aliança e mandou a guarda defender o último tubo. Destrua-o e devolva a seiva à Árvore-Mãe.", "Vaelith vendeu a Nexo a página roubada, e Morvane chamou Aldren às criptas. Os mortos que guardam as escadas não deixam ninguém passar: abra caminho.", "Os Cultistas que sobraram defendem as escadas de osso. Vença-os para chegar até Morvane.", "Morvane revelou o segundo verso: no fim do ano, os quatro reis vão se enfrentar e o mundo do último a cair será devorado. Ela quer testar se Aldren foge do fim.", "Antes de partir, Morvane pediu uma última partida com todo o poder de Ossário, a mesma que jogarão no Tabuleiro Vazio. Mostre que Brasão está pronto.", "No Tabuleiro Vazio, o mundo do rei que cair por último será devorado. Aldren começa por Sora-7, para provar que um povo unido vale mais que um cálculo.", "Agora Ysolde. Aldren deve a ela um perdão e uma vida, e ela avisou que não vai facilitar.", "Só resta Morvane. Se ela cair por último, Ossário será devorado, e ela exige que Aldren lute como quem honra."];
function missao(i,ok){if(!ok){const k=(i>=2&&!P.tm)?'magia':(i>=4&&!P.tl)?'lider':null;if(k){tutorial(k,()=>{if(k==='magia')P.tm=1;else P.tl=1;salva();missao(i,(k==='lider'||i<4||P.tl)?1:0)});return}}const f=FLAT[i],a=D.acts[f.ai],cs=preDe(f.ai,f.bi),sc=S[cs[cs.length-1]],img=sc&&sc.i[sc.i.length-1];
 const tag=a.fin?['Primeiro rei','Segundo rei','Último rei'][f.bi]:(f.ai===0?RULE[f.rule]:'');
 const s=tela('missao',`<div class="ms-bg" style="background-image:url('${img?IMG(img,720,1280):''}')"></div><div class="ms-sh"></div>
 <div class="ms-c"><small>${a.n} · Batalha ${f.bi+1} de ${a.b.length}</small><h2>${f.t}</h2>${tag?`<span class="ms-tg">${tag}</span>`:''}<p>${MOTIVO[i]||''}</p>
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
function tutorial(k,done){const L=TUT[k];let ix=0;const s=tela('tutor',`<div class="tu-bg" id="tuBg"></div><div class="tu-sh"></div><button class="cz-sk tu-sk" id="tuSk">Pular</button><div class="tu-c" id="tuC"></div>`);s.className='scr';show('tutor');
 const fim=()=>{done&&done()};q('tuSk').onclick=fim;
 const pinta=()=>{const L2=L[ix],bg=q('tuBg');bg.style.backgroundImage=L2.img?`url("${TIMG(L2.img)}")`:'';bg.classList.toggle('vz',!L2.img);
  q('tuC').innerHTML=`<div class="tu-dots">${L.map((_,i)=>`<i class="${i===ix?'on':''}"></i>`).join('')}</div>${L2.tag?`<span class="tu-tag">${L2.tag}</span>`:''}<small>${L2.k}</small><h2>${L2.h}</h2>${L2.demo?tuDemo(L2.demo):''}<p>${L2.p}</p><div class="tu-bt">${ix>0?'<button class="sec" id="tuV">Voltar</button>':''}<button class="primary" id="tuN">${ix<L.length-1?'PRÓXIMO':'ENTENDI'}</button></div>`;
  q('tuN').onclick=()=>{if(ix<L.length-1){ix++;pinta()}else fim()};const v=q('tuV');if(v)v.onclick=()=>{ix--;pinta()};
  q('tuC').classList.remove('in');void q('tuC').offsetWidth;q('tuC').classList.add('in')};pinta()}
window.hxTutorial=tutorial;
{const o0=cenas;cenas=function(codes,done,tag){const k=codes.includes('BR-1.03')?'magia':codes.includes('BR-1.05')?'lider':null;
 if(!k)return o0.apply(this,arguments);return o0.call(this,codes,()=>tutorial(k,()=>{if(k==='magia')P.tm=1;else P.tl=1;salva();done&&done()}),tag)}}


function lutar(i){const f=FLAT[i];HX.run={i,rule:f.rule,opp:f.opp};if(LV0===null)LV0=LV;LV=Math.min(4,f.lv);ME='w';MODE='ai';PICK={step:2,w:'brasao',b:f.opp,cur:null};startGame();
 setTimeout(()=>dia(D.acts[f.ai].n+' · Batalha '+(f.bi+1),f.t+(f.ai===0?' · '+RULE[f.rule]:'')),400)}
{const o=newGame;newGame=function(pw,pb){const s=o(pw,pb);if(HX.run){const r=HX.run.rule;if(r==='sem'){s.deck=s.deck.filter(c=>c.k==='n');for(const c of['w','b']){const n=s.hand[c].length;s.hand[c]=s.hand[c].filter(x=>x.k==='n');draw(s,c,n-s.hand[c].length)}}if(r==='sem'||r==='mag')s.np={w:1,b:1}}return s}}
{const o=endScreen;endScreen=function(st){const r=o.apply(this,arguments);const fim=q('fim');fim.classList.toggle('hxm',!!HX.run);
 if(HX.run){const ganhou=q('fimT').textContent==='Vitória';const i=HX.run.i,f=FLAT[i];
  if(!HX.run.reg){HX.run.reg=1;if(ganhou){P.vit++;if(i===P.br)P.br++}else P.der++;salva()}
  let b=q('hxCont');if(!b){b=document.createElement('button');b.id='hxCont';b.className='primary hx-fb';b.style.maxWidth='280px';fim.insertBefore(b,q('denovo'))}
  b.style.display=ganhou?'':'none';b.textContent=i+1>=TOTAL&&ganhou?'VER O FINAL':'CONTINUAR';
  q('denovo').textContent=ganhou?'JOGAR DE NOVO':'TENTAR DE NOVO';q('voltar').textContent='Trilha';
  b.onclick=()=>{vfClear();OVER=true;const fimAto=f.bi===D.acts[f.ai].b.length-1;const seg=()=>{if(i+1<TOTAL&&P.br===i+1){const n=FLAT[i+1];cenas(preDe(n.ai,n.bi),()=>missao(i+1),D.acts[n.ai].n+' · '+n.t)}else{HX.run=null;abre('trilha')}};
   if(fimAto)cenas(posDe(f.ai),()=>{if(D.acts[f.ai].fin){P.fim=1;salva();HX.run=null;abre('trilha')}else seg()},D.acts[f.ai].n+' · fim');else seg()};
 }else{q('denovo').textContent='REVANCHE';q('voltar').textContent='Menu'}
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
 function mostra(f){const a=q('cz'+lay),b=q('cz'+(lay^1));const w=f.startsWith('w:');b.classList.toggle('wd',w);b.style.setProperty('--bg',`url("${IMG(f)}")`);b.style.backgroundImage=`url("${IMG(f)}")`;b.classList.remove('kb');void b.offsetWidth;b.classList.add('on','kb');a.classList.remove('on');lay^=1}
 function toca(){const c=codes[ix],sc=S[c];if(!sc){proxima();return}
  q('czT').textContent=tag||'';const fs=frases(sc.t),tot=fs.reduce((x,y)=>x+y.length,0);let acc=0;const cut=fs.map(f=>{const a=acc/tot;acc+=f.length;return a});let tb=null;pausas(c,fs).then(r=>{if(codes[ix]===c)tb=r}).catch(()=>{});
  sc.i.forEach(f=>{const im=new Image();im.src=IMG(f)});
  const nx=codes[ix+1];if(nx&&S[nx])S[nx].i.forEach(f=>{const im=new Image();im.src=IMG(f)});
  let imgI=-1,frI=-1;mostra(sc.i[0]);imgI=0;q('czL').style.display='none';
  au=new Audio(AUD(sc.a||c));au.preload='auto';let dur=Math.max(8,sc.t.length/15),t0=performance.now(),semAudio=false;
  au.onloadedmetadata=()=>{if(isFinite(au.duration))dur=au.duration};
  au.onerror=()=>{semAudio=true;t0=performance.now()};
  au.onended=()=>proxima();
  au.play().catch(()=>{semAudio=true;t0=performance.now()});
  const loop=()=>{const t=semAudio?(performance.now()-t0)/1000:au?au.currentTime:0,p=Math.min(1,t/dur);
   q('czB').style.width=(p*100)+'%';
   const ni=Math.min(sc.i.length-1,Math.floor(p*sc.i.length));if(ni!==imgI){imgI=ni;mostra(sc.i[ni])}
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
function telaAj(){const it=[['pcs','Peças: tamanho, temas e visual',ICO.pcs],['tab','Tabuleiro',ICO.tab],['niv','Nível do oponente',ICO.niv],['som','Som e música',ICO.som],['log','Log de partida',ICO.log]];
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
  g.putImageData(O,0,0);out[tp]=c2.toDataURL('image/webp',.92)});ok(out)}catch(e){no(e)}};im.src=s.u})}
function pcImg(s,t){if(s.k)return `mz/pc-${s.k}${t}.webp`;const f=FL[s.u];if(f&&f.v)return f.v[t];if(!f)folha(s).then(v=>{FL[s.u].v=v;if(G)render();const pr=document.querySelector('.mzsG');if(pr)pr.outerHTML=mzsHTML()}).catch(()=>{});return null}
const temaDe=pl=>{const L=MZS[pl];return L?L[MZ.s[pl]||0]||L[0]:null};
window.MZIMG=p=>{if(!MZ.on||!MZ.pc||!G||!G.th||!p||!p.t||!p.c)return null;const pl=vp(p.c),s=temaDe(pl);if(!s)return null;
 const h=pcImg(s,p.t);if(!h)return null;let d=0;if(vp(OP(p.c))===pl){const L=lados();if(L&&p.c===L.top)d=1}return{h,z:MZH[p.t],sx:s.sx,d}};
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
 if(!pl||!PNUM[pl]){el.classList.remove('cxp');return}const u=`url("${SBR}caixa-batalha-v1/${PNUM[pl]}.png?width=640&quality=88")`;if(el.dataset.cx!==pl){el.dataset.cx=pl;el.style.setProperty('--cx',u)}el.classList.add('cxp');const w=el.getBoundingClientRect().width;if(w>40){const bw=`${(w*.358).toFixed(1)}px ${(w*.15).toFixed(1)}px ${(w*.179).toFixed(1)}px`;if(el.dataset.bw!==bw){el.dataset.bw=bw;el.style.setProperty('border-width',bw,'important')}}})}
window.mzCaixa=caixa;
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
 micora:['Brotação','Quando um peão seu cai, um peão novo brota na casa onde ele começou, se estiver livre.'],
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
 <div class="lsec"><span class="ltag">Você</span><div class="lrow r16">${ORD.map(k=>card('mine',k)).join('')}</div></div>
 <div class="lsec ai"><span class="ltag">IA</span><div class="lrow r16">${ORD.map(k=>card('ai',k)).join('')}</div></div></div>
 <div class="escf"><button class="primary" id="lGo">COMEÇAR</button></div><div class="ltip" id="lTip"></div>`};
ladoTip=function(k,el){const t=document.getElementById('lTip');if(!t)return;t.innerHTML=`<b>${PM[k].n} · ${FAC[k]||PM[k].r}</b>${FINFO[k]||''}`;const r=el.getBoundingClientRect();t.style.left=Math.min(innerWidth-250,Math.max(10,r.left+r.width/2-120))+'px';t.style.top=Math.max(10,r.top-10)+'px';t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),4200)};
})();
