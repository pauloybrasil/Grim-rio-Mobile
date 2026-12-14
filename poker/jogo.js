// Poker do Grimório · o jogo valendo: menu em anel 3D, Jogo Livre e História
// A mesa e as regras são as do Duelo (jogo-duelo.js); este arquivo cuida das telas em volta.
(function(G){
'use strict';
const VERSAO='j25-torneio';
const U=G.PKU,D=G.PKD,Sm=G.PKS,q=U.q,esc=U.esc,qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const FX=()=>G.PKFX;
let API=null,ctx=null,vistas={},dica=null,ultimo=null;
const RAPIDO=/[?&]rapido=1/.test(location.search);
const NAIPE_NOME={C:'Copas',O:'Ouros',E:'Espadas',P:'Paus'},NAIPE_COR={C:'#e5484d',O:'#e8b84a',E:'#4da3ff',P:'#4fd18b'};

// ---------- progresso no aparelho ----------
const CHAVE='pkg_jogo_v1';
function carrega(){const n={pl:'brasao',hist:0,vit:0,der:0,vol:{mus:.45,sfx:.8},intro:false,plv:{},tut:false,tutPerg:false,tema:'adv'};try{const s=JSON.parse(localStorage.getItem(CHAVE)||'null');if(s)Object.assign(n,s);}catch(e){}
  const m=/[?&]pl=(\w+)/.exec(location.search);if(m&&D.PL[m[1]])n.pl=m[1];const ma=/[?&]adv=(\w+)/.exec(location.search);if(ma&&D.PL[ma[1]])n.adv=ma[1];return n;}
const SV=carrega();
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(SV));}catch(e){}};

// ---------- a História (provisória: usa os povos e lemas que já existem) ----------
const CAPS=[
 {s:'C',nome:'Reinos de Copas',pls:['verdelia','pelagia','micora','aurea']},
 {s:'O',nome:'Reinos de Ouros',pls:['mercantia','arcania','nexo','dracaria']},
 {s:'E',nome:'Reinos de Espadas',pls:['terrania','saharion','feralia','brasao']},
 {s:'P',nome:'Reinos de Paus',pls:['corsaria','ignea','infernia','ossario']}];
const VIDAS=[[14,16,18,20],[16,18,20,22],[18,20,22,24],[20,22,24,28]];
const TRILHA=CAPS.flatMap((c,ci)=>c.pls.map((pl,k)=>({pl,cap:ci,vida:VIDAS[ci][k],chefe:k===3})));
const PROLOGO='O Grimório se partiu em 16 páginas e cada planeta guardou a sua. Vença o guardião de cada mundo em um duelo e reúna o livro.';

// ---------- fundo de galáxia: 4 braços, um de cada naipe ----------
let galRaf=0;
function galaxia(cv){const c=cv.getContext('2d');let W=0,H=0;const d=Math.min(2,G.devicePixelRatio||1);
  const mede=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);};mede();
  const cores=['#e5484d','#e8b84a','#4da3ff','#4fd18b'],pts=[],est=[];
  for(let k=0;k<4;k++)for(let j=0;j<210;j++){const t=Math.pow(Math.random(),.7);pts.push({a:k*Math.PI/2+t*4.6+(Math.random()-.5)*.5,r:t+(Math.random()-.5)*.07,c:cores[k],s:(1-t)*1.6+.5,f:Math.random()*6});}
  for(let j=0;j<110;j++)est.push({x:Math.random(),y:Math.random(),s:Math.random()*1.3+.3,f:Math.random()*6});
  cancelAnimationFrame(galRaf);
  const passo=t=>{if(!cv.isConnected)return;if(cv.width!==Math.round(cv.getBoundingClientRect().width*d))mede();
    const cx=W/2,cy=H*.36,R=Math.max(W,H)*.52,rot=t/26000;c.clearRect(0,0,W,H);
    est.forEach(e=>{c.globalAlpha=.25+.55*Math.abs(Math.sin(t/1400+e.f));c.fillStyle='#dfeaf0';c.fillRect(e.x*W,e.y*H,e.s,e.s);});
    c.globalCompositeOperation='lighter';
    const g=c.createRadialGradient(cx,cy,0,cx,cy,R*.5);g.addColorStop(0,'rgba(255,214,150,.5)');g.addColorStop(.25,'rgba(232,96,80,.2)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=1;c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,R*.5,R*.22,0,0,6.2832);c.fill();
    pts.forEach(p=>{const a=p.a+rot,x=cx+Math.cos(a)*p.r*R,y=cy+Math.sin(a)*p.r*R*.4;c.globalAlpha=.35+.5*Math.abs(Math.sin(t/900+p.f));c.fillStyle=p.c;c.beginPath();c.arc(x,y,p.s,0,6.2832);c.fill();});
    c.globalCompositeOperation='source-over';c.globalAlpha=1;galRaf=requestAnimationFrame(passo);};
  galRaf=requestAnimationFrame(passo);}

// ---------- menu: anel 3D de planetas ----------
const ordemAnel=()=>API.ORDEM_PL.slice().sort((a,b)=>'COEP'.indexOf(D.PL[a].naipe)-'COEP'.indexOf(D.PL[b].naipe));
let autoTor=false;
function menu(){ctx=null;const ord=ordemAnel(),N=ord.length;
  if(!SV.adv||!D.PL[SV.adv]){const o=ord.filter(p=>p!==SV.pl);SV.adv=o[Math.floor(Math.random()*o.length)];grava();}
  // torneio: tor[planeta] = adversários já vencidos com ele nesta campanha; camp[planeta] = venceu todos sem perder
  SV.tor=SV.tor||{};SV.camp=SV.camp||{};const ADVF=(/[?&]adv=(\w+)/.exec(location.search)||[])[1];
  const cartas=()=>ord.map(pl=>'<button class="jpc" data-pl="'+pl+'" style="--nc:'+NAIPE_COR[D.PL[pl].naipe]+'"><img src="'+U.art.planeta(pl,240)+'" alt="" draggable="false"><b>'+esc(API.PLANETAS[pl].nome)+'</b><i></i></button>').join('');
  const t=U.tela('menu',
   '<canvas class="jgal"></canvas>'+
   '<header class="jtit"><small>Poker do</small><h1>Grimório</h1><em>Duelo</em></header>'+
   '<div class="jlab eu"><span>Sua escolha</span></div>'+
   '<div class="jring" id="jRing">'+cartas()+'</div>'+
   '<div class="jsel" id="jSel"></div>'+
   '<div class="jlab ele"><span>Torneio · adversários</span></div>'+
   '<div class="jring b" id="jRingB">'+cartas()+'</div>'+
   '<div class="jsel b" id="jSelB"></div>'+
   '<div class="jmodos"><button class="jmb h" data-m="hist"><span class="jmi">'+U.ico('livro')+'</span><b>História</b><small id="jHn"></small><i></i></button>'+
     '<button class="jmb l" data-m="livre"><span class="jmi">'+U.ico('espada')+'</span><b>Torneio</b><small id="jTn"></small><i></i></button>'+
     '<button class="jmb o" data-m="on"><span class="jmi">'+U.ico('rede')+'</span><b>Online</b><small>sala com um amigo</small><i></i></button></div>'+
   '<div class="jrod"><button class="bt jcol" data-m="col">'+U.ico('cartas')+'Coleção</button><button class="bt ico" data-m="rank">'+U.ico('trofeu')+'</button><button class="bt ico" data-m="tut">'+U.ico('aula')+'</button><button class="bt ico" data-m="tema">'+U.ico('pincel')+'</button><button class="bt ico" data-m="regras">'+U.ico('info')+'</button><button class="bt ico" data-m="som">'+U.ico('som')+'</button><span>'+VERSAO+'</span></div>',
   {cls:'jm',fundo:'',mus:'menu'});
  galaxia(q('.jgal',t));q('#jHn',t).textContent=Math.min(SV.hist,16)+' de 16 páginas';
  // um anel 3D de planetas: arrastar gira, tocar num planeta traz para a frente; muda(pl) avisa a escolha
  const anel=(ring,ini,muda,travado)=>{const cs=qa('.jpc',ring);let pos=Math.max(0,ord.indexOf(ini)),alvo=pos,raf=0,escolhido='';
    const mod=x=>((Math.round(x)%N)+N)%N;
    const poe=()=>{const R=Math.min(ring.clientWidth*.44,190),sobe=Math.min(64,ring.clientHeight*.3);cs.forEach((e,i)=>{let d=i-pos;d=((d%N)+N+N/2)%N-N/2;const a=d*6.2832/N,x=Math.sin(a)*R,z=Math.cos(a),k=(z+1)/2,s=.36+.64*Math.pow(k,1.6);
        e.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(1)+'px,'+((1-k)*-sobe).toFixed(1)+'px,0) scale('+s.toFixed(3)+') rotateY('+(-a*38).toFixed(1)+'deg)';e.style.zIndex=Math.round(k*100);e.style.filter='brightness('+(.3+.7*Math.pow(k,2)).toFixed(2)+')';e.classList.toggle('fr',Math.abs(d)<.5);});};
    const ficha=()=>{const pl=ord[mod(alvo)];if(pl===escolhido)return;const primeira=!escolhido;escolhido=pl;muda(pl);if(!primeira)try{Sm.sfx('escolhe',.5);}catch(e){}};
    const anda=()=>{cancelAnimationFrame(raf);const f=()=>{if(!ring.isConnected)return;const d=alvo-pos;if(Math.abs(d)<.002){pos=alvo;poe();return;}pos+=d*.16;poe();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);};
    poe();ficha();
    // gira até o planeta, dando algumas voltas antes (sorteio do torneio)
    const ctl={cs,vai(pl,voltas){const i=ord.indexOf(pl),at=Math.round(pos);alvo=at+(((i-at)%N)+N)%N+N*(voltas||0);ficha();anda();}};
    if(travado)return ctl;
    let x0=0,p0=0,mexeu=false,preso=false;
    ring.addEventListener('pointerdown',e=>{preso=true;mexeu=false;x0=e.clientX;p0=pos;cancelAnimationFrame(raf);});
    G.addEventListener('pointermove',e=>{if(!preso||!ring.isConnected)return;const dx=e.clientX-x0;if(Math.abs(dx)>6)mexeu=true;if(mexeu){pos=p0-dx/70;poe();}});
    const solta=e=>{if(!preso||!ring.isConnected)return;preso=false;
      if(!mexeu){const b=e.target.closest&&e.target.closest('.jpc');if(b&&ring.contains(b)){const i=cs.indexOf(b);let d=i-pos;d=((d%N)+N+N/2)%N-N/2;alvo=Math.round(pos+d);}}else alvo=Math.round(pos);ficha();anda();};
    G.addEventListener('pointerup',solta);G.addEventListener('pointercancel',solta);return ctl;};
  const linha=(alvo,pl,inf)=>{const p=API.PLANETAS[pl],n=D.PL[pl].naipe;q(alvo,t).innerHTML='<h2>'+esc(p.nome)+'</h2><p><span class="jnp" style="--nc:'+NAIPE_COR[n]+'">'+U.np(n)+NAIPE_NOME[n]+'</span><span>'+esc(p.povo)+'</span><button class="jinf" data-m="'+inf+'">'+U.ico('info')+'</button></p>';};
  const TOT=N-1,venc=()=>SV.tor[SV.pl]||[];
  // marca o torneio na tela: vencidos em cinza embaixo, campeões brilhando em cima, e a contagem
  const marca=()=>{const v=venc();if(A)A.cs.forEach((e,i)=>e.classList.toggle('camp',!!SV.camp[ord[i]]));
    if(B)B.cs.forEach((e,i)=>{e.classList.toggle('ven',v.includes(ord[i]));e.classList.toggle('eu',ord[i]===SV.pl);});
    const camp=!!SV.camp[SV.pl]&&!v.length;q('#jTn',t).textContent=v.length+' de '+TOT+' vencidos';
    q('#jSelB',t).innerHTML='<h2>'+(camp?'Campeão':v.length+' de '+TOT)+'</h2><p><span>'+(camp?'venceu todos com '+esc(API.PLANETAS[SV.pl].nome)+' sem perder':v.length?'vencidos com '+esc(API.PLANETAS[SV.pl].nome)+', sem perder':'vença todos sem perder')+'</span></p>';};
  let A=null,B=null,girando=false;
  A=anel(q('#jRing',t),SV.pl,pl=>{SV.pl=pl;grava();linha('#jSel',pl,'planeta');marca();});
  B=anel(q('#jRingB',t),SV.adv&&SV.adv!==SV.pl?SV.adv:ord.find(p=>p!==SV.pl),()=>{},true);marca();
  // sorteia o próximo adversário entre os que faltam; o anel de baixo gira até ele e o duelo começa
  const torneio=()=>{if(girando)return;const pl=SV.pl;if(venc().length>=TOT){SV.tor[pl]=[];grava();marca();}
    const resta=ord.filter(p=>p!==pl&&!venc().includes(p)),alvo=ADVF&&resta.includes(ADVF)?ADVF:resta[Math.floor(Math.random()*resta.length)];
    girando=true;SV.adv=alvo;grava();B.vai(alvo,RAPIDO?0:2);try{Sm.sfx('escolhe',.7);}catch(e){}
    setTimeout(()=>{girando=false;if(t.isConnected)duelar({modo:'torneio',plA:pl,plB:alvo});},RAPIDO?30:1900);};
  t.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
    if(m==='hist')historia();else if(m==='livre')torneio();else if(m==='on')online();else if(m==='regras')regras();else if(m==='rank')ranking();else if(m==='tut')tutorial();else if(m==='tema')temas();
    else if(m==='planeta'||m==='col')colecao(SV.pl);
    else if(m==='som')som();});
  if(autoTor){autoTor=false;setTimeout(()=>{if(t.isConnected)torneio();},RAPIDO?20:650);}
  if(!SV.tut&&!SV.tutPerg&&!RAPIDO){SV.tutPerg=true;grava();const cx=U.folha('<h3 class="jft">Primeira vez?</h3><p class="jpro">O tutorial é um duelo curto, com as dicas aparecendo na hora.</p><div class="fbts"><button class="bt" data-n="nao">Agora não</button><button class="bt pri" data-n="sim">'+U.ico('aula')+'Tutorial</button></div>');cx.onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;U.fechaFolha();if(b.dataset.n==='sim')tutorial();};}}

function som(){const linha=(k,nome)=>'<label class="jvol"><span>'+nome+'</span><input type="range" min="0" max="1" step="0.05" value="'+SV.vol[k]+'" data-v="'+k+'"></label>';
  const cx=U.folha('<h3 class="jft">Som</h3>'+linha('mus','Música')+linha('sfx','Efeitos'));
  cx.oninput=e=>{const k=e.target.dataset.v;if(!k)return;SV.vol[k]=+e.target.value;Sm.volume(k,SV.vol[k]);grava();if(k==='sfx')Sm.sfx('ficha',1);};}

// ---------- Jogo Livre: escolhe o adversário ----------
function livre(){let adv='';const ord=ordemAnel();
  const cx=U.folha('<h3 class="jft">Jogo Livre</h3><p class="cnota">Você joga com '+esc(API.PLANETAS[SV.pl].nome)+'. Escolha o adversário.</p>'+
    '<div class="jadv"><button class="jab on" data-adv="">'+U.ico('refazer')+'<b>Sorteio</b></button>'+ord.map(pl=>'<button class="jab" data-adv="'+pl+'" style="--nc:'+NAIPE_COR[D.PL[pl].naipe]+'"><img src="'+U.art.planeta(pl,120)+'" alt="" loading="lazy"><b>'+esc(API.PLANETAS[pl].nome)+'</b></button>').join('')+'</div>'+
    '<div class="fbts"><button class="bt pri" data-n="vai">'+U.ico('espada')+'Duelar</button></div>');
  cx.onclick=e=>{const b=e.target.closest('[data-adv]');if(b){adv=b.dataset.adv;qa('.jab',cx).forEach(x=>x.classList.toggle('on',x===b));try{Sm.sfx('escolhe',.5);}catch(er){}return;}
    if(e.target.closest('[data-n="vai"]')){U.fechaFolha();const outros=ord.filter(p=>p!==SV.pl);duelar({modo:'livre',plB:adv||outros[Math.floor(Math.random()*outros.length)],sorteio:!adv});}};}

// ---------- História: a trilha das 16 páginas ----------
function historia(){const feitas=Math.min(SV.hist,TRILHA.length);
  let h='<div class="topo"><button class="bt ico" data-h="volta">'+U.ico('voltar')+'</button><h2>A Jornada<small>'+feitas+' de 16 páginas</small></h2><button class="bt ico jeu" data-h="volta"><img src="'+U.art.planeta(SV.pl,96)+'" alt=""></button></div><div class="rol jtr"><div class="jlivro"><i style="--p:'+(feitas/16*100)+'%"></i></div>';
  CAPS.forEach((c,ci)=>{h+='<div class="jcap" style="--nc:'+NAIPE_COR[c.s]+'">'+U.np(c.s)+'<b>'+c.nome+'</b></div><div class="jnos" style="--nc:'+NAIPE_COR[c.s]+'">';
    c.pls.forEach((pl,k)=>{const i=ci*4+k,est=i<feitas?'done':i===feitas?'now':'lock',n=TRILHA[i];
      h+='<button class="jn '+est+(n.chefe?' chefe':'')+(k%2?' d':' e')+'" data-i="'+i+'"><span class="jni"><img src="'+U.art.planeta(pl,160)+'" alt="" loading="lazy"><u>'+U.ico(est==='done'?'check':est==='lock'?'cadeado':n.chefe?'trofeu':'espada')+'</u></span><span class="jnt"><b>'+esc(API.PLANETAS[pl].nome)+'</b><small>'+esc(API.PLANETAS[pl].povo)+'</small></span></button>';});
    h+='</div>';});
  h+=(feitas>=16?'<p class="jfimh">O Grimório está completo. Uma história nova vem aí.</p>':'')+'</div>';
  const t=U.tela('historia',h,{cls:'jh',fundo:'',mus:'menu'});
  const agora=q('.jn.now',t);if(agora)setTimeout(()=>agora.scrollIntoView({block:'center',behavior:'smooth'}),80);
  t.addEventListener('click',e=>{if(e.target.closest('[data-h="volta"]')){menu();return;}const b=e.target.closest('.jn');if(!b)return;const i=+b.dataset.i,n=TRILHA[i];
    if(i>Math.min(SV.hist,15)){U.toast('Vença o guardião anterior primeiro.');return;}
    const p=API.PLANETAS[n.pl];
    const cx=U.folha('<div class="jgd"><img src="'+U.art.planeta(n.pl,240)+'" alt=""><div><h3 class="jft">'+(n.chefe?'Guardião-mor de ':'Guardião de ')+esc(p.nome)+'</h3><p>'+esc(p.povo)+' · página '+(i+1)+' de 16</p><q>'+esc(p.lema)+'</q><p class="jgv">'+U.ico('livro')+'<b>'+n.vida+'</b> de vida</p></div></div>'+
      '<button class="nreg" data-n="pod">'+U.ico('info')+'<span>Poder e mágicas dele</span></button><div id="jPod" hidden>'+API.fichaPlaneta(n.pl)+'</div>'+
      '<div class="fbts"><button class="bt pri" data-n="vai">'+U.ico('espada')+'Duelar</button></div>');
    cx.onclick=ev=>{if(ev.target.closest('[data-n="pod"]')){const r=q('#jPod',cx);r.hidden=!r.hidden;return;}if(ev.target.closest('[data-n="vai"]')){U.fechaFolha();duelar({modo:'hist',plB:n.pl,vida:n.vida,chefe:n.chefe,i});}};});
  if(!SV.intro){SV.intro=true;grava();U.folha('<h3 class="jft">A Jornada</h3><p class="jpro">'+esc(PROLOGO)+'</p><div class="fbts"><button class="bt pri" data-n="ok">Começar</button></div>').onclick=e=>{if(e.target.closest('[data-n="ok"]'))U.fechaFolha();};}}


// ---------- como se joga: fichas que abrem ao toque ----------
function regras(){const K=API.K,it=(ico,t,x)=>'<details class="jrg"><summary><span>'+U.ico(ico)+'</span><b>'+t+'</b>'+U.ico('voltar','jrs')+'</summary><p>'+x+'</p></details>';
  U.folha('<h3 class="jft">Como se joga</h3><div class="jrgs">'+
   it('cartas','Vida e mão','Os dois jogam igual: '+K.pag+' de vida e 8 cartas na mão, que completa todo turno. Figuras (A, J, Q, K) valem 10.')+
   it('espada','Ataque e defesa','A cada turno um ataca e o outro defende, revezando. Quem ataca aposta '+K.larga.ataca+' e abre as cartas primeiro; quem defende aposta '+K.larga.defende+'.')+
   it('olho','Embate','As cartas são baixadas viradas, na ordem que você escolher, até 5. São 5 rodadas: em cada uma abre uma carta de cada lado, vem a mágica e depois a aposta.')+
   it('aposta','Aposta','Os pontos só decidem quem vence. Na aposta dá para pagar, correr ou pagar e aumentar +'+K.reaumento+'.')+
   it('trofeu','Quem vence','Quem perde o embate perde a aposta inteira. Quem vence recebe a sua de volta e ganha a vida que o outro perdeu.')+
   it('correr','Correr','Correr custa só o que você já apostou, mais os efeitos de quem vence.')+
   it('trocar','Troca','Uma por turno, até '+K.trocaMax+' cartas, sem custo.')+
   it('estrela','Mágicas','Figuras vão para o centro (até '+K.centro+', uma por turno). A Dama pode ser usada desde o começo do turno; Ás e Valete, durante a revelação; o Rei vale assim que entra no campo. Pode haver mais de um Rei: o primeiro vale inteiro e cada Rei a mais soma um reforço menor.')+
   it('planeta','Planetas','Cada planeta tem um poder e muda o efeito das 4 mágicas. Na mesa, toque no nome do planeta para ver.')+
   it('baralho','Grimório e cemitério','O Grimório é o seu baralho; o cemitério guarda os descartes. Quando o Grimório acaba, o cemitério volta e você perde vida: 5, depois 10, depois 15.')+'</div>');}

// ---------- coleção do planeta ----------
const LETRAS=[[14,'A','Ás','#ff7a3d'],[11,'J','Valete','#6fb0ff'],[12,'Q','Dama','#ee6bff'],[13,'K','Rei','#ffd76a']];
function colecao(pl){const p=API.PLANETAS[pl],d=D.PL[pl],s=d.naipe,ord=ordemAnel(),i=ord.indexOf(pl),pele=U.pele(pl),idx=TRILHA.findIndex(n=>n.pl===pl),pag=idx>=0&&idx<SV.hist;
  const t=U.tela('colecao','<div class="topo"><button class="bt ico" data-c="volta">'+U.ico('voltar')+'</button><h2>Coleção<small>'+(i+1)+' de 16</small></h2><button class="bt ico" data-c="prox">'+U.ico('jogar','jdir')+'</button></div>'+
   '<div class="rol jcol" style="--nc:'+NAIPE_COR[s]+'">'+
   '<div class="jch"><div class="jca"><img src="'+U.art.planeta(pl,420)+'" alt=""><i></i></div><div class="jci"><h2>'+esc(p.nome)+'</h2><p><span class="jnp" style="--nc:'+NAIPE_COR[s]+'">'+U.np(s)+NAIPE_NOME[s]+'</span><span>'+esc(p.povo)+'</span></p><q>'+esc(p.lema)+'</q>'+
     '<div class="jcs"><span>'+U.ico('trofeu')+'<b>'+(SV.plv[pl]||0)+'</b>vitórias</span><span class="'+(pag?'on':'')+'">'+U.ico('livro')+'<b>'+(pag?'1':'0')+'</b>página</span></div></div></div>'+
   '<div class="jsec">'+U.ico('planeta')+'<b>Poder</b></div><div class="jpod">'+esc(p.poder)+'</div>'+
   '<div class="jsec">'+U.ico('estrela')+'<b>Mágicas</b></div><div class="jmgs">'+LETRAS.map(L=>'<button class="jmg" data-n="'+L[0]+'" style="--mc:'+L[3]+'"><img src="'+U.art.rel(d.cp+'-'+L[1],220,330)+'" alt="" loading="lazy" onerror="this.remove()"><b>'+L[1]+'</b><span>'+esc(p[L[0]].split(':')[0])+'</span></button>').join('')+'</div><div class="jmt" id="jMt"></div>'+
   '<div class="jsec">'+U.ico('cartas')+'<b>Cartas</b></div><div class="jcts">'+[14,13,12,11,10,9,8,7,6,5,4,3,2].map(n=>'<button class="jct" data-k="'+n+'">'+U.carta({id:s+n,s,n},{pele})+'</button>').join('')+'</div>'+
   '<div class="fbts jcb"><button class="bt pri" data-c="usar">'+U.ico('check')+'Jogar com '+esc(p.nome)+'</button></div></div>',{cls:'jh',fundo:'',mus:'menu'});
  const mostra=n=>{const L=LETRAS.find(z=>z[0]===n);qa('.jmg',t).forEach(b=>b.classList.toggle('on',+b.dataset.n===n));q('#jMt',t).innerHTML='<b style="color:'+L[3]+'">'+L[2]+' · '+esc(p[n].split(':')[0])+'</b><p>'+esc(p[n].split(':').slice(1).join(':').trim())+'</p>';};mostra(14);
  t.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){const a=c.dataset.c;if(a==='volta')menu();else if(a==='prox')colecao(ord[(i+1)%16]);else{SV.pl=pl;grava();menu();}return;}
    const m=e.target.closest('.jmg');if(m){mostra(+m.dataset.n);try{Sm.sfx('escolhe',.5);}catch(er){}return;}
    const k=e.target.closest('.jct');if(k){const n=+k.dataset.k;U.folha('<div class="jzoom">'+U.carta({id:s+n,s,n},{pele})+'</div><p class="jzt">'+esc(D.nomeCarta(n)+' de '+NAIPE_NOME[s])+'</p>');try{Sm.sfx('vira',.6);}catch(er){}}});}

// ---------- temas de tabuleiro: um por planeta ----------
const TEMAS={
 verdelia:{t1:'#2f6b3a',t2:'#17401f',t3:'#0a2110',m:'#b9d98a',e:'#2c4a16',p:'folhas'},pelagia:{t1:'#1f6f8a',t2:'#0e4257',t3:'#06222e',m:'#9fe3f0',e:'#164152',p:'ondas'},
 micora:{t1:'#5a3f7a',t2:'#2f2147',t3:'#150e24',m:'#b6f08a',e:'#2f2147',p:'esporos'},aurea:{t1:'#8a7a3a',t2:'#4d4420',t3:'#231f0e',m:'#fff3c4',e:'#6b5a1e',p:'raios'},
 mercantia:{t1:'#7a5a1f',t2:'#4a3410',t3:'#211705',m:'#ffd76a',e:'#5a3d0c',p:'losangos'},arcania:{t1:'#3a3f9a',t2:'#1f2260',t3:'#0c0e2e',m:'#c9a6ff',e:'#262a6b',p:'esporos'},
 nexo:{t1:'#1f5a5e',t2:'#0f3336',t3:'#061a1c',m:'#5ff0ea',e:'#123d40',p:'grade'},dracaria:{t1:'#8a3a1f',t2:'#4f1f10',t3:'#260d06',m:'#ffb26a',e:'#5a2410',p:'escamas'},
 brasao:{t1:'#5a6472',t2:'#30363f',t3:'#15191e',m:'#dfe6ee',e:'#3a424d',p:'pedra'},terrania:{t1:'#4a5a3a',t2:'#2a3420',t3:'#12180d',m:'#c8d2a8',e:'#2f3a22',p:'grade'},
 saharion:{t1:'#a07a3a',t2:'#5e451d',t3:'#2b1f0b',m:'#f3d9a0',e:'#6b4f1e',p:'dunas'},feralia:{t1:'#7a5a2a',t2:'#463214',t3:'#201608',m:'#f0c27a',e:'#4f3a16',p:'escamas'},
 ossario:{t1:'#3f4a44',t2:'#222a26',t3:'#0e1311',m:'#9fe6c0',e:'#26302b',p:'pedra'},infernia:{t1:'#8a1f1f',t2:'#4d0f0f',t3:'#240606',m:'#ff8a5c',e:'#5a1010',p:'brasas'},
 corsaria:{t1:'#2a4a6a',t2:'#16293d',t3:'#0a131d',m:'#9fc6ea',e:'#1c3550',p:'ondas'},ignea:{t1:'#6a3a1a',t2:'#3a1f0d',t3:'#1a0d05',m:'#ff9d3c',e:'#4a2610',p:'brasas'}};
const estiloTema=k=>{const T=TEMAS[k];return '--t1:'+T.t1+';--t2:'+T.t2+';--t3:'+T.t3+';--tm:'+T.m+';--te:'+T.e;};
function temas(){const ord=ordemAnel(),op=(k,nome,sub)=>'<button class="jtm'+(SV.tema===k?' on':'')+'" data-t="'+k+'">'+sub+'<b>'+nome+'</b></button>';
  const mini=k=>'<span class="jtmb tp-'+TEMAS[k].p+'" style="'+estiloTema(k)+'"><i></i></span>';
  const cx=U.folha('<h3 class="jft">Tabuleiro</h3><div class="jtms">'+op('adv','Do adversário','<span class="jtmb auto">'+U.ico('espada')+'</span>')+op('meu','Do meu planeta','<span class="jtmb auto">'+U.ico('planeta')+'</span>')+ord.map(pl=>op(pl,esc(API.PLANETAS[pl].nome),mini(pl))).join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;SV.tema=b.dataset.t;grava();qa('.jtm',cx).forEach(x=>x.classList.toggle('on',x===b));try{Sm.sfx('escolhe',.5);}catch(er){}};}

// ---------- tutorial: um duelo curto com as dicas na hora ----------
const TIPS=[
 {id:'vida',c:(S,ui)=>ui.fase==='largada'||ui.fase==='centro',a:'#dEu .dbar',t:'Esta é a sua vida. Quem chega a zero perde o duelo.'},
 {id:'papel',c:(S,ui)=>ui.fase==='largada'||ui.fase==='centro',a:'#dEu .dchip.atk,#dEu .dchip.grd',t:'A cada turno um ataca e o outro defende. Quem ataca aposta 2 de vida; quem defende, 1.'},
 {id:'centro',c:(S,ui)=>ui.fase==='centro',a:'#dMao .carta.figc',t:'Figuras (A, J, Q, K) são mágicas. Toque em uma para pôr no centro: uma por turno.'},
 {id:'troca',c:(S,ui)=>ui.fase==='troca',a:'#dMao',t:'Troca: toque nas cartas que não servem e troque por novas. Uma vez por turno.'},
 {id:'montar',c:(S,ui)=>ui.fase==='montar',a:'#dMao',t:'Escolha até 5 cartas para o embate, na ordem em que vão abrir. Pares, trincas e sequências valem mais.'},
 {id:'jogadas',c:(S,ui)=>ui.fase==='montar'&&(ui.sel||[]).length>=1,a:'.dtop [data-a="combos"]',t:'Aqui ficam as jogadas e quanto vale cada uma.'},
 {id:'revelar',c:(S,ui)=>ui.fase==='revelar',a:'#duelo .dmeio',t:'São 5 rodadas. Em cada uma abre uma carta de cada lado. O placar soma a jogada e a força das cartas.'},
 {id:'magia',c:(S,ui)=>!!ui.magia,a:'.dct.usa',t:'Mágica acesa: toque para usar. O Ás age na hora, o Valete equipa uma carta aberta e a Dama é um feitiço.'},
 {id:'aposta',c:(S,ui)=>ui.fase==='revelar'&&(ui.bts||[]).some(b=>/Passar|Pagar/.test(b.txt)),a:'#duelo .dbts',t:'Aposta: aumente se estiver forte ou passe. Se ele aumentar, pague ou corra. Quem corre perde só o que já apostou.'},
 {id:'fim',c:(S,ui)=>ui.fase==='fim',a:'#dOver .painel',t:'Quem perde o embate perde a aposta. Quem vence recebe a sua de volta e ganha a vida que o outro perdeu.'},
 {id:'pilhas',c:(S,ui)=>S.t>=2&&ui.fase==='centro',a:'#dEu [data-k="deck"]',t:'Seu Grimório e o cemitério. Toque para ver as cartas. Se o Grimório acabar, ele volta e você perde vida.'},
 {id:'segura',c:(S,ui)=>S.t>=2&&ui.fase==='centro',a:'#duelo .dcentro .dct',t:'Toque numa mágica para abrir a carta. Aperte e segure para ler rápido o que ela faz. Vale para as dele também.'},
 {id:'planeta',c:(S,ui)=>S.t>=2&&ui.fase==='troca',a:'#dEu .dnome',t:'Toque no nome do planeta para ver o poder e as 4 mágicas dele.'}];
function tutorial(){duelar({modo:'tut',plA:'brasao',plB:'verdelia',vida:10});}
function fechaDica(){if(dica){dica.remove();dica=null;}}
function treina(){if(!ctx||ctx.modo!=='tut'||dica||RAPIDO||!ultimo||!q('#duelo'))return;const S=ultimo.S,ui=ultimo.ui;
  const tp=TIPS.find(x=>!vistas[x.id]&&x.c(S,ui)&&q(x.a));if(!tp)return;const alvo=q(tp.a),app=q('#app'),r=alvo.getBoundingClientRect(),b=app.getBoundingClientRect();if(!r.width)return;
  vistas[tp.id]=1;const n=Object.keys(vistas).length,em=r.top+r.height/2-b.top<b.height/2;
  dica=document.createElement('div');dica.className='jtip';
  dica.innerHTML='<i class="jtanel" style="left:'+(r.left-b.left-6)+'px;top:'+(r.top-b.top-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px"></i><div class="jtb" style="'+(em?'top:'+(r.bottom-b.top+18)+'px':'bottom:'+(b.bottom-r.top+18)+'px')+'"><small>'+n+' de '+TIPS.length+'</small><p>'+esc(tp.t)+'</p><button class="bt pri">Entendi</button></div>';
  app.appendChild(dica);try{Sm.sfx('livro',.6);}catch(e){}
  dica.addEventListener('click',e=>{e.stopPropagation();fechaDica();setTimeout(treina,260);});}
// o desenho da mesa e o fim do turno avisam o tutorial
function ligaFx(){const f=FX();if(!f)return;const d0=f.desenhou,e0=f.ev;
  f.desenhou=(S,ui)=>{d0(S,ui);ultimo={S,ui};if(ctx&&ctx.modo==='tut')setTimeout(treina,380);};
  f.ev=(t,r)=>{e0(t,r);if(ctx&&ctx.modo==='tut'&&ultimo){ultimo={S:ultimo.S,ui:{fase:'fim'}};setTimeout(treina,700);}};}

// ---------- ranking (conta Google, a mesma dos outros jogos do Grimório) ----------
const N=G.PKN,TAB='gm_poker_duelo';
const pontos=()=>Math.min(SV.hist,16)*100+SV.vit*20+(SV.on||0)*30;
let tSobe=0;
function sobe(){clearTimeout(tSobe);tSobe=setTimeout(async()=>{const c=N&&N.cli&&N.cli(),p=N&&N.perfil&&N.perfil();if(!c||!p)return;
  try{await c.from(TAB).upsert({id:p.id,nome:p.nome,foto:p.foto,pl:SV.pl,pontos:pontos(),hist:Math.min(SV.hist,16),vit:SV.vit,der:SV.der,online:SV.on||0,atualizado:new Date().toISOString()});}catch(e){}},1500);}
function ligaRede(){if(!N||!N.inicia)return;N.inicia(async(u,novo)=>{if(u&&novo){const c=N.cli();try{const {data}=await c.from(TAB).select('hist,vit,der').eq('id',u.id).maybeSingle();if(data){SV.hist=Math.max(SV.hist,data.hist||0);SV.vit=Math.max(SV.vit,data.vit||0);SV.der=Math.max(SV.der,data.der||0);grava();}}catch(e){}sobe();}if(U.atual==='ranking')ranking();});}
async function ranking(){const p=N&&N.perfil&&N.perfil();
  const linha=(x,i)=>'<div class="jrk'+(p&&x.id===p.id?' eu':'')+(i<3?' top t'+i:'')+'"><i>'+(i<3?U.ico('coroa'):i+1)+'</i>'+(x.foto?'<img src="'+esc(x.foto)+'" alt="" referrerpolicy="no-referrer">':'<span class="jrf">'+U.ico('pessoas')+'</span>')+'<b>'+esc(String(x.nome||'Jogador').split(' ').slice(0,2).join(' '))+'<small>'+(API.PLANETAS[x.pl]?esc(API.PLANETAS[x.pl].nome)+' · ':'')+(x.hist||0)+' páginas · '+(x.vit||0)+' vitórias</small></b><u>'+(x.pontos||0)+'</u></div>';
  const desenha=(lista,falhou)=>{const corpo=falhou?'<p class="jfimh">Sem conexão com o servidor. Tente de novo daqui a pouco.</p>':lista==null?'<div class="centro"><div class="gira"></div></div>':lista.length?lista.map(linha).join(''):'<p class="jfimh">Ninguém no ranking ainda. Entre com a sua conta e seja o primeiro.</p>';
    const t=U.tela('ranking','<div class="topo"><button class="bt ico" data-r="volta">'+U.ico('voltar')+'</button><h2>Ranking<small>100 por página · 20 por vitória · +30 online</small></h2><span class="vz"></span></div><div class="rol jrks">'+
      '<div class="jrme"><span>'+U.ico('trofeu')+'</span><b>'+pontos()+'<small>seus pontos</small></b>'+(p?'<button class="bt" data-r="sai">'+U.ico('sair')+esc(p.nome.split(' ')[0])+'</button>':'<button class="bt pri" data-r="entra">Entrar com Google</button>')+'</div>'+(p?'':'<p class="cnota" style="text-align:center">Entre para aparecer no ranking e guardar o progresso.</p>')+corpo+'</div>',{cls:'jh',fundo:'',mus:'menu'});
    t.onclick=async e=>{const b=e.target.closest('[data-r]');if(!b)return;const a=b.dataset.r;if(a==='volta')menu();else if(a==='entra'){const m=await N.entrar();if(m)U.toast(m,3200);}else if(a==='sai'){await N.sair();ranking();}};};
  desenha(null);let l=null;try{const c=N&&N.cli&&N.cli();if(c){const r=await c.from(TAB).select('id,nome,foto,pl,pontos,hist,vit').order('pontos',{ascending:false}).limit(50);if(!r.error)l=r.data||[];}}catch(e){}
  if(U.atual==='ranking')desenha(l,l==null);}

// ---------- apertar e segurar uma carta da mesa: mostra a mágica (ou a carta) grande ----------
const TIPO_M={14:'Instantânea',11:'Equipamento',12:'Feitiço',13:'Encantamento'};
// toque: a mágica abre grande, com os botões do que dá para fazer com ela
function abreMagia(c,ops,l,quando){const S=G._duelo&&G._duelo.S;if(!S)return;const old=q('.jver');if(old)old.remove();fechaLeitura();
  const n=c.n,pl=S.L[l].pl,p=API.PLANETAS[pl],pele=l?S.peleB:S.peleA,L=LETRAS.find(z=>z[0]===n),tx=p[n],k=tx.indexOf(':');
  const v=document.createElement('div');v.className='jver';v.style.setProperty('--mc',L[3]);
  v.innerHTML='<div class="jvc"><div class="jvi">'+U.carta(c,{pele})+'<img src="'+U.art.rel(D.PL[pl].cp+'-'+L[1],360,540)+'" alt="" onerror="this.remove()"><b>'+L[1]+'</b></div><small>'+L[2]+' · '+TIPO_M[n]+' · '+esc(p.nome)+(l?' (dele)':'')+'</small><h3>'+esc(k>0?tx.slice(0,k):L[2])+'</h3><p>'+esc(k>0?tx.slice(k+1).trim():tx)+'</p>'+
    (quando?'<em>'+esc(quando)+'</em>':'')+(ops.length?'<div class="jvbt">'+ops.map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('')+'</div>':'')+'</div>';
  q('#app').appendChild(v);try{Sm.sfx('vira',.6);}catch(e){}
  const f=FX();if(f){const pt=f.pt(q('.jvi',v));if(pt)f.anel(pt.x,pt.y,L[3],30,190,.6,4);}
  v.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-o]');v.remove();if(b)ops[+b.dataset.o].fn();});}
// apertar e segurar: só o texto, para uma leitura rápida; some ao soltar
let leitura=null;
function fechaLeitura(){if(leitura){leitura.remove();leitura=null;}}
function espia(alvo){const id=alvo.dataset.id,S=G._duelo&&G._duelo.S;if(!id||!S||q('.jver'))return;const s=id[0],n=+id.slice(1),ln=alvo.closest('.dlinha'),dl=alvo.closest('[data-l]');
  const l=dl?+dl.dataset.l:alvo.closest('.dmaoadv')?1:ln?(qa('#duelo .dlinha').indexOf(ln)<2?1:0):0,p=API.PLANETAS[S.L[l].pl];
  let tit,tx,cor='#e8c987';if(n>10){const L=LETRAS.find(z=>z[0]===n),t=p[n],k=t.indexOf(':');tit=L[2]+' · '+(k>0?t.slice(0,k):TIPO_M[n]);tx=k>0?t.slice(k+1).trim():t;cor=L[3];}else{tit=D.nomeCarta(n)+' de '+NAIPE_NOME[s];tx='Vale '+n+' de força no embate.';}
  fechaLeitura();const app=q('#app'),r=alvo.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='jler';e.style.setProperty('--mc',cor);
  e.innerHTML='<b>'+esc(tit)+'</b><p>'+esc(tx)+'</p>';app.appendChild(e);leitura=e;
  const w=e.offsetWidth,h=e.offsetHeight,cx=r.left-b.left+r.width/2,x=Math.max(8,Math.min(b.width-w-8,cx-w/2)),cima=r.top-b.top-h-12;
  e.style.left=x+'px';e.style.top=(cima>6?cima:r.bottom-b.top+12)+'px';e.classList.toggle('baixo',cima<=6);e.style.setProperty('--sx',Math.max(14,Math.min(w-14,cx-x))+'px');
  alvo.classList.add('jlendo');const sai=()=>{fechaLeitura();alvo.classList.remove('jlendo');['pointerup','pointercancel'].forEach(k=>G.removeEventListener(k,sai,true));};
  ['pointerup','pointercancel'].forEach(k=>G.addEventListener(k,sai,true));}


// ---------- online: sala com código, dois aparelhos ----------
// Mensagens de jogo vão com etiqueta e são reenviadas até o outro confirmar; cada etiqueta é entregue uma vez só.
let rede=null,acabouOn=false;
const meuNome=()=>{const p=N&&N.perfil&&N.perfil();return p?p.nome.split(' ')[0]:'Jogador';};
// canal da sala: avisa quando conectou de verdade e guarda o que foi enviado antes disso
function salaOn(cod,papel,aoMsg,aoPres,aoEstado){const nome='gm-poker-duelo-'+cod;
  if(/[?&]local=1/.test(location.search)){const bc=new BroadcastChannel(nome);
    bc.onmessage=e=>{const m=e.data;if(m.ev==='__oi'){aoPres(true);if(papel==='casa')bc.postMessage({ev:'__oi2'});}else if(m.ev==='__oi2')aoPres(true);else if(m.ev==='__tchau')aoPres(false);else aoMsg(m.ev,m.d);};
    setTimeout(()=>{bc.postMessage({ev:'__oi'});aoEstado('ok');},120);
    return{enviar:(ev,d)=>bc.postMessage({ev,d:JSON.parse(JSON.stringify(d||{}))}),sair:()=>{try{bc.postMessage({ev:'__tchau'});bc.close();}catch(e){}}};}
  // dois caminhos ao mesmo tempo: o canal ao vivo (rápido) e uma caixa de mensagens no servidor, lida a cada instante
  // (funciona mesmo onde o canal ao vivo é bloqueado). As mensagens repetidas são descartadas por quem recebe.
  const c=N&&N.cli&&N.cli();if(!c)return null;let pronto=false,vivo=true,ult=-1,falhas=0;const TAB='gm_poker_duelo_sala';
  const ch=c.channel(nome,{config:{broadcast:{self:false},presence:{key:papel}}});
  ch.on('broadcast',{event:'msg'},({payload})=>{if(vivo)aoMsg(payload.ev,payload.d);});
  ch.on('presence',{event:'sync'},()=>{aoPres(Object.keys(ch.presenceState()).length>=2);});
  ch.subscribe(async st=>{pronto=st==='SUBSCRIBED';if(pronto)try{await ch.track({papel,t:Date.now()});}catch(e){}});
  const puxa=async()=>{if(!vivo)return;try{
      if(ult<0){const r=await c.from(TAB).select('id').eq('sala',cod).order('id',{ascending:false}).limit(1);if(r.error)throw r.error;ult=r.data&&r.data[0]?r.data[0].id:0;aoEstado('ok');}
      else{const r=await c.from(TAB).select('id,ev,d').eq('sala',cod).neq('de',papel).gt('id',ult).order('id').limit(60);if(r.error)throw r.error;(r.data||[]).forEach(x=>{ult=Math.max(ult,x.id);if(vivo)aoMsg(x.ev,x.d);});if(falhas){falhas=0;aoEstado('ok');}}
    }catch(e){if(++falhas===4)aoEstado('erro');}
    if(vivo)setTimeout(puxa,ult<0?1200:700);};
  puxa();
  return{enviar:(ev,d)=>{d=d||{};if(pronto)try{ch.send({type:'broadcast',event:'msg',payload:{ev,d}});}catch(e){}
      c.from(TAB).insert({sala:cod,de:papel,ev,d}).then(()=>{},()=>{});},
    sair:()=>{vivo=false;try{c.removeChannel(ch);}catch(e){}}};}
function criaRede(codigo,host){const r={host,codigo,buf:{},esp:{},env:{},visto:{},nomeEle:'Adversário',ao:null,estado:'',aoEstado:null};
  r.sala=salaOn(codigo,host?'casa':'visita',(ev,d)=>{
    if(ev==='ack'){delete r.env[d.k];return;}
    if(ev==='j'){r.sala.enviar('ack',{k:d.k});if(r.visto[d.k])return;r.visto[d.k]=1;const f=r.esp[d.k];if(f){delete r.esp[d.k];f(d);}else r.buf[d.k]=d;return;}
    if(r.ao)r.ao(ev,d);},on=>{if(r.ao)r.ao('__pres',on);},st=>{r.estado=st;if(r.aoEstado)r.aoEstado(st);});
  if(!r.sala)return null;
  r.manda=(k,d)=>{const m=Object.assign({k},d);m.__t=Date.now();r.env[k]=m;r.sala.enviar('j',m);};
  r.espera=k=>new Promise(res=>{if(r.buf[k]){const d=r.buf[k];delete r.buf[k];res(d);}else r.esp[k]=res;});
  r.tic=setInterval(()=>{const ag=Date.now();Object.values(r.env).forEach(m=>{if(ag-(m.__t||0)>5000){m.__t=ag;r.sala.enviar('j',m);}});},1500);
  r.fecha=()=>{clearInterval(r.tic);clearInterval(r.oi);clearTimeout(r.some);Object.values(r.esp).forEach(f=>f(null));r.esp={};try{r.sala.sair();}catch(e){}};
  return r;}
function fechaRede(){if(rede){rede.fecha();rede=null;}}
function advSaiu(){if(acabouOn||!ctx||ctx.modo!=='on')return;acabouOn=true;API.para();fechaDica();fechaRede();const d=q('#duelo');if(!d){menu();return;}
  const o=document.createElement('div');o.id='dOver';o.className='jfim e';o.innerHTML='<div class="painel"><h3 class="d">Partida encerrada</h3><p>O adversário saiu da sala.</p><div class="bts"><button class="bt pri" data-j="menu">Menu</button></div></div>';
  d.appendChild(o);o.addEventListener('click',e=>{if(e.target.closest('[data-j]')){e.stopPropagation();menu();}});}
function comecaOn(plEle){const r=rede;clearInterval(r.oi);acabouOn=false;
  r.ao=(ev,d)=>{if(ev==='saiu')advSaiu();else if(ev==='__pres'){clearTimeout(r.some);if(!d)r.some=setTimeout(advSaiu,12000);}};
  duelar({modo:'on',plB:plEle});}
function online(){fechaRede();const p=API.PLANETAS[SV.pl];
  const t=U.tela('online','<div class="topo"><button class="bt ico" data-o="volta">'+U.ico('voltar')+'</button><h2>Online<small>duelo com um amigo</small></h2><span class="vz"></span></div>'+
   '<div class="rol jon"><div class="joneu"><img src="'+U.art.planeta(SV.pl,240)+'" alt=""><div><small>você joga com</small><b>'+esc(p.nome)+'</b><span>'+esc(p.povo)+'</span></div></div>'+
   '<div id="jOn"><button class="jonb c" data-o="cria"><span>'+U.ico('rede')+'</span><b>Criar sala</b><small>você recebe um código para passar ao amigo</small></button>'+
   '<div class="jonb e"><span>'+U.ico('cadeado')+'</span><b>Entrar em uma sala</b><div class="jonc"><input id="jCod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CÓDIGO"><button class="bt pri" data-o="entra">Entrar</button></div></div></div></div>',{cls:'jh',fundo:'',mus:'menu'});
  const corpo=q('#jOn',t),espera=(tit,cod,sub)=>{corpo.innerHTML='<div class="jone"><small>'+tit+'</small>'+(cod?'<b>'+cod.split('').join(' ')+'</b>':'')+'<div class="gira"></div><em id="jEst">Conectando ao servidor...</em><p>'+sub+'</p><button class="bt" data-o="cancela">Cancelar</button></div>';};
  const falha=()=>{fechaRede();U.toast('Sem conexão com o servidor. Tente de novo.',3000);online();};
  const liga=(ok)=>{const mostra=st=>{const e=q('#jEst',t);if(!e)return;e.textContent=st==='ok'?ok:st==='erro'?'O servidor não respondeu.':st==='fechou'?'Conexão fechada.':'Conectando ao servidor...';e.className=st==='ok'?'ok':st==='erro'||st==='fechou'?'erro':'';};rede.aoEstado=mostra;mostra(rede.estado);};
  t.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const a=b.dataset.o;
    if(a==='volta'){fechaRede();menu();}
    else if(a==='cancela'){fechaRede();online();}
    else if(a==='cria'){const L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let cod='';for(let i=0;i<4;i++)cod+=L[Math.floor(Math.random()*L.length)];
      rede=criaRede(cod,true);if(!rede){falha();return;}espera('código da sala',cod,'Passe o código para o seu amigo. A partida começa quando ele entrar.');liga('Sala aberta');
      let veio=false;rede.ao=(ev,d)=>{if(ev==='oi'&&!veio&&d&&API.PLANETAS[d.pl]){veio=true;rede.nomeEle=String(d.nome||'Adversário').slice(0,18);const vai={pl:SV.pl,nome:meuNome()};rede.sala.enviar('vai',vai);setTimeout(()=>rede&&rede.sala.enviar('vai',vai),700);comecaOn(d.pl);}};}
    else if(a==='entra'){const cod=(q('#jCod',t).value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(cod.length!==4){U.toast('O código tem 4 letras ou números.');return;}
      rede=criaRede(cod,false);if(!rede){falha();return;}espera('entrando na sala',cod,'Procurando a sala...');liga('Conectado');
      const oi=()=>rede&&rede.sala.enviar('oi',{pl:SV.pl,nome:meuNome()});rede.oi=setInterval(oi,1500);setTimeout(oi,400);let foi=false;
      rede.some=setTimeout(()=>{if(!foi&&rede){fechaRede();U.toast('Não achei essa sala. Confira o código.',3200);online();}},25000);
      rede.ao=(ev,d)=>{if(ev==='vai'&&!foi&&d&&API.PLANETAS[d.pl]){foi=true;clearTimeout(rede.some);rede.nomeEle=String(d.nome||'Adversário').slice(0,18);comecaOn(d.pl);}};}});}

// ---------- entrada do duelo: os dois planetas se chocam ----------
function duelar(c){ctx=c;vistas={};const app=q('#app'),a=c.plA||SV.pl,b=c.plB,v=document.createElement('div');v.className='jvs';
  v.innerHTML='<div class="jva" style="--nc:'+NAIPE_COR[D.PL[b].naipe]+'"><img src="'+U.art.planeta(b,300)+'" alt=""><b>'+esc(API.PLANETAS[b].nome)+'</b></div><em>VS</em><div class="jvb" style="--nc:'+NAIPE_COR[D.PL[a].naipe]+'"><img src="'+U.art.planeta(a,300)+'" alt=""><b>'+esc(API.PLANETAS[a].nome)+'</b></div>';
  app.appendChild(v);Sm.musica(c.chefe?'chefe':'mesa');
  const rapido=RAPIDO;
  setTimeout(()=>{const f=FX();if(f){const p=f.pt(q('em',v));if(p){f.anel(p.x,p.y,'#fff',10,260,.7,6);f.anel(p.x,p.y,'#ffd76a',10,180,.6,4);f.estouro(p.x,p.y,'#ffd76a',60,380);f.clarao('#ffe9a8');}}try{Sm.sfx('golpe',1,.8);Sm.sfx('total',.8);}catch(e){}},rapido?10:560);
  setTimeout(()=>{if(FX())FX().novo();API.abre(a,b);U.segura(q('#tDuelo'),'.carta',espia);U.fundo(U.art.mesa(b),'ui/mesa.webp');q('#fundo').classList.add('esc');v.classList.add('sai');setTimeout(()=>v.remove(),420);},rapido?30:1500);}

// ---------- o que o Duelo pede a este arquivo ----------
G.PKJ={
  VERSAO,
  pronto(api){API=api;Sm.inicia(SV.vol);ligaFx();ligaRede();menu();},
  regras(){regras();},
  carta(c,ops,l,quando){abreMagia(c,ops,l,quando);},
  // mágica do adversário: a carta grande no meio, com o que ela faz, até o toque em Entendi
  aviso(c,l,txt){return new Promise(r=>{abreMagia(c,[{txt:'Entendi',pri:true,fn:()=>{}}],l,txt);const v=q('.jver');if(!v){r();return;}v.classList.add('adv');v.addEventListener('click',()=>r());});},
  tema(S){const k=SV.tema==='adv'?S.L[1].pl:SV.tema==='meu'?S.L[0].pl:SV.tema;return Object.assign({id:k},TEMAS[k]||TEMAS.brasao);},
  get rede(){return ctx&&ctx.modo==='on'?rede:null;},
  ajusta(S){if(!ctx)return;if(ctx.vida)S.L[1].pag=ctx.vida;if(ctx.modo==='on'&&rede)S.L[1].nome=rede.nomeEle;},
  sair(){U.confirma('Sair do duelo? A partida será perdida.','Sair',()=>{if(ctx&&ctx.modo==='on'&&rede){try{rede.sala.enviar('saiu',{});}catch(e){}fechaRede();}API.para();fechaDica();if(ctx&&ctx.modo==='hist')historia();else menu();});},
  fim(o){const c=ctx||{modo:'livre'},ganhou=o.ganhei,eu=c.plA||SV.pl;let extra='',bts='';fechaDica();
    if(c.modo!=='tut'){if(ganhou){SV.vit++;SV.plv[eu]=(SV.plv[eu]||0)+1;if(c.modo==='on')SV.on=(SV.on||0)+1;}else if(!o.empate)SV.der++;}
    if(c.modo==='hist'){if(ganhou&&c.i===SV.hist)SV.hist=c.i+1;
      extra=ganhou?(SV.hist>=16&&c.i===15?'<p>A última página voltou ao livro. O Grimório está completo.</p>':'<p>Página '+(c.i+1)+' de 16 conquistada.</p>'):'<p>O guardião de '+esc(API.PLANETAS[c.plB].nome)+' continua de pé.</p>';
      bts=(ganhou?'':'<button class="bt" data-j="denovo">De novo</button>')+'<button class="bt pri" data-j="mapa">'+(ganhou?'Continuar':'Jornada')+'</button>';}
    else if(c.modo==='on'){acabouOn=true;extra='<p>'+(o.empate?'Ninguém levou a melhor.':ganhou?'Você venceu '+esc(rede?rede.nomeEle:'o adversário')+' no turno '+o.S.t+'.':esc(rede?rede.nomeEle:'O adversário')+' venceu no turno '+o.S.t+'.')+'</p>';bts='<button class="bt pri" data-j="menu">Menu</button>';setTimeout(fechaRede,4000);}
    else if(c.modo==='tut'){SV.tut=true;extra='<p>Tutorial concluído. Agora é com você.</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="hist">'+U.ico('livro')+'História</button>';}
    else if(c.modo==='torneio'){SV.tor=SV.tor||{};SV.camp=SV.camp||{};const l=SV.tor[eu]||(SV.tor[eu]=[]),tot=API.ORDEM_PL.length-1,nB=esc(API.PLANETAS[c.plB].nome);
      if(ganhou){if(!l.includes(c.plB))l.push(c.plB);
        if(l.length>=tot){SV.camp[eu]=(SV.camp[eu]||0)+1;SV.tor[eu]=[];extra='<p>Você venceu os '+tot+' planetas sem perder. '+esc(API.PLANETAS[eu].nome)+' é campeão do torneio.</p>';bts='<button class="bt pri" data-j="menu">Menu</button>';}
        else{extra='<p>'+nB+' caiu. '+l.length+' de '+tot+' vencidos.</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="prox">Próximo</button>';}}
      else if(o.empate){extra='<p>Empate: '+nB+' volta para o sorteio.</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="prox">Próximo</button>';}
      else{const tinha=l.length;SV.tor[eu]=[];extra='<p>'+nB+' venceu você'+(tinha?' depois de '+tinha+(tinha>1?' vitórias':' vitória'):'')+'. O torneio recomeça do zero.</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="prox">Recomeçar</button>';}}
    else{extra='<p>'+(o.empate?'Ninguém levou a melhor.':ganhou?'A vida dele acabou no turno '+o.S.t+'.':'A sua vida acabou no turno '+o.S.t+'.')+'</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="denovo">De novo</button>';}
    grava();sobe();
    const d=document.createElement('div');d.id='dOver';d.className='jfim '+(ganhou?'v':o.empate?'e':'d');
    // tela cheia, no jeito do xadrez: a arte do planeta no alto, o título carimbado, a linha e os botões empilhados
    const plF=ganhou||o.empate?eu:c.plB,nF=D.PL[plF].naipe;
    d.innerHTML='<div class="jfart" style="background-image:url('+U.art.planeta(plF,720)+')"></div><div class="painel"><small class="jfs">'+U.np(nF)+esc(API.PLANETAS[plF].nome)+'</small><h3 class="'+(ganhou?'v':'d')+'">'+(o.empate?'Empate':ganhou?'Vitória':'Derrota')+'</h3><div class="jfl"></div>'+extra+'<div class="bts">'+bts+'</div></div>';
    q('#duelo').appendChild(d);Sm.musica(ganhou?'vitoria':'derrota');
    const f=FX();if(f){if(ganhou){f.confete(['#ffe08a','#fff3c4','#e8b84a','#6fd6ff','#ee6bff'],120);setTimeout(()=>f.confete(['#ffe08a','#fff','#4fd18b'],80),500);}else if(!o.empate){f.clarao('#c01f2e');f.treme(true);}}
    d.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;e.stopPropagation();const j=b.dataset.j;API.para();
      if(j==='mapa'||j==='hist')historia();else if(j==='menu')menu();else if(j==='prox'){autoTor=true;menu();}else duelar(c.sorteio?Object.assign({},c,{plB:(l=>l[Math.floor(Math.random()*l.length)])(API.ORDEM_PL.filter(p=>p!==SV.pl))}):c);});}
};
})(window);
