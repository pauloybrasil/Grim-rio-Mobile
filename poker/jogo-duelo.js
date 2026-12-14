// Poker do Grimório · DUELO (rascunho do modo novo, página separada: não mexe no jogo publicado)
// A cada turno um lado ataca (aposta 2) e o outro defende (aposta 1), revezando. Quem perde o embate perde a aposta inteira.
// O adversário não sabe quantas cartas você baixou (a mesa mostra sempre 5 lugares virados); as 5 rodadas são de mágica e de aposta.
// d9: onze planetas, cada um com poder e mágicas tirados da sua ideologia; figuras (A, J, Q, K) valem 10 no embate.
(function(G){
'use strict';
const NO=typeof module!=='undefined'&&module.exports;
const D=NO?require('./dados.js'):G.PKD,P=NO?require('./motor.js'):G.PK;

// ---------- números do rascunho (provisórios: a calibragem vem depois, com simulação) ----------
const VERSAO='d42-nexo',ANTERIOR={nome:'d41-resposta',link:'duelo-d41.html'};
const K={pag:20,mao:8,max:5,centro:6,porTurno:1,trocaMax:5,larga:{ataca:2,defende:1},fuga:0,esgota:5,aumentos:[1,2,3],reaumento:2,chute:7,maoTeto:12};
// quando cada mágica é usada (o efeito vem do planeta)
const EF={
  14:{letra:'A',tipo:'Instantânea',ico:'raio',quando:'Use em qualquer rodada da revelação, depois que a primeira carta abre. Vale uma vez.'},
  11:{letra:'J',tipo:'Equipamento',ico:'artefato',quando:'Use em qualquer rodada da revelação, numa carta sua já aberta. Vale uma vez.'},
  12:{letra:'Q',tipo:'Feitiço',ico:'estrela',quando:'Use a qualquer momento do turno, desde as mágicas no centro. Vale uma vez.'},
  13:{letra:'K',tipo:'Encantamento',ico:'livro',quando:'Vale assim que entra no campo, no mesmo turno, e fica até o fim. Pode haver mais de um Rei no campo: o primeiro vale inteiro e cada Rei a mais soma um reforço menor.'}};
const fig=c=>c.n>10,val=c=>c?(c.n<=10?c.n:10):0;
// ---------- planetas: ideologia, poder passivo e o efeito de cada mágica (A, J, Q, K) ----------
const PLANETAS={
  brasao:{nome:'Brasão',povo:'Guerreiros',lema:'Sempre ao ataque; honra é ir pra cima.',poder:'Na defesa, nada. Atacando, +3 pontos por carta sua no embate.',
    14:'+2 pontos por carta sua no embate; atacando, +5 por carta.',11:'Dobra a força da carta equipada; atacando, triplica.',
    12:'Investida: antes da batalha começar, você vira o atacante neste turno, e o poder e as outras mágicas passam a valer como ataque.',13:'Toda vez que você vence atacando, o adversário perde 2 de vida a mais, e você ganha esses 2. Cada Rei a mais: mais 1 de vida.'},
  ossario:{nome:'Ossário',povo:'Necromantes',lema:'Nada morre de verdade; o cemitério é força.',poder:'+1 ponto para cada 4 cartas que já passaram pelo seu cemitério.',
    14:'Na batalha, troque uma carta sua do embate, aberta ou fechada, por uma do seu cemitério.',11:'Ossos do Mesmo Sangue: a carta equipada ganha +1 por carta do mesmo naipe dela no seu cemitério.',
    12:'Exumação: até 2 cartas do seu cemitério voltam para a sua mão.',13:'Toda vez que você vence, as cartas do embate do adversário contam para o seu cemitério. Cada Rei a mais: +2 no total do embate.'},
  mercantia:{nome:'Mercantia',povo:'Mercadores',lema:'Tudo tem preço; a aposta é o ouro.',poder:'Ganha 1 moeda por turno; vencendo, mais 1. As moedas compram no mercado, aberto até a batalha começar.',
    14:'Na batalha, gaste moedas: cada uma dá +3 pontos.',11:'Moeda de Ouro: pague 2 moedas e a carta equipada dobra.',
    12:'Liquidação: antes da batalha, tudo no mercado custa metade (arredondado para cima). Na batalha, +2 pontos por moeda guardada.',13:'Toda vez que você vence, ganha moedas iguais à sua aposta do turno. Cada Rei a mais: mais 1 moeda.'},
  infernia:{nome:'Inférnia',povo:'Demônios',lema:'Poder agora, preço depois.',poder:'Para cada ponto de vida que você perdeu num turno, +10 pontos no turno seguinte (a vida perdida correndo não conta).',
    14:'+1 ponto por ponto de vida que você já perdeu na partida.',11:'Pague vida para multiplicar a carta equipada: 1 dobra, 3 triplica, 6 quadruplica, 10 quintuplica.',
    12:'Pacto oculto: pague vida em segredo; cada ponto vale +10. Só aparece no fim do embate.',13:'+1 ponto para cada 2 de vida que você já perdeu, enquanto o Rei estiver no campo. Cada Rei a mais: +1 ponto a cada 4 de vida perdida.'},
  corsaria:{nome:'Corsária',povo:'Piratas',lema:'O que é seu é meu.',poder:'Toda vez que você vence, uma carta aleatória da mão do adversário vira prisioneira no seu convés (sem limite).',
    14:'Saque: na batalha, uma carta sua e uma carta aberta dele saem do embate e vão para o seu convés.',11:'A carta equipada multiplica pelos prisioneiros iguais a ela (mesmo número ou letra): 1 dobra, 2 triplica, e assim por diante.',
    12:'Recrutar: um prisioneiro do convés passa para a sua mão.',13:'Bandeira Negra: +1 ponto por prisioneiro no convés, enquanto o Rei estiver no campo. Cada Rei a mais: +1 ponto a cada 2 prisioneiros.'},
  terrania:{nome:'Terrânia',povo:'Humanos',lema:'Estratégia: observar, ler o adversário e agir na hora certa.',poder:'Depois das trocas, você vê 3 cartas aleatórias da mão do adversário. Se uma delas for para a mesa, você continua vendo.',
    14:'Na batalha, você vê a próxima carta virada do adversário.',11:'Formação: a carta equipada vale a força dela vezes o número de cartas iguais a ela (mesmo número ou letra) no seu embate, contando ela mesma: com três 9, vale 3×9.',
    12:'Reconhecimento: você vê a mão inteira do adversário. Usada antes de ele baixar as cartas, as que forem para a mesa continuam à vista.',13:'Comando: você sempre abre a carta depois dele (e depois da aposta), mesmo atacando. Com dois Reis ou mais, cada Rei soma +2 no total do embate (até +8 com quatro).'},
  verdelia:{nome:'Verdélia',povo:'Elfas e Anões',lema:'A vida se renova; a vida é a força.',poder:'Começa com 15 de vida e recupera 1 de vida no começo de cada turno.',
    14:'Força da Raiz: soma ao total a sua vida atual (até 20), sem perder vida.',11:'Seiva Viva: a carta equipada passa a valer a sua vida atual (até 20).',
    12:'Colheita: se você vencer este embate, leva o dobro da aposta que o outro perdeu.',13:'Árvore da Vida: recupera 2 de vida por turno, em vez de 1. Cada Rei a mais: mais 1 de vida por turno.'},
  pelagia:{nome:'Pelágia',povo:'Oceânicos',lema:'A maré leva e devolve; nada fica no lugar.',poder:'Maré: atacando (cheia), +2 pontos por carta no embate; defendendo (vazante), uma troca extra de cartas.',
    14:'Refluxo: uma carta sua já aberta volta para a mão, e outra da mão entra no lugar dela.',11:'Tridente: atacando, a carta equipada dobra; defendendo, ela volta para a sua mão depois do embate.',
    12:'Maré Alta: você devolve a mão ao Grimório e compra a mesma quantidade.',13:'Maré Eterna: a maré fica sempre cheia, com +2 por carta mesmo defendendo. Cada Rei a mais: +2 no total do embate.'},
  saharion:{nome:'Sahárion',povo:'Nômades',lema:'Nada é o que parece; miragem e blefe.',poder:'Areia Movediça: defendendo, cada carta do adversário no embate perde 2 de força.',
    14:'Miragem: escolha uma carta da mão; ela aparece no lugar da sua próxima carta que abrir. No fim do embate vale a verdadeira.',11:'Uniforme Roubado: a carta equipada copia o número ou o naipe de uma carta já aberta.',
    12:'Areia nos Olhos: o adversário vê só a primeira carta que você abre; as outras ficam cobertas até o fim do embate.',13:'Deserto Sem Fim: a Areia Movediça vale também quando você ataca. Cada Rei a mais: +2 no total do embate.'},
  ignea:{nome:'Ígnea',povo:'Elementais',lema:'Firme como rocha; quem aguenta, vence.',poder:'Rocha Viva: defendendo, +3 pontos por carta sua. Vencendo na defesa, o adversário perde só metade da aposta.',
    14:'Tremor: defendendo, o bônus de defesa das suas cartas dobra neste embate.',11:'Escudo de Obsidiana: defendendo, a carta equipada dobra a força.',
    12:'Erupção: defendendo, se você vencer, o adversário perde a aposta inteira.',13:'Coração do Vulcão: a Rocha Viva dá +5 por carta, em vez de +3. Cada Rei a mais: +2 no total do embate.'},
  nexo:{nome:'Nexo',povo:'Ciborgues',lema:'O corpo é peça; tudo se aperfeiçoa.',poder:'Linha de Montagem: você ganha 1 módulo no começo de cada turno.',
    14:'Sobrecarga: na batalha, gaste módulos; cada um dá +4 pontos.',11:'Acoplar: prenda módulos na carta equipada; cada um dá um terço da força dela, arredondado (num 10, +3; num 5, +2). Quando ela vai para o cemitério, os módulos voltam para você.',
    12:'Fábrica: neste turno, cada carta que você trocar vira 1 módulo. Use antes da troca.',13:'Núcleo: você ganha mais 1 módulo por turno, enquanto o Rei estiver no campo. Cada Rei a mais: mais 1 módulo por turno.'},
  dracaria:{nome:'Dracária',povo:'Dragões',lema:'O dragão luta sozinho.',poder:'Solitário: quanto menos cartas no embate, mais forte: +12 com 1 carta, +8 com 2, +4 com 3.',
    14:'Bola de Fogo: a carta aberta mais forte dele perde metade da força. Outra Bola de Fogo no mesmo turno queima a próxima mais forte.',11:'Coração de Dragão: a carta equipada passa a valer 20.',
    12:'Sete Cabeças: neste turno, cada carta a menos que você tiver no embate, em relação às cartas abertas dele, dá +5.',13:'Dragão Ancestral: o bônus do Solitário dobra, enquanto o Rei estiver no campo. Cada Rei a mais: mais um quarto do Solitário (+3, +2 ou +1).'},
  feralia:{nome:'Ferália',povo:'Animais',lema:'A força está na mistura das espécies.',poder:'Matilha Variada: +2 por naipe diferente entre as suas cartas no embate (até +8).',
    14:'Bote: a carta aberta mais fraca dele sai do embate.',11:'Presa do Primeiro Lobo: a carta equipada ganha +3 por carta sua de naipe diferente do dela.',
    12:'Quimera: neste turno, cada carta sua conta como de um naipe diferente (Matilha: +2 por carta; Valete: +3 por cada outra carta).',13:'Totem: o bônus da Matilha Variada dobra, enquanto o Rei estiver no campo. Cada Rei a mais: mais um quarto da Matilha (até +2).'},
  aurea:{nome:'Áurea',povo:'Anjos',lema:'Proteger e salvar; nada se perde de verdade.',poder:'Graça: quando você perde um embate, perde 1 de vida a menos.',
    14:'Juízo: uma carta aberta dele perde o Valete e todos os efeitos de mágica e volta ao valor normal.',11:'Lança da Aurora: a carta equipada ganha +5, e as mágicas dele não a afetam (Bola de Fogo, Bote, Saque, Juízo).',
    12:'Véu da Luz: neste turno, se você perder o embate, perde só 1 de vida.',13:'Salvação: depois de cada embate, a sua carta mais forte volta para a mão em vez de ir para o cemitério. Cada Rei a mais: +2 no total do embate.'},
  micora:{nome:'Micora',povo:'Micélio',lema:'Cresce devagar e se espalha por tudo.',poder:'Micélio: você ganha 1 esporo no começo de cada turno; cada esporo guardado dá +1 no total do embate.',
    14:'Nuvem de Esporos: gaste esporos; cada um tira 2 de força da carta aberta mais forte dele.',11:'Brotar: a carta equipada ganha +3 por carta sua do mesmo naipe dela no embate.',
    12:'Surto: neste turno, os esporos valem o dobro no total.',13:'Colônia: você ganha 2 esporos por turno em vez de 1, enquanto o Rei estiver no campo. Cada Rei a mais: mais 1 esporo nos turnos pares.'},
  arcania:{nome:'Arcânia',povo:'Magos',lema:'Saber é poder; mão cheia é força.',poder:'Começa com 6 cartas na mão. No começo do turno, antes de comprar, vê as 3 cartas do topo do Grimório e manda as que quiser para o fundo.',
    14:'Explosão Arcana: descarte cartas da mão; cada uma dá +3 pontos.',11:'Espelho Arcano: a carta equipada conta duas vezes na jogada (faz par com ela mesma; uma dupla vira trinca). A força soma uma vez.',
    12:'Conjuração: neste turno você pode pôr quantas mágicas quiser no centro.',13:'A sua mão cresce 1 carta a cada turno (até '+K.maoTeto+'), enquanto o Rei estiver no campo. Cada Rei a mais: a mão cresce mais 1 por turno.'}};
const ORDEM_PL=['brasao','ossario','mercantia','infernia','corsaria','terrania','verdelia','pelagia','saharion','ignea','arcania','nexo','dracaria','feralia','aurea','micora'];
const INF_J=[[1,2],[3,3],[6,4],[10,5]];   // Valete de Inférnia: [vida paga, multiplica]
// Damas que podem ser usadas do começo do turno até a batalha (as outras, depois de baixar as cartas)
const DAMA_CEDO=['mercantia','corsaria','pelagia','arcania','nexo'];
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
const VIDA0=pl=>pl==='verdelia'?15:K.pag;
// pls: o planeta de cada naipe [Copas, Ouros, Espadas, Paus]; o principal é o de Copas (1, 2 ou 4 planetas)
function novoLado(nome,pl,rnd,pls){pls=pls&&pls.length===4?pls:[pl,pl,pl,pl];return{nome,pl,pls,pag:VIDA0(pl),deck:P.embaralha(P.baralho(1),rnd),cem:[],passou:0,trocadas:0,mao:[],centro:[],mesa:[],extra:0,largou:false,aposta:0,t:1,adv:null,
  maoMax:pl==='arcania'?6:K.mao,conves:[],espia:[],ataca:false,investida:false,moedas:0,liquida:false,semAum:false,pactoN:0,pactoPago:0,furia:0,vida0:VIDA0(pl),
  veMao:false,tremor:false,erupcao:false,colheita:false,areia:false,semLimite:false,viuVazio:[],modulos:0,fabrica:false,seteCab:false,quimera:false,veu:false,esporos:0,surto:false};}
// manda cartas ao cemitério; o Ossário conta tudo o que já passou por lá
function paraCem(L,cs){L.cem.push(...cs);L.passou+=cs.length;}
// compra do Grimório; quando ele acaba, o cemitério é embaralhado e vira o Grimório
// Grimório acabou: o cemitério é embaralhado e volta a ser o Grimório, mas o dono perde vida: 5 na 1ª volta, 10 na 2ª, 15 na 3ª…
const danoVolta=L=>K.esgota*((L.voltas||0)+1);
function compra(L,rnd,ate){ate=ate==null?L.maoMax:ate;while(L.mao.length<ate){if(!L.deck.length){if(!L.cem.length)break;const d=Math.min(danoVolta(L),L.pag);L.voltas=(L.voltas||0)+1;L.avisado=false;L.pag-=d;L.perdeu=(L.perdeu||0)+d;L.esgotou=(L.esgotou||0)+d;L.deck=P.embaralha(L.cem,rnd);L.cem=[];}L.mao.push(L.deck.pop());}}
// o Rei vale assim que entra no campo, no mesmo turno
const reiAtivo=(L,turno)=>L.centro.some(x=>x.c.n===13&&x.t<=(turno==null?L.t:turno));
const vidaAtual=L=>L.pag+L.aposta;
// vida perdida de verdade na partida (o que já saiu da barra), mesmo com a vida acima de 20
const vidaPerdida=L=>(L.perdeu||0)+Math.max(0,(L.vida0==null?L.pag+L.aposta:L.vida0)-L.pag-L.aposta);
const curar=(L,v)=>{const x=Math.max(0,Math.min(v,K.pag-L.pag-L.aposta));L.pag+=x;return x;};
const naMesa=L=>L.mesa.filter(m=>m&&!m.fora);
// planeta de uma carta pelo naipe; tem: o planeta está em algum naipe; reiDe: o Rei ativo é daquele planeta
const NIX={C:0,O:1,E:2,P:3};
const naipePl=(L,c)=>(L.pls||[L.pl,L.pl,L.pl,L.pl])[NIX[c&&c.s]||0];
const tem=(L,p)=>(L.pls||[L.pl]).includes(p);
// quantos Reis do planeta p já valem; o primeiro dá o efeito inteiro e cada Rei a mais (reisMais) dá um reforço menor
const reisDe=(L,p,turno)=>{const t=turno==null?L.t:turno;return L.centro.filter(x=>x.c.n===13&&x.t<=t&&naipePl(L,x.c)===p).length;};
const reiDe=(L,p,turno)=>reisDe(L,p,turno)>0;
const reisMais=(L,p,turno)=>Math.max(0,reisDe(L,p,turno)-1);
const REI_FIXO=['terrania','pelagia','saharion','ossario','aurea','ignea'];
const planetasDe=L=>[...new Set(L.pls||[L.pl])];
// poder passivo: o de cada carta vem do planeta do naipe dela; os poderes da mesa inteira (Ossário, Inférnia) só do principal
function poderCarta(L,c){switch(naipePl(L,c)){case 'brasao':return L.ataca?3:0;case 'pelagia':return L.ataca||reiDe(L,'pelagia')?2:0;
  case 'ignea':return L.ataca?0:(reiDe(L,'ignea')?5:3)*(L.tremor?2:1);}return 0;}
function poderMesa(L){return L.pl==='ossario'?Math.floor(L.passou/4):L.pl==='infernia'?(L.furia||0):L.pl==='micora'?(L.esporos||0)*(L.surto?2:1):0;}
// Dracária: Solitário (poucas cartas, mais força; o Rei dobra) e Sete Cabeças (Dama: +5 por carta a menos que as abertas dele)
const SOLIT={1:12,2:8,3:4};
function solitario(L,n){if(L.pl!=='dracaria')return 0;const b=SOLIT[n]||0;return b*(reiDe(L,'dracaria')?2:1)+reisMais(L,'dracaria')*Math.ceil(b/4);}
function seteCabecas(L,n){if(!L.seteCab||!L.adv)return 0;const ab=naMesa(L.adv).filter(m=>m.ab).length;return 5*Math.max(0,ab-n);}
// Ferália: Matilha Variada (+2 por naipe diferente, até +8; com a Quimera, +2 por carta; o Rei dobra)
function matilha(L,cs){if(L.pl!=='feralia'||!cs.length)return 0;const n=L.quimera?cs.length:Math.min(4,new Set(cs.map(c=>c.s)).size);const b=2*n;return b*(reiDe(L,'feralia')?2:1)+reisMais(L,'feralia')*Math.floor(b/4);}
// Valete de Ferália: cartas suas de naipe diferente da equipada (com a Quimera, todas as outras)
let MS_CTX=null;
function mesmoNaipe(L,m){const c=cartaDe(m);return (MS_CTX||naMesa(L)).filter(x=>x!==m&&!x.fora&&cartaDe(x).s===c.s).length;}
function feraliaOutros(L,m){const c=cartaDe(m),o=(MS_CTX||naMesa(L)).filter(x=>x!==m&&!x.fora);return L.quimera?o.length:o.filter(x=>cartaDe(x).s!==c.s).length;}
function poder(L,cs){if(!cs.length)return 0;return cs.reduce((s,c)=>s+poderCarta(L,c),0)+poderMesa(L)+solitario(L,cs.length)+matilha(L,cs);}
function reiPontos(L){if(reiDe(L,'infernia')){const v=vidaPerdida(L);return Math.floor(v/2)+reisMais(L,'infernia')*Math.floor(v/4);}if(reiDe(L,'corsaria')){const n=L.conves.length;return n+reisMais(L,'corsaria')*Math.floor(n/2);}
  // Terrânia: com dois Reis ou mais, cada Rei soma +2 (2 Reis +4, 3 Reis +6, 4 Reis +8)
  if(L.pl==='terrania'){const n=reisDe(L,'terrania');return n>=2?2*n:0;}
  if(REI_FIXO.includes(L.pl))return 2*reisMais(L,L.pl);return 0;}
// Sahárion do outro lado: Areia Movediça tira 2 de cada carta (1 se Sahárion não for o principal); defendendo, ou sempre com o Rei de Sahárion
function areiaMov(L,cs){const A=L.adv;if(!A||!tem(A,'saharion')||!(!A.ataca||reiDe(A,'saharion')))return 0;return -(A.pl==='saharion'?2:1)*cs.length;}
// de onde vem o bônus, parte por parte (para explicar na tela)
function partesBonus(L,cs){if(!cs.length)return[];const r=[],rp=reiPontos(L),ar=areiaMov(L,cs),pm=poderMesa(L);
  planetasDe(L).forEach(p=>{const v=cs.filter(c=>naipePl(L,c)===p).reduce((s,c)=>s+poderCarta(L,c),0);if(v){const um=planetasDe(L).length===1,n=cs.filter(c=>naipePl(L,c)===p&&poderCarta(L,c)).length;r.push([PLANETAS[p].nome+' · '+PLANETAS[p].poder.split(':')[0]+' ('+n+(n>1?' cartas':' carta')+(um?'':' de '+NOME_NAIPES(L,p))+')',v]);}});
  if(pm)r.push([PLANETAS[L.pl].nome+': '+(L.pl==='ossario'?'1 a cada 4 cartas que passaram pelo cemitério ('+L.passou+')':L.pl==='micora'?L.esporos+' esporos'+(L.surto?' (Surto: dobro)':''):'fúria do turno anterior'),pm]);
  {const mt=matilha(L,cs);if(mt)r.push(['Ferália, Matilha Variada'+(L.quimera?' (Quimera)':''),mt]);const so=solitario(L,cs.length),sc=seteCabecas(L,cs.length);if(so)r.push(['Dracária, Solitário ('+cs.length+(cs.length>1?' cartas':' carta')+')',so]);if(sc)r.push(['Sete Cabeças',sc]);}
  if(rp){const k=L.centro.find(x=>x.c.n===13);r.push(['Rei de '+PLANETAS[naipePl(L,k.c)].nome,rp]);}if(L.extra)r.push(['Mágicas e mercado deste turno',L.extra]);if(L.pactoPago)r.push(['Pacto oculto',10*L.pactoPago]);
  if(ar)r.push(['Areia Movediça de Sahárion ('+cs.length+' cartas)',ar]);return r;}
const NOMES_N={C:'Copas',O:'Ouros',E:'Espadas',P:'Paus'};
function NOME_NAIPES(L,p){return ['C','O','E','P'].filter((s,i)=>(L.pls||[])[i]===p).map(s=>NOMES_N[s]).join(' e ')||'';}
// tudo o que entra além da jogada e das cartas
function bonusDe(L,cs){return cs.length?poder(L,cs)+seteCabecas(L,cs.length)+reiPontos(L)+(L.extra||0)+10*(L.pactoPago||0)+areiaMov(L,cs):0;}
// a carta que conta: a do lugar, ou a cópia do Uniforme Roubado; vis=true mostra a miragem de Sahárion
function cartaDe(m,vis){if(vis&&m.mir)return m.mir;return m.cop?{id:m.c.id,s:m.cop.s||m.c.s,n:m.cop.n||m.c.n}:m.c;}
// Terrânia: a carta dobra se for mais forte que todas as cartas abertas do adversário
// Valete do Nexo: cada módulo acoplado dá um terço da força da carta, arredondado (no mínimo 1)
const moduloVale=c=>Math.max(1,Math.round(val(c)/3));
// Valete de Terrânia: cartas iguais à equipada (mesmo número ou letra) no embate do dono, contando ela mesma; a carta vale vezes esse número
const iguaisCampo=(L,m)=>{const n=cartaDe(m).n;return Math.max(1,(MS_CTX||naMesa(L)).filter(x=>!x.fora&&cartaDe(x).n===n).length);};
function momentoCerto(L,c){const O=L.adv;return !O||naMesa(O).filter(m=>m.ab).every(m=>val(cartaDe(m))<val(c));}
// força de uma carta no embate, com o equipamento (Valete) e o dobro do mercado
function forca(L,m,vis){const c=cartaDe(m,vis);let v=val(c);if(!v)return 0;let mul=m.dob?2:1,add=0;
  switch(m.eq){case 'brasao':mul*=L.ataca?3:2;break;case 'infernia':mul*=m.mul||2;break;case 'ossario':add=L.cem.filter(x=>x.s===c.s).length;break;case 'mercantia':mul*=2;break;case 'nexo':add=moduloVale(c)*(m.mods||0);break;
    case 'corsaria':mul*=1+L.conves.filter(x=>x.n===m.c.n).length;break;case 'terrania':mul*=iguaisCampo(L,m);break;
    case 'verdelia':v=Math.min(K.pag,vidaAtual(L));break;case 'dracaria':v=20;break;case 'aurea':add=5;break;case 'micora':add=3*mesmoNaipe(L,m);break;case 'feralia':add=3*feraliaOutros(L,m);break;case 'pelagia':if(L.ataca)mul*=2;break;case 'ignea':if(!L.ataca)mul*=2;break;}
  let f=v*mul+add;if(m.queim)f=Math.floor(f/2);return Math.max(0,f-(m.menos||0));}
// pontos de um conjunto de cartas da mesa: jogada + todas as cartas + bônus (vis=true: o que o outro enxerga, com a miragem)
function pontos(L,turno,ms,vis){ms=(ms||L.mesa).filter(m=>m&&!m.fora);const cs=ms.map(m=>cartaDe(m,vis));
  if(!cs.length)return{j:-1,nome:'Sem cartas',base:0,cartas:0,bonus:0,semi:0,soma:0,pts:[]};
  // Espelho Arcano (Valete de Arcânia): a carta equipada aparece duas vezes na jogada
  const ev=cs.concat(ms.filter(m=>m.eq==='arcania').map(m=>cartaDe(m,vis)).slice(0,1));
  const r=P.avalia(ev),J=D.JOGADAS[r.j];let pts=r.pts.filter(i=>i<cs.length),num=0;
  // Carta Solta: a jogada é a carta mais alta
  if(r.j===0){let m=0;cs.forEach((c,i)=>{if(val(c)>val(cs[m]))m=i;});pts=[m];}
  // todas as cartas do embate somam a força, mesmo as que não entram na jogada
  MS_CTX=ms;ms.forEach(m=>{num+=forca(L,m,vis);});MS_CTX=null;
  const bonus=bonusDe(L,cs);
  return{j:r.j,nome:J.nome,base:J.f,cartas:num,bonus,semi:J.f+num,soma:J.f+num+bonus,pts};}
// cartas da mesa que podem receber equipamento: já abertas e sem equipamento
function equipaveis(L,turno){return naMesa(L).filter(m=>m.ab&&!m.eq);}
// melhor conjunto de até 5 cartas da mão (para a IA)
function melhor(L,turno,mao){mao=mao||L.mao;let best=null;const n=mao.length,ix=[];
  const rec=st=>{if(ix.length){const cs=ix.map(i=>mao[i]),p=pontos(L,turno,cs.map(c=>({c}))),key=p.soma*100+p.j;if(!best||key>best.key)best={key,cs,p};}if(ix.length===K.max)return;for(let i=st;i<n;i++){ix.push(i);rec(i+1);ix.pop();}};
  rec(0);return best||{key:0,cs:[],p:pontos(L,turno,[])};}
// aposta: sai da vida e fica na mesa até o fim do turno (pode apostar tudo o que tem)
function aposta(L,v){v=Math.max(0,Math.min(v,L.pag));L.pag-=v;L.aposta+=v;return v;}
function pagaVida(L,v){L.pag-=v;}
// mágicas no centro: uma por turno de cada lado (a Conjuração de Arcânia libera)
const podeCentro=(L,t)=>L.centro.length<K.centro&&(L.semLimite||L.centro.filter(x=>x.t===t).length<K.porTurno);
// põe uma figura no centro; Rei novo manda o Rei antigo para o cemitério
function poeCentro(L,c,t){L.mao=L.mao.filter(x=>x!==c);L.centro.push({c,t});}
// troca: não custa vida. As trocadas vão para o cemitério. Pelágia defendendo (maré vazante) troca duas vezes
const custoTroca=n=>0;
const trocasDoTurno=L=>L.pl==='pelagia'&&!L.ataca&&!reiDe(L,'pelagia')?2:1;
function troca(L,cs,rnd){if(!cs.length)return -1;if(L.fabrica)L.modulos+=cs.length;const antes=L.mao.length;L.mao=L.mao.filter(c=>!cs.includes(c));paraCem(L,cs);L.trocadas+=cs.length;compra(L,rnd,antes);return 0;}
// Ossário: uma carta da mesa (ainda virada) sai para o cemitério e uma do cemitério entra no lugar
function trocaCem(L,m,c){const i=L.cem.indexOf(c);if(i<0||!m||m.fora)return false;L.cem.splice(i,1);const sai=m.c;m.c=c;m.cop=null;m.mir=null;paraCem(L,[sai]);return true;}
// Arcânia: das 3 do topo, as escolhidas vão para o fundo do Grimório
function topoParaFundo(L,cs){cs.forEach(c=>{const i=L.deck.indexOf(c);if(i>=0){L.deck.splice(i,1);L.deck.unshift(c);}});}
// começo do turno: completa a mão, marca quem ataca, poderes do começo e a aposta de largada (ataca 2, defende 1)
// auto[l]=true: o lado é da IA (Arcânia arruma o topo sozinha)
function inicioTurno(S,rnd,auto){auto=auto||[true,true];S.rod=0;S.vis=0;
  S.L.forEach((L,l)=>{L.t=S.t;L.ataca=S.vez===l;L.investida=false;L.liquida=false;L.semAum=false;L.pactoN=0;L.pactoPago=0;
    L.veMao=false;L.fabrica=false;L.seteCab=false;L.quimera=false;L.veu=false;L.surto=false;L.tremor=false;L.erupcao=false;L.colheita=false;L.areia=false;L.semLimite=false;L.viuVazio=[];L.espia=[];
    const par=S.t%2===0;
    // Nexo: 1 módulo por turno, sempre; cada Rei do Nexo no campo dá mais 1
    if(L.pl==='nexo'||reiDe(L,'nexo'))L.modulos+=(L.pl==='nexo'?1:0)+reisDe(L,'nexo');
    if(L.pl==='micora'||reiDe(L,'micora'))L.esporos+=reiDe(L,'micora')?2+(par?reisMais(L,'micora'):0):1;
    if(reiDe(L,'arcania'))L.maoMax=Math.min(K.maoTeto,L.maoMax+reisDe(L,'arcania'));
    if(L.pl==='arcania'&&auto[l])IA.topo(L);
    {const b=reiDe(L,'verdelia')?2+reisMais(L,'verdelia'):L.pl==='verdelia'?1:0;if(b)curar(L,b);}
    if(tem(L,'mercantia'))L.moedas+=1;
    compra(L,rnd);L.vida0=L.pag;});
  aposta(S.L[S.vez],K.larga.ataca);aposta(S.L[1-S.vez],K.larga.defende);}
// Terrânia: depois das trocas, vê 3 cartas aleatórias da mão do adversário (ls: quais lados espiam agora)
function espiar(S,rnd,ls){(ls||[0,1]).forEach(l=>{const L=S.L[l];if(L.pl==='terrania'&&L.adv)L.espia=P.embaralha(L.adv.mao.slice(),rnd).slice(0,3).map(c=>c.id);});}
// a carta vista na mão (espiada, ou a mão inteira com a Dama de Terrânia usada antes de ele baixar) que vai para a mesa segue à vista de quem viu
function marcaVistas(S){S.L.forEach((L,l)=>{const O=S.L[1-l];L.mesa.forEach(m=>{if(m&&(O.veMao||O.espia.includes(m.c.id)))m['viu'+(1-l)]=true;});});}
// ordem em que os lados abrem: quem ataca primeiro; o Rei de Terrânia abre sempre depois
function ordem(S){const at=S.vez,A=S.L[at],B=S.L[1-at];if(reiDe(A,'terrania')&&!reiDe(B,'terrania'))return[1-at,at];return[at,1-at];}
// próxima carta ainda virada (lugar do embate a partir da rodada atual)
function proxFechada(L,vis){for(let i=vis||0;i<K.max;i++){const m=L.mesa[i];if(m&&!m.ab&&!m.fora)return{m,i};if(!m)return{m:null,i};}return null;}
// Bola de Fogo: a carta aberta mais forte dele ainda não queimada
function alvoFogo(O){return naMesa(O).filter(m=>m.ab&&!m.queim&&m.eq!=='aurea').sort((a,b)=>forca(O,b)-forca(O,a))[0]||null;}
// Bote: a carta aberta mais fraca dele
function alvoBote(O){return naMesa(O).filter(m=>m.ab&&m.eq!=='aurea').sort((a,b)=>forca(O,a)-forca(O,b))[0]||null;}
// Nuvem de Esporos: a carta aberta mais forte dele (sem a Lança da Aurora)
function alvoNuvem(O){return naMesa(O).filter(m=>m.ab&&m.eq!=='aurea').sort((a,b)=>forca(O,b)-forca(O,a))[0]||null;}
// Juízo: a carta aberta dele com mais força vinda de mágica (sem a Lança da Aurora)
const temEfeito=m=>!!(m.eq||m.dob||m.cop||m.mods);
function alvoJuizo(O){return naMesa(O).filter(m=>m.ab&&temEfeito(m)&&m.eq!=='aurea').map(m=>({m,g:forca(O,m)-val(m.c)})).sort((a,b)=>b.g-a.g).map(x=>x.m)[0]||null;}
function limpaEfeitos(O,m){if(m.mods){O.modulos+=m.mods;}m.eq=undefined;m.mul=0;m.add=0;m.mods=0;m.dob=false;m.cop=null;}
// a mágica n do centro pode ser usada agora por este lado?
// x: a mágica do centro (o efeito vem do planeta do naipe dela); sem x, vale se alguma do centro pode
function podeMagia(S,l,n,x){const L=S.L[l];if(!x){const ys=L.centro.filter(y=>y.c.n===n);if(!ys.length)x={c:{id:'?',s:'C',n}};else return ys.some(y=>podeMagia(S,l,n,y));}const O=S.L[1-l],pl=naipePl(L,x.c),ms=naMesa(L);
  if(n===14){switch(pl){case 'ossario':return L.cem.length>0&&ms.length>0;case 'mercantia':return L.moedas>0;
    case 'corsaria':return ms.length>0&&naMesa(O).some(m=>m.ab&&m.eq!=='aurea');case 'terrania':{const p=proxFechada(O,S.vis);return !!p&&!(p.m?p.m['viu'+l]:L.viuVazio.includes(p.i));}
    case 'pelagia':return ms.some(m=>m.ab)&&L.mao.length>0;case 'saharion':{const p=proxFechada(L,S.vis);return !!(p&&p.m&&!p.m.mir)&&L.mao.length>0;}
    case 'ignea':return !L.ataca&&ms.length>0;case 'arcania':return L.mao.length>0;case 'nexo':return L.modulos>0;case 'dracaria':return !!alvoFogo(O);case 'feralia':return !!alvoBote(O);case 'aurea':return !!alvoJuizo(O);case 'micora':return L.esporos>0&&!!alvoNuvem(O);}return ms.length>0;}
  if(n===11){if(!equipaveis(L,S.t).length)return false;if(pl==='infernia')return L.pag>1;if(pl==='mercantia')return L.moedas>=2;if(pl==='nexo')return L.modulos>0;if(pl==='ignea')return !L.ataca;
    if(pl==='saharion')return naMesa(L).concat(naMesa(O)).some(m=>m.ab);return true;}
  if(n===12){switch(pl){case 'brasao':return !L.ataca&&ms.length>0&&!(S.rod>0);case 'ossario':return L.cem.length>0;case 'mercantia':return !L.liquida&&(!(S.rod>0)||L.moedas>0);case 'infernia':return L.pag>1&&!L.pactoN&&ms.length>0;
    case 'corsaria':return L.conves.length>0;case 'terrania':return !L.veMao;case 'verdelia':return !L.colheita&&ms.length>0;case 'pelagia':return L.mao.length>0;
    case 'saharion':return !L.areia&&ms.length>0;case 'ignea':return !L.ataca&&!L.erupcao&&ms.length>0;case 'arcania':return !L.semLimite;case 'nexo':return !L.fabrica&&!(S.rod>0)&&!L.mesa.length;case 'dracaria':return !L.seteCab&&ms.length>0;case 'feralia':return !L.quimera&&ms.length>0;case 'aurea':return !L.veu;case 'micora':return !L.surto&&L.esporos>0;}}
  return false;}
// usa uma mágica do centro (ela vai para o cemitério); o efeito depende do planeta.
// a={x, alvo?, alvo2?, carta?, cartas?, k?, cop?}
function usaMagia(S,l,a){const L=S.L[l],O=S.L[1-l],n=a.x.c.n,pl=naipePl(L,a.x.c);L.centro=L.centro.filter(y=>y!==a.x);paraCem(L,[a.x.c]);
  if(n===11&&a.alvo){const m=a.alvo;m.eq=pl;
    if(pl==='infernia'){const o=INF_J.find(z=>z[0]===a.k)||INF_J[0];m.mul=o[1];pagaVida(L,o[0]);}
    else if(pl==='mercantia')L.moedas-=2;
    else if(pl==='nexo'){const k=Math.max(1,Math.min(a.k||L.modulos,L.modulos));L.modulos-=k;m.mods=k;}
    else if(pl==='saharion')m.cop=a.cop||null;return;}
  if(n===14){switch(pl){
    case 'brasao':L.extra+=naMesa(L).length*(L.ataca?5:2);break;case 'ossario':trocaCem(L,a.alvo,a.carta);break;
    case 'mercantia':{const k=Math.max(1,Math.min(a.k||1,L.moedas));L.moedas-=k;L.extra+=3*k;break;}case 'infernia':L.extra+=vidaPerdida(L);break;
    case 'corsaria':if(a.alvo&&a.alvo2&&a.alvo2.eq!=='aurea'){a.alvo.fora=true;a.alvo2.fora=true;L.conves.push(a.alvo.c,a.alvo2.c);}break;
    case 'terrania':{const p=proxFechada(O,S.vis);if(p){if(p.m)p.m['viu'+l]=true;else L.viuVazio.push(p.i);}break;}
    case 'verdelia':L.extra+=Math.min(K.pag,vidaAtual(L));break;
    case 'pelagia':if(a.alvo&&a.carta){L.mao=L.mao.filter(c=>c!==a.carta);L.mao.push(a.alvo.c);a.alvo.c=a.carta;a.alvo.cop=null;}break;
    case 'saharion':{const p=proxFechada(L,S.vis);if(p&&p.m&&a.carta)p.m.mir=a.carta;break;}
    case 'ignea':L.tremor=true;break;
    case 'arcania':{const cs=(a.cartas||[]).filter(c=>L.mao.includes(c));L.mao=L.mao.filter(c=>!cs.includes(c));paraCem(L,cs);L.extra+=3*cs.length;break;}
    case 'nexo':{const k=Math.max(1,Math.min(a.k||1,L.modulos));L.modulos-=k;L.extra+=4*k;break;}
    case 'dracaria':{const m=alvoFogo(O);if(m)m.queim=true;break;}
    case 'feralia':{const m=alvoBote(O);if(m){m.fora=true;paraCem(O,[m.c]);}break;}
    case 'aurea':{const m=a.alvo&&a.alvo.eq!=='aurea'?a.alvo:alvoJuizo(O);if(m)limpaEfeitos(O,m);break;}
    case 'micora':{const m=alvoNuvem(O),k=Math.max(1,Math.min(a.k||1,L.esporos));if(m){L.esporos-=k;m.menos=(m.menos||0)+2*k;}break;}}return;}
  if(n===12){switch(pl){
    case 'brasao':L.investida=true;L.ataca=true;break;
    case 'ossario':{const cs=(a.cartas||L.cem.slice(-2)).filter(c=>L.cem.includes(c)).slice(0,2);L.cem=L.cem.filter(c=>!cs.includes(c));L.mao.push(...cs);break;}
    case 'mercantia':L.liquida=true;if(S.rod>0)L.extra+=2*L.moedas;break;case 'infernia':L.pactoN=a.k||1;break;
    case 'corsaria':{const c=a.carta||L.conves[L.conves.length-1];const i=L.conves.indexOf(c);if(i>=0){L.conves.splice(i,1);L.mao.push(c);}break;}
    case 'terrania':L.veMao=true;break;case 'verdelia':L.colheita=true;break;
    case 'pelagia':{const k=L.mao.length;L.deck=P.embaralha(L.deck.concat(L.mao),S.rnd);L.mao=[];compra(L,S.rnd,k);break;}
    case 'saharion':L.areia=true;break;case 'ignea':L.erupcao=true;break;case 'arcania':L.semLimite=true;break;case 'nexo':L.fabrica=true;break;case 'dracaria':L.seteCab=true;break;case 'feralia':L.quimera=true;break;case 'aurea':L.veu=true;break;case 'micora':L.surto=true;break;}}}
// mercado de Mercantia
const preco=(L,it)=>L.liquida?Math.ceil(it.p/2):it.p;
function podeComprar(L,it){if(!tem(L,'mercantia')||L.moedas<preco(L,it))return false;if(it.quando==='mao'&&L.mesa.length)return false;if(it.quando==='mesa'&&!naMesa(L).some(m=>!m.dob))return false;
  switch(it.id){case 'vida':return L.pag+L.aposta<K.pag;case 'cem':return L.cem.length>0;case 'topo':return L.deck.length>0;case 'trava':return !!L.adv&&!L.adv.semAum;case 'troca':return L.mao.length>0&&L.deck.length+L.cem.length>0;case 'compra':return L.deck.length+L.cem.length>0;}return true;}
function compraMercado(L,id,arg,rnd){const it=MERCADO.find(x=>x.id===id);if(!it||!podeComprar(L,it))return false;
  if(it.pick&&!arg)return false;L.moedas-=preco(L,it);
  switch(id){case 'troca':L.mao=L.mao.filter(c=>c!==arg);paraCem(L,[arg]);compra(L,rnd,L.mao.length+1);break;
    case 'compra':compra(L,rnd,L.mao.length+1);break;case 'vida':L.pag+=1;break;case 'mais5':L.extra+=5;break;
    case 'cem':L.cem.splice(L.cem.indexOf(arg),1);L.mao.push(arg);break;case 'trava':L.adv.semAum=true;break;
    case 'topo':L.deck.splice(L.deck.indexOf(arg),1);L.mao.push(arg);break;case 'dobra':arg.dob=true;break;}
  return true;}
// fim do turno. Os pontos só dizem quem venceu; o que tira vida é a aposta:
// quem vence recebe a aposta de volta e mais a que o outro perdeu; quem perde, perde a sua inteira (Ígnea vencendo na defesa: só metade, sem a Erupção);
// quem corre perde a aposta, como quem perde o embate (sem multa a mais), e os efeitos de quem vence valem; empate devolve tudo.
function resolve(S,manter){const a=S.L[0],b=S.L[1],res={largou:-1,venc:-1,perde:0,fuga:0,rei:[],extra:[],pacto:[0,0],moedas:[0,0],p:[null,null],tot:[0,0],aposta:[a.aposta,b.aposta]};
  if(a.largou||b.largou){const f=a.largou?0:1,g=1-f,F=S.L[f];res.largou=f;res.venc=g;res.fuga=0;res.perde=F.aposta;F.perdaCorrendo=F.aposta;S.L[g].pag+=S.L[g].aposta+F.aposta;res.ganho=F.aposta;}
  else{S.L.forEach((L,i)=>{if(L.pactoN){const x=Math.min(L.pactoN,L.pag);L.pag-=x;L.pactoPago=x;res.pacto[i]=x;}});
    res.p=[pontos(a,S.t),pontos(b,S.t)];res.tot=[res.p[0].soma,res.p[1].soma];
    if(res.tot[0]===res.tot[1]){a.pag+=a.aposta;b.pag+=b.aposta;}
    else{const g=res.tot[0]>res.tot[1]?0:1,f=1-g,G=S.L[g],F=S.L[f];res.venc=g;G.pag+=G.aposta;
      let p=F.aposta;if(G.pl==='ignea'&&!G.ataca&&!G.erupcao){p=Math.ceil(F.aposta/2);F.pag+=F.aposta-p;res.extra.push('Rocha Viva: só metade da aposta');}
      // Áurea: Graça (perde 1 a menos) e Véu da Luz (perde só 1)
      if(F.pl==='aurea'&&p>0){p-=1;F.pag+=1;res.extra.push('Graça: 1 de vida a menos');}
      if(F.veu&&p>1){F.pag+=p-1;p=1;res.extra.push('Véu da Luz: só 1 de vida');}
      // quem vence leva também a vida que o outro perdeu na aposta
      G.pag+=p;res.ganho=p;
      res.perde=p;if(G.colheita&&p){G.pag+=p;res.ganho+=p;res.extra.push('Colheita: +'+p+' de vida');}}}
  if(res.venc>=0){const g=res.venc,G=S.L[g],F=S.L[1-g];
    if(tem(G,'mercantia')){G.moedas+=1;res.moedas[g]+=1;}
    if(G.pl==='corsaria'&&F.mao.length){
      // online (S.par): os dois aparelhos têm de sortear o mesmo prisioneiro, então a escolha sai das próprias cartas
      const ms=S.par?F.mao.slice().sort((x,y)=>x.id<y.id?-1:1):F.mao,c=ms[S.par?(S.t*7+ms.reduce((q,x)=>q+x.n*3+x.id.charCodeAt(0),0))%ms.length:Math.floor(S.rnd()*ms.length)];F.mao=F.mao.filter(x=>x!==c);G.conves.push(c);res.extra.push('Prisioneiro no convés: '+(g?'uma carta sua':'uma carta dele'));}
    if(reiAtivo(G,S.t)){
      if(reiDe(G,'brasao',S.t)&&G.ataca){const x=Math.min(2+reisMais(G,'brasao',S.t),F.pag);F.pag-=x;G.pag+=x;res.ganho=(res.ganho||0)+x;res.perde+=x;res.rei.push('Rei de Brasão: −'+x+' de vida');}
      else if(reiDe(G,'ossario',S.t)){G.passou+=naMesa(F).length;res.rei.push('Rei do Ossário: +'+naMesa(F).length+' no cemitério');}
      else if(reiDe(G,'mercantia',S.t)&&G.aposta){const mo=G.aposta+reisMais(G,'mercantia',S.t);G.moedas+=mo;res.moedas[g]+=mo;res.rei.push('Rei de Mercantia: +'+mo+' moedas');}}}
  // as apostas já foram acertadas: zera para a barra de vida não contar duas vezes
  a.aposta=0;b.aposta=0;
  res.fim=a.pag<=0?1:b.pag<=0?0:-1;if(!manter)limpa(S);return res;}
// quanto custa correr: a aposta, mais o Rei de Brasão do outro (sem multa a mais)
function custoCorrer(S,l){const L=S.L[l],G=S.L[1-l];let x=L.aposta;if(reiDe(G,'brasao',S.t)&&G.ataca)x+=Math.min(2+reisMais(G,'brasao',S.t),L.pag);return x;}
// limpa a mesa: as cartas do embate vão para o cemitério (as do convés já saíram; o Tridente defendendo volta para a mão)
// Inférnia guarda a fúria (10 por vida perdida no turno) para o turno seguinte
function limpa(S){S.L.forEach(L=>{L.mesa.forEach(m=>{if(m&&m.mods){L.modulos+=m.mods;m.mods=0;}});const perda=Math.max(0,(L.vida0==null?L.pag:L.vida0)-L.pag);L.perdeu=(L.perdeu||0)+perda;L.furia=10*Math.max(0,perda-(L.perdaCorrendo||0));L.perdaCorrendo=0;
  const ms=naMesa(L),volta=ms.filter(m=>m.eq==='pelagia'&&!L.ataca);
    if(reiDe(L,'aurea')&&ms.length){const b=ms.slice().sort((x,y)=>val(cartaDe(y))-val(cartaDe(x)))[0];if(!volta.includes(b))volta.push(b);}L.mao.push(...volta.map(m=>m.c));paraCem(L,ms.filter(m=>!volta.includes(m)).map(m=>m.c));
  L.mesa=[];L.aposta=0;L.extra=0;L.trocadas=0;L.largou=false;L.pactoN=0;L.pactoPago=0;L.vida0=L.pag;});}

// ---------- IA simples, por regras (só usa o que está à vista: as cartas dela e o que ela consegue ver do outro) ----------
const IA={
  // figura vai ao centro quando não faz falta na melhor jogada da mão; não põe um segundo Rei
  centro(L,t){if(!podeCentro(L,t))return[];const lim=L.semLimite?K.centro:K.porTurno,pos=[];let temK=L.centro.some(x=>x.c.n===13);
    for(const n of [13,12,11,14]){for(const c of L.mao.filter(x=>x.n===n)){if(L.centro.length+pos.length>=K.centro)break;
        const resto=L.mao.filter(x=>!pos.includes(x)),com=melhor(L,t,resto).p.soma,sem=melhor(L,t,resto.filter(x=>x!==c)).p.soma;if(sem>=com-6){pos.push(c);if(n===13)temK=true;}}}return pos.slice(0,lim);},
  troca(L,t){const b=melhor(L,t),fica=new Set(b.cs.filter((c,i)=>b.p.pts.includes(i)).map(c=>c.id));
    const cand=L.mao.filter(c=>!fica.has(c.id)&&!fig(c)).sort((x,y)=>x.n-y.n);return cand.slice(0,4);},
  // Arcânia: manda para o fundo as cartas fracas do topo
  topo(L){topoParaFundo(L,L.deck.slice(-3).filter(c=>val(c)<7));},
  // cartas do embate e a ordem em que abrem: às vezes esconde o jogo (fracas primeiro), às vezes mostra força, às vezes embaralha
  monta(L,t,rnd){const b=melhor(L,t),r=rnd(),peso=c=>val(c)+(b.p.pts.includes(b.cs.indexOf(c))?20:0);let cs=b.cs.slice();
    if(r<.45)cs.sort((x,y)=>peso(x)-peso(y));else if(r<.7)cs.sort((x,y)=>peso(y)-peso(x));else cs=P.embaralha(cs,rnd);
    return{cs,forca:b.p.soma};},
  // Ossário: a troca com o cemitério que mais ganha pontos
  trocaCem(L,t,soFechadas){let best=null;const base=pontos(L,t).soma;
    L.mesa.forEach((m,i)=>{if(!m||m.fora||(soFechadas&&m.ab))return;const vistos=new Set();L.cem.forEach(c=>{if(vistos.has(c.id))return;vistos.add(c.id);
      const ms=L.mesa.map((x,j)=>j===i?Object.assign({},x,{c}):x),g=pontos(L,t,ms).soma-base;if(!best||g>best.g)best={g,alvo:m,carta:c};});});return best;},
  // Damas usadas cedo (antes de baixar): Arcânia libera o centro; Corsária recruta; Pelágia renova a mão fraca
  cedo(S,l,rnd,fase){const L=S.L[l],q=L.centro.find(y=>y.c.n===12&&podeMagia(S,l,12,y)),feitos=[];if(!q)return feitos;const qpl=naipePl(L,q.c);
    if(fase==='centro'&&qpl==='arcania'&&L.mao.filter(fig).length>=2){usaMagia(S,l,{x:q});feitos.push('arcania');}
    if(fase==='troca'&&qpl==='corsaria'&&L.conves.length){const c=L.conves.slice().sort((a,b)=>val(b)-val(a))[0];usaMagia(S,l,{x:q,carta:c});feitos.push('corsaria');}
    if(fase==='troca'&&qpl==='nexo'){usaMagia(S,l,{x:q});feitos.push('nexo');}
    if(fase==='troca'&&qpl==='pelagia'&&melhor(L,S.t).p.soma<25){usaMagia(S,l,{x:q});feitos.push('pelagia');}
    return feitos;},
  // feitiço antes do embate (as Damas cedo e o mercado ficam de fora)
  feitico(S,l,rnd){const L=S.L[l],q=L.centro.find(y=>y.c.n===12&&podeMagia(S,l,12,y));if(!q)return[];const qpl=naipePl(L,q.c);if(DAMA_CEDO.includes(qpl))return[];
    switch(qpl){case 'brasao':return rnd()<.8?[{x:q}]:[];
      case 'ossario':return L.cem.length>=2?[{x:q,cartas:L.cem.slice().sort((p,q)=>val(q)-val(p)).slice(0,2)}]:[];
      case 'infernia':return L.pag>8&&rnd()<.7?[{x:q,k:Math.min(L.pag>14?3:2,L.pag-1)}]:[];
      case 'dracaria':return naMesa(L).length<=2?[{x:q}]:[];case 'micora':return L.esporos>=4&&rnd()<.6?[{x:q}]:[];case 'feralia':{const ms=naMesa(L);return ms.length>new Set(ms.map(m=>cartaDe(m).s)).size?[{x:q}]:[];}case 'verdelia':return rnd()<.8?[{x:q}]:[];case 'saharion':return rnd()<.7?[{x:q}]:[];case 'ignea':return rnd()<.65?[{x:q}]:[];case 'terrania':return rnd()<.5?[{x:q}]:[];}
    return[];},
  // mercado: usa a Dama com moedas sobrando; vida quando está baixa; dobra e +5 com muitas moedas (o resto guarda para o Ás e o Valete)
  mercado(S,l){const L=S.L[l],feitos=[];if(!tem(L,'mercantia'))return feitos;const tenta=(id,arg)=>{if(compraMercado(L,id,arg,S.rnd))feitos.push(id);};
    const q=L.centro.find(y=>y.c.n===12&&naipePl(L,y.c)==='mercantia');if(q&&!L.liquida&&L.moedas>=4){usaMagia(S,l,{x:q});feitos.push('liquida');}
    if(L.pag<=8)tenta('vida');
    if(L.moedas>=8&&L.mesa.length){const ms=naMesa(L),p=pontos(L,S.t,ms),m=ms.filter((x,i)=>p.pts.includes(i)&&!x.dob).sort((x,y)=>val(y.c)-val(x.c))[0];if(m)tenta('dobra',m);}
    if(L.moedas>=8)tenta('mais5');
    return feitos;},
  // o que o lado l consegue ver das cartas do outro: abertas (com a miragem), as que ele espiou e quantos lugares seguem escondidos
  visiveis(S,l){const o=S.L[1-l],vis=S.vis||0,fim=S.rod>=6,kn=[];let fech=0;
    for(let i=0;i<K.max;i++){const m=o.mesa[i];
      if(i<vis||fim||(m&&m.ab)){if(m&&m.fora)continue;if(!m){if(!fim&&!S.L[l].viuVazio.includes(i))fech++;continue;}if(o.areia&&i>0&&!fim){if(m['viu'+l])kn.push(Object.assign({},m,{mir:null}));else fech++;continue;}kn.push(m);}
      else if(m&&m['viu'+l])kn.push(Object.assign({},m,{mir:null}));else if(!S.L[l].viuVazio.includes(i))fech++;}
    return{kn,fech};},
  // quanto o lado l acha que está na frente: os pontos dele contra o que dá para ver do outro (+ um chute por carta escondida)
  vant(S,l){const eu=S.L[l],o=S.L[1-l],{kn,fech}=IA.visiveis(S,l);
    return pontos(eu,S.t).soma-((kn.length?pontos(o,S.t,kn,true).semi:0)+fech*K.chute+bonusDe(o,kn.map(m=>cartaDe(m,true)).concat(Array(fech).fill({id:'?',s:'C',n:7}))));},
  fechadas(S,l){return IA.visiveis(S,l).fech;},
  // primeiro a falar na aposta: aumenta quando está na frente; com cartas ainda fechadas, às vezes blefa
  abre(S,l,rnd,max){if(S.L[l].semAum)return 0;const v=IA.vant(S,l),r=rnd(),fech=IA.fechadas(S,l);let x=0;
    if(!fech)x=v>0?2:0;
    else if(v>=22&&r<.7)x=3;else if(v>=12&&r<.6)x=2;else if(v>=4&&r<.4)x=1;else if(r<.07)x=1+(rnd()<.4?1:0);
    const op=K.aumentos.filter(a=>a<=Math.min(x,max));return op.length?op[op.length-1]:0;},
  // respondendo a um aumento: 'paga', 'corre' ou 'aumenta' (paga e sobe +2)
  paga(S,l,x,rnd){const v=IA.vant(S,l),fech=IA.fechadas(S,l),barato=x<=K.fuga,r=rnd();
    if(!fech)return v>0?'aumenta':v===0||barato?'paga':'corre';
    if(v>=14&&r<.45)return 'aumenta';if(barato||v>=-4)return 'paga';return r<.2?'paga':'corre';},
  // ganho de uma mudança: aplica, mede a vantagem e desfaz
  ganho(S,l,faz,desfaz){const v0=IA.vant(S,l);faz();const v1=IA.vant(S,l);desfaz();return v1-v0;},
  // rodada de mágica: Valete na melhor carta aberta; Ás quando ele vira o embate (ou na última chance, se o jogo está apertado)
  magia(S,l,rnd){rnd=rnd||Math.random;const L=S.L[l],O=S.L[1-l],ac=[];
    for(const x of L.centro.filter(y=>y.c.n===11)){if(!podeMagia(S,l,11,x))continue;const cand=equipaveis(L,S.t).filter(m=>!ac.some(a=>a.alvo===m));if(!cand.length)break;
      const melhorAlvo=f=>cand.map(m=>({m,g:f(m)})).sort((p,q)=>q.g-p.g)[0];let a=null;
      switch(naipePl(L,x.c)){
        case 'infernia':{const al=cand.sort((p,q)=>val(q.c)-val(p.c))[0],k=L.pag>10&&val(al.c)>=8?3:L.pag>4?1:0;if(k)a={x,alvo:al,k};break;}
        case 'corsaria':{const b=melhorAlvo(m=>L.conves.filter(c=>c.n===m.c.n).length);if(b.g>0)a={x,alvo:b.m};break;}
        case 'terrania':{const b=melhorAlvo(m=>val(m.c)*(iguaisCampo(L,m)-1));if(b.g>0)a={x,alvo:b.m};break;}
        case 'verdelia':{const b=melhorAlvo(m=>vidaAtual(L)-val(m.c));if(b.g>=3)a={x,alvo:b.m};break;}
        case 'ignea':{const al=cand.sort((p,q)=>val(q.c)-val(p.c))[0];a={x,alvo:al};break;}
        case 'mercantia':{if(L.moedas>=2){const al=cand.sort((p,q)=>val(q.c)-val(p.c))[0];a={x,alvo:al};}break;}
        case 'micora':{const b=melhorAlvo(m=>mesmoNaipe(L,m));if(b.g>0)a={x,alvo:b.m};break;}
        case 'feralia':{const b=melhorAlvo(m=>feraliaOutros(L,m));if(b.g>0)a={x,alvo:b.m};break;}
        case 'dracaria':{const b=melhorAlvo(m=>20-val(m.c));if(b.g>0)a={x,alvo:b.m};break;}
        case 'nexo':{if(L.modulos>0){const al=cand.sort((p,q)=>val(q.c)-val(p.c))[0];a={x,alvo:al,k:L.modulos};}break;}
        case 'arcania':{const b=melhorAlvo(m=>IA.ganho(S,l,()=>{m.eq='arcania';},()=>{m.eq=undefined;}));if(b.g>0)a={x,alvo:b.m};break;}
        case 'saharion':{let best=null;const abertas=naMesa(L).concat(naMesa(O)).filter(m=>m.ab);
          for(const m of cand)for(const o of abertas)for(const cop of [{n:o.c.n},{s:o.c.s}]){const g=IA.ganho(S,l,()=>{m.cop=cop;},()=>{m.cop=null;});if(!best||g>best.g)best={g,m,cop};}
          if(best&&best.g>0)a={x,alvo:best.m,cop:best.cop};break;}
        default:{const al=cand.sort((p,q)=>val(q.c)-val(p.c))[0];if(val(al.c)>=6)a={x,alvo:al};}}
      if(a)ac.push(a);}
    const as=L.centro.find(y=>y.c.n===14&&podeMagia(S,l,14,y));
    if(as){const v=IA.vant(S,l);let a=null,g=0;
      switch(naipePl(L,as.c)){
        case 'brasao':g=naMesa(L).length*(L.ataca?5:2);a={x:as};break;
        case 'ossario':{const b=IA.trocaCem(L,S.t,false);if(b){g=b.g;a={x:as,alvo:b.alvo,carta:b.carta};}break;}
        case 'mercantia':{const k=Math.min(L.moedas,Math.max(1,Math.ceil((1-v)/3)));g=3*k;a={x:as,k};break;}
        case 'infernia':g=vidaPerdida(L);a={x:as};break;
        case 'verdelia':g=vidaAtual(L);a={x:as};break;
        case 'ignea':g=naMesa(L).reduce((s,m)=>s+poderCarta(L,cartaDe(m)),0);a={x:as};break;
        case 'micora':{const m=alvoNuvem(O);if(m){const k=Math.min(L.esporos,Math.max(1,Math.ceil((1-v)/2)));g=Math.min(2*k,forca(O,m));a={x:as,k};}break;}
        case 'aurea':{const m=alvoJuizo(O);if(m){g=forca(O,m)-val(m.c);a={x:as,alvo:m};}break;}
        case 'feralia':{const m=alvoBote(O);if(m){g=IA.ganho(S,l,()=>{m.fora=true;},()=>{m.fora=false;});a={x:as};}break;}
        case 'dracaria':{const m=alvoFogo(O);if(m){g=forca(O,m)-Math.floor(forca(O,m)/2);a={x:as};}break;}
        case 'nexo':{const k=Math.min(L.modulos,Math.max(1,Math.ceil((1-v)/4)));g=4*k;a={x:as,k};break;}
        case 'arcania':{const k=Math.min(L.mao.length,Math.max(1,Math.ceil((1-v)/3)));g=3*k;a={x:as,cartas:L.mao.slice().sort((p,q)=>val(p)-val(q)).slice(0,k)};break;}
        case 'corsaria':{let best=null;for(const m of naMesa(L))for(const o of naMesa(O).filter(z=>z.ab&&z.eq!=='aurea')){const gg=IA.ganho(S,l,()=>{m.fora=true;o.fora=true;},()=>{m.fora=false;o.fora=false;});if(!best||gg>best.g)best={g:gg,m,o};}
          if(best){g=best.g;a={x:as,alvo:best.m,alvo2:best.o};}break;}
        case 'pelagia':{let best=null;for(const m of naMesa(L).filter(z=>z.ab))for(const c of L.mao){const c0=m.c;const gg=IA.ganho(S,l,()=>{m.c=c;},()=>{m.c=c0;});if(!best||gg>best.g)best={g:gg,m,c};}
          if(best){g=best.g;a={x:as,alvo:best.m,carta:best.c};}break;}
        case 'terrania':if(S.rod>=2&&IA.fechadas(S,l)>0&&Math.abs(v)<=15){ac.push({x:as});return ac;}break;
        case 'saharion':if(rnd()<.4){const c=L.mao.slice().sort((p,q)=>val(q)-val(p))[0];ac.push({x:as,carta:c});return ac;}break;}
      if(a&&g>0&&((v<=0&&v+g>0)||(S.rod>=4&&v<6&&v+g>0)))ac.push(a);}
    // Dama na batalha (as que fazem sentido depois das cartas abertas)
    const dq=L.centro.find(y=>y.c.n===12&&podeMagia(S,l,12,y));
    if(!ac.length&&dq&&S.rod>0){const v=IA.vant(S,l);let a=null;
      switch(naipePl(L,dq.c)){case 'mercantia':if(v<=0&&v+2*L.moedas>0)a={x:dq};break;case 'verdelia':if(v>4&&S.rod>=3)a={x:dq};break;
        case 'ignea':if(!L.ataca&&v>0&&S.rod>=3)a={x:dq};break;case 'saharion':if(S.rod<=2)a={x:dq};break;case 'aurea':if(v<0&&L.aposta>=2)a={x:dq};break;case 'micora':if(v<=0&&v+L.esporos>0)a={x:dq};break;case 'feralia':{const ms=naMesa(L);if(ms.length>new Set(ms.map(m=>cartaDe(m).s)).size)a={x:dq};break;}case 'dracaria':if(seteCabecas(Object.assign({},L,{seteCab:true}),naMesa(L).length)>0)a={x:dq};break;
        case 'infernia':if(v<0&&L.pag>8&&S.rod>=4)a={x:dq,k:Math.min(3,L.pag-1)};break;case 'terrania':if(S.rod>=2&&IA.fechadas(S,l)>0)a={x:dq};break;}
      if(a)ac.push(a);}
    return ac;}
};

if(NO){module.exports={danoVolta,VERSAO,K,EF,PLANETAS,ORDEM_PL,INF_J,MERCADO,DAMA_CEDO,val,novoLado,paraCem,compra,reiAtivo,vidaAtual,vidaPerdida,curar,naMesa,poder,bonusDe,cartaDe,forca,pontos,equipaveis,melhor,aposta,pagaVida,podeCentro,poeCentro,custoTroca,trocasDoTurno,troca,trocaCem,topoParaFundo,inicioTurno,espiar,marcaVistas,ordem,proxFechada,podeMagia,usaMagia,preco,podeComprar,compraMercado,resolve,custoCorrer,limpa,IA};return;}

// ================= TELA =================
const U=G.PKU,q=U.q,esc=U.esc,dorme=ms=>new Promise(r=>setTimeout(r,ms));
let S=null,ui=null,pend=null,vivo=0;
const espera=()=>new Promise(r=>{pend=r;}),resp=v=>{const r=pend;pend=null;if(r)r(v);};
const rapido=()=>/[?&]rapido=1/.test(location.search);
const pausa=ms=>dorme(rapido()?Math.min(60,ms/8):ms);
const RODS=['revelação','carta 1','carta 2','carta 3','carta 4','carta 5','resultado'];
const SUB={largada:'aposta de largada',centro:'mágicas no centro',troca:'troca',montar:'cartas e ordem',feitico:'feitiços',fim:'resultado',acabou:'fim da partida'};
const NAIPE_NOME={C:'Copas',O:'Ouros',E:'Espadas',P:'Paus'};
// do começo do turno até a batalha começar: mercado e Damas "cedo"
const antesDaBatalha=()=>!!ui&&['centro','troca','montar','feitico'].includes(ui.fase);
// a Dama pode ser usada a qualquer momento do turno, desde as mágicas no centro até a última rodada
const damaAgora=l=>antesDaBatalha()||ui.feitico||ui.magia;
const usavel=(n,l,x)=>podeMagia(S,l,n,x)&&((ui.magia&&(n===14||n===11))||(n===12&&damaAgora(l)));

function cartaCentro(x,lado,t){const e=EF[x.c.n],n=x.c.n,dorme_=n===13&&x.t>t,usa=lado===0&&!ui.equipa&&usavel(n,0,x),enc=n===13&&x.t<=t;
  return '<div class="dct'+(dorme_?' esp':'')+(usa?' usa':'')+(enc?' enc':'')+'" data-ct="'+x.c.id+'" data-l="'+lado+'">'+U.carta(x.c,{pele:lado?S.peleB:S.peleA})+'<b>'+U.ico(e.ico)+'</b></div>';}
function linhaCentro(l){const L=S.L[l];let h=L.centro.map(x=>cartaCentro(x,l,S.t)).join('');for(let i=L.centro.length;i<K.centro;i++)h+='<i class="dslot"></i>';return h;}
// selos da carta no embate: o que o Valete e o mercado fazem nela
const seloEq=(m,L,meu)=>{const p=[];switch(m.eq){case 'brasao':p.push('×'+(L.ataca?3:2));break;case 'infernia':p.push('×'+(m.mul||2));break;case 'ossario':p.push('+'+L.cem.filter(x=>x.s===cartaDe(m).s).length);break;case 'nexo':p.push('+'+moduloVale(cartaDe(m))*(m.mods||0));break;
  case 'mercantia':p.push('×2');break;case 'corsaria':p.push('×'+(1+L.conves.filter(x=>x.n===m.c.n).length));break;case 'terrania':p.push('×'+iguaisCampo(L,m));break;case 'arcania':p.push('par');break;
  case 'verdelia':p.push('='+Math.min(K.pag,vidaAtual(L)));break;case 'pelagia':p.push(L.ataca?'×2':'volta');break;case 'ignea':if(!L.ataca)p.push('×2');break;
  case 'dracaria':p.push('=20');break;case 'aurea':p.push('+5');break;case 'micora':p.push('+'+3*mesmoNaipe(L,m));break;case 'feralia':p.push('+'+3*feraliaOutros(L,m));break;case 'saharion':if(m.cop)p.push(m.cop.n?U.rotulo(m.cop.n):NAIPE_NOME[m.cop.s]);break;}
  if(m.dob)p.push('×2');if(m.queim)p.push('½');if(m.menos)p.push('−'+m.menos);if(meu&&m.mir)p.push('ilusão');return p.length?'<u class="deq">'+p.join(' ')+'</u>':'';};
// selo do poder em cada carta (Brasão atacando, Pelágia na maré cheia, Ígnea na defesa)
function seloPoder(L,m){const v=poderCarta(L,cartaDe(m));return v?'<u class="dk">+'+v+'</u>':'';}
const escondeMesa=()=>['feitico','revelar'].includes(ui.fase)||(ui.fase==='fim'&&S.L.some(L=>L.largou));
function linhaMesa(l){const L=S.L[l],vis=S.vis||0;
  // o adversário mostra sempre 5 lugares virados durante o embate: você não sabe quantas cartas ele baixou
  if(l===1&&escondeMesa()){let h='';for(let i=0;i<K.max;i++){const m=L.mesa[i];
      if(m&&m.fora)h+='<i class="dslot dvz"></i>';
      else if(m&&m.ab&&!(L.areia&&i>0)){const c=cartaDe(m,true);h+='<div class="dmv ab" data-ma="'+i+'" data-l="1">'+U.carta(c,{pele:S.peleB})+seloEq(m,L)+seloPoder(L,m)+'</div>';}
      else if(m&&m.viu0)h+='<div class="dmv visto">'+U.carta(m.c,{pele:S.peleB,cls:'apaga'})+'</div>';
      else if(!m&&S.L[0].viuVazio.includes(i))h+='<i class="dslot dvz"></i>';
      else h+='<div class="dmv">'+U.costa()+'</div>';}return h;}
  let h=L.mesa.map((m,i)=>{if(m.fora)return '<i class="dslot dvz"></i>';if(!m.ab)return l===0?'<div class="dmv meu">'+U.carta(m.c,{pele:S.peleA,cls:'apaga'})+seloEq(m,L,true)+seloPoder(L,m)+'</div>':'<div class="dmv">'+U.costa()+'</div>';
    const pode=l===0&&ui.equipa&&equipaveis(L,S.t).includes(m);
    return '<div class="dmv ab'+(pode?' pode':'')+'" data-ma="'+i+'" data-l="'+l+'">'+U.carta(m.c,{pele:l?S.peleB:S.peleA})+seloEq(m,L,l===0)+seloPoder(L,m)+'</div>';}).join('');
  for(let i=L.mesa.length;i<K.max;i++)h+='<i class="dslot"></i>';return h;}
function papel(l){if(!S.L[l].aposta&&ui.fase!=='fim')return '';const at=S.L[l].ataca;return '<span class="dchip '+(at?'atk':'grd')+'">'+U.ico(at?'espada':'escudo')+(at?'Ataca':'Defende')+'</span>';}
// marcadores de planeta ao lado da vida: moedas (Mercantia) e prisioneiros no convés (Corsária)
const marcas=(L,l)=>(tem(L,'mercantia')?'<span class="dgc moe"'+(l===0?' data-a="merc"':'')+'>'+U.ico('moeda')+L.moedas+'</span>':'')+
  (tem(L,'micora')?'<span class="dgc esp">'+U.ico('mais')+(L.esporos||0)+'</span>':'')+
  (tem(L,'nexo')?'<span class="dgc mod">'+U.ico('artefato')+L.modulos+'</span>':'')+
  (tem(L,'corsaria')?'<span class="dgc cv" data-a="conves" data-l="'+l+'">'+U.ico('cadeado')+L.conves.length+'</span>':'');
const mercAberto=()=>S&&tem(S.L[0],'mercantia')&&antesDaBatalha();
const pilhas=(L,meu)=>'<span class="dgc'+(L.deck.length<5?' poucas':'')+'" title="Grimório" data-a="grim" data-k="deck" data-l="'+(meu?0:1)+'">'+U.ico('baralho')+L.deck.length+'</span><span class="dgc cem" title="Cemitério" data-a="grim" data-k="cem" data-l="'+(meu?0:1)+'">'+U.ico('lixo')+L.cem.length+'</span>';
// a mão pode ser arrumada por número ou por naipe (só muda a ordem na tela)
let ordemMao='num';const NAIPES=['C','O','E','P'];
function maoOrdenada(m){const k=c=>ordemMao==='num'?c.n*10+NAIPES.indexOf(c.s):NAIPES.indexOf(c.s)*100+c.n;return m.slice().sort((x,y)=>k(x)-k(y));}
// a mão do adversário: viradas, menos as que você espiou (Terrânia)
function maoDele(){const a=S.L[0],b=S.L[1],n=Math.max(0,b.mao.length+(escondeMesa()?naMesa(b).length-K.max:0));
  const vistas=a.veMao?b.mao:b.mao.filter(c=>a.espia.includes(c.id)),tot=a.veMao?b.mao.length:Math.max(n,vistas.length);let h=vistas.map(c=>U.carta(c,{pele:S.peleB})).join('');
  for(let i=vistas.length;i<tot;i++)h+=U.costa();return h;}
// o meu Grimório aberto por naipe: o que ainda está nele, o que está em jogo e o que foi para o cemitério
// Grimório ou cemitério de um lado (l: 0 você, 1 ele; k: 'deck' ou 'cem'): acendem só as cartas daquela pilha.
// No Grimório dele também acendem as da mão dele, porque você não sabe quais estão na mão.
function verPilha(l,k){const L=S.L[l],eu=l===0,cs=k==='cem'?L.cem:eu?L.deck:L.deck.concat(L.mao),on=new Set(cs.map(c=>c.id)),pele=eu?S.peleA:S.peleB;
  const tit=(k==='cem'?(eu?'Seu cemitério':'Cemitério dele'):(eu?'Seu Grimório':'Grimório dele'));
  const nota=k==='cem'?L.cem.length+' cartas no cemitério':eu?L.deck.length+' cartas no Grimório':L.deck.length+' no Grimório (acesas também as '+L.mao.length+' da mão dele)';
  const aba=(kk,txt,ico)=>'<button class="bt'+(kk===k?' pri':'')+'" data-o="'+kk+'">'+U.ico(ico)+'<span>'+txt+'</span></button>';
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">'+tit+'</h3><p class="cnota">'+nota+'</p>'+
    NAIPES.map(s=>{const ns=[14,13,12,11,10,9,8,7,6,5,4,3,2],q=ns.filter(n=>on.has(s+n)).length;
      return '<div class="gsec"><div class="gh">'+U.np(s)+'<b>'+NOMES_N[s]+'</b><i>'+q+'</i></div><div class="gnp">'+ns.map(n=>{const id=s+n;return '<div class="gc '+(on.has(id)?'a':'c')+'"><u>'+U.rotulo(n)+'</u>'+U.carta({id,s,n},{pele})+'</div>';}).join('')+'</div></div>';}).join('')+
    '<div class="fbts">'+aba('deck','Grimório','baralho')+aba('cem','Cemitério','lixo')+aba(eu?'ele':'eu',eu?'Ver dele':'Ver o seu','pessoas')+'</div>');
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;const o=b.dataset.o;U.fechaFolha();if(o==='ele'||o==='eu')verPilha(o==='ele'?1:0,k);else verPilha(l,o);};}
function verConves(l){const L=S.L[l];U.folha('<h3 style="font-size:17px;color:var(--gold2)">Convés '+(l?'dele':'seu')+'</h3><p class="cnota">'+L.conves.length+' prisioneiros</p><div class="gpk">'+L.conves.map(c=>'<div class="gpc">'+U.carta(c,{pele:l?S.peleB:S.peleA})+'</div>').join('')+'</div>');}
const nomesLado=L=>planetasDe(L).map(p=>PLANETAS[p].nome).join(' · ');
function desenha(){if(!S)return;const a=S.L[0],b=S.L[1],t=S.t,sel=ui.sel||[];
  const minhas=ui.fase==='montar'?sel.map(id=>a.mao.find(c=>c.id===id)).filter(Boolean).map(c=>({c})):naMesa(a),meuP=minhas.length?pontos(a,t,minhas):null;
  const kn=escondeMesa()?IA.visiveis(S,0).kn:naMesa(b).filter(m=>m.ab),eleP=kn.length?pontos(b,t,kn,escondeMesa()):null;
  const noEmbate=['montar','feitico','revelar','fim','acabou'].includes(ui.fase);
  // placar: para cada lado, a jogada (combo) separada da força das cartas e do bônus, e o total
  const conta=(p,cls,id,extra)=>{const l=cls==='m'?1:0,pq=k=>' data-a="porque" data-k="'+k+'" data-l="'+l+'"';return '<div class="dsm '+cls+'">'+(p?'<span'+pq('cb')+'>'+esc(p.nome)+'</span><u class="cb"'+pq('cb')+'>'+p.base+'</u><i>+</i><u class="ct"'+pq('ct')+'>'+p.cartas+'</u>'+(p.bonus?'<i>'+(p.bonus<0?'−':'+')+'</i><u class="bn" data-v="'+p.bonus+'"'+pq('bn')+'>'+Math.abs(p.bonus)+'</u>':'')+'<i>=</i>':'<span>'+(extra?'+'+extra:'')+'</span>')+'<b id="'+id+'">'+(p?p.soma:cls==='m'?'?':0)+'</b></div>';};
  const meio=!noEmbate?'':'<div class="dpl" data-a="combos">'+conta(eleP,'m','pEle',b.extra)+conta(meuP,'f','pEu',0)+'</div>';
  // a vida já mostra o que sobra: o que foi apostado sai da barra na hora (a aposta fica na ficha ao lado)
  const barra=(L,cls)=>{const pc=v=>Math.max(0,Math.min(100,v/K.pag*100));return '<div class="dbar '+cls+'"><i style="width:'+pc(L.pag)+'%"></i><b>'+U.ico('livro')+L.pag+'</b></div>';};
  const barraAp=(L,cls)=>barra(L,cls)+(L.aposta?'<span class="dchip ap">'+U.ico('aposta')+L.aposta+'</span>':'');
  const mao=maoOrdenada(a.mao).map(c=>{const i=sel.indexOf(c.id);return '<div class="dmc'+(i>=0?' sel':'')+'">'+U.carta(c,{pele:S.peleA,cls:ui.fase==='centro'&&fig(c)&&podeCentro(a,t)?'figc':''})+(i>=0&&ui.fase==='montar'?'<u class="dord">'+(i+1)+'</u>':'')+'</div>';}).join('');
  const bts=(ui.bts||[]).map((x,i)=>'<button class="bt'+(x.pri?' pri':'')+'" data-b="'+i+'"'+(x.off?' disabled':'')+'>'+(x.ico?U.ico(x.ico):'')+'<span>'+x.txt+'</span></button>').join('');
  q('#duelo').innerHTML=
   '<div class="dtop"><button class="bt ico" data-a="sair">'+U.ico('voltar')+'</button><h2>Duelo · turno '+t+'<small>'+(ui.fase==='revelar'?RODS[S.rod||0]:SUB[ui.fase]||'')+'</small></h2><button class="bt ico" data-a="combos">'+U.ico('cartas')+'</button><button class="bt ico" data-a="info">'+U.ico('info')+'</button></div>'+
   '<div class="dlado" id="dEle"><span class="dnome" data-a="planeta" data-l="1">'+esc(nomesLado(b))+'</span>'+barraAp(b,'adv')+marcas(b,1)+papel(1)+'</div>'+
   '<div class="dmaoadv">'+pilhas(b).replace('</span><span','</span><em>'+maoDele()+'</em><span')+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(1)+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(1)+'</div>'+
   '<div class="dmeio">'+meio+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(0)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(0)+'</div>'+
   '<div class="dlado" id="dEu"><span class="dnome" data-a="planeta" data-l="0">'+esc(nomesLado(a))+'</span>'+barraAp(a,'eu')+marcas(a,0)+pilhas(a,true)+papel(0)+'</div>'+
   '<div class="dmao" id="dMao">'+mao+'</div>'+
   '<div class="dprompt">'+(mercAberto()?'<button class="dord2 dmerc" data-a="merc">'+U.ico('moeda')+'Mercado</button>':'')+(ui.txt||'')+'<button class="dord2" data-a="ordem">'+U.ico('ordenar')+(ordemMao==='num'?'nº':'naipe')+'</button></div><div class="dbts">'+bts+'</div>';if(G.PKFX)G.PKFX.desenhou(S,ui);}
function diz(txt,bts,extra){ui=Object.assign({fase:ui.fase,sel:[]},extra||{},{txt,bts:bts||[]});desenha();}
function pop(sel,txt,cls){const el=q(sel),app=q('#app');if(!el)return;if(G.PKFX)G.PKFX.pop(el,txt,cls);const r=el.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+(cls||'d');e.textContent=txt;e.style.left=(r.left-b.left+r.width/2)+'px';e.style.top=(r.top-b.top)+'px';app.appendChild(e);setTimeout(()=>e.remove(),1100);}
function infoCarta(c,opcoes,l){const cpl=naipePl(S.L[l||0],c),e=Object.assign({txt:PLANETAS[cpl][c.n]},EF[c.n]);if(G.PKJ&&G.PKJ.carta){G.PKJ.carta(c,opcoes||[],l||0,e.quando);return;}const bts=(opcoes||[]).map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('');
  const quando=e.quando;
  const cx=U.folha('<div class="fi"><div class="img" style="width:74px">'+U.carta(c,{pele:l?S.peleB:S.peleA})+'</div><div class="tx"><h3>'+e.letra+' · '+e.tipo+' · '+PLANETAS[cpl].nome+'</h3><p>'+esc(e.txt)+'</p><p class="adv">'+esc(quando)+' No embate, a figura vale 10.</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;U.fechaFolha();opcoes[+b.dataset.o].fn();};}
// escolher uma carta numa folha (cemitério, mão, topo do Grimório, mesa); costas=true para escolher às cegas
function escolhe(titulo,cartas,fn,o){o=o||{};const cx=U.folha('<h3 style="font-size:16px;color:var(--gold2)">'+esc(titulo)+'</h3><div class="gpk">'+cartas.map((c,i)=>'<button class="gpc" data-k="'+i+'">'+(o.costas?U.costa():U.carta(c,{pele:o.pele||S.peleA}))+'</button>').join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;U.fechaFolha();fn(cartas[+b.dataset.k]);};}
// escolher várias cartas (até max); confirma no botão
function escolheVarias(titulo,cartas,max,fn,o){o=o||{};const sel=new Set();
  const cx=U.folha('<h3 style="font-size:16px;color:var(--gold2)">'+esc(titulo)+'</h3><div class="gpk">'+cartas.map((c,i)=>'<button class="gpc" data-k="'+i+'">'+(o.costas?U.costa():U.carta(c,{pele:o.pele||S.peleA}))+'</button>').join('')+'</div><div class="fbts"><button class="bt pri" data-ok="1" disabled>'+esc(o.ok||'Confirmar')+'</button></div>');
  cx.onclick=e=>{if(e.target.closest('[data-ok]')){if(!sel.size)return;U.fechaFolha();fn([...sel].map(i=>cartas[i]));return;}const b=e.target.closest('[data-k]');if(!b)return;const i=+b.dataset.k;
    if(sel.has(i))sel.delete(i);else if(sel.size<max)sel.add(i);b.classList.toggle('on',sel.has(i));const ok=q('[data-ok]',cx);ok.disabled=!sel.size;ok.textContent=(o.ok||'Confirmar')+(sel.size?' ('+sel.size+')':'');};}
// escolher entre botões de texto
function escolheOpcao(titulo,ops){const cx=U.folha('<h3 style="font-size:16px;color:var(--gold2)">'+esc(titulo)+'</h3><div class="fbts">'+ops.map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+esc(o.txt)+'</button>').join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;U.fechaFolha();ops[+b.dataset.o].fn();};}
// Ossário: escolhe a carta que sai da mesa e a que entra do cemitério
function trocaComCem(soF,cb){const eu=S.L[0],ms=naMesa(eu).filter(m=>!soF||!m.ab);
  escolhe('Qual carta sua sai para o cemitério?',ms.map(m=>m.c),c1=>{const m=ms.find(z=>z.c===c1),cs=eu.cem.slice().sort((a,b)=>b.n-a.n||a.s.localeCompare(b.s));escolhe('Qual carta do cemitério entra?',cs,c2=>cb(m,c2));});}
// opções de cada mágica para o jogador, conforme o planeta
function opsMagia(n,x){const eu=S.L[0],ele=S.L[1],pl=naipePl(eu,x.c),usa=(a,r)=>{usaMagia(S,0,Object.assign({x},a));resp(r);},equipa=k=>()=>{ui.equipa=x;ui.eqK=k||0;resp('eq');};
  if(n===14)switch(pl){
    case 'brasao':return[{txt:'Usar agora: +'+naMesa(eu).length*(eu.ataca?5:2)+' pontos',pri:true,fn:()=>usa({},'as')}];
    case 'ossario':return[{txt:'Trocar uma carta com o cemitério',pri:true,fn:()=>trocaComCem(false,(m,c)=>usa({alvo:m,carta:c},'as'))}];
    case 'mercantia':return[1,2,3,5,eu.moedas].filter((k,i,v)=>k>0&&k<=eu.moedas&&v.indexOf(k)===i).map(k=>({txt:k+(k>1?' moedas':' moeda')+': +'+3*k,pri:k===1,fn:()=>usa({k},'as')}));
    case 'infernia':return[{txt:'Usar agora: +'+vidaPerdida(eu)+' pontos',pri:true,fn:()=>usa({},'as')}];
    case 'corsaria':return[{txt:'Saque: escolher as duas cartas',pri:true,fn:()=>{const ms=naMesa(eu),os=IA.visiveis(S,0).kn.filter(m=>m.ab&&m.eq!=='aurea');
      escolhe('Qual carta sua vai para o convés?',ms.map(m=>m.c),c1=>escolhe('Qual carta dele vai junto?',os.map(m=>cartaDe(m,true)),c2=>usa({alvo:ms.find(m=>m.c===c1),alvo2:os.find(m=>cartaDe(m,true)===c2)},'as'),{pele:S.peleB}));}}];
    case 'terrania':return[{txt:'Ver a próxima carta dele',pri:true,fn:()=>usa({},'as')}];
    case 'verdelia':return[{txt:'Usar agora: +'+vidaAtual(eu)+' pontos',pri:true,fn:()=>usa({},'as')}];
    case 'pelagia':return[{txt:'Refluxo: escolher as cartas',pri:true,fn:()=>{const ms=naMesa(eu).filter(m=>m.ab);
      escolhe('Qual carta aberta volta para a mão?',ms.map(m=>m.c),c1=>escolhe('Qual carta da mão entra no lugar?',maoOrdenada(eu.mao),c2=>usa({alvo:ms.find(m=>m.c===c1),carta:c2},'as')));}}];
    case 'saharion':return[{txt:'Miragem: escolher a carta da mão',pri:true,fn:()=>escolhe('Qual carta da mão aparece no lugar da próxima?',maoOrdenada(eu.mao),c=>usa({carta:c},'as'))}];
    case 'ignea':return[{txt:'Tremor: dobrar o bônus de defesa',pri:true,fn:()=>usa({},'as')}];
    case 'micora':return[1,2,3,5,eu.esporos].filter((k,i,v)=>k>0&&k<=eu.esporos&&v.indexOf(k)===i).map(k=>({txt:k+(k>1?' esporos':' esporo')+': −'+2*k+' na carta dele',pri:k===1,fn:()=>usa({k},'as')}));
    case 'aurea':return[{txt:'Juízo: escolher a carta dele',pri:true,fn:()=>{const os=IA.visiveis(S,0).kn.filter(m=>m.ab&&temEfeito(m)&&m.eq!=='aurea');escolhe('Qual carta dele perde os efeitos?',os.map(m=>cartaDe(m,true)),c=>usa({alvo:os.find(m=>cartaDe(m,true)===c)},'as'),{pele:S.peleB});}}];
    case 'feralia':return[{txt:'Bote na carta mais fraca dele',pri:true,fn:()=>usa({},'as')}];
    case 'dracaria':return[{txt:'Bola de Fogo na carta mais forte dele',pri:true,fn:()=>usa({},'as')}];
    case 'nexo':return[1,2,3,5,eu.modulos].filter((k,i,v)=>k>0&&k<=eu.modulos&&v.indexOf(k)===i).map(k=>({txt:k+(k>1?' módulos':' módulo')+': +'+4*k,pri:k===1,fn:()=>usa({k},'as')}));
    case 'arcania':return[{txt:'Explosão Arcana: escolher as cartas',pri:true,fn:()=>escolheVarias('Descarte cartas da mão (+3 cada)',maoOrdenada(eu.mao),eu.mao.length,cs=>usa({cartas:cs},'as'),{ok:'Descartar'})}];}
  if(n===11)switch(pl){
    case 'nexo':return[1,2,3,5,eu.modulos].filter((k,i,v)=>k>0&&k<=eu.modulos&&v.indexOf(k)===i).map(k=>({txt:'Acoplar '+k+(k>1?' módulos':' módulo')+' (um terço da carta cada)',pri:k===eu.modulos,fn:equipa(k)}));
    case 'mercantia':return[{txt:'Pagar 2 moedas e equipar',pri:true,fn:equipa(0)}];
    case 'infernia':return INF_J.filter(z=>eu.pag>z[0]).map(z=>({txt:z[0]+' de vida: ×'+z[1],pri:z[0]===1,fn:equipa(z[0])}));
    default:return[{txt:'Equipar uma carta',pri:true,fn:equipa(0)}];}
  if(n===12)switch(pl){
    case 'brasao':return[{txt:'Investida: virar o atacante',pri:true,fn:()=>usa({},'q')}];
    case 'ossario':return[{txt:'Trazer até 2 do cemitério',pri:true,fn:()=>escolheVarias('Exumação: até 2 cartas do cemitério',eu.cem,2,cs=>usa({cartas:cs},'q'))}];
    case 'mercantia':return[{txt:'Liquidação: mercado pela metade',pri:true,fn:()=>{usaMagia(S,0,{x});pop('#dEu','Liquidação','f');resp('m');}}];
    case 'infernia':return[1,2,3,4,5].filter(k=>eu.pag>k).map(k=>({txt:k+' de vida: +'+10*k,pri:k===2,fn:()=>usa({k},'q')}));
    case 'corsaria':return[{txt:'Recrutar um prisioneiro',pri:true,fn:()=>escolhe('Qual prisioneiro vem para a sua mão?',eu.conves.slice(),c=>{usaMagia(S,0,{x,carta:c});pop('#dEu','Recrutado','f');resp('m');})}];
    // antes de ele trocar as cartas, a mão que você vê ainda muda: avisa e deixa esperar
    case 'terrania':{const cedo=['largada','centro','troca'].includes(ui.fase),nt=trocasDoTurno(S.L[1]);
      return cedo?[{txt:'Esperar ele trocar'+(nt>1?' ('+nt+' trocas)':''),pri:true,fn:()=>{}},{txt:'Ver agora (a mão dele ainda muda)',fn:()=>usa({},'q')}]:[{txt:'Ver a mão inteira dele',pri:true,fn:()=>usa({},'q')}];}
    case 'verdelia':return[{txt:'Colheita: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'pelagia':return[{txt:'Maré Alta: renovar a mão',pri:true,fn:()=>{usaMagia(S,0,{x});if(ui.sel)ui.sel=[];pop('#dEu','Maré Alta','f');resp('m');}}];
    case 'saharion':return[{txt:'Areia nos Olhos: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'ignea':return[{txt:'Erupção: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'micora':return[{txt:'Surto: esporos em dobro',pri:true,fn:()=>usa({},'q')}];
    case 'aurea':return[{txt:'Véu da Luz: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'feralia':return[{txt:'Quimera: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'dracaria':return[{txt:'Sete Cabeças: usar agora',pri:true,fn:()=>usa({},'q')}];
    case 'nexo':return[{txt:'Fábrica: trocas viram módulos',pri:true,fn:()=>{usaMagia(S,0,{x});pop('#dEu','Fábrica','f');resp('m');}}];
    case 'arcania':return[{txt:'Conjuração: mágicas à vontade',pri:true,fn:()=>{usaMagia(S,0,{x});pop('#dEu','Conjuração','f');resp('m');}}];}
  return[];}
// depois de escolher a carta que recebe o Valete: alguns planetas pedem mais uma escolha
function equiparEm(m){const eu=S.L[0],ele=S.L[1],x=ui.equipa,k=ui.eqK;ui.equipa=null;
  const fim=a=>{usaMagia(S,0,Object.assign({x,alvo:m,k},a||{}));resp('eqok');};
  const xpl=naipePl(eu,x.c);
  if(xpl==='saharion'){const abertas=naMesa(eu).concat(IA.visiveis(S,0).kn).filter(z=>z.ab&&z!==m);
    escolhe('Copiar o número ou o naipe de qual carta?',abertas.map(z=>cartaDe(z,true)),c=>escolheOpcao('O que a carta copia?',[{txt:'Número: '+U.rotulo(c.n),pri:true,fn:()=>fim({cop:{n:c.n}})},{txt:'Naipe: '+NAIPE_NOME[c.s],fn:()=>fim({cop:{s:c.s}})}]));return;}
  fim();}
// mercado de Mercantia: aberto do começo do turno até a batalha começar
function mercado(){const eu=S.L[0];if(!tem(eu,'mercantia'))return;if(!(mercAberto()&&pend)){U.toast('O mercado abre no começo do turno e fecha quando a batalha começa.');return;}
  const q=eu.centro.find(y=>y.c.n===12);
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Mercado</h3><p class="cnota">'+U.ico('moeda')+' '+eu.moedas+(eu.moedas===1?' moeda':' moedas')+(eu.liquida?' · liquidação: tudo pela metade':'')+'</p>'+
    (q&&!eu.liquida?'<button class="bt mkd" data-m="dama">'+U.ico('estrela')+'Usar a Dama: liquidação</button>':'')+
    '<div class="mks">'+MERCADO.map(it=>'<button class="mk" data-m="'+it.id+'"'+(podeComprar(eu,it)?'':' disabled')+'><span>'+esc(it.txt)+'</span><i>'+(eu.liquida?'<s>'+it.p+'</s> ':'')+preco(eu,it)+'</i></button>').join('')+'</div>');
  cx.onclick=e=>{const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const id=b.dataset.m;
    if(id==='dama'){usaMagia(S,0,{x:q});U.fechaFolha();pop('#dEu','Liquidação','f');resp('m');return;}
    const it=MERCADO.find(z=>z.id===id),feito=arg=>{const pr=preco(eu,it);if(compraMercado(eu,id,arg,S.rnd)){if(ui.sel)ui.sel=ui.sel.filter(i=>eu.mao.some(c=>c.id===i));pop('#dEu','−'+pr+' moedas','f');}resp('m');};
    U.fechaFolha();
    if(it.pick==='mao')escolhe('Qual carta sai da mão?',maoOrdenada(eu.mao),feito);
    else if(it.pick==='cem')escolhe('Qual carta volta do cemitério?',eu.cem.slice().sort((a,b)=>b.n-a.n),feito);
    else if(it.pick==='topo')escolhe('Fique com uma',eu.deck.slice(-3).reverse(),feito);
    else if(it.pick==='mesa'){const ms=naMesa(eu).filter(m=>!m.dob);escolhe('Qual carta dobra?',ms.map(m=>m.c),c=>feito(ms.find(m=>m.c===c)));}
    else feito();};}
// Arcânia: no começo do turno, as 3 do topo; as marcadas vão para o fundo
function topoArcania(){const eu=S.L[0],cs=eu.deck.slice(-3).reverse();if(!cs.length)return Promise.resolve();
  return new Promise(res=>{const sel=new Set();
    const cx=U.folha('<h3 style="font-size:16px;color:var(--gold2)">Topo do Grimório</h3><p class="cnota">Toque nas cartas que vão para o fundo. As outras você compra agora.</p><div class="gpk">'+cs.map((c,i)=>'<button class="gpc" data-k="'+i+'">'+U.carta(c,{pele:S.peleA})+'</button>').join('')+'</div><div class="fbts"><button class="bt pri" data-ok="1">Comprar</button></div>',{fixa:true});
    cx.onclick=e=>{if(e.target.closest('[data-ok]')){U.fechaFolha();topoParaFundo(eu,[...sel].map(i=>cs[i]));res();return;}const b=e.target.closest('[data-k]');if(!b)return;const i=+b.dataset.k;if(sel.has(i))sel.delete(i);else sel.add(i);b.classList.toggle('fundo',sel.has(i));};});}
// lista das jogadas (combos), para consultar a qualquer hora
// por que esse número? Abre uma caixa explicando a jogada, a força das cartas ou o bônus
function porque(l,k){const L=S.L[l],esc_=escondeMesa()&&l===1,ms=l===1?(esc_?IA.visiveis(S,0).kn:naMesa(L).filter(m=>m.ab)):(ui.fase==='montar'?(ui.sel||[]).map(id=>L.mao.find(c=>c.id===id)).filter(Boolean).map(c=>({c})):naMesa(L));
  const p=pontos(L,S.t,ms,esc_);if(!ms.length)return;const quem=l?'dele':'sua';let h='';
  if(k==='cb')h='<h3>'+esc(p.nome)+' · '+p.base+'</h3><p>Pontos da jogada '+quem+'. A lista de jogadas fica no botão de cartas, no alto.</p>';
  else if(k==='ct')h='<h3>Força das cartas · '+p.cartas+'</h3><p>Todas as cartas do embate somam, mesmo fora da jogada. Figuras valem 10.</p><div class="pqs">'+ms.map(m=>{const c=cartaDe(m,esc_);return '<div class="pqc">'+U.carta(c,{pele:l?S.peleB:S.peleA})+'<b>'+forca(L,m,esc_)+'</b></div>';}).join('')+'</div>';
  else{const pt=partesBonus(L,ms.map(m=>cartaDe(m,esc_)));h='<h3>Bônus · '+(p.bonus>0?'+':'')+p.bonus+'</h3>'+(pt.length?pt.map(x=>'<div class="pql"><span>'+esc(x[0])+'</span><b>'+(x[1]>0?'+':'')+x[1]+'</b></div>').join(''):'<p>Nenhum bônus agora.</p>');}
  U.folha('<div class="pqx">'+h+'</div>');}
function combos(){U.folha('<h3 style="font-size:17px;color:var(--gold2)">Jogadas</h3><p class="cnota">pontos da jogada + a força de todas as cartas do embate (mesmo as que não entram na jogada). Figuras (A, J, Q, K) valem 10.</p><div class="cmbs">'+
  D.JOGADAS.slice(0,9).map((j,i)=>({j,i})).reverse().map(o=>'<div class="cmb"><b>'+esc(o.j.nome)+'</b><span>'+esc(o.j.ex)+'</span><i>'+o.j.f+'</i></div>').join('')+'</div>');}
// retrato da tela: tudo o que está à vista, em dados (vai junto com a observação e permite remontar a tela)
const CAMPOS=['nome','pl','pls','modulos','fabrica','seteCab','quimera','veu','esporos','surto','pag','aposta','extra','passou','trocadas','ataca','investida','moedas','liquida','semAum','pactoN','furia','vida0','largou','maoMax','veMao','tremor','erupcao','colheita','areia','semLimite','viuVazio','espia'];
function retrato(){const id=c=>c.id,o=q('#dOver');return{v:VERSAO,t:S.t,vez:S.vez,rod:S.rod||0,vis:S.vis||0,fase:ui.fase||'',txt:ui.txt||'',bts:(ui.bts||[]).map(b=>b.txt),sel:ui.sel||[],magia:!!ui.magia,feitico:!!ui.feitico,
  L:S.L.map(L=>{const r={};CAMPOS.forEach(k=>{r[k]=L[k];});return Object.assign(r,{deck:L.deck.length,cem:L.cem.length,mao:L.mao.map(id),conves:L.conves.map(id),centro:L.centro.map(x=>({id:x.c.id,t:x.t})),
    mesa:L.mesa.map(m=>({id:m.c.id,ab:!!m.ab,eq:m.eq||'',mul:m.mul||0,dob:!!m.dob,fora:!!m.fora,add:m.add||0,cop:m.cop||null,mir:m.mir?m.mir.id:'',viu0:!!m.viu0,viu1:!!m.viu1,mods:m.mods||0,queim:!!m.queim,menos:m.menos||0}))});}),
  painel:o?o.innerText.replace(/\s+/g,' ').slice(0,400):'',tela:[innerWidth,innerHeight],ua:navigator.userAgent.slice(0,140)};}
// remonta uma tela a partir de um retrato (para ler uma observação recebida)
function remonta(e){vivo++;pend=null;const carta=id=>({id,s:id[0],n:+id.slice(1)});
  S={t:e.t,vez:e.vez,rod:e.rod||0,vis:e.vis||0,rnd:P.rng(1),L:e.L.map(L=>{const r=novoLado(L.nome,L.pl||'brasao',P.rng(1),L.pls);CAMPOS.forEach(k=>{if(L[k]!==undefined)r[k]=L[k];});
    return Object.assign(r,{t:e.t,pactoPago:0,deck:Array(L.deck||0).fill(0),cem:Array(L.cem||0).fill(0),mao:L.mao.map(carta),conves:(L.conves||[]).map(carta),centro:L.centro.map(x=>({c:carta(x.id),t:x.t})),
      mesa:L.mesa.map(m=>({c:carta(m.id),ab:m.ab,eq:m.eq||'',mul:m.mul||0,dob:!!m.dob,fora:!!m.fora,add:m.add||0,cop:m.cop||null,mir:m.mir?carta(m.mir):null,viu0:!!m.viu0,viu1:!!m.viu1,mods:m.mods||0,queim:!!m.queim,menos:m.menos||0}))});})};
  S.L[0].adv=S.L[1];S.L[1].adv=S.L[0];S.peleA=U.pele(S.L[0].pl);S.peleB=U.pele(S.L[1].pl,true);
  ui={fase:e.fase,txt:e.txt,bts:(e.bts||[]).map(t=>({txt:t})),sel:e.sel||[],magia:e.magia,feitico:e.feitico};desenha();}
const nota={txt:'',imgs:[],estado:null};try{nota.txt=localStorage.getItem('pkg_duelo_nota')||'';}catch(e){}
const FASES={largada:'largada',centro:'centro',troca:'troca',montar:'escolha das cartas',feitico:'feitiços',revelar:'revelação',fim:'resultado',acabou:'fim da partida'};
function encolhe(arq){return new Promise(r=>{const im=new Image(),u=URL.createObjectURL(arq);im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.6));};im.onerror=()=>{URL.revokeObjectURL(u);r('');};im.src=u;});}
function textoRegras(){return '<div class="leg" style="margin-top:8px">'+
  '<div>'+U.ico('cartas')+'<span>Os dois jogam igual: '+K.pag+' de vida, 8 cartas na mão (completa todo turno) e até 5 cartas no embate. Figuras (A, J, Q, K) valem 10.</span></div>'+
  '<div>'+U.ico('espada')+'<span>A cada turno um ataca e o outro defende, revezando. Quem ataca aposta '+K.larga.ataca+' e abre as cartas primeiro; quem defende aposta '+K.larga.defende+'.</span></div>'+
  '<div>'+U.ico('olho')+'<span>As cartas são baixadas viradas, na ordem que você escolher; o adversário não sabe quantas você baixou. São 5 rodadas: em cada uma, abre uma carta de cada lado, vem a mágica e depois a aposta.</span></div>'+
  '<div>'+U.ico('aposta')+'<span>Os pontos só decidem quem vence. Quem perde, perde a aposta inteira; quem vence recebe a sua de volta. Na aposta dá para pagar, correr ou pagar e aumentar +'+K.reaumento+'.</span></div>'+
  '<div>'+U.ico('correr')+'<span>Correr custa só o que você já apostou (e os efeitos de quem vence, como o Rei de Brasão).</span></div>'+
  '<div>'+U.ico('baralho')+'<span>Quando o seu Grimório acaba, o cemitério volta a ser o Grimório e você perde vida: 5 na primeira volta, 10 na segunda, 15 na terceira… Com menos de 5 cartas no Grimório, aparece um aviso.</span></div><div>'+U.ico('trofeu')+'<span>Quem vence o embate recebe a aposta de volta e ganha a vida que o outro perdeu.</span></div>'+
  '<div>'+U.ico('trocar')+'<span>Troca: uma por turno, até '+K.trocaMax+' cartas, sem custo.</span></div>'+
  '<div>'+U.ico('planeta')+'<span>Cada planeta tem um poder e muda o efeito das 4 mágicas. Toque no nome do planeta, ao lado da vida, para ver.</span></div>'+
  '<div>'+U.ico('estrela')+'<span>Mágicas no centro (até '+K.centro+', uma por turno). A Dama é usada antes do embate; Ás e Valete durante a revelação. Em cada rodada, quem ataca abre a carta, vêm a mágica e a aposta, e só depois quem defende abre a dele. Com todas abertas vem a última aposta e, depois, a última rodada de mágica. Quando um lado usa mágica, o outro pode responder com mágica; o Rei vale assim que entra no campo. Pode haver mais de um Rei: o primeiro vale inteiro e cada Rei a mais soma um reforço menor.</span></div>'+
  '<div>'+U.ico('baralho')+'<span>O Grimório é o seu baralho; o cemitério guarda os descartes. Toque neles para ver as cartas por naipe. Quando o Grimório acaba, o cemitério é embaralhado e volta.</span></div>'+
  '<div>'+U.ico('info')+'<span>Efeitos e números são provisórios.</span></div></div>';}
const linhaVersao=()=>'<p class="nver"><b>'+VERSAO+'</b><a href="'+ANTERIOR.link+'">anterior: '+ANTERIOR.nome+'</a></p>';
// ficha de um planeta: poder e as 4 mágicas
function fichaPlaneta(pl,extra){const p=PLANETAS[pl];return '<div class="leg" style="margin-top:6px"><div>'+U.ico('escudo')+'<span><i>'+esc(p.lema)+'</i></span></div><div>'+U.ico('planeta')+'<span><b>Poder:</b> '+esc(p.poder)+'</span></div>'+[14,11,12,13].map(n=>'<div>'+U.ico(EF[n].ico)+'<span><b>'+EF[n].letra+' · '+EF[n].tipo+':</b> '+esc(p[n])+'</span></div>').join('')+(extra||'')+'</div>';}
function verPlaneta(l){const L=S.L[l],ps=planetasDe(L),ex=pl=>({ossario:()=>'Já passaram pelo cemitério: '+L.passou+' cartas.',infernia:()=>'Vida já perdida: '+vidaPerdida(L)+'. Fúria neste turno: +'+(L.furia||0)+'.',
    mercantia:()=>'Moedas guardadas: '+L.moedas+'.',corsaria:()=>'Prisioneiros no convés: '+L.conves.length+'.',arcania:()=>'Mão: '+L.maoMax+' cartas.',nexo:()=>'Módulos guardados: '+L.modulos+'.',micora:()=>'Esporos guardados: '+(L.esporos||0)+'.',feralia:()=>'Naipes diferentes no embate: '+new Set(naMesa(L).map(m=>cartaDe(m).s)).size+'.',dracaria:()=>'Solitário agora: +12 com 1 carta, +8 com 2, +4 com 3'+(reiDe(L,'dracaria')?' (dobrado pelo Rei)':'')+'.',verdelia:()=>'Vida atual: '+vidaAtual(L)+'.'}[pl]);
  const bloco=pl=>{const p=PLANETAS[pl],e=ex(pl),nai=ps.length>1?NOME_NAIPES(L,pl):'todos os naipes';
    return '<h3 style="font-size:16px;color:var(--gold2);margin-top:10px">'+esc(p.nome)+' · '+esc(p.povo)+(pl===L.pl&&ps.length>1?' · principal':'')+'</h3><p class="cnota">Mágicas e poder nas cartas de '+esc(nai)+(pl!==L.pl?'. Poderes da mesa inteira só valem no principal.':'')+'</p>'+fichaPlaneta(pl,e?'<div>'+U.ico('info')+'<span>'+esc(e())+'</span></div>':'');};
  U.folha('<p class="cnota">'+(l?'planetas do adversário':'os seus planetas')+'</p>'+ps.map(bloco).join(''));}
// folha de abertura: quantos planetas (1, 2 ou 4: a complexidade), a escolha deles e as regras deste rascunho.
// Cada planeta fica com o naipe que tem na lore (dados.js). Com 2 ou 4, só um planeta por naipe;
// os naipes sem planeta escolhido ficam com o principal (o primeiro escolhido).
const NAIPE_PL=pl=>(D.PL&&D.PL[pl]&&D.PL[pl].naipe)||'C';
function montaPls(esc,n){if(n===1||esc.length===1)return[esc[0],esc[0],esc[0],esc[0]];const pls=[esc[0],esc[0],esc[0],esc[0]];esc.forEach(p=>{pls[NIX[NAIPE_PL(p)]]=p;});return pls;}
// adversário: planetas sorteados, um por naipe diferente, sem repetir os seus
function sorteiaPls(n,evita){const pool=P.embaralha(ORDEM_PL.filter(p=>!evita.includes(p)),Math.random),r=[];
  for(const p of pool){if(r.length>=n)break;if(n>1&&r.some(x=>NAIPE_PL(x)===NAIPE_PL(p)))continue;r.push(p);}
  if(n===4&&r.length<4){for(const p of P.embaralha(ORDEM_PL.slice(),Math.random)){if(r.length>=4)break;if(!r.some(x=>NAIPE_PL(x)===NAIPE_PL(p)))r.push(p);}}
  return r;}
// decidido: fica só 1 planeta (os modos de 2 e 4 ficam guardados no código, escondidos)
const MODOS=[1];
function abertura(){let modo=1;let esc=[S.L[0].pl];
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Duelo · rascunho</h3>'+linhaVersao()+
    (MODOS.length>1?'<div class="modos">':'<div class="modos" hidden>')+[1,2,4].map(n=>'<button class="bt'+(n===modo?' pri':'')+'" data-modo="'+n+'">'+n+(n>1?' planetas':' planeta')+'</button>').join('')+'</div><p class="cnota" id="mNota"></p><div class="pls">'+
    ORDEM_PL.slice().sort((a,b)=>NIX[NAIPE_PL(a)]-NIX[NAIPE_PL(b)]).map(pl=>'<button class="plb" data-pl="'+pl+'"><b>'+PLANETAS[pl].nome+'<small class="nplb n'+NAIPE_PL(pl)+'">'+NOMES_N[NAIPE_PL(pl)]+'</small></b><span>'+esc_(PLANETAS[pl].lema)+'</span><em></em></button>').join('')+'</div><div id="plFicha"></div>'+
    '<button class="nreg" data-n="regras">'+U.ico('info')+'<span>Como funciona este rascunho</span></button><div id="nReg" hidden>'+textoRegras()+'</div><div class="fbts"><button class="bt pri" data-n="jogar">'+U.ico('jogar')+'Jogar</button></div>',{fixa:true});
  const pinta=()=>{esc=esc.slice(0,modo);cx.querySelectorAll('.plb').forEach(b=>{const i=esc.indexOf(b.dataset.pl);b.classList.toggle('on',i>=0);
      q('em',b).textContent=i<0||modo===1?'':(i===0?'principal'+(modo===2||esc.length<modo?' · e os naipes sem planeta':''):'só '+NOMES_N[NAIPE_PL(b.dataset.pl)]);});
    cx.querySelectorAll('[data-modo]').forEach(b=>b.classList.toggle('pri',+b.dataset.modo===modo));
    q('#mNota',cx).textContent=modo===1?'Um planeta para todas as cartas. Toque de novo no escolhido para ver as mágicas.':(modo===4?'Escolha um planeta de cada naipe':'Escolha 2 planetas de naipes diferentes')+' ('+esc.length+' de '+modo+'). Cada planeta fica com o naipe dele na lore; o primeiro é o principal.';
    const j=q('[data-n="jogar"]',cx);j.disabled=esc.length<modo;};
  pinta();
  cx.onclick=e=>{const m=e.target.closest('[data-modo]');if(m){modo=+m.dataset.modo;try{localStorage.setItem('pkg_duelo_modo',modo);}catch(_){}pinta();return;}
    const b=e.target.closest('[data-pl]');if(b){const pl=b.dataset.pl,f=q('#plFicha',cx);
      if(modo===1){f.innerHTML=esc[0]===pl&&!f.innerHTML?fichaPlaneta(pl):'';esc=[pl];}
      else{const i=esc.indexOf(pl);if(i>=0){if(f.dataset.pl===pl&&f.innerHTML){esc.splice(i,1);f.innerHTML='';}else{f.innerHTML=fichaPlaneta(pl);f.dataset.pl=pl;}}else{const k=esc.findIndex(p=>NAIPE_PL(p)===NAIPE_PL(pl));if(k>=0)esc[k]=pl;else if(esc.length<modo)esc.push(pl);else esc[modo-1]=pl;}}
      pinta();return;}
    if(e.target.closest('[data-n="regras"]')){const r=q('#nReg',cx);r.hidden=!r.hidden;return;}
    if(e.target.closest('[data-n="jogar"]')){if(esc.length<modo)return;U.fechaFolha();const outros=sorteiaPls(modo,esc);
      nova(esc[0],outros[0],montaPls(esc,modo),montaPls(outros,modo));}};}
const esc_=t=>esc(t);
function regras(){if(G.PKJ){G.PKJ.regras();return;}nota.estado=retrato();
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

// ---------- online: quem agiu manda o seu lado (ou a mesa inteira) e o outro aparelho adota ----------
const RD=()=>(G.PKJ&&G.PKJ.rede)||null;
const semAdv=(k,v)=>k==='adv'?undefined:v;
const trocaViu=L=>{(L.mesa||[]).forEach(m=>{if(m){const a=m.viu0;m.viu0=m.viu1;m.viu1=a;}});return L;};
const ladoFora=L=>JSON.stringify(L,semAdv);
// troca o conteúdo de um lado sem trocar o objeto (o turno em andamento guarda referência a ele)
function ladoDentro(alvo,txt){const n=trocaViu(typeof txt==='string'?JSON.parse(txt):txt),adv=alvo.adv,nome=alvo.nome;Object.keys(alvo).forEach(k=>{delete alvo[k];});Object.assign(alvo,n,{adv,nome});}
const tudoFora=()=>JSON.stringify({vez:S.vez,rod:S.rod||0,vis:S.vis||0,L:[S.L[0],S.L[1]]},semAdv);
function tudoDentro(txt){const e=JSON.parse(txt);S.vez=1-e.vez;S.rod=e.rod;S.vis=e.vis;ladoDentro(S.L[0],e.L[1]);ladoDentro(S.L[1],e.L[0]);}
// o turno entre dois aparelhos: cada um joga o seu lado; o anfitrião faz a compra do começo do turno
async function turnoOn(){const R=RD(),eu=S.L[0],ele=S.L[1],t=S.t,meu=vivo;const fora=()=>meu!==vivo;
  const aguarda=async(k,txt)=>{diz(txt||'Aguardando o adversário...');const m=await R.espera(k);return fora()?null:m;};
  ui={fase:'largada',sel:[]};if(t===1)S.vez=R.host?0:1;
  if(eu.pl==='arcania'){diz('Topo do Grimório');await topoArcania();if(fora())return;}
  R.manda('topo:'+t,{lado:ladoFora(eu)});{const m=await aguarda('topo:'+t);if(!m)return;ladoDentro(ele,m.lado);}
  if(vidaZerou())return;
  const vidaA=eu.pag;
  S.par=true;
  if(R.host){inicioTurno(S,S.rnd,[false,false]);R.manda('ini:'+t,{tudo:tudoFora()});}else{const m=await aguarda('ini:'+t);if(!m)return;tudoDentro(m.tudo);}
  const at=S.vez;if(await esgotou(fora))return;if(await avisaGrimorio(fora))return;
  const extras=[];if(eu.furia)extras.push('fúria +'+eu.furia);if(tem(eu,'mercantia'))extras.push('+1 moeda');if(eu.pl==='verdelia'&&eu.pag+eu.aposta>vidaA)extras.push('+'+(eu.pag+eu.aposta-vidaA)+' de vida');
  diz((at===0?'Você ataca: aposta '+K.larga.ataca:'Você defende: aposta '+K.larga.defende)+(extras.length?' · '+extras.join(' · '):''));if(ele.furia)pop('#dEle','fúria +'+ele.furia,'m');await pausa(1500);if(fora())return;
  // centro, troca, cartas do embate e feitiços: cada um faz no seu aparelho, ao mesmo tempo
  ui.fase='centro';
  for(;;){const pos=!podeCentro(eu,t)&&eu.centro.some(x=>x.t===t);if(!pos&&!(eu.mao.some(fig)&&podeCentro(eu,t)))break;
    // mágica posta e nada mais a fazer aqui (sem Dama para usar nem mercado): segue sozinho
    if(pos&&!eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12,x))&&!mercAberto()){diz('Mágica posta');await pausa(750);if(fora())return;break;}
    diz(pos?'Mágica posta (uma por turno)':'Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  ui.fase='troca';
  for(let vez=0;vez<trocasDoTurno(eu);vez++){ui.sel=[];
    for(;;){const n=ui.sel?ui.sel.length:0;diz((vez?'Maré vazante: segunda troca':'Troca')+': escolha até '+K.trocaMax+' cartas',[{txt:n?'Trocar '+n:'Não trocar',pri:true,ico:'trocar'}],{sel:ui.sel||[]});const r=await espera();if(fora())return;
      if(r==='b0'){if(n)troca(eu,eu.mao.filter(x=>ui.sel.includes(x.id)),S.rnd);break;}}}
  if(await esgotou(fora))return;if(await avisaGrimorio(fora))return;
  // os dois já trocaram: cada aparelho recebe a mão nova do outro e Terrânia espia agora
  const nc0=ele.centro.length;
  {const travei=!!ele.semAum;R.manda('trc:'+t,{lado:ladoFora(eu)});const m=await aguarda('trc:'+t,'Aguardando o adversário trocar as cartas...');if(!m)return;ladoDentro(ele,m.lado);if(travei)ele.semAum=true;
    ui.fase='troca';espiar(S,S.rnd,[0]);desenha();if(eu.espia.length){diz('Terrânia: você viu '+eu.espia.length+(eu.espia.length>1?' cartas':' carta')+' da mão dele');pop('#dEle','visão','f');await pausa(1500);if(fora())return;}}
  ui.fase='montar';ui.sel=[];
  for(;;){ui.sel=(ui.sel||[]).filter(id=>eu.mao.some(c=>c.id===id));const n=ui.sel.length;diz(S.dicaMontar?'':(S.dicaMontar=1,'Escolha até 5 cartas, na ordem em que vão abrir'),[{txt:n?'Baixar '+n+(n>1?' cartas':' carta'):'Baixar',pri:true,ico:'jogar',off:!n}],{sel:ui.sel});const r=await espera();if(fora())return;
    if(r==='b0'&&n){const cs=ui.sel.map(id=>eu.mao.find(c=>c.id===id)).filter(Boolean);eu.mao=eu.mao.filter(c=>!cs.includes(c));eu.mesa=cs.map(c=>({c,ab:false}));break;}}
  ui.fase='feitico';S.vis=0;
  for(;;){const dama=eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12,x));if(!dama&&!mercAberto())break;diz(dama?'Feitiço: toque em uma Dama do centro':'Mercado aberto até a batalha',[{txt:'Seguir',pri:true,ico:'jogar'}],{feitico:true});const r=await espera();if(fora())return;if(r==='b0')break;if(r==='q'){diz('',[],{feitico:true});pop('#pEu','Dama','f');await pausa(500);if(fora())return;}}
  // os dois terminaram: troca os lados
  {const travei=!!ele.semAum,nc=nc0;R.manda('pre:'+t,{lado:ladoFora(eu),trava:travei});const m=await aguarda('pre:'+t,'Aguardando o adversário baixar as cartas...');if(!m)return;
    ladoDentro(ele,m.lado);if(travei)ele.semAum=true;if(m.trava)eu.semAum=true;marcaVistas(S);ui.fase='feitico';
    const nv=ele.centro.length-nc;if(nv>0){diz('Ele pôs '+nv+(nv>1?' mágicas':' mágica')+' no centro');await pausa(950);if(fora())return;}else desenha();
    if(ele.espia.length){diz('Terrânia dele: ele viu '+ele.espia.length+(ele.espia.length>1?' cartas':' carta')+' da sua mão');pop('#dEu','visto','m');await pausa(1300);if(fora())return;}}
  if(await esgotou(fora))return;
  // revelação: igual nos dois aparelhos; mágica e aposta, um de cada vez
  ui.fase='revelar';S.vis=0;let acabou=false;const ord=ordem(S);
  if(ord[0]!==at){diz((at===0?'Rei de Terrânia dele':'Seu Rei de Terrânia')+': '+(at===0?'ele abre':'você abre')+' depois');await pausa(1100);if(fora())return;}
  for(let k=0;k<K.max&&!acabou;k++){S.rod=k+1;
    // quem abre primeiro mostra a carta; mágica e aposta; só então o outro abre a dele
    await abreCarta(ord[0],k);if(fora())return;await magia(ord[0]);if(fora())return;acabou=await janela(at);if(fora())return;
    if(!acabou){await abreCarta(ord[1],k);if(fora())return;}S.vis=k+1;desenha();}
  // todas abertas: a última aposta e, depois dela, a última rodada de mágica (com resposta)
  if(!acabou){acabou=await janela(at,'f');if(fora())return;}
  if(!acabou){await magia(ord[0],'f');if(fora())return;}
  const largou=eu.largou||ele.largou;
  if(!largou){S.rod=6;S.L.forEach(L=>L.mesa.forEach(m=>{if(m)m.ab=true;}));}
  ui={fase:'fim',sel:[]};desenha();await pausa(650);if(fora())return;
  const res=resolve(S,true);S.ultimo={res};await mostraFim(res);if(fora())return;limpa(S);
  if(res.fim>=0){fimPartida(res.fim===0);return;}
  S.t++;S.vez=1-S.vez;turnoOn();}
// aviso do que Terrânia viu (de um lado ou do outro); devolve true se a tela saiu
async function avisaEspia(fora){const eu=S.L[0],ele=S.L[1];
  if(eu.espia.length){diz('Terrânia: você viu '+eu.espia.length+(eu.espia.length>1?' cartas':' carta')+' da mão dele');pop('#dEle','visão','f');await pausa(1500);if(fora())return true;}
  if(ele.espia.length){diz('Terrânia dele: ele viu '+ele.espia.length+(ele.espia.length>1?' cartas':' carta')+' da sua mão');pop('#dEu','visto','m');await pausa(1300);if(fora())return true;}
  return false;}
// ---------- o turno, fase a fase ----------
const MSG_DAMA={micora:'Surto: esporos em dobro',aurea:'Véu da Luz',feralia:'Quimera',dracaria:'Sete Cabeças',nexo:'Fábrica: as trocas viram módulos',brasao:'Investida, vira o atacante',ossario:'troca uma carta com o cemitério',infernia:'fez um pacto oculto',verdelia:'Colheita',saharion:'Areia nos Olhos',ignea:'Erupção',terrania:'viu a sua mão',
  arcania:'Conjuração',corsaria:'recrutou um prisioneiro',pelagia:'Maré Alta, renovou a mão'};
async function turno(){const eu=S.L[0],ele=S.L[1],t=S.t,meu=vivo;const fora=()=>meu!==vivo;
  // 1. largada: Arcânia arruma o topo; mão completa; quem ataca aposta 2, quem defende aposta 1 (reveza a cada turno, como os blinds)
  ui={fase:'largada',sel:[]};
  if(eu.pl==='arcania'){diz('Topo do Grimório');await topoArcania();if(fora())return;}
  if(vidaZerou())return;
  const vidaA=eu.pag;inicioTurno(S,S.rnd,[false,true]);const at=S.vez;if(await esgotou(fora))return;if(await avisaGrimorio(fora))return;
  const extras=[];if(eu.furia)extras.push('fúria +'+eu.furia);if(tem(eu,'mercantia'))extras.push('+1 moeda');if(eu.pl==='verdelia'&&eu.pag+eu.aposta>vidaA)extras.push('+'+(eu.pag+eu.aposta-vidaA)+' de vida');
  diz((at===0?'Você ataca: aposta '+K.larga.ataca:'Você defende: aposta '+K.larga.defende)+(extras.length?' · '+extras.join(' · '):''));if(ele.furia)pop('#dEle','fúria +'+ele.furia,'m');await pausa(1500);if(fora())return;
  // 2. centro: as mágicas (figuras) ficam abertas, até 6 de cada lado, uma por turno
  ui.fase='centro';
  for(;;){const pos=!podeCentro(eu,t)&&eu.centro.some(x=>x.t===t);if(!pos&&!(eu.mao.some(fig)&&podeCentro(eu,t)))break;
    // mágica posta e nada mais a fazer aqui (sem Dama para usar nem mercado): segue sozinho
    if(pos&&!eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12,x))&&!mercAberto()){diz('Mágica posta');await pausa(750);if(fora())return;break;}
    diz(pos?'Mágica posta (uma por turno)':'Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  {const fd=IA.cedo(S,1,S.rnd,'centro');if(fd.length){pop('#dEle','Dama','m');await entendi('Ele usa a Dama: '+MSG_DAMA[fd[0]],ele.cem.slice().reverse().find(c=>c.n===12));if(fora())return;}}
  const pos=IA.centro(ele,t);pos.forEach(c=>poeCentro(ele,c,t));
  if(pos.length){diz('Ele pôs '+pos.length+(pos.length>1?' mágicas':' mágica')+' no centro');await pausa(950);if(fora())return;}
  // 3. troca: uma por turno, até 5 cartas, sem custo (Pelágia na maré vazante troca duas vezes)
  ui.fase='troca';
  for(let vez=0;vez<trocasDoTurno(eu);vez++){ui.sel=[];
    for(;;){const n=ui.sel?ui.sel.length:0;diz((vez?'Maré vazante: segunda troca':'Troca')+': escolha até '+K.trocaMax+' cartas',[{txt:n?'Trocar '+n:'Não trocar',pri:true,ico:'trocar'}],{sel:ui.sel||[]});const r=await espera();if(fora())return;
      if(r==='b0'){if(n)troca(eu,eu.mao.filter(x=>ui.sel.includes(x.id)),S.rnd);break;}}}
  for(let vez=0;vez<trocasDoTurno(ele);vez++){const tr=IA.troca(ele,t);if(tr.length)troca(ele,tr,S.rnd);}
  if(await esgotou(fora))return;if(await avisaGrimorio(fora))return;
  // a Dama cedo da IA (que pode trocar a mão toda) vem antes; Terrânia espia depois, com as mãos já prontas
  {const fd=IA.cedo(S,1,S.rnd,'troca');if(fd.length){pop('#dEle','Dama','m');await entendi('Ele usa a Dama: '+MSG_DAMA[fd[0]],ele.cem.slice().reverse().find(c=>c.n===12));if(fora())return;}}
  espiar(S,S.rnd);if(await avisaEspia(fora))return;
  // 4. cartas do embate e a ordem em que vão abrir; os dois baixam ao mesmo tempo
  const ia=IA.monta(ele,t,S.rnd);ui.fase='montar';ui.sel=[];
  for(;;){ui.sel=(ui.sel||[]).filter(id=>eu.mao.some(c=>c.id===id));const n=ui.sel.length;diz(S.dicaMontar?'':(S.dicaMontar=1,'Escolha até 5 cartas, na ordem em que vão abrir'),[{txt:n?'Baixar '+n+(n>1?' cartas':' carta'):'Baixar',pri:true,ico:'jogar',off:!n}],{sel:ui.sel});const r=await espera();if(fora())return;
    if(r==='b0'&&n){const cs=ui.sel.map(id=>eu.mao.find(c=>c.id===id)).filter(Boolean);eu.mao=eu.mao.filter(c=>!cs.includes(c));eu.mesa=cs.map(c=>({c,ab:false}));break;}}
  ele.mao=ele.mao.filter(c=>!ia.cs.includes(c));ele.mesa=ia.cs.map(c=>({c,ab:false}));marcaVistas(S);
  // 5. feitiços: a Dama é usada agora, antes do embate começar (o mercado de Mercantia ainda está aberto)
  ui.fase='feitico';S.vis=0;
  for(;;){const dama=eu.centro.some(x=>x.c.n===12&&podeMagia(S,0,12,x));if(!dama&&!mercAberto())break;diz(dama?'Feitiço: toque em uma Dama do centro':'Mercado aberto até a batalha',[{txt:'Seguir',pri:true,ico:'jogar'}],{feitico:true});const r=await espera();if(fora())return;if(r==='b0')break;if(r==='q'){diz('',[],{feitico:true});pop('#pEu','Dama','f');await pausa(500);if(fora())return;}}
  const fm=IA.mercado(S,1);if(fm.length){diz('Ele usou o mercado'+(fm.includes('liquida')?' com a Dama':''));pop('#dEle','mercado','m');await pausa(1200);if(fora())return;}
  for(const a of IA.feitico(S,1,S.rnd)){const apl=naipePl(ele,a.x.c);usaMagia(S,1,a);pop('#dEle','Dama','m');await entendi('Ele usa a Dama: '+MSG_DAMA[apl],a.x.c);if(fora())return;}
  // 6. revelação: 5 rodadas sempre. Quem não tem mais carta não abre nada e o lugar dele segue virado: o outro não sabe quantas ele baixou até o fim. Mágica e aposta seguem até a última
  ui.fase='revelar';S.vis=0;let acabou=false;const ord=ordem(S);
  if(ord[0]!==at){diz((at===0?'Rei de Terrânia dele':'Seu Rei de Terrânia')+': '+(at===0?'ele abre':'você abre')+' depois');await pausa(1100);if(fora())return;}
  for(let k=0;k<K.max&&!acabou;k++){S.rod=k+1;
    // quem abre primeiro mostra a carta; mágica e aposta; só então o outro abre a dele
    await abreCarta(ord[0],k);if(fora())return;await magia(ord[0]);if(fora())return;acabou=await janela(at);if(fora())return;
    if(!acabou){await abreCarta(ord[1],k);if(fora())return;}S.vis=k+1;desenha();}
  // todas abertas: a última aposta e, depois dela, a última rodada de mágica (com resposta)
  if(!acabou){acabou=await janela(at,'f');if(fora())return;}
  if(!acabou){await magia(ord[0],'f');if(fora())return;}
  const largou=eu.largou||ele.largou;
  if(!largou){S.rod=6;S.L.forEach(L=>L.mesa.forEach(m=>{m.ab=true;}));}
  ui={fase:'fim',sel:[]};desenha();await pausa(650);if(fora())return;
  const res=resolve(S,true);S.ultimo={res};await mostraFim(res);if(fora())return;limpa(S);
  if(res.fim>=0){fimPartida(res.fim===0);return;}
  S.t++;S.vez=1-S.vez;turno();}
// Grimório que acabou: mostra o −5 de quem embaralhou o cemitério; se a vida zerou, a partida acaba. Devolve true se acabou
async function esgotou(fora){for(const l of [0,1]){const L=S.L[l];if(!L.esgotou)continue;
    pop(l?'#dEle':'#dEu','−'+L.esgotou,l?'m':'d');
    if(await confirma((l?'O Grimório dele virou':'Seu Grimório virou')+' ('+L.voltas+'ª volta): '+(l?'ele perde ':'você perde ')+L.esgotou+' de vida. Na próxima volta: −'+danoVolta(L)+'.',fora,()=>{L.esgotou=0;}))return true;}
  return vidaZerou();}
// aviso: Grimório com menos de 5 cartas (uma vez por volta), dizendo quanto de vida vai custar quando acabar
async function avisaGrimorio(fora){for(const l of [0,1]){const L=S.L[l];if(L.deck.length>=5||L.avisado||!L.cem.length)continue;L.avisado=true;
    pop(l?'#dEle':'#dEu','Grimório: '+L.deck.length,'m');
    if(await confirma((l?'Atenção: o Grimório dele':'Atenção: seu Grimório')+' tem só '+L.deck.length+(L.deck.length===1?' carta':' cartas')+'. Quando acabar, '+(l?'ele perde ':'você perde ')+danoVolta(L)+' de vida.',fora))return true;}return false;}
// mensagem que espera o toque em Entendi (não passa sozinha); devolve true se a tela saiu
async function confirma(txt,fora,antes){if(antes)antes();for(;;){diz(txt,[{txt:'Entendi',pri:true,ico:'check'}]);const r=await espera();if(fora())return true;if(r==='b0')return false;}}
// vida zerada (com a aposta que ainda está na mesa) acaba a partida na hora
function vidaZerou(){const m=S.L.findIndex(L=>L.pag+L.aposta<=0);if(m<0)return false;fimPartida(m===1);return true;}
// rodada de aposta: quem ataca fala primeiro; se passar, o outro pode aumentar. Quem recebe um aumento pode pagar, correr ou pagar e aumentar +2.
// Devolve true se alguém correu.
async function janela(v,sfx){const eu=S.L[0],ele=S.L[1],meu=vivo,RN=RD();let seq=0;const tag=()=>'ap:'+S.t+':'+(sfx||S.rod)+':'+(seq++);
  const botao=async()=>{for(;;){const r=await espera();if(meu!==vivo)return -1;if(/^b\d$/.test(r))return +r.slice(1);}};
  const abre=async l=>{const max=Math.min(eu.pag,ele.pag);if(max<1)return 0;
    if(l===1&&RN){diz('Ele decide a aposta...');const m=await RN.espera(tag());if(meu!==vivo||!m)return -1;return Math.max(0,Math.min(max,+m.x||0));}
    if(l===1){diz('Ele pensa...');await pausa(600);if(meu!==vivo)return -1;return IA.abre(S,1,S.rnd,max);}
    const op=eu.semAum?[]:K.aumentos.filter(x=>x<=max);diz(eu.semAum?'Aposta: o mercado dele travou os seus aumentos':'Aposta: aumentar ou passar?',[{txt:'Passar'}].concat(op.map(x=>({txt:'+'+x,ico:'aposta',pri:x===op[0]}))));const i=await botao();const x=i<0?-1:i?op[i-1]:0;if(RN&&x>=0)RN.manda(tag(),{x});return x;};
  let quem=v,x=await abre(v);if(x<0)return true;if(!x){quem=1-v;x=await abre(quem);if(x<0)return true;if(!x)return false;}
  aposta(S.L[quem],x);let iaSubiu=false;
  for(;;){const r=1-quem,R=S.L[r],pode=!R.semAum&&Math.min(R.pag-x,S.L[quem].pag)>=K.reaumento;let d;
    if(r===1&&RN){diz('Você aumentou '+x+'. Ele decide...');const m=await RN.espera(tag());if(meu!==vivo||!m)return true;d=m.d==='corre'?'corre':m.d==='aumenta'&&pode?'aumenta':'paga';}
    else if(r===1){diz('Você aumentou '+x+'...');await pausa(800);if(meu!==vivo)return true;d=IA.paga(S,1,x,S.rnd);if(d==='aumenta'&&(!pode||iaSubiu))d='paga';if(d==='aumenta')iaSubiu=true;}
    else{const bs=[{txt:'Correr · −'+custoCorrer(S,0),ico:'correr'},{txt:'Pagar '+x,pri:true,ico:'aposta'}];if(pode)bs.push({txt:'Pagar e +'+K.reaumento,ico:'aposta'});
      diz('Ele aumentou '+x,bs);const i=await botao();if(i<0)return true;d=['corre','paga','aumenta'][i];if(RN)RN.manda(tag(),{d});}
    if(d==='corre'){R.largou=true;if(r===1){diz('Ele correu');await pausa(900);}return true;}
    aposta(R,x);if(d==='paga'){if(r===1){diz('Ele pagou');await pausa(700);}return false;}
    x=aposta(R,K.reaumento);quem=r;if(r===1){diz('Ele pagou e aumentou '+x);await pausa(800);if(meu!==vivo)return true;}}}
// um lado abre a carta k (quem não tem mais carta não abre nada)
async function abreCarta(l,k){const m=S.L[l].mesa[k],meu=vivo;if(!m&&l===1)return;diz(l?'Ele abre a carta '+(k+1):m?'Você abre a carta '+(k+1):'Suas cartas acabaram: a aposta continua');await pausa(520);if(meu!==vivo)return;if(m)m.ab=true;desenha();await pausa(480);}
// aviso de mágica do adversário: fica na tela até o toque em Entendi
// com a carta (c), o jogo valendo mostra a mágica grande no meio, com o nome e o que ela faz
async function entendi(txt,c){const meu=vivo;if(c&&G.PKJ&&G.PKJ.aviso){diz(txt);await G.PKJ.aviso(c,1,txt);return;}for(;;){diz(txt,[{txt:'Entendi',pri:true,ico:'jogar'}]);const r=await espera();if(meu!==vivo||r==='b0')return;}}
// o que dizer quando a IA usa uma mágica
function falaIA(a){const ele=S.L[1],n=a.x.c.n,apl=naipePl(ele,a.x.c);if(n===12)return 'Ele usa a Dama: '+PLANETAS[apl][12].split(':')[0];if(n===11)return 'Ele usa o Valete no '+U.rotulo(a.alvo.c.n)+(a.k?' (pagou '+a.k+' de vida)':'');
  switch(apl){case 'ossario':return 'Ele usa o Ás: troca uma carta com o cemitério';case 'mercantia':return 'Ele usa o Ás: gasta '+a.k+(a.k>1?' moedas':' moeda');
    case 'corsaria':return 'Ele usa o Ás: Saque! Uma carta sua vai para o convés dele';case 'terrania':return 'Ele usa o Ás: viu a sua próxima carta';
    case 'pelagia':return 'Ele usa o Ás: Refluxo, trocou uma carta';case 'saharion':return 'Ele usa o Ás';case 'micora':return 'Ele usa o Ás: Nuvem de Esporos, gasta '+a.k+(a.k>1?' esporos':' esporo');case 'aurea':return 'Ele usa o Ás: Juízo, a sua carta perde os efeitos';case 'feralia':return 'Ele usa o Ás: Bote na sua carta mais fraca';case 'dracaria':return 'Ele usa o Ás: Bola de Fogo na sua carta mais forte';case 'nexo':return 'Ele usa o Ás: Sobrecarga, gasta '+a.k+(a.k>1?' módulos':' módulo');case 'arcania':return 'Ele usa o Ás: descarta '+(a.cartas||[]).length+' cartas';}
  return 'Ele usa o Ás';}
// rodada de mágica: quem abre primeiro usa primeiro. Vale Ás, Valete e Dama, com o efeito do planeta.
// rodada de mágica: um lado usa, o outro responde; quem recebeu mágica pode responder de novo, até alguém passar sem usar
async function magia(v,sfx){const eu=S.L[0],meu=vivo,R=RD(),rd=sfx||S.rod;
  // vez de um lado (i: a vez dentro da rodada); devolve quantas mágicas ele usou
  const vez=async(l,i)=>{const tg='mg:'+S.t+':'+rd+':'+i+':';
    if(l===1&&R){diz('Ele escolhe as mágicas...');const m=await R.espera(tg+(R.host?'v':'c'));if(meu!==vivo||!m)return 0;const antes=S.L[1].centro.map(x=>x.c);tudoDentro(m.tudo);desenha();
      if(m.n){const agora=S.L[1].centro.map(x=>x.c.id),us=antes.filter(c=>c.n!==13&&!agora.includes(c.id));
        if(us.length)for(const c of us){await entendi('Ele usa '+(c.n===14?'o Ás':c.n===11?'o Valete':'a Dama'),c);if(meu!==vivo)return 0;}
        else{await entendi('Ele usou '+m.n+(m.n>1?' mágicas':' mágica'));if(meu!==vivo)return 0;}}return m.n||0;}
    let usadas=0;
    if(l===1){for(const a of IA.magia(S,1,S.rnd)){if(a.x.c.n===11&&!equipaveis(S.L[1],S.t).includes(a.alvo))continue;if(!podeMagia(S,1,a.x.c.n,a.x)||!S.L[1].centro.includes(a.x))continue;usaMagia(S,1,a);usadas++;pop('#pEle',a.x.c.n===11?'Valete':a.x.c.n===12?'Dama':'Ás','m');await entendi(falaIA(a),a.x.c);if(meu!==vivo)return 0;}return usadas;}
    let aviso='';for(;;){const tem=eu.centro.some(x=>(x.c.n===14||x.c.n===11||x.c.n===12)&&podeMagia(S,0,x.c.n,x));if(!tem&&!ui.equipa)break;
      if(ui.equipa)diz('Toque na carta que recebe o equipamento',[{txt:'Cancelar'}],{magia:true,equipa:ui.equipa,eqK:ui.eqK});
      else diz('Mágica: toque em uma mágica do centro',[{txt:'Seguir',pri:true,ico:'jogar'}],{magia:true});
      if(aviso){pop('#pEu',aviso,'f');aviso='';}
      const r=await espera();if(meu!==vivo)return 0;
      if(r==='as'||r==='q'||r==='eqok')usadas++;
      if(r==='as')aviso='Ás';else if(r==='q')aviso='Dama';else if(r==='eqok')aviso='Valete';
      else if(r==='b0'){if(ui.equipa){ui.equipa=null;continue;}break;}}
    if(R)R.manda(tg+(R.host?'c':'v'),{tudo:tudoFora(),n:usadas});
    if(aviso){diz('');pop('#pEu',aviso,'f');await pausa(700);if(meu!==vivo)return 0;}
    return usadas;};
  for(let i=0,l=v;i<12;i++,l=1-l){const n=await vez(l,i);if(meu!==vivo)return;if(i>=1&&!n)break;}}

function mostraFim(res){let h='<div class="painel"><h3>'+(res.venc===0?'Você venceu o turno':res.venc===1?'Ele venceu o turno':'Empate')+'</h3><div class="linhas">';
  if(res.largou>=0)h+='<div class="ln"><span>'+(res.largou===0?'Você correu':'Ele correu')+'</span><b>'+(res.largou===0?'você':'ele')+' −'+res.perde+'</b></div><div class="ln det"><span>aposta '+res.aposta[res.largou]+(res.rei.length?' + '+res.rei.join(', '):'')+'</span></div>';
  if(res.ganho)h+='<div class="ln"><span>'+(res.venc===0?'Você leva':'Ele leva')+' a aposta perdida</span><b>'+(res.venc===0?'você':'ele')+' +'+res.ganho+'</b></div>';
  else{h+='<div class="ln"><span>Você · '+esc(res.p[0].nome)+'</span><b>'+res.tot[0]+'</b></div><div class="ln"><span>Ele · '+esc(res.p[1].nome)+'</span><b>'+res.tot[1]+'</b></div>';
    res.pacto.forEach((x,i)=>{if(x)h+='<div class="ln"><span>'+(i?'Ele':'Você')+' · pacto oculto: pagou '+x+' de vida</span><b>+'+10*x+'</b></div>';});
    if(res.venc>=0)h+='<div class="ln"><span>Quem perde, perde a aposta</span><b>'+(res.venc===0?'ele':'você')+' −'+res.perde+'</b></div><div class="ln det"><span>apostas: você '+res.aposta[0]+' · ele '+res.aposta[1]+'. Quem vence recebe a sua de volta e leva a perdida.</span></div>'+(res.ganho?'<div class="ln"><span>Quem vence leva a aposta perdida</span><b>'+(res.venc===0?'você':'ele')+' +'+res.ganho+'</b></div>':'');
    else h+='<div class="ln det"><span>cada um recebe a aposta de volta</span></div>';}
  res.extra.concat(res.rei).forEach(r=>{h+='<div class="ln det"><span>'+esc(r)+'</span></div>';});
  res.moedas.forEach((x,i)=>{if(x)h+='<div class="ln det"><span>'+(i?'Ele ganhou ':'Você ganhou ')+x+(x>1?' moedas':' moeda')+'</span></div>';});
  // quando alguém corre, as cartas ficam escondidas: cada um pode escolher mostrar as suas (a IA mostra às vezes)
  let mostra='';
  if(res.largou>=0){const ia=res.largou===1?.25:.4;if(!RD()&&S.rnd()<ia)h+='<div class="ln"><span>Ele mostrou as cartas</span></div>'+cartasMostradas(1);
    else h+='<div class="ln det"><span>Ele não mostrou as cartas</span></div>';
    if(!RD()&&naMesa(S.L[0]).length)mostra='<button class="bt" data-a="mostra">'+U.ico('olho')+'<span>Mostrar as minhas</span></button>';}
  h+='</div><div class="bts">'+mostra+'<button class="bt pri" data-b="0">Seguir</button></div></div>';
  ui.txt='';ui.bts=[];desenha();const o=document.createElement('div');o.id='dOver';o.innerHTML=h;q('#duelo').appendChild(o);if(G.PKFX)G.PKFX.ev('turno',res);return espera();}
// cartas do embate de um lado, abertas no painel do resultado
function cartasMostradas(l){return '<div class="dshow">'+naMesa(S.L[l]).map(m=>U.carta(m.c,{pele:l?S.peleB:S.peleA})).join('')+'</div>';}
function fimPartida(ganhei,como,empate){ui={fase:'acabou',sel:[],txt:'',bts:[]};desenha();if(G.PKJ){G.PKJ.fim({ganhei:!!ganhei&&!empate,empate:!!empate,como,S});return;}const o=document.createElement('div');o.id='dOver';
  o.innerHTML='<div class="painel"><h3'+(ganhei&&!empate?'':' class="d"')+'>'+(empate?'Empate':ganhei?'Vitória':'Derrota')+'</h3><p>'+(como==='grim'?'O Grimório acabou no turno '+S.t+'. Vida: você '+S.L[0].pag+' · ele '+S.L[1].pag+'.':(ganhei?'A vida dele acabou':'A sua vida acabou')+' no turno '+S.t+'.')+'</p><div class="bts"><button class="bt pri" data-a="novo">Jogar de novo</button></div></div>';q('#duelo').appendChild(o);}

function nova(plA,plB,plsA,plsB){vivo++;if(!plA&&!plsA&&S&&S.L[0].pls){plsA=S.L[0].pls;plsB=S.L[1].pls;}const lista=k=>((new RegExp('[?&]'+k+'=([\\w,]+)').exec(location.search)||[])[1]||'').split(',').filter(p=>PLANETAS[p]);
  if(!plA&&lista('pl').length>1){const a=lista('pl'),b=lista('adv');plsA=montaPls(a,a.length);plA=a[0];if(b.length===a.length){plsB=montaPls(b,b.length);plB=b[0];}}plA=plA||(/[?&]pl=(\w+)/.exec(location.search)||[])[1]||(S&&S.L[0].pl)||'brasao';plB=plB||(/[?&]adv=(\w+)/.exec(location.search)||[])[1]||(S&&S.L[1].pl)||'ossario';if(!PLANETAS[plA])plA='brasao';if(!PLANETAS[plB])plB='ossario';const rnd=P.rng((Date.now()^(Math.random()*1e9))>>>0);
  S={t:1,vez:0,rod:0,rnd,L:[novoLado('Você',plA,rnd,plsA),novoLado(PLANETAS[plB].povo,plB,rnd,plsB)],peleA:U.pele(plA),peleB:U.pele(plB,true)};S.L[0].adv=S.L[1];S.L[1].adv=S.L[0];ui={fase:'',sel:[]};pend=null;if(G.PKJ&&G.PKJ.ajusta)G.PKJ.ajusta(S);
  G._duelo={get S(){return S;},K,get ui(){return ui;},retrato,remonta,VERSAO};(RD()?turnoOn:turno)();}
function toque(e){const t=e.target;if(!S)return;const a=t.closest('[data-a]');
  if(a){const k=a.dataset.a;if(k==='info')regras();else if(k==='porque')porque(+a.dataset.l,a.dataset.k);else if(k==='combos')combos();else if(k==='grim')verPilha(+a.dataset.l,a.dataset.k);else if(k==='planeta')verPlaneta(+a.dataset.l);else if(k==='conves')verConves(+a.dataset.l);else if(k==='merc')mercado();else if(k==='ordem'){ordemMao=ordemMao==='num'?'naipe':'num';desenha();}else if(k==='mostra'){const o=q('#dOver .linhas');if(o)o.insertAdjacentHTML('beforeend','<div class="ln"><span>Você mostrou as cartas</span></div>'+cartasMostradas(0));a.remove();}else if(k==='novo')nova();else if(k==='sair'){if(G.PKJ)G.PKJ.sair();else location.href='./';}return;}
  const b=t.closest('[data-b]');if(b){resp('b'+b.dataset.b);return;}
  const eu=S.L[0],ct=t.closest('[data-ct]');
  if(ct){const l=+ct.dataset.l,x=S.L[l].centro.find(y=>y.c.id===ct.dataset.ct);if(!x)return;const op=[],n=x.c.n;
    if(l===0&&pend&&!ui.equipa&&usavel(n,0,x))op.push(...opsMagia(n,x));
    if(l===0&&ui.fase==='centro'&&x.t===S.t)op.push({txt:'Voltar para a mão',fn:()=>{eu.centro=eu.centro.filter(y=>y!==x);eu.mao.push(x.c);resp('ct');}});
    infoCarta(x.c,op,l);return;}
  const ma=t.closest('[data-ma]');if(ma&&ui.equipa&&+ma.dataset.l===0){const m=eu.mesa[+ma.dataset.ma];if(m&&equipaveis(eu,S.t).includes(m))equiparEm(m);return;}
  const w=t.closest('#dMao .dmc'),c=w&&q('.carta',w);if(!c)return;const id=c.dataset.id,carta=eu.mao.find(x=>x.id===id);if(!carta)return;
  if(ui.fase==='centro'){if(fig(carta)&&!podeCentro(eu,S.t)){U.toast('Só uma mágica por turno no centro.');return;}if(fig(carta)&&podeCentro(eu,S.t))infoCarta(carta,[{txt:'Colocar no centro',pri:true,fn:()=>{poeCentro(eu,carta,S.t);resp('ct');}}],0);return;}
  if(ui.fase==='troca'||ui.fase==='montar'){const tr=ui.fase==='troca',lim=tr?K.trocaMax:K.max,i=ui.sel.indexOf(id);if(i>=0)ui.sel.splice(i,1);else if(ui.sel.length<lim)ui.sel.push(id);resp('sel');}}
function inicia(){if(G.PKJ){G.PKJ.pronto({PLANETAS,ORDEM_PL,K,NAIPE_PL,fichaPlaneta,textoRegras,para(){vivo++;pend=null;S=null;},abre(plA,plB){const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:''});t.addEventListener('click',toque);nova(plA,plB,[plA,plA,plA,plA],[plB,plB,plB,plB]);}});return;}const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:'ui/mesa.webp'});t.addEventListener('click',toque);nova();if(!rapido())abertura();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})(typeof window!=='undefined'?window:globalThis);
