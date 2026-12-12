// Poker do Grimório · efeitos do jogo valendo (partículas, voos de carta, faixas, tabuleiro)
// Lê o estado depois de cada desenho da mesa e compara com o anterior: cada ação ganha cor e efeito próprios.
(function(G){
'use strict';
const U=G.PKU,Sm=G.PKS,q=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
// uma cor por ação
const COR={compra:'#6fd6ff',troca:'#3fe0c0',centro:'#b48cff',rei:'#ffd76a',as:'#ff7a3d',valete:'#6fb0ff',dama:'#ee6bff',dano:'#ff4d5a',cura:'#5fe39a',
  aposta:'#ffcf5a',moeda:'#ffd24a',cem:'#9a8cc8',volta:'#a05cff',vira:'#ffffff',esporo:'#8ee66b',modulo:'#5ff0ea',conves:'#ff9a5c',fogo:'#ff8a2a',bote:'#ff3d6a',
  vit:'#ffe08a',der:'#c01f2e',embate:'#ff5a5f',baixa:'#f0e6d2'};
const NAIPE_COR={C:'#e5484d',O:'#e8b84a',E:'#4da3ff',P:'#4fd18b'};
let cv,c2,W=0,H=0,ps=[],anda=false,ant=null,app=null,calmo=false;
const som=(n,v,t)=>{try{Sm&&Sm.sfx(n,v,t);}catch(e){}};
const depois=(ms,fn)=>setTimeout(()=>{try{fn();}catch(e){}},ms);

function prepara(){app=q('#app');if(!app)return false;if(cv&&cv.isConnected)return true;cv=document.createElement('canvas');cv.id='fxc';app.appendChild(cv);c2=cv.getContext('2d');mede();G.addEventListener('resize',mede);
  calmo=!!(G.matchMedia&&G.matchMedia('(prefers-reduced-motion: reduce)').matches);return true;}
function mede(){if(!cv)return;const r=app.getBoundingClientRect(),d=Math.min(2,G.devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);c2.setTransform(d,0,0,d,0,0);}
function pt(el){if(!el||(!app&&!prepara()))return null;const r=el.getBoundingClientRect(),b=app.getBoundingClientRect();if(!r.width&&!r.height)return null;return{x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2,w:r.width,h:r.height};}

// ---------- partículas ----------
// t: 0 brilho · 1 anel · 2 risco · 3 confete · 4 corte
function P(o){if(ps.length>520)ps.shift();o.i=0;ps.push(o);if(!anda){anda=true;ult=performance.now();requestAnimationFrame(passo);}}
let ult=0;
function passo(agora){const dt=Math.min(.05,(agora-ult)/1000);ult=agora;c2.clearRect(0,0,W,H);
  for(let k=ps.length-1;k>=0;k--){const p=ps[k];p.i+=dt;if(p.i<0)continue;const f=p.i/p.d;if(f>=1){ps.splice(k,1);continue;}
    const a=(p.a==null?1:p.a)*(f<.12?f/.12:1-(f-.12)/.88);
    if(p.t===1){const r=p.r0+(p.r1-p.r0)*(1-Math.pow(1-f,3));c2.globalCompositeOperation='lighter';c2.globalAlpha=a;c2.strokeStyle=p.c;c2.lineWidth=(p.w||3)*(1-f*.7);c2.beginPath();c2.arc(p.x,p.y,r,0,6.2832);c2.stroke();continue;}
    if(p.t===4){c2.globalCompositeOperation='lighter';c2.globalAlpha=a;c2.strokeStyle=p.c;c2.lineWidth=(p.w||4)*(1-f);c2.lineCap='round';const k2=Math.min(1,f*4),dx=Math.cos(p.g)*p.l,dy=Math.sin(p.g)*p.l;c2.beginPath();c2.moveTo(p.x-dx,p.y-dy);c2.lineTo(p.x-dx+2*dx*k2,p.y-dy+2*dy*k2);c2.stroke();
      c2.globalAlpha=a*.5;c2.strokeStyle='#fff';c2.lineWidth=1.2;c2.stroke();continue;}
    p.vx*=(1-(p.at||1.6)*dt);p.vy=p.vy*(1-(p.at||1.6)*dt)+(p.gv||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.t===3){c2.globalCompositeOperation='source-over';c2.globalAlpha=Math.min(1,a*1.4);c2.fillStyle=p.c;c2.save();c2.translate(p.x,p.y);c2.rotate(p.g+p.i*p.gr);c2.fillRect(-p.r,-p.r*.45*Math.abs(Math.cos(p.i*p.gr*1.3)),p.r*2,p.r*.9);c2.restore();continue;}
    c2.globalCompositeOperation='lighter';
    if(p.t===2){c2.globalAlpha=a;c2.strokeStyle=p.c;c2.lineWidth=p.r;c2.lineCap='round';c2.beginPath();c2.moveTo(p.x,p.y);c2.lineTo(p.x-p.vx*.05,p.y-p.vy*.05);c2.stroke();continue;}
    const r=p.r*(p.cresce?1+f*p.cresce:1-f*.5);c2.fillStyle=p.c;c2.globalAlpha=a*.22;c2.beginPath();c2.arc(p.x,p.y,r*2.6,0,6.2832);c2.fill();c2.globalAlpha=a;c2.beginPath();c2.arc(p.x,p.y,r,0,6.2832);c2.fill();}
  c2.globalAlpha=1;c2.globalCompositeOperation='source-over';
  if(ps.length)requestAnimationFrame(passo);else{anda=false;c2.clearRect(0,0,W,H);}}
const rd=(a,b)=>a+Math.random()*(b-a);
function estouro(x,y,cor,n,v,o){o=o||{};n=calmo?Math.ceil(n/3):n;v=v||150;for(let i=0;i<n;i++){const g=rd(0,6.2832),s=rd(.25,1)*v;P({t:i%3===0?2:0,x,y,vx:Math.cos(g)*s,vy:Math.sin(g)*s,gv:o.gv||0,r:rd(1.2,3.2)*(o.r||1),c:i%5===0?'#fff':cor,d:rd(.35,.8)*(o.d||1),at:o.at||2.4});}}
function anel(x,y,cor,r0,r1,d,w,atraso){P({t:1,x,y,c:cor,r0,r1,d:d||.5,w:w||3,i0:0});if(atraso)ps[ps.length-1].i=-atraso;}
function sobe(x,y,cor,n,larg){n=calmo?Math.ceil(n/3):n;for(let i=0;i<n;i++)P({t:0,x:x+rd(-1,1)*(larg||20),y:y+rd(-6,6),vx:rd(-12,12),vy:rd(-90,-30),gv:-20,r:rd(1.3,3),c:cor,d:rd(.6,1.1),at:.6});}
function cai(x,y,cor,n,larg){n=calmo?Math.ceil(n/3):n;for(let i=0;i<n;i++){P({t:0,x:x+rd(-1,1)*(larg||20),y:y-rd(10,34),vx:rd(-10,10),vy:rd(10,40),gv:40,r:rd(1.4,3),c:cor,d:rd(.6,1.1),at:.5});ps[ps.length-1].i=-rd(0,.25);}}
function corte(x,y,cor,ang,l){P({t:4,x,y,c:cor,g:ang,l:l||46,d:.38,w:5});}
function redemoinho(x,y,cor,n,r){n=calmo?Math.ceil(n/3):n;for(let i=0;i<n;i++){const g=rd(0,6.2832),rr=rd(.4,1)*(r||40);P({t:2,x:x+Math.cos(g)*rr,y:y+Math.sin(g)*rr,vx:-Math.sin(g)*rr*5-Math.cos(g)*rr*1.6,vy:Math.cos(g)*rr*5-Math.sin(g)*rr*1.6,r:rd(1.4,2.6),c:cor,d:rd(.5,.9),at:1.2});}}
function confete(cores,n){n=calmo?Math.ceil(n/3):n;for(let i=0;i<n;i++){P({t:3,x:W/2+rd(-40,40),y:H*.42,vx:rd(-260,260),vy:rd(-420,-120),gv:520,r:rd(3,6),c:cores[i%cores.length],d:rd(1.2,2.2),at:.9,g:rd(0,6),gr:rd(4,12)});}}

// ---------- elementos que voam, textos e faixas ----------
function texto(p,txt,cor,grande){if(!p)return;const e=document.createElement('div');e.className='fxt'+(grande?' g':'');e.textContent=txt;e.style.cssText='left:'+p.x+'px;top:'+p.y+'px;color:'+cor;app.appendChild(e);depois(1300,()=>e.remove());}
function voa(de,para,html,o){o=o||{};if(!de||!para)return;const e=document.createElement('div');e.className='fxv '+(o.cls||'');e.innerHTML=html;e.style.cssText='left:'+de.x+'px;top:'+de.y+'px';app.appendChild(e);
  const dx=para.x-de.x,dy=para.y-de.y,arco=o.arco==null?-34:o.arco,ms=o.ms||420;
  const an=e.animate([{transform:'translate(-50%,-50%) scale('+(o.s0||1)+') rotate('+(o.g0||0)+'deg)',opacity:o.o0==null?1:o.o0},
    {transform:'translate(calc(-50% + '+dx*.5+'px),calc(-50% + '+(dy*.5+arco)+'px)) scale('+(((o.s0||1)+(o.s1||1))/2*1.12)+') rotate('+((o.g0||0)+(o.g1||0))/2+'deg)',opacity:1,offset:.5},
    {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale('+(o.s1||1)+') rotate('+(o.g1||0)+'deg)',opacity:o.o1==null?1:o.o1}],{duration:ms,delay:o.atraso||0,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'});
  if(o.cor&&!calmo){const t0=performance.now()+(o.atraso||0);const tk=setInterval(()=>{const k=(performance.now()-t0)/ms;if(k<0)return;if(k>=1){clearInterval(tk);return;}const yy=de.y+dy*k+arco*4*k*(1-k);P({t:0,x:de.x+dx*k+rd(-4,4),y:yy+rd(-4,4),vx:rd(-10,10),vy:rd(-10,10),r:rd(1.2,2.4),c:o.cor,d:.4});},34);}
  an.onfinish=()=>{e.remove();if(o.fim)try{o.fim();}catch(er){}};}
function treme(forte){const d=q('#duelo');if(!d||calmo)return;d.classList.remove('fxtreme','fxtreme2');void d.offsetWidth;d.classList.add(forte?'fxtreme2':'fxtreme');}
function clarao(cor){const e=document.createElement('div');e.className='fxclarao';e.style.setProperty('--c',cor);app.appendChild(e);depois(700,()=>e.remove());}
function faixa(tit,sub,cor,ico){qa('.fxfaixa',app).forEach(e=>e.remove());const m=pt(q('#duelo .dmeio'))||{y:H*.45};const e=document.createElement('div');e.className='fxfaixa';e.style.setProperty('--c',cor);e.style.top=m.y+'px';
  e.innerHTML='<i></i><b>'+(ico?U.ico(ico):'')+U.esc(tit)+'</b>'+(sub?'<small>'+U.esc(sub)+'</small>':'');app.appendChild(e);depois(1500,()=>e.remove());}
// mágica usada: a carta cresce no meio da mesa com a cor do tipo e se desfaz
function conjura(c,pele,cor,lado,nome){const m=pt(q('#duelo .dmeio'))||{x:W/2,y:H*.45};const e=document.createElement('div');e.className='fxconj '+(lado?'adv':'eu');e.style.cssText='left:'+m.x+'px;top:'+m.y+'px';e.style.setProperty('--c',cor);
  e.innerHTML='<div class="fxcc">'+U.carta(c,{pele})+'</div><b>'+U.esc(nome)+'</b>';app.appendChild(e);depois(1150,()=>e.remove());
  depois(230,()=>{anel(m.x,m.y,cor,20,130,.6,5);anel(m.x,m.y,'#fff',10,90,.45,2);estouro(m.x,m.y,cor,36,240);});}

// ---------- enfeites refeitos a cada desenho ----------
function enfeita(S){const mao=qa('#dMao .dmc'),n=mao.length,passo=Math.min(3.4,22/Math.max(1,n));
  mao.forEach((e,i)=>{const d=i-(n-1)/2;e.style.setProperty('--r',(d*passo).toFixed(2)+'deg');e.style.setProperty('--y',(d*d*(n>8?.5:.7)).toFixed(1)+'px');});
  // mão dele em leque invertido e retrato do planeta de cada lado
  const adv=qa('.dmaoadv em .carta'),na=adv.length;adv.forEach((e,i)=>{const d=i-(na-1)/2;e.style.setProperty('--r',(-d*Math.min(5,34/Math.max(1,na))).toFixed(2)+'deg');e.style.setProperty('--y',(-d*d*.7).toFixed(1)+'px');});
  if(S&&U.art)[0,1].forEach(l=>{const e=q(l?'#dEle':'#dEu');if(e&&!q('.dava',e))e.insertAdjacentHTML('afterbegin','<img class="dava" data-a="planeta" data-l="'+l+'" src="'+U.art.planeta(S.L[l].pl,96)+'" alt="" onerror="this.style.visibility=\'hidden\'">');});
  // tabuleiro: placa por trás das fileiras, fixa (não é refeita a cada desenho)
  const tela=q('#tDuelo'),cs=qa('#duelo .dcentro');if(!tela||cs.length<2)return;let tab=q('.tab',tela);
  if(!tab){tab=document.createElement('div');tab.className='tab';tab.innerHTML='<div class="tabp"><i class="tabl"></i><u class="tabc a"></u><u class="tabc b"></u><u class="tabc c"></u><u class="tabc d"></u></div>';tela.insertBefore(tab,tela.firstChild);}
  const a=cs[0].getBoundingClientRect(),b=cs[1].getBoundingClientRect(),t=tela.getBoundingClientRect();
  tab.style.top=(a.top-t.top-8)+'px';tab.style.height=(b.bottom-a.top+16)+'px';
  if(S&&G.PKD){tab.style.setProperty('--ca',NAIPE_COR[G.PKD.PL[S.L[1].pl].naipe]);tab.style.setProperty('--cb',NAIPE_COR[G.PKD.PL[S.L[0].pl].naipe]);}
  if(S&&G.PKJ&&G.PKJ.tema){const T=G.PKJ.tema(S);if(tab.dataset.tema!==T.id){tab.dataset.tema=T.id;const p=tab.firstChild;p.className='tabp tp-'+T.p;p.style.setProperty('--t1',T.t1);p.style.setProperty('--t2',T.t2);p.style.setProperty('--t3',T.t3);p.style.setProperty('--tm',T.m);p.style.setProperty('--te',T.e);}}}

// ---------- retrato do estado, para comparar ----------
function tira(S,ui){return{S,t:S.t,fase:ui.fase,nsel:(ui.sel||[]).length,L:S.L.map(L=>({mao:L.mao.map(c=>c.id),deck:L.deck.length,cem:L.cem.length,vida:L.pag+L.aposta,ap:L.aposta,moe:L.moedas||0,esp:L.esporos||0,mod:L.modulos||0,cv:(L.conves||[]).length,ataca:L.ataca,voltas:L.voltas||0,
    centro:L.centro.map(x=>({id:x.c.id,c:x.c})),mesa:L.mesa.map(m=>m?{id:m.c.id,ab:!!m.ab,eq:m.eq||'',fora:!!m.fora,queim:!!m.queim,menos:m.menos||0,dob:!!m.dob}:null)}))};}
const el={
  pilha:(l,k)=>q((l?'.dmaoadv':'#dEu')+' [data-k="'+k+'"]'),
  barra:l=>q((l?'#dEle':'#dEu')+' .dbar'),
  fileira:l=>qa('#duelo .dmesa')[l?0:1],
  centro:l=>qa('#duelo .dcentro')[l?0:1],
  marca:(l,cls)=>q((l?'#dEle':'#dEu')+' .dgc.'+cls)};
const costa='<div class="carta costa"></div>';

function compara(a,b,S){const nova=!a||a.S!==b.S;
  // começo da partida ou turno novo
  if(nova||a.t!==b.t){const at=b.L[0].ataca;depois(nova?350:120,()=>faixa('Turno '+b.t,at?'você ataca':'você defende',at?COR.embate:COR.valete,at?'espada':'escudo'));som('livro',.5);}
  if(!nova&&a.fase!==b.fase&&b.fase==='revelar'){faixa('Embate','',COR.embate,'espada');som('reliquia',.7);const m=pt(q('#duelo .dmeio'));if(m){corte(m.x,m.y,COR.embate,-.6,70);corte(m.x,m.y,COR.embate,.6+Math.PI,70);}}
  if(!nova&&a.nsel!==b.nsel&&(b.fase==='troca'||b.fase==='montar'))som('escolhe',.45,1+b.nsel*.05);
  [0,1].forEach(l=>{const A=nova?{mao:[],deck:b.L[l].deck,cem:0,vida:b.L[l].vida,ap:0,moe:b.L[l].moe,esp:b.L[l].esp,mod:b.L[l].mod,cv:0,centro:[],mesa:[],voltas:0}:a.L[l],B=b.L[l];
    // compra de cartas: voam do Grimório para a mão (azul; verde-água quando é troca)
    const cor=b.fase==='troca'?COR.troca:COR.compra,de=pt(el.pilha(l,'deck'));
    if(l===0){const novas=B.mao.filter(id=>!A.mao.includes(id));
      if(novas.length&&de){if(b.fase==='troca'){const m=pt(q('#dMao'));if(m)redemoinho(m.x,m.y,COR.troca,26,60);}
        novas.forEach((id,k)=>{const c=q('#dMao .carta[data-id="'+id+'"]');if(!c)return;const p=pt(c);if(!p)return;const at=k*70+(nova?500:0);
          c.animate([{transform:'translate('+(de.x-p.x)+'px,'+(de.y-p.y)+'px) rotateY(180deg) scale(.35)',opacity:0},{transform:'translate('+(de.x-p.x)*.4+'px,'+((de.y-p.y)*.4-30)+'px) rotateY(80deg) scale(.8)',opacity:1,offset:.55},{transform:'none',opacity:1}],{duration:440,delay:at,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});
          depois(at,()=>{som('carta',.5,1+k*.04);P({t:1,x:de.x,y:de.y,c:cor,r0:6,r1:26,d:.35,w:2});});depois(at+400,()=>{const p2=pt(c);if(p2)estouro(p2.x,p2.y+p2.h*.3,cor,7,70);});});}
      const sairam=A.mao.filter(id=>!B.mao.includes(id)).length;
      if(!nova&&b.fase==='troca'&&sairam&&!novas.length){const m=pt(q('#dMao'));if(m)redemoinho(m.x,m.y,COR.troca,20,50);}}
    else{const dn=B.mao.length-A.mao.length;if(dn>0&&de){const cs=qa('.dmaoadv em .carta').slice(-dn);cs.forEach((c,k)=>{const p=pt(c);if(!p)return;c.animate([{transform:'translate('+(de.x-p.x)+'px,'+(de.y-p.y)+'px) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:320,delay:k*55+(nova?500:0),easing:'ease-out',fill:'backwards'});});}}
    // Grimório que voltou do cemitério (roxo)
    if(!nova&&B.voltas>A.voltas){const p=pt(el.pilha(l,'deck'));if(p){redemoinho(p.x,p.y,COR.volta,44,60);anel(p.x,p.y,COR.volta,8,70,.7,4);texto(p,'o Grimório voltou',COR.volta);som('livro',.9,.8);}}
    // mágica posta no centro (violeta; Rei em ouro)
    B.centro.forEach(x=>{if(A.centro.some(y=>y.id===x.id)||nova)return;const e=q('[data-ct="'+x.id+'"][data-l="'+l+'"]'),p=pt(e);if(!p)return;const c=x.c.n===13?COR.rei:COR.centro;
      e.animate([{transform:'translateY('+(l?-40:40)+'px) scale(1.9) rotateX(50deg)',opacity:0},{transform:'scale(.92)',opacity:1,offset:.7},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.3,1)'});
      depois(280,()=>{anel(p.x,p.y,c,8,46,.55,3);anel(p.x,p.y,c,4,30,.5,2,.12);estouro(p.x,p.y,c,16,110);som('bloqueia',.6,x.c.n===13?.8:1.15);});});
    // mágica usada: sai do centro e aparece grande no meio, cada tipo com a sua cor
    if(!nova)A.centro.forEach(x=>{if(B.centro.some(y=>y.id===x.id)||B.mao.includes(x.id))return;const n=x.c.n;if(n===13)return;if(a.t!==b.t)return;
      const cor2=n===14?COR.as:n===11?COR.valete:COR.dama,nome=n===14?'Ás':n===11?'Valete':'Dama';conjura(x.c,l?S.peleB:S.peleA,cor2,l,nome);som(n===14?'golpe':n===11?'reliquia':'bonus',.8,n===12?1.2:1);});
    // cartas baixadas no embate (brancas, deslizam da mão)
    const tinha=A.mesa.filter(Boolean).length,temAgora=B.mesa.filter(Boolean).length,fil=el.fileira(l);
    if(!nova&&!tinha&&temAgora&&fil){qa('.dmv',fil).forEach((e,k)=>{e.animate([{transform:'translateY('+(l?-70:90)+'px) scale(.7)',opacity:0},{transform:'translateY(0) scale(1.06)',opacity:1,offset:.75},{transform:'none'}],{duration:360,delay:k*60,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});
        depois(k*60+250,()=>{const p=pt(e);if(p)P({t:1,x:p.x,y:p.y+p.h*.4,c:COR.baixa,r0:6,r1:30,d:.3,w:2});if(k<5)som('carta',.45,.9+k*.05);});});}
    // fim do turno: as cartas da mesa vão para o cemitério (lilás)
    if(!nova&&tinha&&!temAgora&&fil){const para=pt(el.pilha(l,'cem')),ss=qa('.dslot',fil);A.mesa.filter(Boolean).forEach((m,k)=>{const de2=pt(ss[k]||fil);voa(de2,para,costa,{cls:'fxcarta',ms:460,atraso:k*55,s1:.35,g1:l?-200:200,o1:.2,cor:COR.cem,fim:k===0?()=>{if(para){estouro(para.x,para.y,COR.cem,12,70);som('vira',.4,.7);}}:null});});}
    // revelação, equipamento e efeitos nas cartas da mesa
    if(!nova&&fil)B.mesa.forEach((m,k)=>{const an=A.mesa[k];if(!m||!an||an.id!==m.id&&!(m.ab&&!an.ab))return;const e=fil.children[k],p=pt(e);if(!p)return;
      if(m.ab&&!an.ab){e.animate([{transform:'perspective(400px) rotateY(180deg) scale(1.25)',filter:'brightness(3)'},{transform:'perspective(400px) rotateY(60deg) scale(1.25)',filter:'brightness(2)',offset:.5},{transform:'none',filter:'none'}],{duration:380,easing:'cubic-bezier(.3,.7,.3,1)'});
        depois(200,()=>{anel(p.x,p.y,COR.vira,10,44,.4,2);estouro(p.x,p.y,l?'#ffb0b4':'#bfe2ff',12,120);som('vira',.7);});}
      if(m.eq&&!an.eq){anel(p.x,p.y,COR.valete,40,8,.45,3);depois(260,()=>{estouro(p.x,p.y,COR.valete,22,160);corte(p.x,p.y,COR.valete,-1.2,30);som('bloqueia',.8,1.3);});}
      if(m.queim&&!an.queim){sobe(p.x,p.y+p.h*.3,COR.fogo,34,p.w*.4);sobe(p.x,p.y+p.h*.3,'#ffd27a',12,p.w*.3);clarao(COR.fogo);som('golpe',.8,.8);texto(p,'½',COR.fogo);}
      if(m.menos>an.menos){cai(p.x,p.y,COR.esporo,30,p.w*.5);texto(p,'−'+(m.menos-an.menos),COR.esporo);som('apanha',.6,1.3);}
      if(m.fora&&!an.fora){corte(p.x,p.y,COR.bote,.7,44);corte(p.x-8,p.y,COR.bote,.7,40);corte(p.x+8,p.y,COR.bote,.7,40);estouro(p.x,p.y,COR.bote,18,150);som('rasga',.9);if(l===0)treme();}
      if(m.dob&&!an.dob){anel(p.x,p.y,COR.rei,8,40,.5,3);texto(p,'×2',COR.rei);}
      if(an.eq&&!m.eq){estouro(p.x,p.y,'#fff',16,120);anel(p.x,p.y,'#fff',6,50,.5,2);}});
    // vida: dano (vermelho, treme) e cura (verde, sobe)
    const dv=B.vida-A.vida,pb=pt(el.barra(l));
    if(dv&&pb){const px={x:pb.x+rd(-30,30),y:pb.y};
      if(dv<0){estouro(pb.x,pb.y,COR.dano,26+Math.min(30,-dv*3),200);corte(pb.x,pb.y,COR.dano,-.4,60);texto(px,String(dv).replace('-','−'),COR.dano,true);som(dv<=-4?'golpe':'apanha',.9);if(l===0){treme(dv<=-4);clarao(COR.dano);}}
      else{sobe(pb.x,pb.y+6,COR.cura,22+Math.min(24,dv*3),pb.w*.35);texto(px,'+'+dv,COR.cura,true);som('bonus',.7,1.25);}
      const e=el.barra(l);e.classList.add(dv<0?'fxd':'fxc2');}
    // aposta: fichas douradas voam da vida para a mesa
    const da=B.ap-A.ap;
    if(da>0&&pb){const para=pt(q((l?'#dEle':'#dEu')+' .dchip.ap'))||pt(q('#duelo .dmeio'));for(let k=0;k<Math.min(6,da+1);k++)voa({x:pb.x+rd(-20,20),y:pb.y},para,'<i class="fxficha"></i>',{ms:380,atraso:k*60,arco:l?26:-26,cor:COR.aposta,fim:k===0?()=>{if(para){estouro(para.x,para.y,COR.aposta,12,90);som('ficha',.7);}}:null});
      if(!nova&&a.fase==='revelar')texto({x:pb.x,y:pb.y+(l?20:-20)},'aposta +'+da,COR.aposta);}
    // marcadores de planeta
    const marca=(cls,d,cor3,so)=>{if(!d)return;const e=el.marca(l,cls),p=pt(e);if(!p)return;e.classList.add('fxgira');if(d>0){estouro(p.x,p.y,cor3,14,90);sobe(p.x,p.y,cor3,8,10);}else anel(p.x,p.y,cor3,22,4,.4,2);texto({x:p.x,y:p.y-(l?-18:18)},(d>0?'+':'−')+Math.abs(d),cor3);som(so,.6,d>0?1.2:.9);};
    if(!nova){marca('moe',B.moe-A.moe,COR.moeda,'moeda');marca('esp',B.esp-A.esp,COR.esporo,'ficha');marca('mod',B.mod-A.mod,COR.modulo,'bloqueia');marca('cv',B.cv-A.cv,COR.conves,'rasga');}
    // cemitério que cresceu sem ser fim de turno (descartes, mágicas usadas)
    if(!nova&&B.cem>A.cem&&!(tinha&&!temAgora)){const p=pt(el.pilha(l,'cem'));if(p){sobe(p.x,p.y,COR.cem,8,8);const e=el.pilha(l,'cem');e.classList.add('fxpulsa');}}
  });}

const FX={
  COR,estouro,anel,sobe,cai,confete,clarao,faixa,texto,pt,treme,
  novo(){ant=null;},
  desenhou(S,ui){try{if(!S||!prepara())return;enfeita(S);const b=tira(S,ui);const a=ant;ant=b;compara(a,b,S);}catch(e){if(G.console)console.warn('fx',e);}},
  // avisos curtos da mesa ("Ás", "Dama", "mercado", "fúria +2")
  pop(e,txt,cls){try{if(!prepara())return;const p=pt(e);if(!p)return;
    if(txt==='Ás'){estouro(p.x,p.y,COR.as,22,170);anel(p.x,p.y,COR.as,6,50,.45,3);}
    else if(txt==='Dama'){anel(p.x,p.y,COR.dama,6,60,.6,3);anel(p.x,p.y,COR.dama,6,40,.5,2,.15);sobe(p.x,p.y,COR.dama,14,24);}
    else if(txt==='Valete'){estouro(p.x,p.y,COR.valete,18,150);corte(p.x,p.y,COR.valete,-1,28);}
    else if(txt==='mercado'){estouro(p.x,p.y,COR.moeda,20,130,{gv:200});som('moeda',.7);}
    else if(/^fúria/.test(txt)){sobe(p.x,p.y,COR.dano,26,40);som('golpe',.5,.7);}
    else if(/^Grimório/.test(txt)){anel(p.x,p.y,COR.volta,6,50,.6,3);}}catch(er){}},
  ev(tipo,res){try{if(!prepara())return;if(tipo!=='turno')return;const pn=q('#dOver .painel');
    if(res.venc===0){if(pn)pn.classList.add('vit');confete([COR.vit,'#fff3c4','#e8b84a','#6fd6ff'],70);anel(W/2,H*.42,COR.vit,20,220,.8,5);som('total',.9);}
    else if(res.venc===1){if(pn)pn.classList.add('der');clarao(COR.der);treme(true);estouro(W/2,H*.42,COR.der,40,260);som('golpe',.9,.7);}
    else{if(pn)pn.classList.add('emp');anel(W/2,H*.42,'#cfd8dc',20,160,.7,3);}}catch(er){}}
};
G.PKFX=FX;
})(window);
