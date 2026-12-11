// Poker do Grimório · o jogo valendo: menu em anel 3D, Jogo Livre e História
// A mesa e as regras são as do Duelo (jogo-duelo.js); este arquivo cuida das telas em volta.
(function(G){
'use strict';
const VERSAO='j1-estreia';
const U=G.PKU,D=G.PKD,Sm=G.PKS,q=U.q,esc=U.esc,qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const FX=()=>G.PKFX;
let API=null,ctx=null;
const NAIPE_NOME={C:'Copas',O:'Ouros',E:'Espadas',P:'Paus'},NAIPE_COR={C:'#e5484d',O:'#e8b84a',E:'#4da3ff',P:'#4fd18b'};

// ---------- progresso no aparelho ----------
const CHAVE='pkg_jogo_v1';
function carrega(){const n={pl:'brasao',hist:0,vit:0,der:0,vol:{mus:.45,sfx:.8},intro:false};try{const s=JSON.parse(localStorage.getItem(CHAVE)||'null');if(s)Object.assign(n,s);}catch(e){}return n;}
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
function menu(){ctx=null;const ord=ordemAnel(),N=ord.length;
  const t=U.tela('menu',
   '<canvas class="jgal"></canvas>'+
   '<header class="jtit"><small>Poker do</small><h1>Grimório</h1><em>Duelo</em></header>'+
   '<div class="jring" id="jRing">'+ord.map(pl=>'<button class="jpc" data-pl="'+pl+'" style="--nc:'+NAIPE_COR[D.PL[pl].naipe]+'"><img src="'+U.art.planeta(pl,240)+'" alt="" draggable="false"><b>'+esc(API.PLANETAS[pl].nome)+'</b><i></i></button>').join('')+'</div>'+
   '<div class="jsel" id="jSel"></div>'+
   '<div class="jmodos"><button class="jmb h" data-m="hist"><span class="jmi">'+U.ico('livro')+'</span><b>História</b><small id="jHn"></small><i></i></button>'+
     '<button class="jmb l" data-m="livre"><span class="jmi">'+U.ico('espada')+'</span><b>Jogo Livre</b><small>'+SV.vit+' vitórias</small><i></i></button></div>'+
   '<div class="jrod"><button class="bt ico" data-m="som">'+U.ico('som')+'</button><button class="bt ico" data-m="regras">'+U.ico('info')+'</button><span>'+VERSAO+'</span></div>',
   {cls:'jm',fundo:'',mus:'menu'});
  galaxia(q('.jgal',t));q('#jHn',t).textContent=Math.min(SV.hist,16)+' de 16 páginas';
  const ring=q('#jRing',t),cs=qa('.jpc',ring);let pos=Math.max(0,ord.indexOf(SV.pl)),alvo=pos,raf=0,escolhido='';
  const mod=x=>((Math.round(x)%N)+N)%N;
  const poe=()=>{const R=Math.min(ring.clientWidth*.44,190);cs.forEach((e,i)=>{let d=i-pos;d=((d%N)+N+N/2)%N-N/2;const a=d*6.2832/N,x=Math.sin(a)*R,z=Math.cos(a),k=(z+1)/2,s=.36+.64*Math.pow(k,1.6);
      e.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(1)+'px,'+((1-k)*-64).toFixed(1)+'px,0) scale('+s.toFixed(3)+') rotateY('+(-a*38).toFixed(1)+'deg)';e.style.zIndex=Math.round(k*100);e.style.filter='brightness('+(.3+.7*Math.pow(k,2)).toFixed(2)+')';e.classList.toggle('fr',Math.abs(d)<.5);});};
  const ficha=()=>{const pl=ord[mod(alvo)];if(pl===escolhido)return;escolhido=pl;SV.pl=pl;grava();const p=API.PLANETAS[pl],s=D.PL[pl].naipe;
    q('#jSel',t).innerHTML='<h2>'+esc(p.nome)+'</h2><p><span class="jnp" style="--nc:'+NAIPE_COR[s]+'">'+U.np(s)+NAIPE_NOME[s]+'</span><span>'+esc(p.povo)+'</span><button class="jinf" data-m="planeta">'+U.ico('info')+'</button></p><q>'+esc(p.lema)+'</q>';
    try{Sm.sfx('escolhe',.5);}catch(e){}};
  const anda=()=>{cancelAnimationFrame(raf);const f=()=>{if(!ring.isConnected)return;const d=alvo-pos;if(Math.abs(d)<.002){pos=alvo;poe();return;}pos+=d*.16;poe();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);};
  poe();ficha();
  // arrastar gira o anel; toque num planeta traz para a frente
  let x0=0,p0=0,mexeu=false,preso=false;
  ring.addEventListener('pointerdown',e=>{preso=true;mexeu=false;x0=e.clientX;p0=pos;cancelAnimationFrame(raf);});
  G.addEventListener('pointermove',e=>{if(!preso||!ring.isConnected)return;const dx=e.clientX-x0;if(Math.abs(dx)>6)mexeu=true;if(mexeu){pos=p0-dx/70;poe();}});
  const solta=e=>{if(!preso||!ring.isConnected)return;preso=false;
    if(!mexeu){const b=e.target.closest&&e.target.closest('.jpc');if(b){const i=cs.indexOf(b);let d=i-pos;d=((d%N)+N+N/2)%N-N/2;alvo=Math.round(pos+d);}}else alvo=Math.round(pos);ficha();anda();};
  G.addEventListener('pointerup',solta);G.addEventListener('pointercancel',solta);
  t.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
    if(m==='hist')historia();else if(m==='livre')livre();else if(m==='regras')U.folha('<h3 class="jft">Como se joga</h3>'+API.textoRegras());
    else if(m==='planeta')U.folha('<h3 class="jft">'+esc(API.PLANETAS[SV.pl].nome)+' · '+esc(API.PLANETAS[SV.pl].povo)+'</h3>'+API.fichaPlaneta(SV.pl));
    else if(m==='som')som();});}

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

// ---------- entrada do duelo: os dois planetas se chocam ----------
function duelar(c){ctx=c;const app=q('#app'),a=SV.pl,b=c.plB,v=document.createElement('div');v.className='jvs';
  v.innerHTML='<div class="jva" style="--nc:'+NAIPE_COR[D.PL[b].naipe]+'"><img src="'+U.art.planeta(b,300)+'" alt=""><b>'+esc(API.PLANETAS[b].nome)+'</b></div><em>VS</em><div class="jvb" style="--nc:'+NAIPE_COR[D.PL[a].naipe]+'"><img src="'+U.art.planeta(a,300)+'" alt=""><b>'+esc(API.PLANETAS[a].nome)+'</b></div>';
  app.appendChild(v);Sm.musica(c.chefe?'chefe':'mesa');
  const rapido=/[?&]rapido=1/.test(location.search);
  setTimeout(()=>{const f=FX();if(f){const p=f.pt(q('em',v));if(p){f.anel(p.x,p.y,'#fff',10,260,.7,6);f.anel(p.x,p.y,'#ffd76a',10,180,.6,4);f.estouro(p.x,p.y,'#ffd76a',60,380);f.clarao('#ffe9a8');}}try{Sm.sfx('golpe',1,.8);Sm.sfx('total',.8);}catch(e){}},rapido?10:560);
  setTimeout(()=>{if(FX())FX().novo();API.abre(a,b);U.fundo(U.art.mesa(b),'ui/mesa.webp');q('#fundo').classList.add('esc');v.classList.add('sai');setTimeout(()=>v.remove(),420);},rapido?30:1500);}

// ---------- o que o Duelo pede a este arquivo ----------
G.PKJ={
  VERSAO,
  pronto(api){API=api;Sm.inicia(SV.vol);menu();},
  ajusta(S){if(!ctx)return;if(ctx.vida)S.L[1].pag=ctx.vida;},
  sair(){U.confirma('Sair do duelo? A partida será perdida.','Sair',()=>{API.para();if(ctx&&ctx.modo==='hist')historia();else menu();});},
  fim(o){const c=ctx||{modo:'livre'},ganhou=o.ganhei;let extra='',bts='';
    if(ganhou)SV.vit++;else if(!o.empate)SV.der++;
    if(c.modo==='hist'){if(ganhou&&c.i===SV.hist)SV.hist=c.i+1;
      extra=ganhou?(SV.hist>=16&&c.i===15?'<p>A última página voltou ao livro. O Grimório está completo.</p>':'<p>Página '+(c.i+1)+' de 16 conquistada.</p>'):'<p>O guardião de '+esc(API.PLANETAS[c.plB].nome)+' continua de pé.</p>';
      bts=(ganhou?'':'<button class="bt" data-j="denovo">De novo</button>')+'<button class="bt pri" data-j="mapa">'+(ganhou?'Continuar':'Jornada')+'</button>';}
    else{extra='<p>'+(o.empate?'Ninguém levou a melhor.':ganhou?'A vida dele acabou no turno '+o.S.t+'.':'A sua vida acabou no turno '+o.S.t+'.')+'</p>';bts='<button class="bt" data-j="menu">Menu</button><button class="bt pri" data-j="denovo">De novo</button>';}
    grava();
    const d=document.createElement('div');d.id='dOver';d.className='jfim '+(ganhou?'v':o.empate?'e':'d');
    d.innerHTML='<div class="painel"><div class="jfr"><img src="'+U.art.planeta(ganhou?SV.pl:c.plB,240)+'" alt=""></div><h3 class="'+(ganhou?'v':'d')+'">'+(o.empate?'Empate':ganhou?'Vitória':'Derrota')+'</h3>'+extra+'<div class="bts">'+bts+'</div></div>';
    q('#duelo').appendChild(d);Sm.musica(ganhou?'vitoria':'derrota');
    const f=FX();if(f){if(ganhou){f.confete(['#ffe08a','#fff3c4','#e8b84a','#6fd6ff','#ee6bff'],120);setTimeout(()=>f.confete(['#ffe08a','#fff','#4fd18b'],80),500);}else if(!o.empate){f.clarao('#c01f2e');f.treme(true);}}
    d.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;e.stopPropagation();const j=b.dataset.j;API.para();
      if(j==='mapa')historia();else if(j==='menu')menu();else duelar(c.sorteio?Object.assign({},c,{plB:(l=>l[Math.floor(Math.random()*l.length)])(API.ORDEM_PL.filter(p=>p!==SV.pl))}):c);});}
};
})(window);
