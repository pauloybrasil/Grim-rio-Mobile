// Poker do Grimório · dados do jogo (planetas, jogadas, relíquias, números)
// Tudo que é número de equilíbrio fica aqui, para ajustar sem mexer no motor.
(function(G){
const D={};
D.VERSAO='v3b-conta-passo-a-passo';

// ---------- números gerais ----------
D.CFG={
  paginas:100,           // Grimório do jogador
  curaVitoria:25,        // páginas recuperadas a cada mesa vencida (história e livre)
  pisoMesa:50,           // na história, toda mesa começa com pelo menos isso
  pisoDerrota:10,        // cada derrota na mesma mesa sobe esse piso (a mesa repetida começa com mais páginas)
  alivio:10, alivioMax:6, // cada derrota na mesma mesa tira 10% das páginas do adversário (até 6 vezes)
  mao:8, jogada:5, rodadas:8,
  escudoCarta:3,         // escudo por carta descartada para Escudo
  moedasIniciais:4,
  premioMesa:4,          // moedas por mesa vencida
  premioSobra:3,         // +1 moeda por rodada que sobrou, até este teto
  premioChefe:3,
  maxReliquias:5,
  preco:{A:3,Q:4,J:5,K:7},
  precoPaginas:3, paginasCompra:25,
  precoMelhoria:3,       // +1 por nível que a jogada já tem
  precoTroca:1,          // trocar as ofertas do Mercado (+1 a cada troca)
  melhoria:{f:8,m:1},    // cada nível de jogada
  campo:{bom:10,ruim:-5},
  // páginas e ataque do adversário por nível de mesa (1 a 8); depois disso cresce sozinho
  // calibrado com partidas simuladas (v3): um jogador bom leva de 2 a 5 rodadas por mesa e chega às finais com o Grimório apertado
  mesaPag:[400,1000,1750,2550,3200,3750,4300,5000],
  mesaAtk:[6,7,8,10,12,13,15,18],
  crescePag:1.3, cresceAtk:2,   // Mesa Livre depois da mesa 8
  finalPag:[5000,5600,6300], finalAtk:[18,19,20],   // os três duelos finais da história
  apostaDe:3, campoDe:5, // mesa em que cada regra entra na história
  onlinePaginas:100, onlineDiv:10, onlineNivel:4
};

// ---------- naipes ----------
D.NAIPES={
  C:{nome:'Copas',cor:'#e5484d',rival:'E',cls:'v'},
  O:{nome:'Ouros',cor:'#e8b84a',rival:'P',cls:'v'},
  E:{nome:'Espadas',cor:'#4da3ff',rival:'C',cls:'p'},
  P:{nome:'Paus',cor:'#4fd18b',rival:'O',cls:'p'}
};
D.ORDEM_NAIPES=['C','O','E','P'];

// ---------- jogadas (da mais fraca para a mais forte) ----------
// baralho completo de 52 cartas (2 a 10, Valete, Dama, Rei e Ás). Valores no padrão do jogo de referência.
// chance = em 8 cartas, com que frequência dá para montar a jogada (400 mil mãos sorteadas): c1 com 1 baralho, c2 com 2 baralhos juntos
D.JOGADAS=[
  {nome:'Carta Solta',   f:5,  m:1, c1:'sempre', c2:'sempre', ex:'a carta mais alta'},
  {nome:'Dupla',         f:10, m:2, c1:'89%',    c2:'92%',    ex:'2 cartas iguais'},
  {nome:'Duas Duplas',   f:20, m:2, c1:'44%',    c2:'49%',    ex:'2 pares'},
  {nome:'Trinca',        f:30, m:3, c1:'12%',    c2:'18%',    ex:'3 cartas iguais'},
  {nome:'Fileira',       f:30, m:4, c1:'10%',    c2:'9%',     ex:'5 cartas seguidas (o Ás fecha em cima ou embaixo)'},
  {nome:'Estandarte',    f:35, m:4, c1:'7%',     c2:'9%',     ex:'5 cartas do mesmo naipe'},
  {nome:'Casa Cheia',    f:40, m:4, c1:'6%',     c2:'10%',    ex:'uma trinca e um par'},
  {nome:'Conselho',      f:60, m:7, c1:'0,3%',   c2:'1,2%',   ex:'4 cartas iguais'},
  {nome:'Fileira Real',  f:100,m:8, c1:'0,1%',   c2:'0,1%',   ex:'5 seguidas do mesmo naipe'},
  {nome:'Quina',         f:120,m:12,c1:'só com miragem', c2:'0,04%', ex:'5 cartas iguais'}
];
// nome e letra das cartas altas
D.LETRA={11:'J',12:'Q',13:'K',14:'A'};
D.NOME_CARTA={11:'Valete',12:'Dama',13:'Rei',14:'Ás'};
D.nomeCarta=n=>D.NOME_CARTA[n]||String(n);

// ---------- os 16 planetas ----------
// cp = classe principal, cs = classe vizinha (códigos das artes), num = número das lâminas
D.PLANETAS=[
 {id:'verdelia', nome:'Verdélia', num:'01',naipe:'C',cp:'CELF',cs:'ZVER',povo:'Anões e Elfas',viz:'Orcs',
  est:'defesa',curto:'Cura 2 páginas por carta de Copas que pontua.',dica:'Monte jogadas cheias de Copas.',
  poder:'Raízes Vivas',ptxt:'No fim da rodada, recupera 2 páginas por carta de Copas que pontuou.'},
 {id:'aurea',    nome:'Áurea',    num:'02',naipe:'C',cp:'CANJ',cs:'ZAUR',povo:'Anjos',viz:'Caídos',
  est:'defesa',curto:'Grimório com 30 páginas a mais.',dica:'Aguenta mesas longas: dá para trocar mais e proteger menos.',
  poder:'Bênção de Áurea',ptxt:'Seu Grimório tem 30 páginas a mais.'},
 {id:'brasao',   nome:'Brasão',   num:'03',naipe:'E',cp:'CGUE',cs:'ZBRA',povo:'Guerreiros',viz:'Bárbaros',
  est:'golpe',curto:'+6 fichas em cada carta repetida na jogada.',dica:'Busque duplas, trincas e Casa Cheia.',
  poder:'Formação',ptxt:'Cada carta que pontua ganha +6 fichas se houver outra igual a ela (mesmo número ou mesma figura) na jogada.'},
 {id:'feralia',  nome:'Ferália',  num:'04',naipe:'E',cp:'CFER',cs:'ZFER',povo:'Animais',viz:'Insetoides',
  est:'golpe',curto:'+3 fichas por carta com outra da mesma cor.',dica:'Jogue cartas de uma cor só: vermelhas ou pretas.',
  poder:'Matilha',ptxt:'Cada carta que pontua ganha +3 fichas se houver outra da mesma cor na jogada.'},
 {id:'nexo',     nome:'Nexo',     num:'05',naipe:'O',cp:'CCIB',cs:'ZNEX',povo:'Ciborgues',viz:'Mutantes',
  est:'golpe',curto:'Carta que pontua ganha +2 fichas para sempre.',dica:'Repita as mesmas cartas: elas crescem a corrida inteira.',
  poder:'Módulos',ptxt:'Cada carta que pontua ganha um módulo: +2 fichas nela para sempre.'},
 {id:'arcania',  nome:'Arcânia',  num:'06',naipe:'O',cp:'CMAG',cs:'ZARC',povo:'Magos',viz:'Bruxos',
  est:'visao',curto:'Vê as 5 cartas dele e tem 1 carta a mais na mão.',dica:'Mais opções por rodada; ótima para a Aposta Alta.',
  poder:'Olho Arcano',ptxt:'Você vê as 5 cartas do adversário e sua mão tem 1 carta a mais.'},
 {id:'ossario',  nome:'Ossário',  num:'07',naipe:'P',cp:'CNEC',cs:'ZOSS',povo:'Necromantes',viz:'Cultistas',
  est:'golpe',curto:'+1 ficha por carta no cemitério.',dica:'Troque e jogue muitas cartas: o fim da mesa bate mais forte.',
  poder:'Força do Cemitério',ptxt:'+1 ficha para cada carta no cemitério (jogadas e descartadas na mesa).'},
 {id:'ignea',    nome:'Ígnea',    num:'08',naipe:'P',cp:'CELE',cs:'ZIGN',povo:'Elementais',viz:'Forjadores',
  est:'defesa',curto:'+6 de escudo por rodada; sem perder páginas, o multiplicador sobe.',dica:'Segure todos os golpes e o multiplicador cresce sozinho.',
  poder:'Muralha de Magma',ptxt:'+6 de escudo em toda rodada. Cada rodada sem perder páginas dá +1 no multiplicador até o fim da mesa.'},
 {id:'pelagia',  nome:'Pelágia',  num:'09',naipe:'C',cp:'COCE',cs:'ZPEL',povo:'Oceânicos',viz:'Profundos',
  est:'visao',curto:'Vê as 3 próximas cartas do baralho.',dica:'Saiba o que vem antes de Trocar.',
  poder:'Maré Vista',ptxt:'Você vê as 3 próximas cartas do seu baralho.'},
 {id:'micora',   nome:'Micora',   num:'10',naipe:'C',cp:'CMIC',cs:'ZMIC',povo:'Micélio',viz:'Parasitas',
  est:'golpe',curto:'+2 fichas por carta descartada na mesa.',dica:'Troque ou use Escudo em toda rodada.',
  poder:'Esporos',ptxt:'Cada carta descartada vira um esporo: +2 fichas por esporo até o fim da mesa.'},
 {id:'terrania', nome:'Terrânia', num:'11',naipe:'E',cp:'CHUM',cs:'ZTER',povo:'Humanos',viz:'Rebeldes',
  est:'golpe',curto:'+5 fichas por carta com outra do mesmo naipe.',dica:'Busque Estandarte e jogadas com naipe repetido.',
  poder:'União',ptxt:'Cada carta que pontua ganha +5 fichas se houver outra do mesmo naipe na jogada.'},
 {id:'saharion', nome:'Sahárion', num:'12',naipe:'E',cp:'CSAH',cs:'ZSAH',povo:'Nômades',viz:'Saqueadores',
  est:'golpe',curto:'Uma carta da mão vale como qualquer carta.',dica:'Trincas, Fileiras e Estandartes saem mais fácil.',
  poder:'Miragem',ptxt:'A cada rodada, uma carta da sua mão é uma miragem: vale como qualquer carta.'},
 {id:'corsaria', nome:'Corsária', num:'13',naipe:'P',cp:'CPIR',cs:'ZCOR',povo:'Piratas',viz:'Leviatãs',
  est:'tesouro',curto:'Vencendo, leva a relíquia do adversário.',dica:'Relíquias de graça: guarde espaço para elas.',
  poder:'Saque',ptxt:'Ao vencer a mesa, você fica com a relíquia do adversário (se tiver espaço).'},
 {id:'infernia', nome:'Inférnia', num:'14',naipe:'P',cp:'CINF',cs:'ZINF',povo:'Infernais',viz:'Condenados',
  est:'risco',curto:'Paga 5 páginas por +2 no multiplicador (até 3 vezes por rodada).',dica:'Golpes enormes, mas cuide do seu Grimório.',
  poder:'Pacto',ptxt:'Toque no selo do planeta: paga 5 páginas e ganha +2 no multiplicador nesta rodada (até 3 vezes por rodada).'},
 {id:'dracaria', nome:'Dracária', num:'15',naipe:'O',cp:'CDRA',cs:'ZDRA',povo:'Dracônicos',viz:'Serpes',
  est:'golpe',curto:'Cada jogada queima 4% das páginas dele.',dica:'Qualquer jogada fere; ótimo contra Grimórios grandes.',
  poder:'Queimar',ptxt:'Depois de cada jogada sua, o adversário perde 4% das páginas que tinha no começo da mesa.'},
 {id:'mercantia',nome:'Mercantia',num:'16',naipe:'O',cp:'CMER',cs:'ZMER',povo:'Mercadores',viz:'Mercenários',
  est:'tesouro',curto:'Juros em moedas e relíquias 1 moeda mais baratas.',dica:'Guarde moedas: elas rendem a cada mesa.',
  poder:'Juros',ptxt:'No fim de cada mesa, +1 moeda para cada 4 guardadas (máx. 5). Relíquias custam 1 moeda a menos.'}
];
D.PL={};D.PLANETAS.forEach((p,i)=>{p.i=i;D.PL[p.id]=p;});
// estilo de cada planeta (para comparar na hora de escolher)
D.ESTILOS={
  golpe:  {nome:'Golpe',  ico:'espada', cor:'#ff8a8e', txt:'Bate mais forte: fichas e multiplicador.'},
  defesa: {nome:'Defesa', ico:'escudo', cor:'#7fc0ff', txt:'Aguenta mais: cura, escudo e páginas.'},
  visao:  {nome:'Visão',  ico:'olho',   cor:'#c9a6ff', txt:'Vê mais: cartas dele e do baralho.'},
  tesouro:{nome:'Tesouro',ico:'moeda',  cor:'#e8b84a', txt:'Mais moedas e relíquias.'},
  risco:  {nome:'Risco',  ico:'raio',   cor:'#ff9d5c', txt:'Paga páginas para bater muito.'}
};
D.ORDEM_ESTILOS=['golpe','defesa','visao','tesouro','risco'];
D.plDaClasse=c=>D.PLANETAS.find(p=>p.cp===c||p.cs===c);

// ---------- regras que uma relíquia dá ao ADVERSÁRIO quando é ele quem a segura ----------
D.REGRA_TXT={
  atk:v=>`Bate ${v} a mais.`,
  pag:v=>`Tem ${v}% de páginas a mais.`,
  cura:v=>`Recupera ${v}% das páginas no fim de cada rodada.`,
  arm:v=>`Bloqueia ${v} de dano por nível da mesa, a cada rodada.`,
  bloq:v=>`Suas cartas de ${D.NAIPES[v].nome} não dão fichas.`,
  rouba:()=>`Rouba 1 moeda sua a cada duas rodadas.`,
  mao:()=>`Sua mão tem 1 carta a menos.`,
  espinho:v=>`Cada carta que você descarta custa ${v} ${v>1?'páginas':'página'}.`,
  furia:()=>`Com menos da metade das páginas, bate o dobro.`,
  sempre:()=>`Ataca em toda rodada.`,
  prende:()=>`A cada rodada, prende uma carta da sua mão.`,
  fura:()=>`Os golpes dele ignoram metade do seu escudo.`,
  explode:v=>`Ao cair abaixo da metade, explode: você perde ${v} páginas.`,
  cego:()=>`Joga com todas as cartas fechadas.`,
  veneno:v=>`Você perde ${v} ${v>1?'páginas':'página'} no começo de cada rodada.`,
  fraco:()=>`Descartar para Escudo rende 2 por carta, em vez de 3.`,
  mult:()=>`Seu multiplicador cai 1.`
};

// ---------- as 128 relíquias ----------
// [classe, letra, nome, texto, passivos, uso, regra do adversário]
// As relíquias são cartas de poder que ficam FORA do baralho (o Ás, o Valete, a Dama e o Rei agora são cartas de jogar).
// A letra aqui é só o código interno do tipo (vem das artes dos outros jogos); na tela aparece o tipo, nunca a letra:
// A = Talismã (uso, 1 vez por mesa) · J = Artefato (sempre ligado) · Q = Feitiço (uso, 1 vez por mesa) · K = Grimório (sempre ligado)
// passivos: {k,v,per,se,max} · uso: {k,...} · o motor (motor.js) lê estes códigos
const R=[
// 01 Verdélia · Anões e Elfas — vida e cura
['CELF','A','Seiva das Elfas','Recupera 20 páginas.',null,{k:'cura',v:20},['cura',3]],
['CELF','J','Coração de Âmbar','Recupera 1 página por carta que pontua.',[{k:'CURA',v:1,per:'carta'}],null,['cura',2]],
['CELF','Q','Retorno à Terra','Troca as cartas escolhidas sem gastar o descarte e recupera 2 páginas por carta.',null,{k:'troca',cura:2},['pag',15]],
['CELF','K','Crônica das Raízes','+1 no multiplicador para cada 25 páginas do seu Grimório.',[{k:'M',v:1,per:'pag25'}],null,['pag',30]],
// 02 Orcs — força bruta
['ZVER','A','Golpe Duplo','Nesta rodada, as cartas que pontuam valem o dobro de fichas.',null,{k:'dobro'},['atk',2]],
['ZVER','J','Machado de Guerra','+3 no multiplicador em Trinca, Casa Cheia, Conselho e Quina.',[{k:'M',v:3,se:'j:3,6,7,9'}],null,['atk',3]],
['ZVER','Q','Devorar','Destrói até 3 cartas escolhidas: +1 no multiplicador por carta até o fim da mesa.',null,{k:'devora',v:1,n:3},['furia']],
['ZVER','K','Grito de Guerra','Cada vez que você perde páginas, +1 no multiplicador até o fim da mesa.',[{k:'CRESCE',alvo:'M',v:1,quando:'dano_recebido'}],null,['furia']],
// 03 Áurea · Anjos — proteção
['CANJ','A','Resgate','Você não perde páginas nesta rodada.',null,{k:'imune'},['arm',4]],
['CANJ','J','Lança da Aurora','+5 de escudo em toda rodada.',[{k:'ESC',v:5}],null,['arm',6]],
['CANJ','Q','Véu da Luz','Por 2 rodadas, o dano que você recebe cai pela metade.',null,{k:'veu',v:2},['pag',20]],
['CANJ','K','Livro da Lei','+2 no multiplicador se você tiver escudo; +4 se o escudo for 10 ou mais.',[{k:'M',v:2,se:'esc'},{k:'M',v:2,se:'esc10'}],null,['cura',3]],
// 04 Caídos — corromper
['ZAUR','A','Tentação','Nesta rodada, se o adversário atacar, o golpe volta: ele perde 12 páginas por nível e você não se fere.',null,{k:'reflete',v:12},['cego']],
['ZAUR','J','Corrente Negra','O adversário bate 2 a menos.',[{k:'ATK',v:-2}],null,['prende']],
['ZAUR','Q','Sussurro','O adversário se fere sozinho: 25 de dano por nível da mesa.',null,{k:'dano',v:25},['rouba']],
['ZAUR','K','Corrupção','O adversário começa cada mesa com 12% menos páginas.',[{k:'PADV',v:12}],null,['bloq','C']],
// 05 Brasão · Guerreiros — duelo e honra
['CGUE','A','Iniciativa','+3 no multiplicador nesta rodada; +6 se for a primeira rodada da mesa.',null,{k:'mult',v:3,pri:6},['sempre']],
['CGUE','J','Lâmina do Duelista','Jogando só 1 ou 2 cartas, o multiplicador vale o triplo.',[{k:'X',v:3,se:'n<=2'}],null,['atk',3]],
['CGUE','Q','Duelo','Desafia o adversário: 30 de dano por nível da mesa.',null,{k:'dano',v:30},['furia']],
['CGUE','K','Arena da Glória','Cada rodada em que a sua jogada é mais forte que a dele: +1 no multiplicador até o fim da mesa.',[{k:'CRESCE',alvo:'M',v:1,quando:'mais_forte'}],null,['atk',2]],
// 06 Bárbaros — fúria
['ZBRA','A','Sangue Quente','+4 no multiplicador nesta rodada.',null,{k:'mult',v:4},['atk',3]],
['ZBRA','J','Machado do Berserker','+1 no multiplicador para cada 15 páginas que faltam no seu Grimório.',[{k:'M',v:1,per:'falta15'}],null,['furia']],
['ZBRA','Q','Investida','Esta rodada não conta no limite da mesa.',null,{k:'rodada_extra'},['sempre']],
['ZBRA','K','Fúria do Norte','Se você perdeu páginas na rodada anterior, +3 no multiplicador.',[{k:'M',v:3,se:'sofreu'}],null,['furia']],
// 07 Ferália · Animais — caça e matilha
['CFER','A','Bote','20 de dano por nível da mesa; o dobro se o adversário tiver menos da metade das páginas.',null,{k:'dano',v:20,exec:2},['atk',2]],
['CFER','J','Presa do Primeiro Lobo','Adversário com menos da metade das páginas: +8 fichas por carta que pontua.',[{k:'F',v:8,per:'carta',se:'advmetade'}],null,['furia']],
['CFER','Q','Marca da Presa','Até o fim da mesa, o adversário recebe 20% a mais de dano.',null,{k:'marca',v:20},['prende']],
['CFER','K','Totem da Matilha','+1 no multiplicador por carta que pontua, a partir da terceira.',[{k:'M',v:1,per:'carta3'}],null,['sempre']],
// 08 Insetoides — colmeia e ovos
['ZFER','A','Chamado da Colmeia','Nesta rodada, +1 no multiplicador por carta que sobra na mão.',null,{k:'mult_por',v:1,per:'mao'},['pag',15]],
['ZFER','J','Coroa da Rainha','A cada rodada nasce um ovo: +6 fichas por rodada da mesa.',[{k:'F',v:6,per:'rod'}],null,['cura',2]],
['ZFER','Q','Postura','Compra 3 cartas a mais nesta rodada.',null,{k:'compra',v:3},['mao',-1]],
['ZFER','K','Ninho','Sua mão tem 1 carta a mais.',[{k:'MAO',v:1}],null,['pag',25]],
// 09 Terrânia · Humanos — estratégia e naves
['CHUM','A','Ataque Aéreo','Bombardeio: 28 de dano por nível da mesa.',null,{k:'dano',v:28},['fura']],
['CHUM','J','Nave de Guerra','Seu dano não cai quando o adversário se protege.',[{k:'FLAG',f:'fura_protecao'}],null,['fura']],
['CHUM','Q','Ordem do General','Nesta rodada, +12 fichas por carta que pontua.',null,{k:'fichas_carta',v:12},['atk',2]],
['CHUM','K','União das Nações','+1 no multiplicador por naipe diferente entre as cartas que pontuam.',[{k:'M',v:1,per:'naipes'}],null,['pag',25]],
// 10 Rebeldes — explosões
['ZTER','A','Detonar','Destrói até 2 cartas escolhidas: cada uma causa 3 de dano por nível, vezes as fichas da carta.',null,{k:'detona',v:3,n:2},['explode',10]],
['ZTER','J','Granada','Cada carta que você descarta causa 3 de dano por nível da mesa.',[{k:'FLAG',f:'granada',v:3}],null,['espinho',1]],
['ZTER','Q','Carro-Bomba','Descarta todas as cartas não escolhidas: 6 de dano por nível para cada uma.',null,{k:'bomba',v:6},['explode',12]],
['ZTER','K','Campo Minado','Toda vez que o adversário ataca, ele perde 8 páginas por nível da mesa.',[{k:'FLAG',f:'minas',v:8}],null,['espinho',2]],
// 11 Sahárion · Nômades — miragens
['CSAH','A','Miragem','A carta escolhida vira miragem nesta rodada: vale como qualquer carta.',null,{k:'coringa'},['cego']],
['CSAH','J','Véu de Areia','O primeiro ataque do adversário em cada mesa erra.',[{k:'FLAG',f:'erra1'}],null,['cego']],
['CSAH','Q','Troca nas Dunas','Troca até 5 cartas escolhidas sem gastar o descarte.',null,{k:'troca'},['prende']],
['CSAH','K','Oásis das Miragens','Nas rodadas pares, uma carta da sua mão vira miragem.',[{k:'FLAG',f:'oasis'}],null,['bloq','C']],
// 12 Saqueadores — roubo de moedas
['ZSAH','A','Pilhagem','Rouba 3 moedas do adversário.',null,{k:'moedas',v:3},['rouba']],
['ZSAH','J','Gancho do Saqueador','+1 moeda quando sua jogada for Trinca ou melhor.',[{k:'OURO',v:1,se:'j>=3'}],null,['rouba']],
['ZSAH','Q','Assalto','Mostra as 5 cartas do adversário e rende 2 moedas.',null,{k:'ve',moedas:2},['mao',-1]],
['ZSAH','K','Pedágio','+1 moeda toda vez que o adversário ataca.',[{k:'FLAG',f:'pedagio'}],null,['rouba']],
// 13 Pelágia · Oceânicos — controle da mão
['COCE','A','Redemoinho','Anula a relíquia do adversário até o fim da mesa.',null,{k:'anula'},['arm',5]],
['COCE','J','Tridente de Pérola Negra','Se a sua jogada for Fileira ou melhor, o ataque dele nesta rodada cai pela metade.',[{k:'FLAG',f:'tridente'}],null,['arm',5]],
['COCE','Q','Maré Alta','Devolve a mão inteira ao baralho e compra outra.',null,{k:'maonova'},['mao',-1]],
['COCE','K','Cântico das Marés','Você pode descartar 2 vezes por rodada.',[{k:'DESC',v:1}],null,['bloq','E']],
// 14 Profundos — prender
['ZPEL','A','Tentáculos','Prende o adversário: ele não age nesta rodada.',null,{k:'trava'},['prende']],
['ZPEL','J','Âncora do Abismo','A cada rodada, o adversário perde 1 de ataque até o fim da mesa.',[{k:'ATK',v:-1,per:'rod0'}],null,['prende']],
['ZPEL','Q','Arrastar','Arrasta para o fundo: o adversário perde 10% das páginas que tinha no começo da mesa.',null,{k:'dano_pct',v:10},['arm',6]],
['ZPEL','K','Águas Profundas','Na primeira rodada de cada mesa, o adversário não age.',[{k:'FLAG',f:'pri_trava'}],null,['arm',6]],
// 15 Micora · Micélio — esporos
['CMIC','A','Nuvem de Esporos','+12 fichas em todas as jogadas até o fim da mesa.',null,{k:'fichas_mesa',v:12},['pag',15]],
['CMIC','J','Esporo Primordial','+3 fichas por carta descartada nesta mesa.',[{k:'F',v:3,per:'desc'}],null,['cura',2]],
['CMIC','Q','Brotar','Cria uma cópia da carta escolhida nesta rodada.',null,{k:'copia'},['pag',20]],
['CMIC','K','Tomo dos Fios','Suas fichas valem 50% a mais.',[{k:'XF',v:1.5}],null,['pag',30]],
// 16 Parasitas — veneno
['ZMIC','A','Picada','O adversário bate 2 a menos até o fim da mesa.',null,{k:'atkadv',v:2},['veneno',1]],
['ZMIC','J','Ferrão Parasita','Veneno: no começo de cada rodada, o adversário perde 6 páginas por nível.',[{k:'FLAG',f:'veneno',v:6}],null,['veneno',1]],
['ZMIC','Q','Surto','Nesta rodada, cada carta que pontua causa mais 5 de dano por nível.',null,{k:'surto',v:5},['veneno',2]],
['ZMIC','K','Colônia','+1 no multiplicador por rodada da mesa.',[{k:'M',v:1,per:'rod'}],null,['cura',3]],
// 17 Nexo · Ciborgues — módulos
['CCIB','A','Instalar Módulo','Até 3 cartas escolhidas ganham +5 fichas para sempre.',null,{k:'fichas_perm',v:5,n:3},['arm',4]],
['CCIB','J','Chip-Semente','+10 fichas para cada relíquia que você tem.',[{k:'F',v:10,per:'rel'}],null,['arm',5]],
['CCIB','Q','Sincronizar','Todas as cartas da sua mão ganham +2 fichas para sempre.',null,{k:'fichas_perm_mao',v:2},['atk',2]],
['CCIB','K','Código-Fonte','No começo de cada mesa, 4 cartas do seu baralho ganham +5 fichas para sempre.',[{k:'FLAG',f:'codigo'}],null,['arm',6]],
// 18 Mutantes — peças contra o adversário
['ZNEX','A','Enxerto','Até o fim da mesa, o adversário perde 1 de ataque cada vez que ataca.',null,{k:'decai'},['veneno',1]],
['ZNEX','J','Genes Invertidos','Quando o adversário se protege, seu dano não cai e você ganha 6 de escudo.',[{k:'FLAG',f:'genes'}],null,['mult',-1]],
['ZNEX','Q','Rejeição','O adversário rejeita a relíquia: ela perde o efeito e ele perde 15 páginas por nível.',null,{k:'anula',dano:15},['prende']],
['ZNEX','K','Ninho de Carne','O adversário não consegue roubar; se tentar, perde 15 páginas por nível.',[{k:'FLAG',f:'ninho',v:15}],null,['pag',25]],
// 19 Arcânia · Magos — cartas e mão
['CMAG','A','Vidência','Compra 2 cartas a mais nesta rodada.',null,{k:'compra',v:2},['cego']],
['CMAG','J','Tomo Encantado','+1 no multiplicador para cada 2 cartas que sobram na mão.',[{k:'M',v:.5,per:'mao'}],null,['mult',-1]],
['CMAG','Q','Lição Arcana','Suas outras relíquias de uso voltam a ficar prontas.',null,{k:'recarga'},['cego']],
['CMAG','K','Biblioteca de Arcânia','Cada relíquia usada na mesa dá +1 no multiplicador e +10 fichas até o fim da mesa.',[{k:'M',v:1,per:'usadas'},{k:'F',v:10,per:'usadas'}],null,['mao',-1]],
// 20 Bruxos — o adversário como arma
['ZARC','A','Mau-Olhado','6 de dano por nível para cada uma das 5 cartas do adversário.',null,{k:'dano',v:30},['veneno',1]],
['ZARC','J','Boneco de Vodu','Se a sua jogada tiver uma carta igual (mesmo número ou figura) a uma carta aberta do adversário, o multiplicador dobra.',[{k:'X',v:2,se:'vodu'}],null,['prende']],
['ZARC','Q','Inveja','Nesta rodada, se a jogada do adversário for mais forte, você usa as fichas e o multiplicador da jogada dele.',null,{k:'inveja'},['rouba']],
['ZARC','K','Caldeirão da Bruxa','No fim de cada rodada, as cartas que sobraram na mão ganham +1 ficha para sempre.',[{k:'FLAG',f:'caldeirao'}],null,['bloq','P']],
// 21 Ossário · Necromantes — cemitério
['CNEC','A','Levantar','Traz as 2 maiores cartas do cemitério para a sua mão.',null,{k:'levanta',v:2},['cura',3]],
['CNEC','J','Coroa de Ossos','+1 no multiplicador para cada 6 cartas no cemitério.',[{k:'M',v:1,per:'cem6'}],null,['pag',20]],
['CNEC','Q','Marcha dos Mortos','Nesta rodada, +3 fichas por carta no cemitério.',null,{k:'fichas_por',v:3,per:'cem'},['cura',2]],
['CNEC','K','Tomo do Ossário','+2 fichas por carta no cemitério.',[{k:'F',v:2,per:'cem'}],null,['pag',30]],
// 22 Cultistas — almas e sangue
['ZOSS','A','Colheita de Almas','Paga 10 páginas: +5 no multiplicador nesta rodada.',null,{k:'mult',v:5,custo:{pag:10}},['veneno',1]],
['ZOSS','J','Manto do Sacerdote','Cada carta descartada para Escudo vira alma: +1 no multiplicador até o fim da mesa (máx. +6).',[{k:'CRESCE',alvo:'M',v:1,quando:'desc_escudo',max:6}],null,['arm',4]],
['ZOSS','Q','Invocação Profana','Sacrifica até 3 cartas escolhidas: +2 no multiplicador por carta até o fim da mesa; você perde 3 páginas por carta.',null,{k:'devora',v:2,n:3,pag:3},['veneno',2]],
['ZOSS','K','Altar das Almas','No fim de cada rodada, você perde 2 páginas e ganha +1 no multiplicador até o fim da mesa.',[{k:'FLAG',f:'altar'}],null,['cura',3]],
// 23 Ígnea · Elementais — barreiras
['CELE','A','Casca de Pedra','+20 de escudo nesta rodada.',null,{k:'escudo',v:20},['arm',6]],
['CELE','J','Coração de Rocha','O escudo que sobra passa para a rodada seguinte.',[{k:'FLAG',f:'esc_carry'}],null,['arm',5]],
['CELE','Q','Avanço do Colosso','Nesta rodada, +4 fichas por ponto de escudo.',null,{k:'fichas_por',v:4,per:'esc'},['pag',20]],
['CELE','K','Muralha Viva','Seu escudo vale o dobro.',[{k:'FLAG',f:'esc2x'}],null,['arm',8]],
// 24 Forjadores — armadura
['ZIGN','A','Têmpera','+5 de escudo por rodada até o fim da mesa.',null,{k:'escudo_mesa',v:5},['arm',4]],
['ZIGN','J','Couraça de Magma','Cada ataque bloqueado inteiro pelo escudo: +1 no multiplicador até o fim da mesa.',[{k:'CRESCE',alvo:'M',v:1,quando:'bloqueio'}],null,['arm',5]],
['ZIGN','Q','Martelo na Bigorna','Derrete o escudo desta rodada: +1 no multiplicador para cada 3 de escudo.',null,{k:'esc_mult'},['atk',2]],
['ZIGN','K','Grande Forja','+2 de escudo por rodada da mesa (2, 4, 6…).',[{k:'ESC',v:2,per:'rod'}],null,['arm',7]],
// 25 Inférnia · Infernais — pacto
['CINF','A','Barganha','+3 no multiplicador nesta rodada; +6 se você tiver menos da metade das páginas.',null,{k:'mult',v:3,metade:6},['atk',2]],
['CINF','J','Garra de Kharos','+3 no multiplicador; você perde 2 páginas no começo de cada rodada.',[{k:'M',v:3},{k:'FLAG',f:'garra'}],null,['atk',4]],
['CINF','Q','Invocar Diabrete','Paga 5 páginas: um diabrete entra na sua mão como miragem (vale qualquer carta).',null,{k:'cria_coringa',custo:{pag:5}},['rouba']],
['CINF','K','Contrato Primordial','Cada página que você perde ou paga tira 3 páginas do adversário por nível da mesa.',[{k:'FLAG',f:'contrato',v:3}],null,['bloq','O']],
// 26 Condenados — desespero
['ZINF','A','Fúria do Condenado','Nesta rodada, +1 no multiplicador para cada 10 páginas que faltam no seu Grimório.',null,{k:'mult_por',v:1,per:'falta10'},['furia']],
['ZINF','J','Correntes Partidas','+1 no multiplicador para cada 25 páginas perdidas na trilha (máx. +8).',[{k:'M',v:1,per:'perd25',max:8}],null,['furia']],
['ZINF','Q','Pacto de Sangue','Perde 15 páginas e ganha 4 moedas.',null,{k:'moedas',v:4,custo:{pag:15}},['explode',12]],
['ZINF','K','Cidade de Ferro Negro','Com menos da metade das páginas, sua mão tem 2 cartas a mais.',[{k:'MAO',v:2,se:'metade'}],null,['pag',25]],
// 27 Corsária · Piratas — roubo de relíquias
['CPIR','A','Abordagem','Rouba a relíquia do adversário: ela passa a valer para você até o fim da mesa.',null,{k:'abordagem'},['rouba']],
['CPIR','J','Bússola do Vazio','+1 no multiplicador para cada relíquia que você tem.',[{k:'M',v:1,per:'rel'}],null,['cego']],
['CPIR','Q','Saque do Navio','Ganha 1 moeda por carta de Ouros na mão (no mínimo 2).',null,{k:'moedas_por',per:'maoO',min:2},['rouba']],
['CPIR','K','Diário do Primeiro Capitão','No começo de cada mesa, você copia a relíquia do adversário até o fim da mesa.',[{k:'FLAG',f:'diario'}],null,['rouba']],
// 28 Leviatãs — ataque no lugar da defesa
['ZCOR','A','Fúria do Abismo','O multiplicador dobra nesta rodada, mas você fica sem escudo.',null,{k:'xmult',v:2,sem_escudo:1},['atk',3]],
['ZCOR','J','Tentáculos do Kraken','+4 no multiplicador; seu escudo vale metade.',[{k:'M',v:4},{k:'FLAG',f:'esc_meio'}],null,['atk',3]],
['ZCOR','Q','Maré de Sangue','Nesta rodada, +2 no multiplicador por carta que pontua; você perde 2 páginas por carta.',null,{k:'mult_por',v:2,per:'carta',pag_carta:2},['furia']],
['ZCOR','K','Mar Revolto','O multiplicador vale 50% a mais; o adversário bate 2 a mais.',[{k:'X',v:1.5},{k:'ATK',v:2}],null,['atk',4]],
// 29 Dracária · Dracônicos — fogo e dano direto
['CDRA','A','Bola de Fogo','35 de dano por nível da mesa.',null,{k:'dano',v:35},['atk',3]],
['CDRA','J','Coroa de Aurex','Depois de cada jogada sua: 8 de dano por nível da mesa.',[{k:'DANO',v:8}],null,['atk',2]],
['CDRA','Q','Fornalha','Queima até 3 cartas escolhidas: 12 de dano por nível para cada uma.',null,{k:'queima',v:12,n:3},['espinho',1]],
['CDRA','K','Fúria de Aurex','Todo o seu dano direto vale o dobro.',[{k:'FLAG',f:'dano2x'}],null,['atk',4]],
// 30 Serpes — corrosão
['ZDRA','A','Sopro Corrosivo','O adversário perde 15% das páginas que ainda tem.',null,{k:'dano_pct_resta',v:15},['veneno',1]],
['ZDRA','J','Garra Corrosiva','Corrosão: a cada rodada da mesa, o adversário recebe 6% a mais de dano.',[{k:'FLAG',f:'corrosao',v:6}],null,['fraco']],
['ZDRA','Q','Ferida Aberta','Até o fim da mesa, cada jogada sua causa mais 10 de dano por nível.',null,{k:'ferida',v:10},['veneno',2]],
['ZDRA','K','Ninho das Serpes','O adversário começa cada mesa com 15% menos páginas.',[{k:'PADV',v:15}],null,['fraco']],
// 31 Mercantia · Mercadores — moedas
['CMER','A','Tesouro','Ganha 4 moedas.',null,{k:'moedas',v:4},['rouba']],
['CMER','J','Balança de Ouro','+1 no multiplicador para cada 3 moedas que você tem (máx. +6).',[{k:'M',v:1,per:'moedas3',max:6}],null,['rouba']],
['CMER','Q','Comissão','Nesta rodada, ganha 1 moeda por carta que pontua.',null,{k:'ouro_carta'},['pag',15]],
['CMER','K','Rota Comercial','+3 moedas a cada mesa vencida, e o Mercado mostra 1 relíquia a mais.',[{k:'FLAG',f:'rota'}],null,['cura',3]],
// 32 Mercenários — contrato e soldo
['ZMER','A','Pagamento Adiantado','Paga 2 moedas: +5 no multiplicador nesta rodada.',null,{k:'mult',v:5,custo:{moedas:2}},['atk',2]],
['ZMER','J','Contrato de Guerra','+4 no multiplicador. Custa 1 moeda no fim de cada mesa; sem pagar, a relíquia vai embora.',[{k:'M',v:4},{k:'FLAG',f:'contrato_guerra'}],null,['sempre']],
['ZMER','Q','Contratar Mercenário','Paga 3 moedas: compra 3 cartas e ganha +2 no multiplicador nesta rodada.',null,{k:'compra',v:3,mult:2,custo:{moedas:3}},['atk',3]],
['ZMER','K','Soldo','+2 moedas a cada mesa vencida e +1 no multiplicador por mesa vencida na trilha (máx. +6).',[{k:'M',v:1,per:'vit',max:6},{k:'FLAG',f:'soldo'}],null,['cura',2]]
];
D.TIPO={A:'Talismã',J:'Artefato',Q:'Feitiço',K:'Grimório'};
D.RELIQUIAS=R.map(r=>({id:r[0]+'-'+r[1],cls:r[0],letra:r[1],nome:r[2],txt:r[3],p:r[4]||[],u:r[5],ini:r[6],
  pl:D.plDaClasse(r[0]).id,preco:D.CFG.preco[r[1]]}));
D.REL={};D.RELIQUIAS.forEach(r=>D.REL[r.id]=r);
D.regraTxt=id=>{const r=D.REL[id];return r?D.REGRA_TXT[r.ini[0]](r.ini[1]):'';};
// relíquias que só mexem no próprio jogador (as únicas usadas no online)
D.relOnline=r=>{const ok=['cura','troca','dobro','devora','veu','mult','mult_por','compra','fichas_carta','coringa','maonova','fichas_mesa','copia','fichas_perm','fichas_perm_mao','recarga','levanta','fichas_por','escudo','escudo_mesa','esc_mult','cria_coringa','xmult'];
  if(r.u)return ok.includes(r.u.k)&&!(r.u.custo&&r.u.custo.moedas);
  return r.p.every(o=>['F','M','X','XF','ESC','CURA','MAO','DESC'].includes(o.k)||(o.k==='CRESCE'&&['dano_recebido','desc_escudo'].includes(o.quando))||(o.k==='FLAG'&&['esc_carry','esc2x','esc_meio','garra','altar','oasis','caldeirao'].includes(o.f)))
    &&!r.p.some(o=>['moedas3','vit','perd25','advmetade','vodu'].includes(o.per||o.se));};

G.PKD=D;
if(typeof module!=='undefined')module.exports=D;
})(typeof globalThis!=='undefined'?globalThis:window);
