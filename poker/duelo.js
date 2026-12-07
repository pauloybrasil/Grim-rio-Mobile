// Poker do Grimório · DUELO (rascunho do modo novo, página separada: não mexe no jogo publicado)
// d3: 20 de vida; a postura do turno já é a aposta de largada (atacar 2, defender 1); os pontos só decidem
// quem vence o embate e é a aposta que tira vida; correr custa mais 2; até 6 mágicas no centro.
// As cartas são baixadas juntas, com a ordem escolhida, e abrem uma a uma (primeiro a de quem ataca):
// carta 1 aposta, carta 2 mágica (Ás e Valete), carta 3 aposta, carta 4 mágica, carta 5 aposta, depois os encantamentos.
(function(G){
'use strict';
const NO=typeof module!=='undefined'&&module.exports;
const D=NO?require('./dados.js'):G.PKD,P=NO?require('./motor.js'):G.PK;

// ---------- números do rascunho (provisórios: a calibragem vem depois, com simulação) ----------
const VERSAO='d3-aposta-tira-vida',ANTERIOR={nome:'d2-duelo-rascunho',link:'duelo-d2.html'};
const K={pag:20,mao:8,max:5,centro:6,trocaMax:5,larga:{atacar:2,guardar:1},fuga:2,aumentos:[1,2,3],bonusK:2,bonusQ:15,chute:7};
// efeitos provisórios das figuras quando vão ao centro (os definitivos seguem o planeta)
const EF={
  14:{letra:'A',tipo:'Instantânea',ico:'raio',quando:'Use na rodada de mágica (2ª e 4ª carta), já neste turno.',txt:'Vira a sua postura: Atacar vira Defender, e o contrário.'},
  11:{letra:'J',tipo:'Equipamento',ico:'artefato',quando:'Use na rodada de mágica (2ª e 4ª carta), já neste turno.',txt:'Uma carta numérica sua já aberta passa a valer em dobro.'},
  12:{letra:'Q',tipo:'Feitiço',ico:'estrela',quando:'Entra na conta no fim do embate, a partir do próximo turno, uma vez.',txt:'A sua jogada vale +'+K.bonusQ+' pontos.'},
  13:{letra:'K',tipo:'Encantamento',ico:'livro',quando:'Entra na conta no fim do embate, a partir do próximo turno, e fica até o fim.',txt:'Cada carta sua no embate vale +'+K.bonusK+' pontos.'}};
const fig=c=>c.n>10,val=c=>c.n<=10?c.n:0;
const iguais=S=>S.L[0].postura===S.L[1].postura;
// quanto perde quem perde o embate: a aposta inteira com posturas iguais; metade (para cima) com posturas diferentes
const perda=(ap,igual)=>igual?ap:Math.ceil(ap/2);

// ---------- regras (sem tela) ----------
function novoLado(nome,pl,rnd){return{nome,pl,pag:K.pag,deck:P.embaralha(P.baralho(1),rnd),mao:[],centro:[],mesa:[],postura:'atacar',posOk:false,largou:false,aposta:0};}
function compra(L,rnd,ate){ate=ate==null?K.mao:ate;while(L.mao.length<ate){if(!L.deck.length){const fora=new Set(L.mao.concat(L.centro.map(x=>x.c),L.mesa.map(x=>x.c)).map(c=>c.id));L.deck=P.embaralha(P.baralho(1).filter(c=>!fora.has(c.id)),rnd);if(!L.deck.length)break;}L.mao.push(L.deck.pop());}}
// o que o centro soma no fim do embate: K (+2 por carta baixada) e Q (+15), só os que já estavam lá antes deste turno
function bonusCentro(L,turno,n){const ks=L.centro.filter(x=>x.c.n===13&&x.t<turno).length,qs=L.centro.filter(x=>x.c.n===12&&x.t<turno).length;return n?ks*K.bonusK*n+qs*K.bonusQ:0;}
// pontos de um conjunto de cartas da mesa ({c,eq}): jogada + cartas numéricas que pontuam (figura vale 0) + centro
// semi = sem o centro (o centro entra só nos encantamentos finais); soma = com o centro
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
// usa uma mágica do centro: o Ás vira a postura; o Valete dobra uma carta numérica aberta. A carta usada sai do centro.
function usaMagia(S,l,a){const L=S.L[l];L.centro=L.centro.filter(y=>y!==a.x);if(a.vira)L.postura=L.postura==='atacar'?'guardar':'atacar';else if(a.alvo)a.alvo.eq=true;}
// fim do turno. Os pontos só dizem quem venceu; o que tira vida é a aposta:
// quem vence recebe a aposta de volta; quem perde, perde a sua (inteira com posturas iguais, metade com posturas diferentes);
// quem corre perde o que apostou e mais K.fuga; empate devolve tudo.
function resolve(S,manter){const a=S.L[0],b=S.L[1],res={largou:-1,venc:-1,perde:0,fuga:0,inteiro:iguais(S),p:[null,null],tot:[0,0],aposta:[a.aposta,b.aposta]};
  if(a.largou||b.largou){const f=a.largou?0:1,g=1-f,F=S.L[f];res.largou=f;res.venc=g;res.fuga=Math.min(K.fuga,F.pag);res.perde=F.aposta+res.fuga;S.L[g].pag+=S.L[g].aposta;F.pag-=res.fuga;}
  else{res.p=[pontos(a,S.t),pontos(b,S.t)];res.tot=[res.p[0].soma,res.p[1].soma];
    if(res.tot[0]===res.tot[1]){a.pag+=a.aposta;b.pag+=b.aposta;}
    else{const g=res.tot[0]>res.tot[1]?0:1,f=1-g,F=S.L[f];res.venc=g;res.perde=perda(F.aposta,res.inteiro);S.L[g].pag+=S.L[g].aposta;F.pag+=F.aposta-res.perde;}}
  res.fim=a.pag<=0?1:b.pag<=0?0:-1;if(!manter)limpa(S,res.largou>=0);return res;}
// limpa a mesa; feitiços (Q) que valeram neste embate saem do centro
function limpa(S,semEmbate){S.L.forEach(L=>{if(!semEmbate)L.centro=L.centro.filter(x=>!(x.c.n===12&&x.t<S.t));L.mesa=[];L.aposta=0;L.largou=false;L.posOk=false;});}

// ---------- IA simples, por regras (só usa o que está à vista: as cartas dela e as cartas abertas do outro) ----------
const IA={
  // figura vai ao centro quando não faz falta na melhor jogada da mão
  centro(L,t){const pos=[];for(const n of [13,12,11,14]){for(const c of L.mao.filter(x=>x.n===n)){if(L.centro.length+pos.length>=K.centro)break;
        const resto=L.mao.filter(x=>!pos.includes(x)),com=melhor(L,t,resto).p.soma,sem=melhor(L,t,resto.filter(x=>x!==c)).p.soma;if(sem>=com-6)pos.push(c);}}return pos;},
  troca(L,t){const b=melhor(L,t),fica=new Set(b.cs.filter((c,i)=>b.p.pts.includes(i)).map(c=>c.id));
    return L.mao.filter(c=>!fica.has(c.id)&&!fig(c)).sort((x,y)=>x.n-y.n).slice(0,4);},
  // postura: ataca com mão forte, defende com mão fraca, e às vezes faz o contrário
  postura(L,t,rnd){const b=melhor(L,t),forte=b.p.soma>=42||b.p.j>=3;let p=forte?'atacar':'guardar';if(rnd()<.18)p=p==='atacar'?'guardar':'atacar';return p;},
  // cartas do embate e a ordem em que abrem: às vezes esconde o jogo (fracas primeiro), às vezes mostra força, às vezes embaralha
  monta(L,t,rnd){const b=melhor(L,t),r=rnd(),peso=c=>val(c)+(b.p.pts.includes(b.cs.indexOf(c))?20:0);let cs=b.cs.slice();
    if(r<.45)cs.sort((x,y)=>peso(x)-peso(y));else if(r<.7)cs.sort((x,y)=>peso(y)-peso(x));else cs=P.embaralha(cs,rnd);
    return{cs,forca:b.p.soma};},
  // quanto o lado l acha que está na frente: os pontos dele contra o que dá para ver do outro (+ um chute por carta fechada)
  vant(S,l){const eu=S.L[l],o=S.L[1-l],ab=o.mesa.filter(m=>m.ab),fech=o.mesa.length-ab.length;
    return pontos(eu,S.t).soma-((ab.length?pontos(o,S.t,ab).semi:0)+fech*K.chute+bonusCentro(o,S.t,o.mesa.length));},
  fechadas(S,l){return S.L[1-l].mesa.filter(m=>!m.ab).length;},
  // primeiro a falar na aposta: aumenta quando está na frente; com cartas ainda fechadas, às vezes blefa
  abre(S,l,rnd,max){const v=IA.vant(S,l),r=rnd(),fech=IA.fechadas(S,l);let x=0;
    if(!fech)x=v>0?(iguais(S)?2:3):0;
    else if(v>=22&&r<.7)x=3;else if(v>=12&&r<.6)x=2;else if(v>=4&&r<.4)x=1;else if(r<.07)x=1+(rnd()<.4?1:0);
    const op=K.aumentos.filter(a=>a<=Math.min(x,max));return op.length?op[op.length-1]:0;},
  // respondendo a um aumento: paga se correr sai mais caro que perder pagando, ou se acha que está no jogo
  paga(S,l,x,rnd){const L=S.L[l],v=IA.vant(S,l),sePagar=perda(L.aposta+x,iguais(S)),seCorrer=L.aposta+K.fuga;
    if(sePagar<=seCorrer)return true;if(!IA.fechadas(S,l))return v>=0;if(v>=-4)return true;return rnd()<.2;},
  // rodada de mágica: Valete na melhor carta numérica aberta; Ás quando virar a postura ajuda
  magia(S,l){const L=S.L[l],ac=[];
    for(const x of L.centro.filter(y=>y.c.n===11)){const alvo=equipaveis(L,S.t).filter(m=>!ac.some(a=>a.alvo===m)).sort((p,q)=>val(q.c)-val(p.c))[0];if(alvo&&val(alvo.c)>=6)ac.push({x,alvo});}
    const as=L.centro.find(y=>y.c.n===14);
    if(as){const v=IA.vant(S,l),ig=iguais(S),folga=S.rod>=4?6:14;if((ig&&v<=-folga)||(!ig&&v>=folga))ac.push({x:as,vira:true});}
    return ac;}
};

if(NO){module.exports={VERSAO,K,EF,novoLado,compra,bonusCentro,pontos,equipaveis,melhor,aposta,usaMagia,perda,iguais,resolve,limpa,IA};return;}

// ================= TELA =================
const U=G.PKU,q=U.q,esc=U.esc,dorme=ms=>new Promise(r=>setTimeout(r,ms));
let S=null,ui=null,pend=null,vivo=0;
const espera=()=>new Promise(r=>{pend=r;}),resp=v=>{const r=pend;pend=null;if(r)r(v);};
const rapido=()=>/[?&]rapido=1/.test(location.search);
const pausa=ms=>dorme(rapido()?Math.min(60,ms/8):ms);
const nomeP=p=>p==='atacar'?'Atacar':'Defender';
const RODS=['','carta 1 · aposta','carta 2 · mágica','carta 3 · aposta','carta 4 · mágica','carta 5 · aposta','encantamentos finais'];
const SUB={postura:'postura',centro:'mágicas no centro',troca:'troca',montar:'cartas e ordem',fim:'resultado',acabou:'fim da partida'};

function cartaCentro(x,lado,t){const e=EF[x.c.n],kq=x.c.n===13||x.c.n===12,dorme_=kq&&x.t>=t,
    usa=lado===0&&ui.magia&&!ui.equipa&&(x.c.n===14||(x.c.n===11&&equipaveis(S.L[0],t).length>0)),enc=ui.enc&&kq&&x.t<t&&S.L[lado].mesa.length>0;
  return '<div class="dct'+(dorme_?' esp':'')+(usa?' usa':'')+(enc?' enc':'')+'" data-ct="'+x.c.id+'" data-l="'+lado+'">'+U.carta(x.c,{pele:lado?S.peleB:S.peleA})+'<b>'+U.ico(e.ico)+'</b></div>';}
function linhaCentro(l){const L=S.L[l];let h=L.centro.map(x=>cartaCentro(x,l,S.t)).join('');for(let i=L.centro.length;i<K.centro;i++)h+='<i class="dslot"></i>';return h;}
function linhaMesa(l){const L=S.L[l];let h=L.mesa.map((m,i)=>{if(!m.ab)return l===0?'<div class="dmv meu">'+U.carta(m.c,{pele:S.peleA,cls:'apaga'})+'</div>':'<div class="dmv">'+U.costa()+'</div>';
    return '<div class="dmv ab'+(l===0&&ui.equipa&&equipaveis(L,S.t).includes(m)?' pode':'')+'" data-ma="'+i+'" data-l="'+l+'">'+U.carta(m.c,{pele:l?S.peleB:S.peleA})+(m.eq?'<u class="deq">×2</u>':'')+'</div>';}).join('');
  for(let i=L.mesa.length;i<K.max;i++)h+='<i class="dslot"></i>';return h;}
function postura(l){const L=S.L[l];if(!L.posOk)return '';
  return '<span class="dchip '+(L.postura==='atacar'?'atk':'grd')+'">'+U.ico(L.postura==='atacar'?'espada':'escudo')+nomeP(L.postura)+'</span>';}
function desenha(){if(!S)return;const a=S.L[0],b=S.L[1],t=S.t,sel=ui.sel||[],enc=!!ui.enc;
  // placar do embate: o que dá para ver dele × o meu (o centro só entra nos encantamentos finais)
  const minhas=ui.fase==='montar'?sel.map(id=>a.mao.find(c=>c.id===id)).filter(Boolean).map(c=>({c})):a.mesa,meuP=minhas.length?pontos(a,t,minhas):null;
  const abB=b.mesa.filter(m=>m.ab),eleP=abB.length?pontos(b,t,abB):null,bonB=bonusCentro(b,t,b.mesa.length),bonA=meuP?meuP.bonus:0;
  const noEmbate=ui.fase==='montar'||ui.fase==='revelar'||ui.fase==='fim'||ui.fase==='acabou';
  const meio=!noEmbate?'':'<div class="dpl">'+(bonB&&!enc?'<u class="m">+'+bonB+'</u>':'')+'<b class="m" id="pEle">'+(eleP?eleP.semi+(enc?bonB:0):'?')+'</b><i>×</i><b class="f" id="pEu">'+(meuP?(enc?meuP.soma:meuP.semi):0)+'</b>'+(bonA&&!enc?'<u class="f">+'+bonA+'</u>':'')+(meuP?'<span>'+esc(meuP.nome)+'</span>':'')+'</div>';
  const barra=(L,cls)=>'<div class="dbar '+cls+'"><i style="width:'+Math.max(0,Math.min(100,L.pag/K.pag*100))+'%"></i><b>'+U.ico('livro')+L.pag+'</b></div>'+(L.aposta?'<span class="dchip ap">'+U.ico('aposta')+L.aposta+'</span>':'');
  // a minha mão; na escolha do embate, cada carta escolhida mostra a ordem em que vai abrir
  const mao=a.mao.map(c=>{const i=sel.indexOf(c.id);return '<div class="dmc'+(i>=0?' sel':'')+'">'+U.carta(c,{pele:S.peleA,cls:ui.fase==='centro'&&fig(c)&&a.centro.length<K.centro?'figc':''})+(i>=0&&ui.fase==='montar'?'<u class="dord">'+(i+1)+'</u>':'')+'</div>';}).join('');
  const bts=(ui.bts||[]).map((x,i)=>'<button class="bt'+(x.pri?' pri':'')+'" data-b="'+i+'"'+(x.off?' disabled':'')+'>'+(x.ico?U.ico(x.ico):'')+'<span>'+x.txt+'</span></button>').join('');
  q('#duelo').innerHTML=
   '<div class="dtop"><button class="bt ico" data-a="sair">'+U.ico('voltar')+'</button><h2>Duelo · turno '+t+'<small>'+(ui.fase==='revelar'?RODS[S.rod||0]:SUB[ui.fase]||'')+'</small></h2><button class="bt ico" data-a="info">'+U.ico('info')+'</button></div>'+
   '<div class="dlado" id="dEle"><span class="dnome">'+esc(b.nome)+'</span>'+barra(b,'adv')+postura(1)+'</div>'+
   '<div class="dmaoadv">'+b.mao.map(()=>U.costa()).join('')+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(1)+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(1)+'</div>'+
   '<div class="dmeio">'+meio+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(0)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(0)+'</div>'+
   '<div class="dlado" id="dEu"><span class="dnome">Você</span>'+barra(a,'eu')+postura(0)+'</div>'+
   '<div class="dmao" id="dMao">'+mao+'</div>'+
   '<div class="dprompt">'+(ui.txt||'')+'</div><div class="dbts">'+bts+'</div>';}
function diz(txt,bts,extra){ui=Object.assign({fase:ui.fase,sel:[]},extra||{},{txt,bts:bts||[]});desenha();}
function pop(sel,txt,cls){const el=q(sel),app=q('#app');if(!el)return;const r=el.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+(cls||'d');e.textContent=txt;e.style.left=(r.left-b.left+r.width/2)+'px';e.style.top=(r.top-b.top)+'px';app.appendChild(e);setTimeout(()=>e.remove(),1100);}

function infoCarta(c,opcoes){const e=EF[c.n];const bts=(opcoes||[]).map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="img" style="width:74px">'+U.carta(c,{pele:S.peleA})+'</div><div class="tx"><h3>'+e.letra+' · '+e.tipo+'</h3><p>'+esc(e.txt)+'</p><p class="adv">'+esc(e.quando)+' No embate, a figura ajuda a formar a jogada, mas vale 0 ponto.</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;U.fechaFolha();opcoes[+b.dataset.o].fn();};}
// retrato da tela: tudo o que está à vista, em dados (vai junto com a observação e permite remontar a tela)
function retrato(){const id=c=>c.id,o=q('#dOver');return{v:VERSAO,t:S.t,vez:S.vez,rod:S.rod||0,pri:S.pri,fase:ui.fase||'',txt:ui.txt||'',bts:(ui.bts||[]).map(b=>b.txt),sel:ui.sel||[],enc:!!ui.enc,magia:!!ui.magia,
  L:S.L.map(L=>({nome:L.nome,pag:L.pag,aposta:L.aposta,postura:L.postura,posOk:!!L.posOk,largou:!!L.largou,mao:L.mao.map(id),centro:L.centro.map(x=>({id:x.c.id,t:x.t})),mesa:L.mesa.map(m=>({id:m.c.id,ab:!!m.ab,eq:!!m.eq}))})),
  painel:o?o.innerText.replace(/\s+/g,' ').slice(0,400):'',tela:[innerWidth,innerHeight],ua:navigator.userAgent.slice(0,140)};}
// remonta uma tela a partir de um retrato (para ler uma observação recebida)
function remonta(e){vivo++;pend=null;const carta=id=>({id,s:id[0],n:+id.slice(1)});
  S={t:e.t,vez:e.vez,rod:e.rod||0,pri:e.pri==null?-1:e.pri,rnd:P.rng(1),peleA:U.pele('terrania'),peleB:U.pele('mercantia',true),L:e.L.map(L=>({nome:L.nome,pl:'',pag:L.pag,aposta:L.aposta,postura:L.postura,posOk:L.posOk,largou:L.largou,deck:[],mao:L.mao.map(carta),centro:L.centro.map(x=>({c:carta(x.id),t:x.t})),mesa:L.mesa.map(m=>({c:carta(m.id),ab:m.ab,eq:m.eq}))}))};
  ui={fase:e.fase,txt:e.txt,bts:(e.bts||[]).map(t=>({txt:t})),sel:e.sel||[],enc:e.enc,magia:e.magia};desenha();}
const nota={txt:'',imgs:[],estado:null};try{nota.txt=localStorage.getItem('pkg_duelo_nota')||'';}catch(e){}
const FASES={postura:'postura',centro:'centro',troca:'troca',montar:'escolha das cartas',revelar:'revelação',fim:'resultado',acabou:'fim da partida'};
function encolhe(arq){return new Promise(r=>{const im=new Image(),u=URL.createObjectURL(arq);im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.6));};im.onerror=()=>{URL.revokeObjectURL(u);r('');};im.src=u;});}
function textoRegras(){return '<div class="leg" style="margin-top:8px">'+
  '<div>'+U.ico('cartas')+'<span>Os dois jogam igual: '+K.pag+' de vida, 8 cartas na mão, uma troca por turno e até 5 cartas no embate.</span></div>'+
  '<div>'+U.ico('espada')+'<span>O turno começa pela postura, e ela já é a aposta: atacar aposta '+K.larga.atacar+', defender aposta '+K.larga.guardar+'. A aposta sai da vida.</span></div>'+
  '<div>'+U.ico('aposta')+'<span>Os pontos só decidem quem vence o embate. Quem perde, perde o que apostou; quem vence recebe a aposta de volta. Posturas iguais: perde a aposta inteira. Posturas diferentes: perde metade.</span></div>'+
  '<div>'+U.ico('correr')+'<span>Correr custa o que você já apostou e mais '+K.fuga+'.</span></div>'+
  '<div>'+U.ico('estrela')+'<span>Figura (A, J, Q, K) é mágica: pode ir ao centro, até '+K.centro+'. No embate ela ajuda a formar a jogada, mas vale 0 ponto. O 10 é carta comum.</span></div>'+
  '<div>'+U.ico('olho')+'<span>Você escolhe as cartas e a ordem (1 a 5). Os dois baixam juntos e as cartas abrem uma a uma, primeiro a de quem ataca. Cartas 1, 3 e 5: aposta. Cartas 2 e 4: Ás e Valete. No fim entram os encantamentos (K) e os feitiços (Q).</span></div>'+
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
  compra(eu,S.rnd);compra(ele,S.rnd);S.rod=0;S.pri=-1;ui={fase:'postura',sel:[]};
  // 1. postura: os dois escolhem juntos, e ela já é a aposta de largada (atacar 2, defender 1)
  const pIA=IA.postura(ele,t,S.rnd);
  for(;;){diz('Postura do turno',[{txt:'Defender · '+K.larga.guardar,ico:'escudo'},{txt:'Atacar · '+K.larga.atacar,pri:true,ico:'espada'}]);const r=await espera();if(fora())return;if(r==='b0'||r==='b1'){eu.postura=r==='b1'?'atacar':'guardar';break;}}
  ele.postura=pIA;eu.posOk=ele.posOk=true;aposta(eu,K.larga[eu.postura]);aposta(ele,K.larga[ele.postura]);
  diz(iguais(S)?'Posturas iguais: vale a aposta inteira':'Posturas diferentes: vale metade da aposta');await pausa(1300);if(fora())return;
  // 2. centro: as mágicas (figuras) ficam abertas, até 6 de cada lado
  ui.fase='centro';
  for(;;){if(!(eu.mao.some(fig)&&eu.centro.length<K.centro))break;
    diz('Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  const pos=IA.centro(ele,t);pos.forEach(c=>{ele.mao=ele.mao.filter(x=>x!==c);ele.centro.push({c,t});});
  if(pos.length){diz('Ele pôs '+pos.length+(pos.length>1?' mágicas':' mágica')+' no centro');await pausa(950);if(fora())return;}
  // 3. troca: uma por turno, até 5 cartas
  ui.fase='troca';ui.sel=[];
  for(;;){const n=ui.sel?ui.sel.length:0;diz('Troca: escolha até '+K.trocaMax+' cartas',[{txt:n?'Trocar '+n:'Não trocar',pri:true,ico:'trocar'}],{sel:ui.sel||[]});const r=await espera();if(fora())return;
    if(r==='b0'){if(n){const antes=eu.mao.length;eu.mao=eu.mao.filter(c=>!ui.sel.includes(c.id));compra(eu,S.rnd,antes);}break;}}
  const tr=IA.troca(ele,t),antes=ele.mao.length;ele.mao=ele.mao.filter(c=>!tr.includes(c));compra(ele,S.rnd,antes);
  // 4. cartas do embate e a ordem em que vão abrir; os dois baixam ao mesmo tempo
  const ia=IA.monta(ele,t,S.rnd);ui.fase='montar';ui.sel=[];
  for(;;){const n=ui.sel.length;diz('Escolha até 5 cartas, na ordem em que vão abrir',[{txt:n?'Baixar '+n+(n>1?' cartas':' carta'):'Baixar',pri:true,ico:'jogar',off:!n}],{sel:ui.sel});const r=await espera();if(fora())return;
    if(r==='b0'&&n){const cs=ui.sel.map(id=>eu.mao.find(c=>c.id===id)).filter(Boolean);eu.mao=eu.mao.filter(c=>!cs.includes(c));eu.mesa=cs.map(c=>({c,ab:false}));break;}}
  ele.mao=ele.mao.filter(c=>!ia.cs.includes(c));ele.mesa=ia.cs.map(c=>({c,ab:false}));
  // 5. revelação: uma carta de cada por rodada, primeiro a de quem ataca (posturas iguais: alterna a cada turno)
  ui.fase='revelar';const pri=iguais(S)?S.vez:(eu.postura==='atacar'?0:1);S.pri=pri;let acabou=false;
  for(let k=0;k<K.max&&!acabou;k++){if(!eu.mesa[k]&&!ele.mesa[k])break;S.rod=k+1;
    for(const l of [pri,1-pri]){const m=S.L[l].mesa[k];if(!m)continue;diz(l?'Ele abre a carta '+(k+1):'Você abre a carta '+(k+1));await pausa(520);if(fora())return;m.ab=true;desenha();await pausa(480);if(fora())return;}
    if(k%2===0)acabou=await janela(pri);else await magia(pri);if(fora())return;}
  // 6. encantamentos finais: os K e Q que já valiam entram na conta
  const largou=eu.largou||ele.largou;
  if(!largou){S.rod=6;S.L.forEach(L=>L.mesa.forEach(m=>{m.ab=true;}));const bon=[bonusCentro(eu,t,eu.mesa.length),bonusCentro(ele,t,ele.mesa.length)];
    if(bon[0]||bon[1]){diz('Encantamentos finais');await pausa(650);if(fora())return;diz('Encantamentos finais',[],{enc:true});if(bon[1])pop('#pEle','+'+bon[1],'m');if(bon[0])pop('#pEu','+'+bon[0],'f');await pausa(1400);if(fora())return;}}
  ui={fase:'fim',sel:[],enc:!largou};desenha();await pausa(650);if(fora())return;
  const posA=eu.postura,posB=ele.postura,res=resolve(S,true);S.ultimo={res,posA,posB};await mostraFim(res,posA,posB);if(fora())return;limpa(S,res.largou>=0);
  if(res.fim>=0){fimPartida(res.fim===0);return;}
  S.t++;S.vez=1-S.vez;turno();}
// rodada de aposta: quem abre a carta primeiro fala primeiro; se passar, o outro pode aumentar. Devolve true se alguém correu.
async function janela(v){const eu=S.L[0],ele=S.L[1],meu=vivo,max=Math.min(eu.pag,ele.pag);if(max<1)return false;
  const botao=async()=>{for(;;){const r=await espera();if(meu!==vivo)return -1;if(/^b\d$/.test(r))return +r.slice(1);}};
  // eu falo: devolve 'passou', false (aumentei e ele pagou) ou true (ele correu)
  const euFalo=async()=>{const op=K.aumentos.filter(x=>x<=max);diz('Aposta: aumentar ou passar?',[{txt:'Passar'}].concat(op.map(x=>({txt:'+'+x,ico:'aposta',pri:x===op[0]}))));
    const i=await botao();if(i<0)return true;if(!i)return 'passou';const x=op[i-1];aposta(eu,x);diz('Você aumentou '+x+'...');await pausa(800);if(meu!==vivo)return true;
    if(IA.paga(S,1,x,S.rnd)){aposta(ele,x);diz('Ele pagou');await pausa(700);return false;}ele.largou=true;diz('Ele correu');await pausa(900);return true;};
  // ele fala: devolve 'passou', false (aumentou e eu paguei) ou true (corri)
  const eleFala=async()=>{diz('Ele pensa...');await pausa(600);if(meu!==vivo)return true;const x=IA.abre(S,1,S.rnd,max);if(!x)return 'passou';aposta(ele,x);
    diz('Ele aumentou '+x+'. Pagar ou correr?',[{txt:'Correr · −'+(eu.aposta+Math.min(K.fuga,eu.pag)),ico:'correr'},{txt:'Pagar '+x,pri:true,ico:'aposta'}]);const i=await botao();if(i<0)return true;if(i===1){aposta(eu,x);return false;}eu.largou=true;return true;};
  const r=await(v===0?euFalo():eleFala());if(r!=='passou')return r;const r2=await(v===0?eleFala():euFalo());return r2==='passou'?false:r2;}
// rodada de mágica: quem abriu primeiro usa primeiro. Vale Ás (vira a postura) e Valete (dobra uma carta numérica aberta).
async function magia(v){const eu=S.L[0],meu=vivo;
  for(const l of [v,1-v]){
    if(l===1){for(const a of IA.magia(S,1)){usaMagia(S,1,a);diz(a.vira?'Ele usa o Ás: vira a postura':'Ele usa o Valete: o '+U.rotulo(a.alvo.c.n)+' vale em dobro');pop(a.vira?'#dEle':'#pEle',a.vira?'postura virada':'×2','e');await pausa(1300);if(meu!==vivo)return;}continue;}
    let aviso='';for(;;){const tem=eu.centro.some(x=>x.c.n===14||(x.c.n===11&&equipaveis(eu,S.t).length>0));if(!tem&&!ui.equipa)break;
      if(ui.equipa)diz('Toque na carta que recebe o equipamento',[{txt:'Cancelar'}],{magia:true,equipa:ui.equipa});
      else diz('Mágica: toque em um Ás ou Valete do centro',[{txt:'Seguir',pri:true,ico:'jogar'}],{magia:true});
      if(aviso){pop(aviso==='×2'?'#pEu':'#dEu',aviso,'e');aviso='';}
      const r=await espera();if(meu!==vivo)return;
      if(r==='vira')aviso='postura virada';else if(r==='eqok')aviso='×2';
      else if(r==='b0'){if(ui.equipa){ui.equipa=null;continue;}break;}}
    if(aviso){diz('');pop(aviso==='×2'?'#pEu':'#dEu',aviso,'e');await pausa(700);if(meu!==vivo)return;}}}
function mostraFim(res,posA,posB){let h='<div class="painel"><h3>'+(res.venc===0?'Você venceu o turno':res.venc===1?'Ele venceu o turno':'Empate')+'</h3><div class="linhas">';
  if(res.largou>=0)h+='<div class="ln"><span>'+(res.largou===0?'Você correu':'Ele correu')+'</span><b>'+(res.largou===0?'você':'ele')+' −'+res.perde+'</b></div><div class="ln det"><span>aposta '+res.aposta[res.largou]+' + '+res.fuga+' por correr</span></div>';
  else{h+='<div class="ln"><span>Você · '+esc(res.p[0].nome)+' · '+nomeP(posA)+'</span><b>'+res.tot[0]+'</b></div><div class="ln"><span>Ele · '+esc(res.p[1].nome)+' · '+nomeP(posB)+'</span><b>'+res.tot[1]+'</b></div>';
    if(res.venc>=0)h+='<div class="ln"><span>'+(res.inteiro?'Posturas iguais: aposta inteira':'Posturas diferentes: metade')+'</span><b>'+(res.venc===0?'ele':'você')+' −'+res.perde+'</b></div><div class="ln det"><span>apostas: você '+res.aposta[0]+' · ele '+res.aposta[1]+'. Quem vence recebe a sua de volta.</span></div>';
    else h+='<div class="ln det"><span>cada um recebe a aposta de volta</span></div>';}
  h+='</div><div class="bts"><button class="bt pri" data-b="0">Seguir</button></div></div>';
  ui.txt='';ui.bts=[];desenha();const o=document.createElement('div');o.id='dOver';o.innerHTML=h;q('#duelo').appendChild(o);return espera();}
function fimPartida(ganhei){ui={fase:'acabou',sel:[],enc:true,txt:'',bts:[]};desenha();const o=document.createElement('div');o.id='dOver';
  o.innerHTML='<div class="painel"><h3'+(ganhei?'':' class="d"')+'>'+(ganhei?'Vitória':'Derrota')+'</h3><p>'+(ganhei?'A vida dele acabou':'A sua vida acabou')+' no turno '+S.t+'.</p><div class="bts"><button class="bt pri" data-a="novo">Jogar de novo</button></div></div>';q('#duelo').appendChild(o);}

function nova(){vivo++;const rnd=P.rng((Date.now()^(Math.random()*1e9))>>>0);
  S={t:1,vez:0,rod:0,pri:-1,rnd,L:[novoLado('Você','terrania',rnd),novoLado('Guarda da Balança','mercantia',rnd)],peleA:U.pele('terrania'),peleB:U.pele('mercantia',true)};ui={fase:'',sel:[]};pend=null;
  G._duelo={get S(){return S;},K,get ui(){return ui;},retrato,remonta,VERSAO};turno();}
function toque(e){const t=e.target;if(!S)return;const a=t.closest('[data-a]');
  if(a){const k=a.dataset.a;if(k==='info')regras();else if(k==='novo')nova();else if(k==='sair')location.href='./';return;}
  const b=t.closest('[data-b]');if(b){resp('b'+b.dataset.b);return;}
  const eu=S.L[0],ct=t.closest('[data-ct]');
  if(ct){const l=+ct.dataset.l,x=S.L[l].centro.find(y=>y.c.id===ct.dataset.ct);if(!x)return;const op=[];
    if(l===0&&ui.magia&&!ui.equipa&&pend){if(x.c.n===14)op.push({txt:'Virar a postura',pri:true,fn:()=>{usaMagia(S,0,{x,vira:true});resp('vira');}});
      if(x.c.n===11&&equipaveis(eu,S.t).length)op.push({txt:'Equipar uma carta',pri:true,fn:()=>{ui.equipa=x;resp('eq');}});}
    if(l===0&&ui.fase==='centro'&&x.t===S.t)op.push({txt:'Voltar para a mão',fn:()=>{eu.centro=eu.centro.filter(y=>y!==x);eu.mao.push(x.c);resp('ct');}});
    infoCarta(x.c,op);return;}
  const ma=t.closest('[data-ma]');if(ma&&ui.equipa&&+ma.dataset.l===0){const m=eu.mesa[+ma.dataset.ma];if(m&&equipaveis(eu,S.t).includes(m)){usaMagia(S,0,{x:ui.equipa,alvo:m});ui.equipa=null;resp('eqok');}return;}
  const w=t.closest('#dMao .dmc'),c=w&&q('.carta',w);if(!c)return;const id=c.dataset.id,carta=eu.mao.find(x=>x.id===id);if(!carta)return;
  if(ui.fase==='centro'){if(fig(carta)&&eu.centro.length<K.centro)infoCarta(carta,[{txt:'Colocar no centro',pri:true,fn:()=>{eu.mao=eu.mao.filter(x=>x!==carta);eu.centro.push({c:carta,t:S.t});resp('ct');}}]);return;}
  if(ui.fase==='troca'||ui.fase==='montar'){const lim=ui.fase==='troca'?K.trocaMax:K.max,i=ui.sel.indexOf(id);if(i>=0)ui.sel.splice(i,1);else if(ui.sel.length<lim)ui.sel.push(id);resp('sel');}}
function inicia(){const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:'ui/mesa.webp'});t.addEventListener('click',toque);nova();if(!rapido())abertura();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})(typeof window!=='undefined'?window:globalThis);
