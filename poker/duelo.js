// Poker do Grimório · DUELO (rascunho do modo novo, página separada: não mexe no jogo publicado)
// d4: não há mais escolha de postura. A cada turno um lado ataca (aposta 2) e o outro defende (aposta 1), revezando,
// como os blinds. Quem perde o embate perde a aposta inteira. Na aposta dá para pagar, correr ou pagar e aumentar +2.
// A Dama (feitiço) é usada antes do embate; o Rei (encantamento) aparece em cada carta; a troca de 1 carta é grátis,
// 2 ou mais custam 1 de vida por carta; o Grimório (baralho) e o cemitério (descartes) ficam à vista.
(function(G){
'use strict';
const NO=typeof module!=='undefined'&&module.exports;
const D=NO?require('./dados.js'):G.PKD,P=NO?require('./motor.js'):G.PK;

// ---------- números do rascunho (provisórios: a calibragem vem depois, com simulação) ----------
const VERSAO='d4c-grimorio-e-ordem',ANTERIOR={nome:'d3-aposta-tira-vida',link:'duelo-d3.html'};
const K={pag:20,mao:8,max:5,centro:6,trocaMax:5,trocaGratis:1,larga:{ataca:2,defende:1},fuga:2,aumentos:[1,2,3],reaumento:2,bonusK:2,bonusQ:15,bonusA:8,chute:7};
// efeitos provisórios das figuras quando vão ao centro (os definitivos seguem o planeta)
const EF={
  14:{letra:'A',tipo:'Instantânea',ico:'raio',quando:'Use na rodada de mágica (2ª e 4ª carta). Vale uma vez.',txt:'A sua jogada vale +'+K.bonusA+' pontos neste embate.'},
  11:{letra:'J',tipo:'Equipamento',ico:'artefato',quando:'Use na rodada de mágica (2ª e 4ª carta). Vale uma vez.',txt:'Uma carta numérica sua já aberta passa a valer em dobro.'},
  12:{letra:'Q',tipo:'Feitiço',ico:'estrela',quando:'Use antes do embate começar, depois de baixar as cartas. Vale uma vez.',txt:'A sua jogada vale +'+K.bonusQ+' pontos neste embate.'},
  13:{letra:'K',tipo:'Encantamento',ico:'livro',quando:'Vale a partir do próximo turno e fica até o fim.',txt:'Cada carta sua no embate vale +'+K.bonusK+' pontos.'}};
const fig=c=>c.n>10,val=c=>c.n<=10?c.n:0;

// ---------- regras (sem tela) ----------
function novoLado(nome,pl,rnd){return{nome,pl,pag:K.pag,deck:P.embaralha(P.baralho(1),rnd),cem:[],mao:[],centro:[],mesa:[],extra:0,largou:false,aposta:0};}
// compra do Grimório; quando ele acaba, o cemitério é embaralhado e vira o Grimório
function compra(L,rnd,ate){ate=ate==null?K.mao:ate;while(L.mao.length<ate){if(!L.deck.length){if(!L.cem.length)break;L.deck=P.embaralha(L.cem,rnd);L.cem=[];}L.mao.push(L.deck.pop());}}
// quanto cada carta do embate ganha dos Reis (só os que já estavam no centro antes deste turno)
function porCarta(L,turno){return L.centro.filter(x=>x.c.n===13&&x.t<turno).length*K.bonusK;}
// o que entra além das cartas: Reis (por carta baixada) e o que foi usado neste embate (Dama +15, Ás +8)
function bonusCentro(L,turno,n){return n?porCarta(L,turno)*n+(L.extra||0):0;}
// pontos de um conjunto de cartas da mesa ({c,eq}): jogada + cartas numéricas que pontuam (figura vale 0) + bônus
function pontos(L,turno,ms){ms=ms||L.mesa;const cs=ms.map(m=>m.c);
  if(!cs.length)return{j:-1,nome:'Sem cartas',base:0,cartas:0,bonus:0,semi:0,soma:0,pts:[]};
  const r=P.avalia(cs),J=D.JOGADAS[r.j];let pts=r.pts.slice(),num=0;
  // Carta Solta: pontua a carta numérica mais alta (a figura vale 0 e não tira o lugar dela)
  if(r.j===0){let m=-1;ms.forEach((x,i)=>{if(val(x.c)>(m<0?0:val(ms[m].c)))m=i;});if(m>=0)pts=[m];}
  pts.forEach(i=>{num+=val(ms[i].c)*(ms[i].eq?2:1);});
  const bonus=bonusCentro(L,turno,cs.length);
  return{j:r.j,nome:J.nome,base:J.f,cartas:num,bonus,semi:J.f+num,soma:J.f+num+bonus,pts};}
// cartas da mesa que podem receber equipamento: numéricas, já abertas, sem equipamento e que pontuam na jogada
function equipaveis(L,turno){const p=pontos(L,turno);return L.mesa.filter((m,i)=>m.ab&&val(m.c)&&!m.eq&&p.pts.includes(i));}
// melhor conjunto de até 5 cartas da mão (para a IA)
function melhor(L,turno,mao){mao=mao||L.mao;let best=null;const n=mao.length,ix=[];
  const rec=st=>{if(ix.length){const cs=ix.map(i=>mao[i]),p=pontos(L,turno,cs.map(c=>({c}))),key=p.soma*100+p.j;if(!best||key>best.key)best={key,cs,p};}if(ix.length===K.max)return;for(let i=st;i<n;i++){ix.push(i);rec(i+1);ix.pop();}};
  rec(0);return best||{key:0,cs:[],p:pontos(L,turno,[])};}
// aposta: sai da vida e fica na mesa até o fim do turno (pode apostar tudo o que tem)
function aposta(L,v){v=Math.max(0,Math.min(v,L.pag));L.pag-=v;L.aposta+=v;return v;}
// troca: não custa vida. As trocadas vão para o cemitério.
const custoTroca=n=>0;
function troca(L,cs,rnd){const custo=custoTroca(cs.length);if(!cs.length||(custo&&custo>=L.pag))return -1;const antes=L.mao.length;L.mao=L.mao.filter(c=>!cs.includes(c));L.cem.push(...cs);L.pag-=custo;compra(L,rnd,antes);return custo;}
// usa uma mágica do centro (ela vai para o cemitério): Valete dobra uma carta aberta; Dama +15; Ás +8
function usaMagia(S,l,a){const L=S.L[l];L.centro=L.centro.filter(y=>y!==a.x);L.cem.push(a.x.c);if(a.alvo)a.alvo.eq=true;else if(a.x.c.n===12)L.extra+=K.bonusQ;else if(a.x.c.n===14)L.extra+=K.bonusA;}
// fim do turno. Os pontos só dizem quem venceu; o que tira vida é a aposta:
// quem vence recebe a aposta de volta; quem perde, perde a sua inteira; quem corre perde o que apostou e mais K.fuga; empate devolve tudo.
function resolve(S,manter){const a=S.L[0],b=S.L[1],res={largou:-1,venc:-1,perde:0,fuga:0,p:[null,null],tot:[0,0],aposta:[a.aposta,b.aposta]};
  if(a.largou||b.largou){const f=a.largou?0:1,g=1-f,F=S.L[f];res.largou=f;res.venc=g;res.fuga=Math.min(K.fuga,F.pag);res.perde=F.aposta+res.fuga;S.L[g].pag+=S.L[g].aposta;F.pag-=res.fuga;}
  else{res.p=[pontos(a,S.t),pontos(b,S.t)];res.tot=[res.p[0].soma,res.p[1].soma];
    if(res.tot[0]===res.tot[1]){a.pag+=a.aposta;b.pag+=b.aposta;}
    else{const g=res.tot[0]>res.tot[1]?0:1,f=1-g;res.venc=g;res.perde=S.L[f].aposta;S.L[g].pag+=S.L[g].aposta;}}
  res.fim=a.pag<=0?1:b.pag<=0?0:-1;if(!manter)limpa(S);return res;}
// limpa a mesa: as cartas do embate vão para o cemitério
function limpa(S){S.L.forEach(L=>{L.cem.push(...L.mesa.map(m=>m.c));L.mesa=[];L.aposta=0;L.extra=0;L.largou=false;});}

// ---------- IA simples, por regras (só usa o que está à vista: as cartas dela e as cartas abertas do outro) ----------
const IA={
  // figura vai ao centro quando não faz falta na melhor jogada da mão
  centro(L,t){const pos=[];for(const n of [13,12,11,14]){for(const c of L.mao.filter(x=>x.n===n)){if(L.centro.length+pos.length>=K.centro)break;
        const resto=L.mao.filter(x=>!pos.includes(x)),com=melhor(L,t,resto).p.soma,sem=melhor(L,t,resto.filter(x=>x!==c)).p.soma;if(sem>=com-6)pos.push(c);}}return pos;},
  troca(L,t){const b=melhor(L,t),fica=new Set(b.cs.filter((c,i)=>b.p.pts.includes(i)).map(c=>c.id));
    const cand=L.mao.filter(c=>!fica.has(c.id)&&!fig(c)).sort((x,y)=>x.n-y.n);return cand.slice(0,4);},
  // cartas do embate e a ordem em que abrem: às vezes esconde o jogo (fracas primeiro), às vezes mostra força, às vezes embaralha
  monta(L,t,rnd){const b=melhor(L,t),r=rnd(),peso=c=>val(c)+(b.p.pts.includes(b.cs.indexOf(c))?20:0);let cs=b.cs.slice();
    if(r<.45)cs.sort((x,y)=>peso(x)-peso(y));else if(r<.7)cs.sort((x,y)=>peso(y)-peso(x));else cs=P.embaralha(cs,rnd);
    return{cs,forca:b.p.soma};},
  // feitiço antes do embate: usa uma Dama na maior parte das vezes
  feitico(S,l,rnd){const q=S.L[l].centro.find(y=>y.c.n===12);return q&&S.L[l].mesa.length&&rnd()<.65?[{x:q}]:[];},
  // quanto o lado l acha que está na frente: os pontos dele contra o que dá para ver do outro (+ um chute por carta fechada)
  vant(S,l){const eu=S.L[l],o=S.L[1-l],ab=o.mesa.filter(m=>m.ab),fech=o.mesa.length-ab.length;
    return pontos(eu,S.t).soma-((ab.length?pontos(o,S.t,ab).semi:0)+fech*K.chute+bonusCentro(o,S.t,o.mesa.length));},
  fechadas(S,l){return S.L[1-l].mesa.filter(m=>!m.ab).length;},
  // primeiro a falar na aposta: aumenta quando está na frente; com cartas ainda fechadas, às vezes blefa
  abre(S,l,rnd,max){const v=IA.vant(S,l),r=rnd(),fech=IA.fechadas(S,l);let x=0;
    if(!fech)x=v>0?2:0;
    else if(v>=22&&r<.7)x=3;else if(v>=12&&r<.6)x=2;else if(v>=4&&r<.4)x=1;else if(r<.07)x=1+(rnd()<.4?1:0);
    const op=K.aumentos.filter(a=>a<=Math.min(x,max));return op.length?op[op.length-1]:0;},
  // respondendo a um aumento: 'paga', 'corre' ou 'aumenta' (paga e sobe +2)
  paga(S,l,x,rnd){const L=S.L[l],v=IA.vant(S,l),fech=IA.fechadas(S,l),barato=L.aposta+x<=L.aposta+K.fuga,r=rnd();
    if(!fech)return v>0?'aumenta':v===0||barato?'paga':'corre';
    if(v>=14&&r<.45)return 'aumenta';if(barato||v>=-4)return 'paga';return r<.2?'paga':'corre';},
  // rodada de mágica: Valete na melhor carta numérica aberta; Ás quando os +8 viram o embate
  magia(S,l){const L=S.L[l],ac=[];
    for(const x of L.centro.filter(y=>y.c.n===11)){const alvo=equipaveis(L,S.t).filter(m=>!ac.some(a=>a.alvo===m)).sort((p,q)=>val(q.c)-val(p.c))[0];if(alvo&&val(alvo.c)>=6)ac.push({x,alvo});}
    const as=L.centro.find(y=>y.c.n===14);if(as){const v=IA.vant(S,l);if(v<=0&&v>-K.bonusA-(S.rod>=4?0:4))ac.push({x:as});}
    return ac;}
};

if(NO){module.exports={VERSAO,K,EF,novoLado,compra,porCarta,bonusCentro,pontos,equipaveis,melhor,aposta,custoTroca,troca,usaMagia,resolve,limpa,IA};return;}

// ================= TELA =================
const U=G.PKU,q=U.q,esc=U.esc,dorme=ms=>new Promise(r=>setTimeout(r,ms));
let S=null,ui=null,pend=null,vivo=0;
const espera=()=>new Promise(r=>{pend=r;}),resp=v=>{const r=pend;pend=null;if(r)r(v);};
const rapido=()=>/[?&]rapido=1/.test(location.search);
const pausa=ms=>dorme(rapido()?Math.min(60,ms/8):ms);
const RODS=['','carta 1 · aposta','carta 2 · mágica','carta 3 · aposta','carta 4 · mágica','carta 5 · aposta','encantamentos'];
const SUB={largada:'aposta de largada',centro:'mágicas no centro',troca:'troca',montar:'cartas e ordem',feitico:'feitiços',fim:'resultado',acabou:'fim da partida'};

function cartaCentro(x,lado,t){const e=EF[x.c.n],n=x.c.n,dorme_=n===13&&x.t>=t,
    usa=lado===0&&!ui.equipa&&((ui.magia&&(n===14||(n===11&&equipaveis(S.L[0],t).length>0)))||(ui.feitico&&n===12)),enc=n===13&&x.t<t&&S.L[lado].mesa.length>0;
  return '<div class="dct'+(dorme_?' esp':'')+(usa?' usa':'')+(enc?' enc':'')+'" data-ct="'+x.c.id+'" data-l="'+lado+'">'+U.carta(x.c,{pele:lado?S.peleB:S.peleA})+'<b>'+U.ico(e.ico)+'</b></div>';}
function linhaCentro(l){const L=S.L[l];let h=L.centro.map(x=>cartaCentro(x,l,S.t)).join('');for(let i=L.centro.length;i<K.centro;i++)h+='<i class="dslot"></i>';return h;}
// cada carta do embate mostra o que ganha dos Reis (+2 por Rei)
function linhaMesa(l){const L=S.L[l],k=porCarta(L,S.t),selo=k?'<u class="dk">+'+k+'</u>':'';let h=L.mesa.map((m,i)=>{if(!m.ab)return l===0?'<div class="dmv meu">'+U.carta(m.c,{pele:S.peleA,cls:'apaga'})+selo+'</div>':'<div class="dmv">'+U.costa()+'</div>';
    return '<div class="dmv ab'+(l===0&&ui.equipa&&equipaveis(L,S.t).includes(m)?' pode':'')+'" data-ma="'+i+'" data-l="'+l+'">'+U.carta(m.c,{pele:l?S.peleB:S.peleA})+(m.eq?'<u class="deq">×2</u>':'')+selo+'</div>';}).join('');
  for(let i=L.mesa.length;i<K.max;i++)h+='<i class="dslot"></i>';return h;}
function papel(l){if(!S.L[l].aposta&&ui.fase!=='fim')return '';const at=S.vez===l;return '<span class="dchip '+(at?'atk':'grd')+'">'+U.ico(at?'espada':'escudo')+(at?'Ataca':'Defende')+'</span>';}
// Grimório (cartas para comprar) e cemitério (descartes)
const pilhas=(L,meu)=>'<span class="dgc" title="Grimório"'+(meu?' data-a="grim"':'')+'>'+U.ico('baralho')+L.deck.length+'</span><span class="dgc cem" title="Cemitério"'+(meu?' data-a="grim"':'')+'>'+U.ico('lixo')+L.cem.length+'</span>';
// a mão pode ser arrumada por número ou por naipe (só muda a ordem na tela)
let ordemMao='num';const NAIPES=['C','O','E','P'];
function maoOrdenada(m){const k=c=>ordemMao==='num'?c.n*10+NAIPES.indexOf(c.s):NAIPES.indexOf(c.s)*100+c.n;return m.slice().sort((x,y)=>k(x)-k(y));}
// o meu Grimório aberto por naipe: o que ainda está nele, o que está em jogo e o que foi para o cemitério
function verGrimorio(){const L=S.L[0],ids=v=>new Set(v.filter(Boolean).map(c=>c.id)),dk=ids(L.deck),ce=ids(L.cem);
  U.folha('<h3 style="font-size:17px;color:var(--gold2)">Seu Grimório</h3><p class="cnota"><b class="gl a"></b>no Grimório ('+L.deck.length+') <b class="gl j"></b>em jogo <b class="gl c"></b>cemitério ('+L.cem.length+')</p>'+
    NAIPES.map(s=>'<div class="gnp">'+[14,13,12,11,10,9,8,7,6,5,4,3,2].map(n=>{const id=s+n;return '<div class="gc '+(dk.has(id)?'a':ce.has(id)?'c':'j')+'">'+U.carta({id,s,n},{pele:S.peleA})+'</div>';}).join('')+'</div>').join(''));}
function desenha(){if(!S)return;const a=S.L[0],b=S.L[1],t=S.t,sel=ui.sel||[];
  const minhas=ui.fase==='montar'?sel.map(id=>a.mao.find(c=>c.id===id)).filter(Boolean).map(c=>({c})):a.mesa,meuP=minhas.length?pontos(a,t,minhas):null;
  const abB=b.mesa.filter(m=>m.ab),eleP=abB.length?pontos(b,t,abB):null;
  const noEmbate=['montar','feitico','revelar','fim','acabou'].includes(ui.fase);
  // placar: para cada lado, a jogada (combo) separada da força das cartas e do bônus, e o total
  const conta=(p,cls,id,extra)=>'<div class="dsm '+cls+'">'+(p?'<span>'+esc(p.nome)+'</span><u class="cb">'+p.base+'</u><i>+</i><u class="ct">'+p.cartas+'</u>'+(p.bonus?'<i>+</i><u class="bn">'+p.bonus+'</u>':'')+'<i>=</i>':'<span>'+(extra?'+'+extra:'')+'</span>')+'<b id="'+id+'">'+(p?p.soma:cls==='m'?'?':0)+'</b></div>';
  const meio=!noEmbate?'':'<div class="dpl" data-a="combos">'+conta(eleP,'m','pEle',b.extra)+conta(meuP,'f','pEu',0)+'</div>';
  const barra=(L,cls)=>'<div class="dbar '+cls+'"><i style="width:'+Math.max(0,Math.min(100,L.pag/K.pag*100))+'%"></i><b>'+U.ico('livro')+L.pag+'</b></div>'+(L.aposta?'<span class="dchip ap">'+U.ico('aposta')+L.aposta+'</span>':'');
  const mao=maoOrdenada(a.mao).map(c=>{const i=sel.indexOf(c.id);return '<div class="dmc'+(i>=0?' sel':'')+'">'+U.carta(c,{pele:S.peleA,cls:ui.fase==='centro'&&fig(c)&&a.centro.length<K.centro?'figc':''})+(i>=0&&ui.fase==='montar'?'<u class="dord">'+(i+1)+'</u>':'')+'</div>';}).join('');
  const bts=(ui.bts||[]).map((x,i)=>'<button class="bt'+(x.pri?' pri':'')+'" data-b="'+i+'"'+(x.off?' disabled':'')+'>'+(x.ico?U.ico(x.ico):'')+'<span>'+x.txt+'</span></button>').join('');
  q('#duelo').innerHTML=
   '<div class="dtop"><button class="bt ico" data-a="sair">'+U.ico('voltar')+'</button><h2>Duelo · turno '+t+'<small>'+(ui.fase==='revelar'?RODS[S.rod||0]:SUB[ui.fase]||'')+'</small></h2><button class="bt ico" data-a="combos">'+U.ico('cartas')+'</button><button class="bt ico" data-a="info">'+U.ico('info')+'</button></div>'+
   '<div class="dlado" id="dEle"><span class="dnome">'+esc(b.nome)+'</span>'+barra(b,'adv')+papel(1)+'</div>'+
   '<div class="dmaoadv">'+pilhas(b).replace('</span><span','</span><em>'+b.mao.map(()=>U.costa()).join('')+'</em><span')+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(1)+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(1)+'</div>'+
   '<div class="dmeio">'+meio+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(0)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(0)+'</div>'+
   '<div class="dlado" id="dEu"><span class="dnome">Você</span>'+barra(a,'eu')+pilhas(a,true)+papel(0)+'</div>'+
   '<div class="dmao" id="dMao">'+mao+'</div>'+
   '<div class="dprompt">'+(ui.txt||'')+'<button class="dord2" data-a="ordem">'+U.ico('ordenar')+(ordemMao==='num'?'nº':'naipe')+'</button></div><div class="dbts">'+bts+'</div>';}
function diz(txt,bts,extra){ui=Object.assign({fase:ui.fase,sel:[]},extra||{},{txt,bts:bts||[]});desenha();}
function pop(sel,txt,cls){const el=q(sel),app=q('#app');if(!el)return;const r=el.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+(cls||'d');e.textContent=txt;e.style.left=(r.left-b.left+r.width/2)+'px';e.style.top=(r.top-b.top)+'px';app.appendChild(e);setTimeout(()=>e.remove(),1100);}
function infoCarta(c,opcoes){const e=EF[c.n];const bts=(opcoes||[]).map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="img" style="width:74px">'+U.carta(c,{pele:S.peleA})+'</div><div class="tx"><h3>'+e.letra+' · '+e.tipo+'</h3><p>'+esc(e.txt)+'</p><p class="adv">'+esc(e.quando)+' No embate, a figura ajuda a formar a jogada, mas vale 0 ponto.</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;U.fechaFolha();opcoes[+b.dataset.o].fn();};}
// lista das jogadas (combos), para consultar a qualquer hora
function combos(){U.folha('<h3 style="font-size:17px;color:var(--gold2)">Jogadas</h3><p class="cnota">pontos da jogada + cartas numéricas que pontuam. Figura (A, J, Q, K) ajuda a formar, mas vale 0.</p><div class="cmbs">'+
  D.JOGADAS.slice(0,9).map((j,i)=>({j,i})).reverse().map(o=>'<div class="cmb"><b>'+esc(o.j.nome)+'</b><span>'+esc(o.j.ex)+'</span><i>'+o.j.f+'</i></div>').join('')+'</div>');}
// retrato da tela: tudo o que está à vista, em dados (vai junto com a observação e permite remontar a tela)
function retrato(){const id=c=>c.id,o=q('#dOver');return{v:VERSAO,t:S.t,vez:S.vez,rod:S.rod||0,fase:ui.fase||'',txt:ui.txt||'',bts:(ui.bts||[]).map(b=>b.txt),sel:ui.sel||[],magia:!!ui.magia,feitico:!!ui.feitico,
  L:S.L.map(L=>({nome:L.nome,pag:L.pag,aposta:L.aposta,extra:L.extra||0,largou:!!L.largou,deck:L.deck.length,cem:L.cem.length,mao:L.mao.map(id),centro:L.centro.map(x=>({id:x.c.id,t:x.t})),mesa:L.mesa.map(m=>({id:m.c.id,ab:!!m.ab,eq:!!m.eq}))})),
  painel:o?o.innerText.replace(/\s+/g,' ').slice(0,400):'',tela:[innerWidth,innerHeight],ua:navigator.userAgent.slice(0,140)};}
// remonta uma tela a partir de um retrato (para ler uma observação recebida)
function remonta(e){vivo++;pend=null;const carta=id=>({id,s:id[0],n:+id.slice(1)});
  S={t:e.t,vez:e.vez,rod:e.rod||0,rnd:P.rng(1),peleA:U.pele('terrania'),peleB:U.pele('mercantia',true),L:e.L.map(L=>({nome:L.nome,pl:'',pag:L.pag,aposta:L.aposta,extra:L.extra||0,largou:L.largou,deck:Array(L.deck||0).fill(0),cem:Array(L.cem||0).fill(0),mao:L.mao.map(carta),centro:L.centro.map(x=>({c:carta(x.id),t:x.t})),mesa:L.mesa.map(m=>({c:carta(m.id),ab:m.ab,eq:m.eq}))}))};
  ui={fase:e.fase,txt:e.txt,bts:(e.bts||[]).map(t=>({txt:t})),sel:e.sel||[],magia:e.magia,feitico:e.feitico};desenha();}
const nota={txt:'',imgs:[],estado:null};try{nota.txt=localStorage.getItem('pkg_duelo_nota')||'';}catch(e){}
const FASES={largada:'largada',centro:'centro',troca:'troca',montar:'escolha das cartas',feitico:'feitiços',revelar:'revelação',fim:'resultado',acabou:'fim da partida'};
function encolhe(arq){return new Promise(r=>{const im=new Image(),u=URL.createObjectURL(arq);im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.6));};im.onerror=()=>{URL.revokeObjectURL(u);r('');};im.src=u;});}
function textoRegras(){return '<div class="leg" style="margin-top:8px">'+
  '<div>'+U.ico('cartas')+'<span>Os dois jogam igual: '+K.pag+' de vida, 8 cartas na mão (completa todo turno) e até 5 cartas no embate.</span></div>'+
  '<div>'+U.ico('espada')+'<span>A cada turno um ataca e o outro defende, revezando. Quem ataca aposta '+K.larga.ataca+' e abre as cartas primeiro; quem defende aposta '+K.larga.defende+'.</span></div>'+
  '<div>'+U.ico('aposta')+'<span>Os pontos só decidem quem vence. Quem perde, perde a aposta inteira; quem vence recebe a sua de volta. Na aposta dá para pagar, correr ou pagar e aumentar +'+K.reaumento+'.</span></div>'+
  '<div>'+U.ico('correr')+'<span>Correr custa o que você já apostou e mais '+K.fuga+'.</span></div>'+
  '<div>'+U.ico('trocar')+'<span>Troca: uma por turno, até '+K.trocaMax+' cartas, sem custo.</span></div>'+
  '<div>'+U.ico('estrela')+'<span>Mágicas no centro (até '+K.centro+'): a Dama é usada antes do embate (+'+K.bonusQ+'); Ás (+'+K.bonusA+') e Valete (dobra uma carta) nas cartas 2 e 4; o Rei fica e dá +'+K.bonusK+' em cada carta a partir do turno seguinte.</span></div>'+
  '<div>'+U.ico('baralho')+'<span>O Grimório é o seu baralho; o cemitério guarda os descartes. Toque neles para ver as cartas por naipe. Quando o Grimório acaba, o cemitério é embaralhado e volta.</span></div>'+
  '<div>'+U.ico('info')+'<span>Efeitos e números são provisórios.</span></div></div>';}
const linhaVersao=()=>'<p class="nver"><b>'+VERSAO+'</b><a href="'+ANTERIOR.link+'">anterior: '+ANTERIOR.nome+'</a></p>';
// folha de abertura: as regras deste rascunho
function abertura(){const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Duelo · rascunho</h3>'+linhaVersao()+textoRegras()+'<div class="fbts"><button class="bt pri" data-n="jogar">'+U.ico('jogar')+'Jogar</button></div>');
  cx.onclick=e=>{if(e.target.closest('[data-n="jogar"]'))U.fechaFolha();};}
function regras(){nota.estado=retrato();
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Observações</h3>'+linhaVersao()+
    '<textarea class="ntxt" id="nTxt" placeholder="O que mudar? Escreva aqui."></textarea>'+
    '<div class="nanx"><span class="dchip">'+U.ico('olho')+'tela anexada · turno '+nota.estado.t+' · '+(FASES[nota.estado.fase]||'início')+'</span><label class="bt nup">'+U.ico('mais')+'<span>Imagem</span><input type="file" accept="image/*" multiple hidden></label></div>'+
    '<div class="nimgs" id="nImgs"></div>'+
    '<div class="fbts"><button class="bt" data-n="copiar">'+U.ico('cartas')+'Copiar</button><button class="bt pri" data-n="enviar">'+U.ico('jogar')+'Enviar</button></div>'+
    '<button class="nreg" data-n="regras">'+U.ico('info')+'<span>Como funciona este rascunho</span></button><div id="nReg" hidden>'+textoRegras()+'</div>');
  const ta=q('#nTxt',cx);ta.value=nota.txt;ta.oninput=()=>{nota.txt=ta.value;try{localStorage.setItem('pkg_duelo_nota',nota.txt);}catch(e){}};
  const fotos=()=>{q('#nImgs',cx).innerHTML=nota.imgs.map((u,k)=>'<button class="nim" data-x="'+k+'"><img src="'+u+'" alt="">'+U.ico('x')+'</button>').join('');};fotos();
  q('input[type=file]',cx).onchange=async e=>{for(const f of [...e.target.files]){if(nota.imgs.length>=3){U.toast('No máximo 3 imagens por observação.');break;}const u=await encolhe(f);if(u&&u.length<290000)nota.imgs.push(u);else U.toast('Não consegui usar essa imagem.');}e.target.value='';fotos();};
  cx.onclick=async e=>{const x=e.target.closest('[data-x]');if(x){nota.imgs.splice(+x.dataset.x,1);fotos();return;}const b=e.target.closest('[data-n]');if(!b)return;const a=b.dataset.n;
    if(a==='regras'){const r=q('#nReg',cx);r.hidden=!r.hidden;return;}
    const txt=nota.txt.trim();if(!txt){U.toast('Escreva a observação primeiro.');return;}
    if(a==='copiar'){const tudo=txt+'\n\n[rascunho '+VERSAO+' · tela] '+JSON.stringify(nota.estado);try{await navigator.clipboard.writeText(tudo);U.toast('Copiado. Cole no chat.'+(nota.imgs.length?' As imagens não vão junto.':''),3200);}catch(er){U.toast('Não consegui copiar neste aparelho.');}return;}
    if(a==='enviar'){b.disabled=true;let erro='';try{const sb=G.PKN&&G.PKN.cli&&G.PKN.cli();if(!sb)erro='sem conexão';else{const r=await sb.from('gm_poker_notas').insert({versao:VERSAO,texto:txt.slice(0,5000),estado:nota.estado,imagens:nota.imgs});if(r.error)erro=r.error.message||'erro';}}catch(er){erro=String(er&&er.message||er);}
      b.disabled=false;if(erro){U.toast('Não consegui enviar. Toque em Copiar e cole no chat.',3600);return;}
      nota.txt='';nota.imgs=[];try{localStorage.removeItem('pkg_duelo_nota');}catch(er){}U.fechaFolha();U.toast('Enviado. Avise no chat que eu leio.',3200);}};}

// ---------- o turno, fase a fase ----------
async function turno(){const eu=S.L[0],ele=S.L[1],t=S.t,meu=vivo;const fora=()=>meu!==vivo;
  compra(eu,S.rnd);compra(ele,S.rnd);S.rod=0;ui={fase:'largada',sel:[]};
  // 1. largada: quem ataca aposta 2, quem defende aposta 1 (reveza a cada turno, como os blinds)
  const at=S.vez;aposta(S.L[at],K.larga.ataca);aposta(S.L[1-at],K.larga.defende);
  diz(at===0?'Você ataca: aposta '+K.larga.ataca:'Você defende: aposta '+K.larga.defende);await pausa(1400);if(fora())return;
  // 2. centro: as mágicas (figuras) ficam abertas, até 6 de cada lado
  ui.fase='centro';
  for(;;){if(!(eu.mao.some(fig)&&eu.centro.length<K.centro))break;
    diz('Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  const pos=IA.centro(ele,t);pos.forEach(c=>{ele.mao=ele.mao.filter(x=>x!==c);ele.centro.push({c,t});});
  if(pos.length){diz('Ele pôs '+pos.length+(pos.length>1?' mágicas':' mágica')+' no centro');await pausa(950);if(fora())return;}
  // 3. troca: uma por turno, até 5 cartas, sem custo
  ui.fase='troca';ui.sel=[];
  for(;;){const n=ui.sel?ui.sel.length:0,c=custoTroca(n);diz('Troca: escolha até '+K.trocaMax+' cartas',[{txt:n?'Trocar '+n+(c?' · −'+c+' de vida':''):'Não trocar',pri:true,ico:'trocar'}],{sel:ui.sel||[]});const r=await espera();if(fora())return;
    if(r==='b0'){if(n)troca(eu,eu.mao.filter(x=>ui.sel.includes(x.id)),S.rnd);break;}}
  const tr=IA.troca(ele,t);if(tr.length&&troca(ele,tr,S.rnd)>0){diz('Ele trocou '+tr.length+' cartas');await pausa(900);if(fora())return;}
  // 4. cartas do embate e a ordem em que vão abrir; os dois baixam ao mesmo tempo
  const ia=IA.monta(ele,t,S.rnd);ui.fase='montar';ui.sel=[];
  for(;;){const n=ui.sel.length;diz('Escolha até 5 cartas, na ordem em que vão abrir',[{txt:n?'Baixar '+n+(n>1?' cartas':' carta'):'Baixar',pri:true,ico:'jogar',off:!n}],{sel:ui.sel});const r=await espera();if(fora())return;
    if(r==='b0'&&n){const cs=ui.sel.map(id=>eu.mao.find(c=>c.id===id)).filter(Boolean);eu.mao=eu.mao.filter(c=>!cs.includes(c));eu.mesa=cs.map(c=>({c,ab:false}));break;}}
  ele.mao=ele.mao.filter(c=>!ia.cs.includes(c));ele.mesa=ia.cs.map(c=>({c,ab:false}));
  // 5. feitiços: a Dama é usada agora, antes do embate começar
  ui.fase='feitico';
  for(;;){if(!eu.centro.some(x=>x.c.n===12))break;diz('Feitiço: toque em uma Dama do centro para usar agora',[{txt:'Seguir',pri:true,ico:'jogar'}],{feitico:true});const r=await espera();if(fora())return;if(r==='b0')break;if(r==='q'){diz('',[],{feitico:true});pop('#pEu','+'+K.bonusQ,'f');await pausa(500);if(fora())return;}}
  for(const a of IA.feitico(S,1,S.rnd)){usaMagia(S,1,a);diz('Ele usa a Dama: +'+K.bonusQ+' pontos');pop('#pEle','+'+K.bonusQ,'m');await pausa(1300);if(fora())return;}
  // 6. revelação: uma carta de cada por rodada, primeiro a de quem ataca
  ui.fase='revelar';let acabou=false;
  for(let k=0;k<K.max&&!acabou;k++){if(!eu.mesa[k]&&!ele.mesa[k])break;S.rod=k+1;
    for(const l of [at,1-at]){const m=S.L[l].mesa[k];if(!m)continue;diz(l?'Ele abre a carta '+(k+1):'Você abre a carta '+(k+1));await pausa(520);if(fora())return;m.ab=true;desenha();await pausa(480);if(fora())return;}
    if(k%2===0)acabou=await janela(at);else await magia(at);if(fora())return;}
  const largou=eu.largou||ele.largou;
  if(!largou){S.rod=6;S.L.forEach(L=>L.mesa.forEach(m=>{m.ab=true;}));if(porCarta(eu,t)||porCarta(ele,t)){diz('Encantamentos: cada carta com o bônus do Rei');await pausa(1300);if(fora())return;}}
  ui={fase:'fim',sel:[]};desenha();await pausa(650);if(fora())return;
  const res=resolve(S,true);S.ultimo={res};await mostraFim(res);if(fora())return;limpa(S);
  if(res.fim>=0){fimPartida(res.fim===0);return;}
  S.t++;S.vez=1-S.vez;turno();}
// rodada de aposta: quem ataca fala primeiro; se passar, o outro pode aumentar. Quem recebe um aumento pode pagar, correr ou pagar e aumentar +2.
// Devolve true se alguém correu.
async function janela(v){const eu=S.L[0],ele=S.L[1],meu=vivo;
  const botao=async()=>{for(;;){const r=await espera();if(meu!==vivo)return -1;if(/^b\d$/.test(r))return +r.slice(1);}};
  const abre=async l=>{const max=Math.min(eu.pag,ele.pag);if(max<1)return 0;
    if(l===1){diz('Ele pensa...');await pausa(600);if(meu!==vivo)return -1;return IA.abre(S,1,S.rnd,max);}
    const op=K.aumentos.filter(x=>x<=max);diz('Aposta: aumentar ou passar?',[{txt:'Passar'}].concat(op.map(x=>({txt:'+'+x,ico:'aposta',pri:x===op[0]}))));const i=await botao();return i<0?-1:i?op[i-1]:0;};
  let quem=v,x=await abre(v);if(x<0)return true;if(!x){quem=1-v;x=await abre(quem);if(x<0)return true;if(!x)return false;}
  aposta(S.L[quem],x);let iaSubiu=false;
  for(;;){const r=1-quem,R=S.L[r],pode=Math.min(R.pag-x,S.L[quem].pag)>=K.reaumento;let d;
    if(r===1){diz('Você aumentou '+x+'...');await pausa(800);if(meu!==vivo)return true;d=IA.paga(S,1,x,S.rnd);if(d==='aumenta'&&(!pode||iaSubiu))d='paga';if(d==='aumenta')iaSubiu=true;}
    else{const bs=[{txt:'Correr · −'+(eu.aposta+Math.min(K.fuga,eu.pag)),ico:'correr'},{txt:'Pagar '+x,pri:true,ico:'aposta'}];if(pode)bs.push({txt:'Pagar e +'+K.reaumento,ico:'aposta'});
      diz('Ele aumentou '+x,bs);const i=await botao();if(i<0)return true;d=['corre','paga','aumenta'][i];}
    if(d==='corre'){R.largou=true;if(r===1){diz('Ele correu');await pausa(900);}return true;}
    aposta(R,x);if(d==='paga'){if(r===1){diz('Ele pagou');await pausa(700);}return false;}
    x=aposta(R,K.reaumento);quem=r;if(r===1){diz('Ele pagou e aumentou '+x);await pausa(800);if(meu!==vivo)return true;}}}
// rodada de mágica: quem ataca usa primeiro. Vale Ás (+8) e Valete (dobra uma carta numérica aberta).
async function magia(v){const eu=S.L[0],meu=vivo;
  for(const l of [v,1-v]){
    if(l===1){for(const a of IA.magia(S,1)){usaMagia(S,1,a);diz(a.alvo?'Ele usa o Valete: o '+U.rotulo(a.alvo.c.n)+' vale em dobro':'Ele usa o Ás: +'+K.bonusA+' pontos');pop('#pEle',a.alvo?'×2':'+'+K.bonusA,'m');await pausa(1300);if(meu!==vivo)return;}continue;}
    let aviso='';for(;;){const tem=eu.centro.some(x=>x.c.n===14||(x.c.n===11&&equipaveis(eu,S.t).length>0));if(!tem&&!ui.equipa)break;
      if(ui.equipa)diz('Toque na carta que recebe o equipamento',[{txt:'Cancelar'}],{magia:true,equipa:ui.equipa});
      else diz('Mágica: toque em um Ás ou Valete do centro',[{txt:'Seguir',pri:true,ico:'jogar'}],{magia:true});
      if(aviso){pop('#pEu',aviso,'f');aviso='';}
      const r=await espera();if(meu!==vivo)return;
      if(r==='as')aviso='+'+K.bonusA;else if(r==='eqok')aviso='×2';
      else if(r==='b0'){if(ui.equipa){ui.equipa=null;continue;}break;}}
    if(aviso){diz('');pop('#pEu',aviso,'f');await pausa(700);if(meu!==vivo)return;}}}
function mostraFim(res){let h='<div class="painel"><h3>'+(res.venc===0?'Você venceu o turno':res.venc===1?'Ele venceu o turno':'Empate')+'</h3><div class="linhas">';
  if(res.largou>=0)h+='<div class="ln"><span>'+(res.largou===0?'Você correu':'Ele correu')+'</span><b>'+(res.largou===0?'você':'ele')+' −'+res.perde+'</b></div><div class="ln det"><span>aposta '+res.aposta[res.largou]+' + '+res.fuga+' por correr</span></div>';
  else{h+='<div class="ln"><span>Você · '+esc(res.p[0].nome)+'</span><b>'+res.tot[0]+'</b></div><div class="ln"><span>Ele · '+esc(res.p[1].nome)+'</span><b>'+res.tot[1]+'</b></div>';
    if(res.venc>=0)h+='<div class="ln"><span>Quem perde, perde a aposta</span><b>'+(res.venc===0?'ele':'você')+' −'+res.perde+'</b></div><div class="ln det"><span>apostas: você '+res.aposta[0]+' · ele '+res.aposta[1]+'. Quem vence recebe a sua de volta.</span></div>';
    else h+='<div class="ln det"><span>cada um recebe a aposta de volta</span></div>';}
  h+='</div><div class="bts"><button class="bt pri" data-b="0">Seguir</button></div></div>';
  ui.txt='';ui.bts=[];desenha();const o=document.createElement('div');o.id='dOver';o.innerHTML=h;q('#duelo').appendChild(o);return espera();}
function fimPartida(ganhei){ui={fase:'acabou',sel:[],txt:'',bts:[]};desenha();const o=document.createElement('div');o.id='dOver';
  o.innerHTML='<div class="painel"><h3'+(ganhei?'':' class="d"')+'>'+(ganhei?'Vitória':'Derrota')+'</h3><p>'+(ganhei?'A vida dele acabou':'A sua vida acabou')+' no turno '+S.t+'.</p><div class="bts"><button class="bt pri" data-a="novo">Jogar de novo</button></div></div>';q('#duelo').appendChild(o);}

function nova(){vivo++;const rnd=P.rng((Date.now()^(Math.random()*1e9))>>>0);
  S={t:1,vez:0,rod:0,rnd,L:[novoLado('Você','terrania',rnd),novoLado('Guarda da Balança','mercantia',rnd)],peleA:U.pele('terrania'),peleB:U.pele('mercantia',true)};ui={fase:'',sel:[]};pend=null;
  G._duelo={get S(){return S;},K,get ui(){return ui;},retrato,remonta,VERSAO};turno();}
function toque(e){const t=e.target;if(!S)return;const a=t.closest('[data-a]');
  if(a){const k=a.dataset.a;if(k==='info')regras();else if(k==='combos')combos();else if(k==='grim')verGrimorio();else if(k==='ordem'){ordemMao=ordemMao==='num'?'naipe':'num';desenha();}else if(k==='novo')nova();else if(k==='sair')location.href='./';return;}
  const b=t.closest('[data-b]');if(b){resp('b'+b.dataset.b);return;}
  const eu=S.L[0],ct=t.closest('[data-ct]');
  if(ct){const l=+ct.dataset.l,x=S.L[l].centro.find(y=>y.c.id===ct.dataset.ct);if(!x)return;const op=[],n=x.c.n;
    if(l===0&&ui.magia&&!ui.equipa&&pend){if(n===14)op.push({txt:'Usar agora: +'+K.bonusA+' pontos',pri:true,fn:()=>{usaMagia(S,0,{x});resp('as');}});
      if(n===11&&equipaveis(eu,S.t).length)op.push({txt:'Equipar uma carta',pri:true,fn:()=>{ui.equipa=x;resp('eq');}});}
    if(l===0&&ui.feitico&&pend&&n===12)op.push({txt:'Usar agora: +'+K.bonusQ+' pontos',pri:true,fn:()=>{usaMagia(S,0,{x});resp('q');}});
    if(l===0&&ui.fase==='centro'&&x.t===S.t)op.push({txt:'Voltar para a mão',fn:()=>{eu.centro=eu.centro.filter(y=>y!==x);eu.mao.push(x.c);resp('ct');}});
    infoCarta(x.c,op);return;}
  const ma=t.closest('[data-ma]');if(ma&&ui.equipa&&+ma.dataset.l===0){const m=eu.mesa[+ma.dataset.ma];if(m&&equipaveis(eu,S.t).includes(m)){usaMagia(S,0,{x:ui.equipa,alvo:m});ui.equipa=null;resp('eqok');}return;}
  const w=t.closest('#dMao .dmc'),c=w&&q('.carta',w);if(!c)return;const id=c.dataset.id,carta=eu.mao.find(x=>x.id===id);if(!carta)return;
  if(ui.fase==='centro'){if(fig(carta)&&eu.centro.length<K.centro)infoCarta(carta,[{txt:'Colocar no centro',pri:true,fn:()=>{eu.mao=eu.mao.filter(x=>x!==carta);eu.centro.push({c:carta,t:S.t});resp('ct');}}]);return;}
  if(ui.fase==='troca'||ui.fase==='montar'){const tr=ui.fase==='troca',lim=tr?K.trocaMax:K.max,i=ui.sel.indexOf(id);if(i>=0)ui.sel.splice(i,1);else if(ui.sel.length<lim&&(!tr||!custoTroca(ui.sel.length+1)||custoTroca(ui.sel.length+1)<eu.pag))ui.sel.push(id);resp('sel');}}
function inicia(){const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:'ui/mesa.webp'});t.addEventListener('click',toque);nova();if(!rapido())abertura();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})(typeof window!=='undefined'?window:globalThis);
