// Poker do Grimório · DUELO (rascunho do modo novo, página separada: não mexe no jogo publicado)
// d6: quatro planetas (Brasão, Ossário, Mercantia, Inférnia), cada um com poder e mágicas tirados da sua ideologia.
// A cada turno um lado ataca (aposta 2) e o outro defende (aposta 1), revezando. Quem perde o embate perde a aposta inteira.
// Mercantia junta moedas e compra no mercado até a batalha começar; Inférnia paga vida por poder.
// d7: o adversário não sabe quantas cartas você baixou (a mesa mostra sempre 5 lugares virados) e as 5 rodadas são de mágica e de aposta.
(function(G){
'use strict';
const NO=typeof module!=='undefined'&&module.exports;
const D=NO?require('./dados.js'):G.PKD,P=NO?require('./motor.js'):G.PK;

// ---------- números do rascunho (provisórios: a calibragem vem depois, com simulação) ----------
const VERSAO='d8-uma-magica-por-turno',ANTERIOR={nome:'d7-mesa-escondida',link:'duelo-d7.html'};
const K={pag:20,mao:8,max:5,centro:6,porTurno:1,trocaMax:5,larga:{ataca:2,defende:1},fuga:2,aumentos:[1,2,3],reaumento:2,chute:7};
// quando cada mágica é usada (o efeito vem do planeta)
const EF={
  14:{letra:'A',tipo:'Instantânea',ico:'raio',quando:'Use em qualquer rodada da revelação, depois de abrir as cartas. Vale uma vez.'},
  11:{letra:'J',tipo:'Equipamento',ico:'artefato',quando:'Use em qualquer rodada da revelação, numa carta numérica sua já aberta. Vale uma vez.'},
  12:{letra:'Q',tipo:'Feitiço',ico:'estrela',quando:'Use antes do embate começar, depois de baixar as cartas. Vale uma vez.'},
  13:{letra:'K',tipo:'Encantamento',ico:'livro',quando:'Vale a partir do próximo turno e fica até o fim. Só um Rei no campo: o novo manda o antigo para o cemitério.'}};
const fig=c=>c.n>10,val=c=>c.n<=10?c.n:0;
// ---------- planetas: ideologia, poder passivo e o efeito de cada mágica (A, J, Q, K) ----------
const PLANETAS={
  brasao:{nome:'Brasão',povo:'Guerreiros',lema:'Sempre ao ataque; honra é ir pra cima.',poder:'Na defesa, nada. Atacando, +3 pontos por carta sua no embate.',
    14:'+2 pontos por carta sua no embate; atacando, +5 por carta.',11:'Dobra a força da carta equipada; atacando, triplica.',
    12:'Investida: você vira o atacante neste turno, e o poder e as outras mágicas passam a valer como ataque.',13:'Toda vez que você vence atacando, o adversário perde 2 de vida a mais.'},
  ossario:{nome:'Ossário',povo:'Necromantes',lema:'Nada morre de verdade; o cemitério é força.',poder:'+1 ponto para cada 4 cartas que já passaram pelo seu cemitério.',
    14:'Na batalha, troque uma carta sua ainda virada por uma do seu cemitério.',11:'A carta equipada ganha +1 a cada 2 cartas que já passaram pelo seu cemitério.',
    12:'Antes da batalha, troque uma carta sua por uma do seu cemitério.',13:'Toda vez que você vence, as cartas do embate do adversário contam para o seu cemitério.'},
  mercantia:{nome:'Mercantia',povo:'Mercadores',lema:'Tudo tem preço; a aposta é o ouro.',poder:'Ganha 1 moeda por turno; vencendo, mais 1. As moedas compram no mercado, aberto até a batalha começar.',
    14:'Na batalha, gaste moedas: cada uma dá +3 pontos.',11:'A carta equipada ganha +1 por moeda que você tem guardada.',
    12:'Liquidação: neste turno, tudo no mercado custa metade (arredondado para cima). Pode ser usada até a batalha começar.',13:'Toda vez que você vence, ganha moedas iguais à sua aposta do turno.'},
  infernia:{nome:'Inférnia',povo:'Demônios',lema:'Poder agora, preço depois.',poder:'Para cada ponto de vida que você perdeu num turno, +10 pontos no turno seguinte.',
    14:'+1 ponto por ponto de vida que você já perdeu na partida.',11:'Pague vida para multiplicar a carta equipada: 1 dobra, 3 triplica, 6 quadruplica, 10 quintuplica.',
    12:'Pacto oculto: pague vida em segredo antes da batalha; cada ponto vale +10. Só aparece no fim do embate.',13:'+1 ponto para cada 2 de vida que você já perdeu, enquanto o Rei estiver no campo.'}};
const ORDEM_PL=['brasao','ossario','mercantia','infernia'];
const INF_J=[[1,2],[3,3],[6,4],[10,5]];   // Valete de Inférnia: [vida paga, multiplica]
// mercado de Mercantia: preço em moedas; 'mao' só antes de baixar as cartas, 'mesa' só depois
const MERCADO=[
  {id:'troca',p:2,txt:'Trocar 1 carta da mão',quando:'mao',pick:'mao'},
  {id:'compra',p:3,txt:'Comprar 1 carta do Grimório',quando:'mao'},
  {id:'vida',p:3,txt:'Recuperar 1 de vida'},
  {id:'mais5',p:3,txt:'+5 pontos no embate'},
  {id:'cem',p:4,txt:'Pegar 1 carta do cemitério',quando:'mao',pick:'cem'},
  {id:'trava',p:4,txt:'O adversário não pode aumentar a aposta'},
  {id:'topo',p:5,txt:'Olhar 3 do Grimório e ficar com 1',quando:'mao',pick:'topo'},
  {id:'dobra',p:6,txt:'Dobrar a força de 1 carta no embate',quando:'mesa',pick:'mesa'}];

// ---------- regras (sem tela) ----------
function novoLado(nome,pl,rnd){return{nome,pl,pag:K.pag,deck:P.embaralha(P.baralho(1),rnd),cem:[],passou:0,trocadas:0,mao:[],centro:[],mesa:[],extra:0,largou:false,aposta:0,t:1,adv:null,
  ataca:false,investida:false,moedas:0,liquida:false,semAum:false,pactoN:0,pactoPago:0,furia:0,vida0:K.pag};}
// manda cartas ao cemitério; o Ossário conta tudo o que já passou por lá
function paraCem(L,cs){L.cem.push(...cs);L.passou+=cs.length;}
// compra do Grimório; quando ele acaba, o cemitério é embaralhado e vira o Grimório
function compra(L,rnd,ate){ate=ate==null?K.mao:ate;while(L.mao.length<ate){if(!L.deck.length){if(!L.cem.length)break;L.deck=P.embaralha(L.cem,rnd);L.cem=[];}L.mao.push(L.deck.pop());}}
// o Rei vale a partir do turno seguinte ao que entrou; só pode haver um por lado
const reiAtivo=(L,turno)=>L.centro.some(x=>x.c.n===13&&x.t<turno);
const vidaPerdida=L=>Math.max(0,K.pag-L.pag-L.aposta);
// poder passivo do planeta, em pontos, para n cartas no embate (Mercantia ganha moedas, não pontos)
function poder(L,n){if(!n)return 0;switch(L.pl){case 'brasao':return L.ataca?3*n:0;case 'ossario':return Math.floor(L.passou/4);case 'infernia':return L.furia||0;}return 0;}
const reiPontos=L=>L.pl==='infernia'&&reiAtivo(L,L.t)?Math.floor(vidaPerdida(L)/2):0;
// tudo o que entra além da jogada e das cartas: poder, Rei de Inférnia, mágicas e mercado deste embate e o pacto (só depois de revelado)
function bonusDe(L,n){return n?poder(L,n)+reiPontos(L)+(L.extra||0)+10*(L.pactoPago||0):0;}
// força de uma carta no embate, com o equipamento (Valete) e o dobro do mercado
function forca(L,m){const v=val(m.c);if(!v)return 0;let mul=m.dob?2:1,add=0;
  if(m.eq==='brasao')mul*=L.ataca?3:2;else if(m.eq==='infernia')mul*=m.mul||2;else if(m.eq==='ossario')add=Math.floor(L.passou/2);else if(m.eq==='mercantia')add=L.moedas;
  return v*mul+add;}
// pontos de um conjunto de cartas da mesa: jogada + cartas numéricas que pontuam + bônus
function pontos(L,turno,ms){ms=ms||L.mesa;const cs=ms.map(m=>m.c);
  if(!cs.length)return{j:-1,nome:'Sem cartas',base:0,cartas:0,bonus:0,semi:0,soma:0,pts:[]};
  const r=P.avalia(cs),J=D.JOGADAS[r.j];let pts=r.pts.slice(),num=0;
  // Carta Solta: pontua a carta numérica mais alta (a figura vale 0 e não tira o lugar dela)
  if(r.j===0){let m=-1;ms.forEach((x,i)=>{if(val(x.c)>(m<0?0:val(ms[m].c)))m=i;});if(m>=0)pts=[m];}
  pts.forEach(i=>{num+=forca(L,ms[i]);});
  const bonus=bonusDe(L,cs.length);
  return{j:r.j,nome:J.nome,base:J.f,cartas:num,bonus,semi:J.f+num,soma:J.f+num+bonus,pts};}
// cartas da mesa que podem receber equipamento: numéricas, já abertas, sem equipamento e que pontuam na jogada
function equipaveis(L,turno){const p=pontos(L,turno);return L.mesa.filter((m,i)=>m.ab&&val(m.c)&&!m.eq&&p.pts.includes(i));}
// melhor conjunto de até 5 cartas da mão (para a IA)
function melhor(L,turno,mao){mao=mao||L.mao;let best=null;const n=mao.length,ix=[];
  const rec=st=>{if(ix.length){const cs=ix.map(i=>mao[i]),p=pontos(L,turno,cs.map(c=>({c}))),key=p.soma*100+p.j;if(!best||key>best.key)best={key,cs,p};}if(ix.length===K.max)return;for(let i=st;i<n;i++){ix.push(i);rec(i+1);ix.pop();}};
  rec(0);return best||{key:0,cs:[],p:pontos(L,turno,[])};}
// aposta: sai da vida e fica na mesa até o fim do turno (pode apostar tudo o que tem)
function aposta(L,v){v=Math.max(0,Math.min(v,L.pag));L.pag-=v;L.aposta+=v;return v;}
function pagaVida(L,v){L.pag-=v;}
// só uma mágica entra no centro por turno, de cada lado
const podeCentro=(L,t)=>L.centro.length<K.centro&&L.centro.filter(x=>x.t===t).length<K.porTurno;
// põe uma figura no centro; Rei novo manda o Rei antigo para o cemitério
function poeCentro(L,c,t){L.mao=L.mao.filter(x=>x!==c);if(c.n===13){const velho=L.centro.filter(x=>x.c.n===13);L.centro=L.centro.filter(x=>x.c.n!==13);paraCem(L,velho.map(x=>x.c));}L.centro.push({c,t});}
// troca: não custa vida. As trocadas vão para o cemitério.
const custoTroca=n=>0;
function troca(L,cs,rnd){if(!cs.length)return -1;const antes=L.mao.length;L.mao=L.mao.filter(c=>!cs.includes(c));paraCem(L,cs);L.trocadas+=cs.length;compra(L,rnd,antes);return 0;}
// Ossário: uma carta da mesa (ainda virada) sai para o cemitério e uma do cemitério entra no lugar
function trocaCem(L,m,c){const i=L.cem.indexOf(c);if(i<0||!m||m.ab)return false;L.cem.splice(i,1);const sai=m.c;m.c=c;paraCem(L,[sai]);return true;}
// começo do turno: completa a mão, marca quem ataca, moeda de Mercantia e a aposta de largada (ataca 2, defende 1)
function inicioTurno(S,rnd){S.rod=0;S.L.forEach((L,l)=>{compra(L,rnd);L.t=S.t;L.vida0=L.pag;L.ataca=S.vez===l;L.investida=false;L.liquida=false;L.semAum=false;L.pactoN=0;L.pactoPago=0;if(L.pl==='mercantia')L.moedas+=1;});
  aposta(S.L[S.vez],K.larga.ataca);aposta(S.L[1-S.vez],K.larga.defende);}
// a mágica n do centro pode ser usada agora por este lado?
function podeMagia(S,l,n){const L=S.L[l],pl=L.pl;
  if(n===14){if(pl==='ossario')return L.cem.length>0&&L.mesa.some(m=>!m.ab);if(pl==='mercantia')return L.moedas>0;return L.mesa.length>0;}
  if(n===11){if(!equipaveis(L,S.t).length)return false;return pl!=='infernia'||L.pag>1;}
  if(n===12){if(pl==='brasao')return !L.ataca&&L.mesa.length>0;if(pl==='ossario')return L.cem.length>0&&L.mesa.length>0;if(pl==='mercantia')return !L.liquida;if(pl==='infernia')return L.pag>1&&!L.pactoN&&L.mesa.length>0;}
  return false;}
// usa uma mágica do centro (ela vai para o cemitério); o efeito depende do planeta. a={x, alvo?, carta?, k?}
function usaMagia(S,l,a){const L=S.L[l],n=a.x.c.n,pl=L.pl;L.centro=L.centro.filter(y=>y!==a.x);
  if(n===11&&a.alvo){a.alvo.eq=pl;if(pl==='infernia'){const o=INF_J.find(z=>z[0]===a.k)||INF_J[0];a.alvo.mul=o[1];pagaVida(L,o[0]);}}
  else if(n===14){if(pl==='brasao')L.extra+=L.mesa.length*(L.ataca?5:2);else if(pl==='ossario')trocaCem(L,a.alvo,a.carta);
    else if(pl==='mercantia'){const k=Math.max(1,Math.min(a.k||1,L.moedas));L.moedas-=k;L.extra+=3*k;}else if(pl==='infernia')L.extra+=vidaPerdida(L);}
  else if(n===12){if(pl==='brasao'){L.investida=true;L.ataca=true;}else if(pl==='ossario')trocaCem(L,a.alvo,a.carta);else if(pl==='mercantia')L.liquida=true;else if(pl==='infernia')L.pactoN=a.k||1;}
  paraCem(L,[a.x.c]);}
// mercado de Mercantia
const preco=(L,it)=>L.liquida?Math.ceil(it.p/2):it.p;
function podeComprar(L,it){if(L.pl!=='mercantia'||L.moedas<preco(L,it))return false;if(it.quando==='mao'&&L.mesa.length)return false;if(it.quando==='mesa'&&!L.mesa.some(m=>val(m.c)&&!m.dob))return false;
  switch(it.id){case 'vida':return L.pag+L.aposta<K.pag;case 'cem':return L.cem.length>0;case 'topo':return L.deck.length>0;case 'trava':return !!L.adv&&!L.adv.semAum;case 'troca':return L.mao.length>0&&L.deck.length+L.cem.length>0;case 'compra':return L.deck.length+L.cem.length>0;}return true;}
function compraMercado(L,id,arg,rnd){const it=MERCADO.find(x=>x.id===id);if(!it||!podeComprar(L,it))return false;
  if(it.pick&&!arg)return false;L.moedas-=preco(L,it);
  switch(id){case 'troca':L.mao=L.mao.filter(c=>c!==arg);paraCem(L,[arg]);compra(L,rnd,L.mao.length+1);break;
    case 'compra':compra(L,rnd,L.mao.length+1);break;case 'vida':L.pag+=1;break;case 'mais5':L.extra+=5;break;
    case 'cem':L.cem.splice(L.cem.indexOf(arg),1);L.mao.push(arg);break;case 'trava':L.adv.semAum=true;break;
    case 'topo':L.deck.splice(L.deck.indexOf(arg),1);L.mao.push(arg);break;case 'dobra':arg.dob=true;break;}
  return true;}
// fim do turno. Os pontos só dizem quem venceu; o que tira vida é a aposta:
// quem vence recebe a aposta de volta; quem perde, perde a sua inteira; quem corre perde o que apostou e mais K.fuga; empate devolve tudo.
// Antes da conta, o pacto oculto de Inférnia é pago e revelado. Depois entra o Rei de quem venceu.
function resolve(S,manter){const a=S.L[0],b=S.L[1],res={largou:-1,venc:-1,perde:0,fuga:0,rei:[],pacto:[0,0],moedas:[0,0],p:[null,null],tot:[0,0],aposta:[a.aposta,b.aposta]};
  if(a.largou||b.largou){const f=a.largou?0:1,g=1-f,F=S.L[f];res.largou=f;res.venc=g;res.fuga=Math.min(K.fuga,F.pag);res.perde=F.aposta+res.fuga;S.L[g].pag+=S.L[g].aposta;F.pag-=res.fuga;}
  else{S.L.forEach((L,i)=>{if(L.pactoN){const x=Math.min(L.pactoN,L.pag);L.pag-=x;L.pactoPago=x;res.pacto[i]=x;}});
    res.p=[pontos(a,S.t),pontos(b,S.t)];res.tot=[res.p[0].soma,res.p[1].soma];
    if(res.tot[0]===res.tot[1]){a.pag+=a.aposta;b.pag+=b.aposta;}
    else{const g=res.tot[0]>res.tot[1]?0:1,f=1-g;res.venc=g;res.perde=S.L[f].aposta;S.L[g].pag+=S.L[g].aposta;}}
  if(res.venc>=0){const g=res.venc,G=S.L[g],F=S.L[1-g];
    if(G.pl==='mercantia'){G.moedas+=1;res.moedas[g]+=1;}
    if(reiAtivo(G,S.t)){
      if(G.pl==='brasao'&&G.ataca){const x=Math.min(2,F.pag);F.pag-=x;res.perde+=x;res.rei.push('Rei de Brasão: −'+x+' de vida');}
      else if(G.pl==='ossario'){G.passou+=F.mesa.length;res.rei.push('Rei do Ossário: +'+F.mesa.length+' no cemitério');}
      else if(G.pl==='mercantia'&&G.aposta){G.moedas+=G.aposta;res.moedas[g]+=G.aposta;res.rei.push('Rei de Mercantia: +'+G.aposta+' moedas');}}}
  res.fim=a.pag<=0?1:b.pag<=0?0:-1;if(!manter)limpa(S);return res;}
// quanto custa correr agora: a aposta, mais 2, mais o Rei de Brasão do outro (vencer porque você correu também conta)
function custoCorrer(S,l){const L=S.L[l],G=S.L[1-l],f=Math.min(K.fuga,L.pag);let x=L.aposta+f;if(G.pl==='brasao'&&G.ataca&&reiAtivo(G,S.t))x+=Math.min(2,L.pag-f);return x;}
// limpa a mesa: as cartas do embate vão para o cemitério; Inférnia guarda a fúria (10 por vida perdida no turno) para o turno seguinte
function limpa(S){S.L.forEach(L=>{L.furia=10*Math.max(0,(L.vida0==null?L.pag:L.vida0)-L.pag);paraCem(L,L.mesa.map(m=>m.c));L.mesa=[];L.aposta=0;L.extra=0;L.trocadas=0;L.largou=false;L.pactoN=0;L.pactoPago=0;L.vida0=L.pag;});}

// ---------- IA simples, por regras (só usa o que está à vista: as cartas dela e as cartas abertas do outro) ----------
const IA={
  // figura vai ao centro quando não faz falta na melhor jogada da mão; não põe um segundo Rei
  centro(L,t){if(!podeCentro(L,t))return[];const pos=[];let temK=L.centro.some(x=>x.c.n===13);for(const n of [13,12,11,14]){for(const c of L.mao.filter(x=>x.n===n)){if(L.centro.length+pos.length>=K.centro)break;if(n===13&&temK)continue;
        const resto=L.mao.filter(x=>!pos.includes(x)),com=melhor(L,t,resto).p.soma,sem=melhor(L,t,resto.filter(x=>x!==c)).p.soma;if(sem>=com-6){pos.push(c);if(n===13)temK=true;}}}return pos.slice(0,K.porTurno);},
  troca(L,t){const b=melhor(L,t),fica=new Set(b.cs.filter((c,i)=>b.p.pts.includes(i)).map(c=>c.id));
    const cand=L.mao.filter(c=>!fica.has(c.id)&&!fig(c)).sort((x,y)=>x.n-y.n);return cand.slice(0,4);},
  // cartas do embate e a ordem em que abrem: às vezes esconde o jogo (fracas primeiro), às vezes mostra força, às vezes embaralha
  monta(L,t,rnd){const b=melhor(L,t),r=rnd(),peso=c=>val(c)+(b.p.pts.includes(b.cs.indexOf(c))?20:0);let cs=b.cs.slice();
    if(r<.45)cs.sort((x,y)=>peso(x)-peso(y));else if(r<.7)cs.sort((x,y)=>peso(y)-peso(x));else cs=P.embaralha(cs,rnd);
    return{cs,forca:b.p.soma};},
  // Ossário: a troca com o cemitério que mais ganha pontos
  trocaCem(L,t,soFechadas){let best=null;const base=pontos(L,t).soma;
    L.mesa.forEach((m,i)=>{if(soFechadas&&m.ab)return;const vistos=new Set();L.cem.forEach(c=>{if(vistos.has(c.id))return;vistos.add(c.id);
      const ms=L.mesa.map((x,j)=>j===i?Object.assign({},x,{c}):x),g=pontos(L,t,ms).soma-base;if(!best||g>best.g)best={g,alvo:m,carta:c};});});return best;},
  // feitiço antes do embate (a Dama de Mercantia vai no mercado)
  feitico(S,l,rnd){const L=S.L[l],q=L.centro.find(y=>y.c.n===12);if(!q||!podeMagia(S,l,12))return[];
    if(L.pl==='brasao')return rnd()<.8?[{x:q}]:[];
    if(L.pl==='ossario'){const b=IA.trocaCem(L,S.t,false);return b&&b.g>=4?[{x:q,alvo:b.alvo,carta:b.carta}]:[];}
    if(L.pl==='infernia')return L.pag>8&&rnd()<.7?[{x:q,k:Math.min(L.pag>14?3:2,L.pag-1)}]:[];
    return[];},
  // mercado: usa a Dama com moedas sobrando; vida quando está baixa; dobra e +5 com muitas moedas (o resto guarda para o Ás e o Valete)
  mercado(S,l){const L=S.L[l],feitos=[];if(L.pl!=='mercantia')return feitos;const tenta=(id,arg)=>{if(compraMercado(L,id,arg,S.rnd))feitos.push(id);};
    const q=L.centro.find(y=>y.c.n===12);if(q&&!L.liquida&&L.moedas>=4){usaMagia(S,l,{x:q});feitos.push('liquida');}
    if(L.pag<=8)tenta('vida');
    if(L.moedas>=8&&L.mesa.length){const p=pontos(L,S.t),m=L.mesa.filter((x,i)=>p.pts.includes(i)&&val(x.c)&&!x.dob).sort((x,y)=>val(y.c)-val(x.c))[0];if(m)tenta('dobra',m);}
    if(L.moedas>=8)tenta('mais5');
    return feitos;},
  // quanto o lado l acha que está na frente: os pontos dele contra o que dá para ver do outro (+ um chute por carta fechada)
  vant(S,l){const eu=S.L[l],o=S.L[1-l],ab=o.mesa.filter(m=>m.ab),fech=IA.fechadas(S,l);
    return pontos(eu,S.t).soma-((ab.length?pontos(o,S.t,ab).semi:0)+fech*K.chute+bonusDe(o,ab.length+fech));},
  // lugares da mesa do outro que ainda não foram abertos (ele não sabe se tem carta ali)
  fechadas(S,l){return Math.max(0,K.max-(S.vis||0));},
  // primeiro a falar na aposta: aumenta quando está na frente; com cartas ainda fechadas, às vezes blefa
  abre(S,l,rnd,max){if(S.L[l].semAum)return 0;const v=IA.vant(S,l),r=rnd(),fech=IA.fechadas(S,l);let x=0;
    if(!fech)x=v>0?2:0;
    else if(v>=22&&r<.7)x=3;else if(v>=12&&r<.6)x=2;else if(v>=4&&r<.4)x=1;else if(r<.07)x=1+(rnd()<.4?1:0);
    const op=K.aumentos.filter(a=>a<=Math.min(x,max));return op.length?op[op.length-1]:0;},
  // respondendo a um aumento: 'paga', 'corre' ou 'aumenta' (paga e sobe +2)
  paga(S,l,x,rnd){const v=IA.vant(S,l),fech=IA.fechadas(S,l),barato=x<=K.fuga,r=rnd();
    if(!fech)return v>0?'aumenta':v===0||barato?'paga':'corre';
    if(v>=14&&r<.45)return 'aumenta';if(barato||v>=-4)return 'paga';return r<.2?'paga':'corre';},
  // rodada de mágica: Valete na melhor carta numérica aberta; Ás quando ele vira o embate (ou na última chance, se o jogo está apertado)
  magia(S,l){const L=S.L[l],ac=[];
    for(const x of L.centro.filter(y=>y.c.n===11)){if(!podeMagia(S,l,11))break;const alvo=equipaveis(L,S.t).filter(m=>!ac.some(a=>a.alvo===m)).sort((p,q)=>val(q.c)-val(p.c))[0];if(!alvo||val(alvo.c)<6)continue;
      let k=0;if(L.pl==='infernia'){k=L.pag>10&&val(alvo.c)>=8?3:L.pag>4?1:0;if(!k)continue;}ac.push({x,alvo,k});}
    const as=L.centro.find(y=>y.c.n===14);
    if(as&&podeMagia(S,l,14)){const v=IA.vant(S,l);let a=null,g=0;
      if(L.pl==='brasao'){g=L.mesa.length*(L.ataca?5:2);a={x:as};}
      else if(L.pl==='ossario'){const b=IA.trocaCem(L,S.t,true);if(b){g=b.g;a={x:as,alvo:b.alvo,carta:b.carta};}}
      else if(L.pl==='mercantia'){const k=Math.min(L.moedas,Math.max(1,Math.ceil((1-v)/3)));g=3*k;a={x:as,k};}
      else if(L.pl==='infernia'){g=vidaPerdida(L);a={x:as};}
      if(a&&g>0&&((v<=0&&v+g>0)||(S.rod>=4&&v<6&&v+g>0)))ac.push(a);}
    return ac;}
};

if(NO){module.exports={VERSAO,K,EF,PLANETAS,ORDEM_PL,INF_J,MERCADO,novoLado,paraCem,compra,reiAtivo,vidaPerdida,poder,bonusDe,forca,pontos,equipaveis,melhor,aposta,pagaVida,poeCentro,custoTroca,troca,trocaCem,inicioTurno,podeMagia,usaMagia,preco,podeComprar,compraMercado,resolve,custoCorrer,podeCentro,limpa,IA};return;}

// ================= TELA =================
const U=G.PKU,q=U.q,esc=U.esc,dorme=ms=>new Promise(r=>setTimeout(r,ms));
let S=null,ui=null,pend=null,vivo=0;
const espera=()=>new Promise(r=>{pend=r;}),resp=v=>{const r=pend;pend=null;if(r)r(v);};
const rapido=()=>/[?&]rapido=1/.test(location.search);
const pausa=ms=>dorme(rapido()?Math.min(60,ms/8):ms);
const RODS=['','carta 1','carta 2','carta 3','carta 4','carta 5','resultado'];
const SUB={largada:'aposta de largada',centro:'mágicas no centro',troca:'troca',montar:'cartas e ordem',feitico:'feitiços',fim:'resultado',acabou:'fim da partida'};

function cartaCentro(x,lado,t){const e=EF[x.c.n],n=x.c.n,dorme_=n===13&&x.t>=t,
    usa=lado===0&&!ui.equipa&&podeMagia(S,0,n)&&((ui.magia&&(n===14||n===11))||(n===12&&(ui.feitico||(S.L[0].pl==='mercantia'&&mercAberto())))),enc=n===13&&x.t<t;
  return '<div class="dct'+(dorme_?' esp':'')+(usa?' usa':'')+(enc?' enc':'')+'" data-ct="'+x.c.id+'" data-l="'+lado+'">'+U.carta(x.c,{pele:lado?S.peleB:S.peleA})+'<b>'+U.ico(e.ico)+'</b></div>';}
function linhaCentro(l){const L=S.L[l];let h=L.centro.map(x=>cartaCentro(x,l,S.t)).join('');for(let i=L.centro.length;i<K.centro;i++)h+='<i class="dslot"></i>';return h;}
// cada carta do embate mostra o equipamento e, em Brasão, o +1 do poder do planeta
const seloEq=(m,L)=>{const p=[];if(m.eq==='brasao')p.push('×'+(L.ataca?3:2));else if(m.eq==='infernia')p.push('×'+(m.mul||2));else if(m.eq==='ossario')p.push('+'+Math.floor(L.passou/2));else if(m.eq==='mercantia')p.push('+'+L.moedas);if(m.dob)p.push('×2');return p.length?'<u class="deq">'+p.join(' ')+'</u>':'';};
const escondeMesa=()=>['feitico','revelar'].includes(ui.fase)||(ui.fase==='fim'&&S.L.some(L=>L.largou));
function linhaMesa(l){const L=S.L[l],selo=L.pl==='brasao'&&L.ataca?'<u class="dk">+3</u>':'',vis=S.vis||0;
  // o adversário mostra sempre 5 lugares virados durante o embate: você não sabe quantas cartas ele baixou
  if(l===1&&escondeMesa()){let h='';for(let i=0;i<K.max;i++){const m=L.mesa[i];if(i>=vis||(m&&!m.ab))h+='<div class="dmv">'+U.costa()+'</div>';else if(!m)h+='<i class="dslot dvz"></i>';else h+='<div class="dmv ab" data-ma="'+i+'" data-l="1">'+U.carta(m.c,{pele:S.peleB})+seloEq(m,L)+selo+'</div>';}return h;}
  let h=L.mesa.map((m,i)=>{if(!m.ab)return l===0?'<div class="dmv meu">'+U.carta(m.c,{pele:S.peleA,cls:'apaga'})+selo+'</div>':'<div class="dmv">'+U.costa()+'</div>';
    return '<div class="dmv ab'+(l===0&&ui.equipa&&equipaveis(L,S.t).includes(m)?' pode':'')+'" data-ma="'+i+'" data-l="'+l+'">'+U.carta(m.c,{pele:l?S.peleB:S.peleA})+seloEq(m,L)+selo+'</div>';}).join('');
  for(let i=L.mesa.length;i<K.max;i++)h+='<i class="dslot"></i>';return h;}
function papel(l){if(!S.L[l].aposta&&ui.fase!=='fim')return '';const at=S.L[l].ataca;return '<span class="dchip '+(at?'atk':'grd')+'">'+U.ico(at?'espada':'escudo')+(at?'Ataca':'Defende')+'</span>';}
// Grimório (cartas para comprar) e cemitério (descartes)
const moedas=(L,meu)=>L.pl==='mercantia'?'<span class="dgc moe"'+(meu?' data-a="merc"':'')+'>'+U.ico('moeda')+L.moedas+'</span>':'';
const mercAberto=()=>S&&S.L[0].pl==='mercantia'&&['centro','troca','montar','feitico'].includes(ui.fase);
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
  const mao=maoOrdenada(a.mao).map(c=>{const i=sel.indexOf(c.id);return '<div class="dmc'+(i>=0?' sel':'')+'">'+U.carta(c,{pele:S.peleA,cls:ui.fase==='centro'&&fig(c)&&podeCentro(a,t)?'figc':''})+(i>=0&&ui.fase==='montar'?'<u class="dord">'+(i+1)+'</u>':'')+'</div>';}).join('');
  const bts=(ui.bts||[]).map((x,i)=>'<button class="bt'+(x.pri?' pri':'')+'" data-b="'+i+'"'+(x.off?' disabled':'')+'>'+(x.ico?U.ico(x.ico):'')+'<span>'+x.txt+'</span></button>').join('');
  q('#duelo').innerHTML=
   '<div class="dtop"><button class="bt ico" data-a="sair">'+U.ico('voltar')+'</button><h2>Duelo · turno '+t+'<small>'+(ui.fase==='revelar'?RODS[S.rod||0]:SUB[ui.fase]||'')+'</small></h2><button class="bt ico" data-a="combos">'+U.ico('cartas')+'</button><button class="bt ico" data-a="info">'+U.ico('info')+'</button></div>'+
   '<div class="dlado" id="dEle"><span class="dnome" data-a="planeta" data-l="1">'+esc(PLANETAS[b.pl].nome)+'</span>'+barra(b,'adv')+moedas(b)+papel(1)+'</div>'+
   '<div class="dmaoadv">'+pilhas(b).replace('</span><span','</span><em>'+Array(Math.max(0,b.mao.length+(escondeMesa()?b.mesa.length-K.max:0))).fill(0).map(()=>U.costa()).join('')+'</em><span')+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(1)+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(1)+'</div>'+
   '<div class="dmeio">'+meio+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(0)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(0)+'</div>'+
   '<div class="dlado" id="dEu"><span class="dnome" data-a="planeta" data-l="0">'+esc(PLANETAS[a.pl].nome)+'</span>'+barra(a,'eu')+moedas(a,true)+pilhas(a,true)+papel(0)+'</div>'+
   '<div class="dmao" id="dMao">'+mao+'</div>'+
   '<div class="dprompt">'+(mercAberto()?'<button class="dord2 dmerc" data-a="merc">'+U.ico('moeda')+'Mercado</button>':'')+(ui.txt||'')+'<button class="dord2" data-a="ordem">'+U.ico('ordenar')+(ordemMao==='num'?'nº':'naipe')+'</button></div><div class="dbts">'+bts+'</div>';}
function diz(txt,bts,extra){ui=Object.assign({fase:ui.fase,sel:[]},extra||{},{txt,bts:bts||[]});desenha();}
function pop(sel,txt,cls){const el=q(sel),app=q('#app');if(!el)return;const r=el.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+(cls||'d');e.textContent=txt;e.style.left=(r.left-b.left+r.width/2)+'px';e.style.top=(r.top-b.top)+'px';app.appendChild(e);setTimeout(()=>e.remove(),1100);}
function infoCarta(c,opcoes,l){const e=Object.assign({txt:PLANETAS[S.L[l||0].pl][c.n]},EF[c.n]);const bts=(opcoes||[]).map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="img" style="width:74px">'+U.carta(c,{pele:l?S.peleB:S.peleA})+'</div><div class="tx"><h3>'+e.letra+' · '+e.tipo+' · '+PLANETAS[S.L[l||0].pl].nome+'</h3><p>'+esc(e.txt)+'</p><p class="adv">'+esc(e.quando)+' No embate, a figura ajuda a formar a jogada, mas vale 0 ponto.</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;U.fechaFolha();opcoes[+b.dataset.o].fn();};}
// escolher uma carta numa folha (cemitério, mão, topo do Grimório, mesa)
function escolhe(titulo,cartas,fn){const cx=U.folha('<h3 style="font-size:16px;color:var(--gold2)">'+esc(titulo)+'</h3><div class="gpk">'+cartas.map((c,i)=>'<button class="gpc" data-k="'+i+'">'+U.carta(c,{pele:S.peleA})+'</button>').join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;U.fechaFolha();fn(cartas[+b.dataset.k]);};}
// Ossário: escolhe a carta que sai da mesa e a que entra do cemitério
function trocaComCem(soF,cb){const eu=S.L[0],ms=eu.mesa.filter(m=>!soF||!m.ab);
  escolhe('Qual carta sua sai para o cemitério?',ms.map(m=>m.c),c1=>{const m=ms.find(z=>z.c===c1),cs=eu.cem.slice().sort((a,b)=>b.n-a.n||a.s.localeCompare(b.s));escolhe('Qual carta do cemitério entra?',cs,c2=>cb(m,c2));});}
// opções de cada mágica para o jogador, conforme o planeta
function opsMagia(n,x){const eu=S.L[0],pl=eu.pl,usa=(a,r)=>{usaMagia(S,0,Object.assign({x},a));resp(r);};
  if(n===14){if(pl==='brasao')return[{txt:'Usar agora: +'+eu.mesa.length*(eu.ataca?5:2)+' pontos',pri:true,fn:()=>usa({},'as')}];
    if(pl==='ossario')return[{txt:'Trocar uma carta virada com o cemitério',pri:true,fn:()=>trocaComCem(true,(m,c)=>usa({alvo:m,carta:c},'as'))}];
    if(pl==='mercantia')return[1,2,3,5,eu.moedas].filter((k,i,v)=>k>0&&k<=eu.moedas&&v.indexOf(k)===i).map(k=>({txt:k+(k>1?' moedas':' moeda')+': +'+3*k,pri:k===1,fn:()=>usa({k},'as')}));
    if(pl==='infernia')return[{txt:'Usar agora: +'+vidaPerdida(eu)+' pontos',pri:true,fn:()=>usa({},'as')}];}
  if(n===11){if(pl==='infernia')return INF_J.filter(z=>eu.pag>z[0]).map(z=>({txt:z[0]+' de vida: ×'+z[1],pri:z[0]===1,fn:()=>{ui.equipa=x;ui.eqK=z[0];resp('eq');}}));
    return[{txt:'Equipar uma carta',pri:true,fn:()=>{ui.equipa=x;ui.eqK=0;resp('eq');}}];}
  if(n===12){if(pl==='brasao')return[{txt:'Investida: virar o atacante',pri:true,fn:()=>usa({},'q')}];
    if(pl==='ossario')return[{txt:'Trocar uma carta com o cemitério',pri:true,fn:()=>trocaComCem(false,(m,c)=>usa({alvo:m,carta:c},'q'))}];
    if(pl==='mercantia')return[{txt:'Liquidação: mercado pela metade',pri:true,fn:()=>{usaMagia(S,0,{x});pop('#dEu','Liquidação','f');resp('m');}}];
    if(pl==='infernia')return[1,2,3,4,5].filter(k=>eu.pag>k).map(k=>({txt:k+' de vida: +'+10*k,pri:k===2,fn:()=>usa({k},'q')}));}
  return[];}
// mercado de Mercantia: aberto do começo do turno até a batalha começar
function mercado(){const eu=S.L[0];if(eu.pl!=='mercantia')return;if(!(mercAberto()&&pend)){U.toast('O mercado abre no começo do turno e fecha quando a batalha começa.');return;}
  const q=eu.centro.find(y=>y.c.n===12);
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Mercado</h3><p class="cnota">'+U.ico('moeda')+' '+eu.moedas+(eu.moedas===1?' moeda':' moedas')+(eu.liquida?' · liquidação: tudo pela metade':'')+'</p>'+
    (q&&!eu.liquida?'<button class="bt mkd" data-m="dama">'+U.ico('estrela')+'Usar a Dama: liquidação</button>':'')+
    '<div class="mks">'+MERCADO.map(it=>'<button class="mk" data-m="'+it.id+'"'+(podeComprar(eu,it)?'':' disabled')+'><span>'+esc(it.txt)+'</span><i>'+(eu.liquida?'<s>'+it.p+'</s> ':'')+preco(eu,it)+'</i></button>').join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const id=b.dataset.m;
    if(id==='dama'){usaMagia(S,0,{x:q});U.fechaFolha();pop('#dEu','Liquidação','f');resp('m');return;}
    const it=MERCADO.find(z=>z.id===id),feito=arg=>{if(compraMercado(eu,id,arg,S.rnd)){if(ui.sel)ui.sel=ui.sel.filter(i=>eu.mao.some(c=>c.id===i));pop('#dEu','−'+(it.p&&preco(eu,it))+' moedas','f');}resp('m');};
    U.fechaFolha();
    if(it.pick==='mao')escolhe('Qual carta sai da mão?',maoOrdenada(eu.mao),feito);
    else if(it.pick==='cem')escolhe('Qual carta volta do cemitério?',eu.cem.slice().sort((a,b)=>b.n-a.n),feito);
    else if(it.pick==='topo')escolhe('Fique com uma',eu.deck.slice(-3).reverse(),feito);
    else if(it.pick==='mesa'){const ms=eu.mesa.filter(m=>val(m.c)&&!m.dob);escolhe('Qual carta dobra?',ms.map(m=>m.c),c=>feito(ms.find(m=>m.c===c)));}
    else feito();};}
// lista das jogadas (combos), para consultar a qualquer hora
function combos(){U.folha('<h3 style="font-size:17px;color:var(--gold2)">Jogadas</h3><p class="cnota">pontos da jogada + cartas numéricas que pontuam. Figura (A, J, Q, K) ajuda a formar, mas vale 0.</p><div class="cmbs">'+
  D.JOGADAS.slice(0,9).map((j,i)=>({j,i})).reverse().map(o=>'<div class="cmb"><b>'+esc(o.j.nome)+'</b><span>'+esc(o.j.ex)+'</span><i>'+o.j.f+'</i></div>').join('')+'</div>');}
// retrato da tela: tudo o que está à vista, em dados (vai junto com a observação e permite remontar a tela)
function retrato(){const id=c=>c.id,o=q('#dOver');return{v:VERSAO,t:S.t,vez:S.vez,rod:S.rod||0,vis:S.vis||0,fase:ui.fase||'',txt:ui.txt||'',bts:(ui.bts||[]).map(b=>b.txt),sel:ui.sel||[],magia:!!ui.magia,feitico:!!ui.feitico,
  L:S.L.map(L=>({nome:L.nome,pl:L.pl,pag:L.pag,aposta:L.aposta,extra:L.extra||0,passou:L.passou,trocadas:L.trocadas,ataca:!!L.ataca,investida:!!L.investida,moedas:L.moedas||0,liquida:!!L.liquida,semAum:!!L.semAum,pactoN:L.pactoN||0,furia:L.furia||0,vida0:L.vida0,largou:!!L.largou,deck:L.deck.length,cem:L.cem.length,mao:L.mao.map(id),centro:L.centro.map(x=>({id:x.c.id,t:x.t})),mesa:L.mesa.map(m=>({id:m.c.id,ab:!!m.ab,eq:m.eq||'',mul:m.mul||0,dob:!!m.dob}))})),
  painel:o?o.innerText.replace(/\s+/g,' ').slice(0,400):'',tela:[innerWidth,innerHeight],ua:navigator.userAgent.slice(0,140)};}
// remonta uma tela a partir de um retrato (para ler uma observação recebida)
function remonta(e){vivo++;pend=null;const carta=id=>({id,s:id[0],n:+id.slice(1)});
  S={t:e.t,vez:e.vez,rod:e.rod||0,vis:e.vis||0,rnd:P.rng(1),peleA:U.pele('terrania'),peleB:U.pele('mercantia',true),L:e.L.map(L=>({nome:L.nome,pl:L.pl||'brasao',pag:L.pag,aposta:L.aposta,extra:L.extra||0,passou:L.passou||0,trocadas:L.trocadas||0,ataca:!!L.ataca,investida:!!L.investida,moedas:L.moedas||0,liquida:!!L.liquida,semAum:!!L.semAum,pactoN:L.pactoN||0,pactoPago:0,furia:L.furia||0,vida0:L.vida0,t:e.t,adv:null,largou:L.largou,deck:Array(L.deck||0).fill(0),cem:Array(L.cem||0).fill(0),mao:L.mao.map(carta),centro:L.centro.map(x=>({c:carta(x.id),t:x.t})),mesa:L.mesa.map(m=>({c:carta(m.id),ab:m.ab,eq:m.eq||'',mul:m.mul||0,dob:!!m.dob}))}))};S.L[0].adv=S.L[1];S.L[1].adv=S.L[0];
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
  '<div>'+U.ico('planeta')+'<span>Cada planeta tem um poder e muda o efeito das 4 mágicas. Toque no nome do planeta, ao lado da vida, para ver.</span></div>'+
  '<div>'+U.ico('estrela')+'<span>Mágicas no centro (até '+K.centro+', uma por turno): a Dama é usada antes do embate; Ás e Valete nas cartas 2 e 4; o Rei vale a partir do turno seguinte, e só pode haver um Rei no campo de cada lado.</span></div>'+
  '<div>'+U.ico('baralho')+'<span>O Grimório é o seu baralho; o cemitério guarda os descartes. Toque neles para ver as cartas por naipe. Quando o Grimório acaba, o cemitério é embaralhado e volta.</span></div>'+
  '<div>'+U.ico('info')+'<span>Efeitos e números são provisórios.</span></div></div>';}
const linhaVersao=()=>'<p class="nver"><b>'+VERSAO+'</b><a href="'+ANTERIOR.link+'">anterior: '+ANTERIOR.nome+'</a></p>';
// ficha de um planeta: poder e as 4 mágicas
function fichaPlaneta(pl,extra){const p=PLANETAS[pl];return '<div class="leg" style="margin-top:6px"><div>'+U.ico('escudo')+'<span><i>'+esc(p.lema)+'</i></span></div><div>'+U.ico('planeta')+'<span><b>Poder:</b> '+esc(p.poder)+'</span></div>'+[14,11,12,13].map(n=>'<div>'+U.ico(EF[n].ico)+'<span><b>'+EF[n].letra+' · '+EF[n].tipo+':</b> '+esc(p[n])+'</span></div>').join('')+(extra||'')+'</div>';}
function verPlaneta(l){const L=S.L[l],p=PLANETAS[L.pl];U.folha('<h3 style="font-size:17px;color:var(--gold2)">'+esc(p.nome)+' · '+esc(p.povo)+'</h3><p class="cnota">'+(l?'planeta do adversário':'o seu planeta')+'</p>'+fichaPlaneta(L.pl,L.pl==='ossario'?'<div>'+U.ico('lixo')+'<span>Já passaram pelo cemitério: '+L.passou+' cartas.</span></div>':L.pl==='infernia'?'<div>'+U.ico('livro')+'<span>Vida já perdida: '+vidaPerdida(L)+'. Fúria neste turno: +'+(L.furia||0)+'.</span></div>':L.pl==='mercantia'?'<div>'+U.ico('moeda')+'<span>Moedas guardadas: '+L.moedas+'.</span></div>':''));}
// folha de abertura: escolha do planeta (o adversário fica com outro) e as regras deste rascunho
function abertura(){const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Duelo · rascunho</h3>'+linhaVersao()+'<p class="cnota">Escolha o seu planeta. Toque de novo no escolhido para ver as mágicas.</p><div class="pls">'+
    ORDEM_PL.map(pl=>'<button class="plb'+(pl===S.L[0].pl?' on':'')+'" data-pl="'+pl+'"><b>'+PLANETAS[pl].nome+'</b><span>'+esc(PLANETAS[pl].poder)+'</span></button>').join('')+'</div><div id="plFicha"></div>'+
    '<button class="nreg" data-n="regras">'+U.ico('info')+'<span>Como funciona este rascunho</span></button><div id="nReg" hidden>'+textoRegras()+'</div><div class="fbts"><button class="bt pri" data-n="jogar">'+U.ico('jogar')+'Jogar</button></div>',{fixa:true});
  let meu=S.L[0].pl;cx.onclick=e=>{const b=e.target.closest('[data-pl]');if(b){const pl=b.dataset.pl,f=q('#plFicha',cx);if(pl===meu&&!f.innerHTML)f.innerHTML=fichaPlaneta(pl);else{f.innerHTML=pl===meu?'':fichaPlaneta(pl);}meu=pl;cx.querySelectorAll('.plb').forEach(x=>x.classList.toggle('on',x.dataset.pl===pl));return;}
    if(e.target.closest('[data-n="regras"]')){const r=q('#nReg',cx);r.hidden=!r.hidden;return;}
    if(e.target.closest('[data-n="jogar"]')){U.fechaFolha();const outros=ORDEM_PL.filter(p=>p!==meu);nova(meu,outros[Math.floor(Math.random()*outros.length)]);}};}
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
  // 1. largada: mão completa, quem ataca aposta 2, quem defende aposta 1 (reveza a cada turno, como os blinds)
  ui={fase:'largada',sel:[]};inicioTurno(S,S.rnd);const at=S.vez;
  diz((at===0?'Você ataca: aposta '+K.larga.ataca:'Você defende: aposta '+K.larga.defende)+(eu.furia?' · fúria +'+eu.furia:'')+(eu.pl==='mercantia'?' · +1 moeda':''));if(ele.furia)pop('#dEle','fúria +'+ele.furia,'m');await pausa(1400);if(fora())return;
  // 2. centro: as mágicas (figuras) ficam abertas, até 6 de cada lado, uma por turno
  ui.fase='centro';
  for(;;){const pos=!podeCentro(eu,t)&&eu.centro.some(x=>x.t===t);if(!pos&&!(eu.mao.some(fig)&&podeCentro(eu,t)))break;
    diz(pos?'Mágica posta (uma por turno)':'Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  const pos=IA.centro(ele,t);pos.forEach(c=>poeCentro(ele,c,t));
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
  // 5. feitiços: a Dama é usada agora, antes do embate começar (o mercado de Mercantia ainda está aberto)
  ui.fase='feitico';S.vis=0;
  for(;;){if(!eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12))&&!mercAberto())break;diz(eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12))?'Feitiço: toque em uma Dama do centro':'Mercado aberto até a batalha',[{txt:'Seguir',pri:true,ico:'jogar'}],{feitico:true});const r=await espera();if(fora())return;if(r==='b0')break;if(r==='q'){diz('',[],{feitico:true});pop('#pEu','Dama','f');await pausa(500);if(fora())return;}}
  const fm=IA.mercado(S,1);if(fm.length){diz('Ele usou o mercado'+(fm.includes('liquida')?' com a Dama':''));pop('#dEle','mercado','m');await pausa(1200);if(fora())return;}
  for(const a of IA.feitico(S,1,S.rnd)){usaMagia(S,1,a);diz(ele.pl==='brasao'?'Ele usa a Dama: Investida, vira o atacante':ele.pl==='ossario'?'Ele troca uma carta com o cemitério':'Ele fez um pacto oculto');pop('#dEle','Dama','m');await pausa(1400);if(fora())return;}
  // 6. revelação: uma carta de cada por rodada, primeiro a de quem ataca
  // 6. revelação: 5 rodadas, mesmo com menos cartas (o outro não sabe quantas há). Em cada uma: abre, mágica e aposta
  ui.fase='revelar';S.vis=0;let acabou=false;
  for(let k=0;k<K.max&&!acabou;k++){S.rod=k+1;
    for(const l of [at,1-at]){const m=S.L[l].mesa[k];diz(l?'Ele abre a carta '+(k+1):m?'Você abre a carta '+(k+1):'Seu lugar '+(k+1)+' está vazio');await pausa(520);if(fora())return;if(m)m.ab=true;if(l===1&&!m)pop('#dEle','lugar vazio','m');desenha();await pausa(480);if(fora())return;}
    S.vis=k+1;desenha();await magia(at);if(fora())return;acabou=await janela(at);if(fora())return;}
  const largou=eu.largou||ele.largou;
  if(!largou){S.rod=6;S.L.forEach(L=>L.mesa.forEach(m=>{m.ab=true;}));}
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
    const op=eu.semAum?[]:K.aumentos.filter(x=>x<=max);diz(eu.semAum?'Aposta: o mercado dele travou os seus aumentos':'Aposta: aumentar ou passar?',[{txt:'Passar'}].concat(op.map(x=>({txt:'+'+x,ico:'aposta',pri:x===op[0]}))));const i=await botao();return i<0?-1:i?op[i-1]:0;};
  let quem=v,x=await abre(v);if(x<0)return true;if(!x){quem=1-v;x=await abre(quem);if(x<0)return true;if(!x)return false;}
  aposta(S.L[quem],x);let iaSubiu=false;
  for(;;){const r=1-quem,R=S.L[r],pode=!R.semAum&&Math.min(R.pag-x,S.L[quem].pag)>=K.reaumento;let d;
    if(r===1){diz('Você aumentou '+x+'...');await pausa(800);if(meu!==vivo)return true;d=IA.paga(S,1,x,S.rnd);if(d==='aumenta'&&(!pode||iaSubiu))d='paga';if(d==='aumenta')iaSubiu=true;}
    else{const bs=[{txt:'Correr · −'+custoCorrer(S,0),ico:'correr'},{txt:'Pagar '+x,pri:true,ico:'aposta'}];if(pode)bs.push({txt:'Pagar e +'+K.reaumento,ico:'aposta'});
      diz('Ele aumentou '+x,bs);const i=await botao();if(i<0)return true;d=['corre','paga','aumenta'][i];}
    if(d==='corre'){R.largou=true;if(r===1){diz('Ele correu');await pausa(900);}return true;}
    aposta(R,x);if(d==='paga'){if(r===1){diz('Ele pagou');await pausa(700);}return false;}
    x=aposta(R,K.reaumento);quem=r;if(r===1){diz('Ele pagou e aumentou '+x);await pausa(800);if(meu!==vivo)return true;}}}
// rodada de mágica: quem ataca usa primeiro. Vale Ás e Valete, com o efeito do planeta.
async function magia(v){const eu=S.L[0],meu=vivo;
  for(const l of [v,1-v]){
    if(l===1){for(const a of IA.magia(S,1)){const ehJ=a.x.c.n===11;usaMagia(S,1,a);diz(ehJ?'Ele usa o Valete no '+U.rotulo(a.alvo.c.n)+(a.k?' (pagou '+a.k+' de vida)':''):'Ele usa o Ás'+(a.carta?': troca uma carta com o cemitério':a.k?': gasta '+a.k+(a.k>1?' moedas':' moeda'):''));pop('#pEle',ehJ?'Valete':'Ás','m');await pausa(1300);if(meu!==vivo)return;}continue;}
    let aviso='';for(;;){const tem=eu.centro.some(x=>(x.c.n===14||x.c.n===11)&&podeMagia(S,0,x.c.n));if(!tem&&!ui.equipa)break;
      if(ui.equipa)diz('Toque na carta que recebe o equipamento',[{txt:'Cancelar'}],{magia:true,equipa:ui.equipa});
      else diz('Mágica: toque em um Ás ou Valete do centro',[{txt:'Seguir',pri:true,ico:'jogar'}],{magia:true});
      if(aviso){pop('#pEu',aviso,'f');aviso='';}
      const r=await espera();if(meu!==vivo)return;
      if(r==='as')aviso='Ás';else if(r==='eqok')aviso='Valete';
      else if(r==='b0'){if(ui.equipa){ui.equipa=null;continue;}break;}}
    if(aviso){diz('');pop('#pEu',aviso,'f');await pausa(700);if(meu!==vivo)return;}}}
function mostraFim(res){let h='<div class="painel"><h3>'+(res.venc===0?'Você venceu o turno':res.venc===1?'Ele venceu o turno':'Empate')+'</h3><div class="linhas">';
  if(res.largou>=0)h+='<div class="ln"><span>'+(res.largou===0?'Você correu':'Ele correu')+'</span><b>'+(res.largou===0?'você':'ele')+' −'+res.perde+'</b></div><div class="ln det"><span>aposta '+res.aposta[res.largou]+' + '+res.fuga+' por correr</span></div>';
  else{h+='<div class="ln"><span>Você · '+esc(res.p[0].nome)+'</span><b>'+res.tot[0]+'</b></div><div class="ln"><span>Ele · '+esc(res.p[1].nome)+'</span><b>'+res.tot[1]+'</b></div>';
    res.pacto.forEach((x,i)=>{if(x)h+='<div class="ln"><span>'+(i?'Ele':'Você')+' · pacto oculto: pagou '+x+' de vida</span><b>+'+10*x+'</b></div>';});
    if(res.venc>=0)h+='<div class="ln"><span>Quem perde, perde a aposta</span><b>'+(res.venc===0?'ele':'você')+' −'+res.perde+'</b></div>'+res.rei.map(r=>'<div class="ln det"><span>'+esc(r)+'</span></div>').join('')+'<div class="ln det"><span>apostas: você '+res.aposta[0]+' · ele '+res.aposta[1]+'. Quem vence recebe a sua de volta.</span></div>';
    else h+='<div class="ln det"><span>cada um recebe a aposta de volta</span></div>';}
  res.moedas.forEach((x,i)=>{if(x)h+='<div class="ln det"><span>'+(i?'Ele ganhou ':'Você ganhou ')+x+(x>1?' moedas':' moeda')+'</span></div>';});
  h+='</div><div class="bts"><button class="bt pri" data-b="0">Seguir</button></div></div>';
  ui.txt='';ui.bts=[];desenha();const o=document.createElement('div');o.id='dOver';o.innerHTML=h;q('#duelo').appendChild(o);return espera();}
function fimPartida(ganhei){ui={fase:'acabou',sel:[],txt:'',bts:[]};desenha();const o=document.createElement('div');o.id='dOver';
  o.innerHTML='<div class="painel"><h3'+(ganhei?'':' class="d"')+'>'+(ganhei?'Vitória':'Derrota')+'</h3><p>'+(ganhei?'A vida dele acabou':'A sua vida acabou')+' no turno '+S.t+'.</p><div class="bts"><button class="bt pri" data-a="novo">Jogar de novo</button></div></div>';q('#duelo').appendChild(o);}

function nova(plA,plB){vivo++;plA=plA||(/[?&]pl=(\w+)/.exec(location.search)||[])[1]||(S&&S.L[0].pl)||'brasao';plB=plB||(/[?&]adv=(\w+)/.exec(location.search)||[])[1]||(S&&S.L[1].pl)||'ossario';if(!PLANETAS[plA])plA='brasao';if(!PLANETAS[plB])plB='ossario';const rnd=P.rng((Date.now()^(Math.random()*1e9))>>>0);
  S={t:1,vez:0,rod:0,rnd,L:[novoLado('Você',plA,rnd),novoLado(PLANETAS[plB].povo,plB,rnd)],peleA:U.pele(plA),peleB:U.pele(plB,true)};S.L[0].adv=S.L[1];S.L[1].adv=S.L[0];ui={fase:'',sel:[]};pend=null;
  G._duelo={get S(){return S;},K,get ui(){return ui;},retrato,remonta,VERSAO};turno();}
function toque(e){const t=e.target;if(!S)return;const a=t.closest('[data-a]');
  if(a){const k=a.dataset.a;if(k==='info')regras();else if(k==='combos')combos();else if(k==='grim')verGrimorio();else if(k==='planeta')verPlaneta(+a.dataset.l);else if(k==='merc')mercado();else if(k==='ordem'){ordemMao=ordemMao==='num'?'naipe':'num';desenha();}else if(k==='novo')nova();else if(k==='sair')location.href='./';return;}
  const b=t.closest('[data-b]');if(b){resp('b'+b.dataset.b);return;}
  const eu=S.L[0],ct=t.closest('[data-ct]');
  if(ct){const l=+ct.dataset.l,x=S.L[l].centro.find(y=>y.c.id===ct.dataset.ct);if(!x)return;const op=[],n=x.c.n;
    if(l===0&&pend&&!ui.equipa&&podeMagia(S,0,n)&&((ui.magia&&(n===14||n===11))||(n===12&&(ui.feitico||(eu.pl==='mercantia'&&mercAberto())))))op.push(...opsMagia(n,x));
    if(l===0&&ui.fase==='centro'&&x.t===S.t)op.push({txt:'Voltar para a mão',fn:()=>{eu.centro=eu.centro.filter(y=>y!==x);eu.mao.push(x.c);resp('ct');}});
    infoCarta(x.c,op,l);return;}
  const ma=t.closest('[data-ma]');if(ma&&ui.equipa&&+ma.dataset.l===0){const m=eu.mesa[+ma.dataset.ma];if(m&&equipaveis(eu,S.t).includes(m)){usaMagia(S,0,{x:ui.equipa,alvo:m,k:ui.eqK});ui.equipa=null;resp('eqok');}return;}
  const w=t.closest('#dMao .dmc'),c=w&&q('.carta',w);if(!c)return;const id=c.dataset.id,carta=eu.mao.find(x=>x.id===id);if(!carta)return;
  if(ui.fase==='centro'){if(fig(carta)&&!podeCentro(eu,S.t)){U.toast('Só uma mágica por turno no centro.');return;}if(fig(carta)&&podeCentro(eu,S.t))infoCarta(carta,[{txt:'Colocar no centro',pri:true,fn:()=>{poeCentro(eu,carta,S.t);resp('ct');}}],0);return;}
  if(ui.fase==='troca'||ui.fase==='montar'){const tr=ui.fase==='troca',lim=tr?K.trocaMax:K.max,i=ui.sel.indexOf(id);if(i>=0)ui.sel.splice(i,1);else if(ui.sel.length<lim&&(!tr||!custoTroca(ui.sel.length+1)||custoTroca(ui.sel.length+1)<eu.pag))ui.sel.push(id);resp('sel');}}
function inicia(){const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:'ui/mesa.webp'});t.addEventListener('click',toque);nova();if(!rapido())abertura();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})(typeof window!=='undefined'?window:globalThis);
