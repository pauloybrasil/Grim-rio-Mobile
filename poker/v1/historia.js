// Poker do Grimório · história — A Mesa dos Quatro (as quatro trilhas e o fim do ano)
// Cada cena é uma lista de trechos. Cada trecho traz o texto narrado e, em seguida, as imagens que aparecem junto com ele.
// (Trecho sem imagem mantém a imagem do trecho anterior.)
// Imagens: c:CLASSE-N arte de carta · m:CLASSE-L arte de relíquia · p:planeta · u:NN universo · n:naipe
(function(G){
const H={};
// relíquias que aparecem no Mercado da história: os 4 planetas do ano e os 4 aliados
H.CLASSES=['CMER','ZMER','CINF','ZINF','CPIR','ZCOR','CHUM','ZTER','CDRA','ZDRA','CNEC','ZOSS','COCE','ZPEL','CGUE','ZBRA'];
H.ORDEM=['mercantia','infernia','corsaria','terrania'];

H.prologo=[
 ['No centro da galáxia ardem quatro fogos: Copas, Espadas, Ouros e Paus. Uma vez por ano, eles puxam um mundo inteiro para dentro e o apagam.','u:06','u:01'],
 ['Só uma coisa segura um planeta no lugar: o seu Grimório, o livro vivo onde está a alma do povo. Mundo que perde o Grimório é mundo devorado.','p:grimorio'],
 ['Neste ano, o centro brilha dourado. É o ano de Ouros, e quatro mundos sentem o puxão.','n:O'],
 ['Mercantia, o mundo dos Mercadores. Inférnia, o mundo dos Infernais.','p:mercantia','p:infernia'],
 ['Corsária, o mundo dos Piratas. E Terrânia, o mundo dos Humanos.','p:corsaria','p:terrania'],
 ['Mercantia fez as contas antes de todos. Guerra entre quatro planetas custa caro e não garante vencedor. Então Baltazar Ouro-Fino, o Príncipe das Rotas, propôs outra coisa: a Mesa dos Quatro.','c:CMER-6','m:CMER-J'],
 ['A regra é uma só. Cada povo põe o próprio Grimório na mesa, e cada mão perdida arranca páginas dele. Quem chegar à última página é o devorado.','m:CMER-K'],
 ['O jogo acontece no Salão da Balança, um palácio de ouro que flutua onde as quatro órbitas se cruzam. O chão é uma balança gigante: inclina para o lado de quem está perdendo.','c:ZMER-20'],
 ['Os outros três aceitaram, cada um por um motivo que não contou a ninguém. E cada Grimório esconde uma página que ninguém deveria ler.','m:CINF-K','m:CPIR-K','m:CHUM-K'],
 ['Escolha o seu mundo. E não deixe o seu livro chegar ao fim.','u:03']];

// o fim do ano, visto pelas trilhas de Mercantia, Inférnia e Terrânia (o primeiro trecho e o desfecho mudam em cada uma)
const queda=(quem,desfecho)=>[
 [quem+' Os marujos de Morena já tinham as mãos nos quatro livros: Corsária nunca veio ganhar o jogo. Veio levar a mesa inteira embora.','c:CPIR-4'],
 ['A Mesa só tem um castigo. Os outros três tomam o Diário do Primeiro Capitão e o rasgam, página por página, até a última.','m:CPIR-K'],
 ['A última página estava colada. Nela, o Primeiro Capitão confessa: a Mãe-Leviatã não morreu. Dorme presa à quilha.','c:ZCOR-18'],
 ['Corsária cai no centro, e o mar vira papel.','c:CPIR-15'],
 ['Os Piratas fogem nos navios e viram um povo sem planeta, vivendo de saque entre as estrelas.','c:CPIR-16'],
 ['Os Leviatãs não têm como fugir: fazem parte do mar, e caem com ele. E, no instante em que o mar é puxado, alguma coisa enorme abre os olhos lá no fundo.','c:ZCOR-19']].concat(desfecho);
const SALAO='O Salão da Balança flutua onde as quatro órbitas se cruzam. No teto, uma janela mostra o centro da galáxia, dourado, um pouco mais perto a cada noite.';
const CAMPO='A partir daqui, a mesa escolhe um naipe a cada rodada: quem joga a favor dele ganha fichas, e quem joga o naipe rival perde.';
const APOSTA='A partir desta mesa, você pode fazer uma Aposta Alta por mesa. Se a sua jogada for mais forte que a do adversário, o seu golpe dobra.';

// adversários que se repetem nas quatro trilhas
const A={
 serafina:{nome:'Serafina Conta-Certa',pl:'mercantia',rels:['CMER-K']},
 lilitu:{nome:'Lilitu Letra-Miúda',pl:'infernia',rels:['CINF-K']},
 elias:{nome:'Elias Nove-Nós',pl:'corsaria',rels:['CPIR-K']},
 helena:{nome:'Helena Dorn',pl:'terrania',rels:['CHUM-K']},
 baltazar:{nome:'Baltazar Ouro-Fino',pl:'mercantia',rels:['CMER-J','CMER-K'],chefe:1},
 azrael:{nome:'Azrael Voss',pl:'infernia',rels:['CINF-J','CINF-K'],chefe:1},
 morena:{nome:'Capitã Morena Vela-Rubra',pl:'corsaria',rels:['CPIR-J','CPIR-K'],chefe:1},
 varga:{nome:'General Augusto Varga',pl:'terrania',rels:['CHUM-J','CHUM-K'],chefe:1}
};

H.trilhas={
// ------------------------------------------------------------------ MERCANTIA
mercantia:{nome:'Mercantia',sub:'A Página Colada',dupla:'Nico Troco e Pipa Sem-Contrato',
 abre:[
  ['O Porto das Mil Balanças acorda antes do sol, porque em Mercantia quem abre a banca primeiro escolhe o preço.','c:ZMER-10'],
  ['Nico Troco, o Mascate, vende para os dois lados de qualquer briga.','c:ZMER-8'],
  ['Pipa ainda não assinou contrato nenhum, e por isso todos a chamam de Sem-Contrato.','c:ZMER-7'],
  ['Quando o convite da Mesa dos Quatro chega ao porto, Nico vê a maior venda da vida: quem senta naquela mesa descobre o preço de tudo. Pipa só quer saber por que se luta por quem paga mais.','c:CMER-6'],
  ['Para subir ao Salão da Balança, uma dupla precisa de padrinho. E o único ao alcance dos dois mora no Quartel da Companhia Rachada.','c:ZMER-15']],
 atos:[
 {n:'Ato 1',t:'Em Casa',m:[
  {adv:{nome:'Recrutas da Companhia Rachada',pl:'mercantia',rels:[]},
   cena:[['No Quartel da Companhia Rachada, tudo tem etiqueta de preço, até as cicatrizes. Os recrutas riem do mascate e da menina sem contrato.','c:ZMER-12'],
    ['Draga Punho-Pago só recebe quem ganhar dos recrutas dela. É assim que a Companhia mede gente: carta por carta.']]},
  {adv:{nome:'Draga Punho-Pago',pl:'mercantia',rels:['ZMER-J'],chefe:1},
   cena:[['Draga aceitou guardar o Salão por um motivo que não está no contrato: quer chegar perto da Rota Comercial.','c:ZMER-11'],
    ['Dizem que o livro esconde a verdade sobre a Guerra Vendida Duas Vezes, a guerra em que a Companhia lutou contra si mesma.','m:CMER-K'],
    ['Ela propõe o negócio. Se a dupla vencer, sobe ao Salão como aprendiz dela. Se perder, Pipa assina o primeiro contrato da vida.','m:ZMER-J'],
    ['Draga não descansa: ataca em toda rodada.']],
   pos:[['Draga cumpre a palavra, porque palavra dada é contrato. Entrega aos dois um salvo-conduto e um aviso: no Salão, ninguém joga com o baralho limpo.','c:ZMER-16']]}]},
 {n:'Ato 2',t:'A Viagem',m:[
  {adv:{nome:'Serpes de Dracária',pl:'dracaria',rels:['ZDRA-J']},
   cena:[['O caminho até o Salão passa pelo céu de Dracária. Mercantia contratou os dragões para vigiar a rota e, como sempre, deixou os dragões para receber por último.','p:dracaria','c:CDRA-6'],
    ['As Serpes fecham a passagem: sem ouro, ninguém passa. Nico não tem ouro. Tem um baralho e a primeira lição do Salão, que acaba de aprender: aqui se aposta.','c:ZDRA-15'],
    [APOSTA,'m:ZDRA-J']]},
  {adv:{nome:'Cultistas de Ossário',pl:'ossario',rels:['ZOSS-J']},
   cena:[['Na última escala, velas verdes cercam o navio. São os Cultistas de Ossário, que compram almas de Inférnia para o Altar das Almas.','c:ZOSS-12','m:ZOSS-K'],
    ['Trazem um papel com a letra de Azrael Voss: uma alma de Mercantia, vendida por Baltazar e ainda não entregue. O nome no papel é o de Nico.','c:ZOSS-17'],
    ['Nico nunca vendeu a própria alma. Alguém vendeu por ele.']]}]},
 {n:'Ato 3',t:'O Salão da Balança',
  abre:[[SALAO,'c:ZMER-20'],['O chão inclina para o lado de quem está perdendo. '+CAMPO,'n:O']],m:[
  {adv:A.lilitu,
   cena:[['A primeira cadeira é de Inférnia. Lilitu Letra-Miúda escreveu o Contrato Primordial e nunca levantou a voz na vida.','c:ZINF-13'],
    ['Mercantia e Inférnia vivem de dívida, e cada uma acha que a dívida do universo é sua. Lilitu mostra a Nico o recibo da alma dele e sorri: quer discutir? Ganhe.','m:CINF-K'],
    ['Diante do Contrato, o ouro não vale nada: as cartas de Ouros não dão fichas.','c:CINF-10']]},
  {adv:A.helena,
   cena:[['A segunda cadeira é de Terrânia. A Chanceler Helena Dorn parou uma guerra remendando uma bandeira, e assinou o convite da Mesa antes que o General pudesse impedir.','m:CHUM-K'],
    ['As naves da Frota Unida foram compradas a prazo em Mercantia, e a conta nunca fechou. Helena joga para rasgar essa conta.','c:ZTER-18'],
    ['O tratado dela é grosso: tem muito mais páginas para arrancar.','c:CHUM-10']]},
  {adv:A.elias,
   cena:[['A terceira cadeira é de Corsária. Elias Nove-Nós guarda o Diário do Primeiro Capitão e conta vantagem de tudo, menos da última página, que ninguém nunca abriu.','m:CPIR-K'],
    ['Os Piratas saqueiam as rotas que Mercantia cobra, e Mercantia compra o que os Piratas roubam. Pipa repara que, a cada rodada, um marujo diferente passa perto dos quatro Grimórios. Ninguém mais repara.','c:ZCOR-10'],
    ['Na mesa de Elias, moeda some do bolso.']]}]},
 {n:'Ato 4',t:'A Última Mão',m:[
  {adv:A.baltazar,
   cena:[['Três mesas vencidas dão direito a uma pergunta ao anfitrião. Pipa faz a de Draga: o que está na página colada da Rota Comercial?','m:CMER-K'],
    ['Baltazar Ouro-Fino não responde perguntas. Responde apostas. Se a dupla vencer, lê a página. Se perder, Pipa assina com ele, para sempre.','m:CMER-J'],
    ['A Moeda Primeira esquenta no peito de Baltazar. Ele sabe que alguém está mentindo naquela mesa. Só não conta que é ele.','m:CMER-A']],
   pos:[['A página descola. Dentro está o segundo contrato da Guerra Vendida: Baltazar vendeu a Companhia aos dois lados, e os irmãos de contrato se mataram por uma assinatura dele.','m:CMER-K','c:ZMER-18'],
    ['E está o nome de quem avisou Mercantia sobre o Devorador. Não foi um espião. Foi o Mercador que Vendeu o Tempo, o velho da ampulheta vazia. Ele era um Ouro-Fino.','c:CMER-10'],
    ['Há mil anos, a família de Baltazar vendeu ao centro mil anos da vida da galáxia em troca de ouro sem fim. Os mil anos acabaram neste ano.','n:O'],
    ['A conta que o centro veio cobrar é de Mercantia. A Mesa dos Quatro foi inventada para outro planeta pagar.','c:CMER-15']]}]},
 {n:'Final',t:'A Mesa dos Quatro',
  abre:[['Draga recebe a página das mãos de Pipa e não diz nada. Os Mercenários do Salão inteiro viram as costas para Baltazar.','c:ZMER-18'],
   ['Sem anfitrião, a última mesa precisa de alguém para segurar o Grimório de Mercantia. Sobram um mascate e uma menina sem contrato. Os três grandes da Mesa se sentam diante deles.','c:ZMER-20']],m:[
  {adv:A.azrael,cena:[['Azrael Voss, o Cobrador-Mor, abre a pasta com o recibo da alma de Nico. Quem vendeu foi Baltazar; quem cobra é ele. Uma mão só: se Nico vencer, o recibo queima.','c:ZINF-14','m:CINF-J']]},
  {adv:A.varga,cena:[['O General Augusto Varga veio disposto a virar o tabuleiro se perdesse. Agora que conhece o segredo de Mercantia, quer cobrar na mesa a dívida das naves, com juros.','c:ZTER-18','m:CHUM-J']]},
  {adv:A.morena,cena:[['Resta a Capitã Morena Vela-Rubra. Enquanto ela joga, o olho de âmbar não olha para as cartas. Olha para os quatro Grimórios.','m:CPIR-J','c:CPIR-10']]}]}],
 fim:queda('É Pipa quem grita.',[
  ['Mercantia sobrevive ao ano, mas não a Baltazar: a Companhia Rachada cobra a Guerra Vendida no Cemitério dos Bolsos.','c:ZMER-18'],
  ['Nico herda uma banca no Porto das Mil Balanças. Pipa assina, enfim, o primeiro contrato. Com ela mesma.','p:mercantia']])},

// ------------------------------------------------------------------ INFÉRNIA
infernia:{nome:'Inférnia',sub:'A Vírgula',dupla:'Pim e Toco',
 abre:[
  ['Na Fornalha-Mãe, a capital que vive dentro de um forno, toda oração é um contrato com o fogo. E o fogo sempre cobra.','p:infernia'],
  ['Pim é um diabrete estagiário do Cartório das Cinzas. Tem um defeito grave para um Infernal: avisa os clientes da letra pequena.','c:ZINF-2'],
  ['Toco nasceu devendo. Herdou a dívida do avô, e ninguém nunca lhe disse quanto deve, nem a quem.','c:ZINF-8'],
  ['Quando Inférnia aceita a Mesa dos Quatro, Pim é mandado ao Salão para carregar as pastas. Antes, precisa buscar uma assinatura nos círculos fundos. Leva Toco, que conhece o caminho.','c:CINF-4']],
 atos:[
 {n:'Ato 1',t:'Em Casa',m:[
  {adv:{nome:'Condenados das Minas',pl:'infernia',rels:[]},
   cena:[['Na Cidade de Ferro Negro, os Condenados dão um nó na corrente por dia de pena. Ninguém ali gosta de quem chega com uma pasta do Cartório.','m:ZINF-K','c:ZINF-12'],
    ['Só deixam passar quem ganhar deles no baralho. Para Toco, é a primeira vez que alguém aposta contra ele em vez de cobrar.','c:ZINF-4']]},
  {adv:{nome:'Gorath, o que Pagou Três Vezes',pl:'infernia',rels:['ZINF-J'],chefe:1},
   cena:[['Gorath pagou a dívida três vezes e a conta nunca fechou. Na terceira, quebrou a corrente com as mãos, e as rachaduras do corpo dele brilham desde então.','c:ZINF-18','m:ZINF-J'],
    ['A Irmã Cinzia sussurrou a ele que o Contrato Primordial tem uma falha. Gorath ainda não decidiu o que fazer com isso. Enquanto decide, não deixa pasta nenhuma subir.','m:CINF-K'],
    ['Quanto mais apanha, mais forte ele bate.','c:ZINF-16']],
   pos:[['Gorath perde e ri pela primeira vez em um século. Deixa os dois passarem e manda um recado para o Salão: leiam a vírgula.','c:ZINF-18']]}]},
 {n:'Ato 2',t:'A Viagem',m:[
  {adv:{nome:'Cultistas de Ossário',pl:'ossario',rels:['ZOSS-K']},
   cena:[['Inférnia paga os aliados em almas. No portal de fogo verde, os Cultistas de Ossário esperam a remessa do ano para o Altar das Almas.','c:CINF-8','m:ZOSS-K'],
    ['Na lista de entrega está o nome de Toco: a dívida do avô foi vendida adiante. Pim lê a letra pequena em voz alta: remessa contestada se decide na mesa.','c:ZOSS-19'],
    [APOSTA,'c:ZOSS-12']]},
  {adv:{nome:'Legião Dourada de Dracária',pl:'dracaria',rels:['CDRA-J']},
   cena:[['Do outro lado do portal, o céu é dourado. Mercantia contratou os dragões de Dracária para atrasar a comitiva de Inférnia, pagos em ouro, por hora.','c:CINF-9','p:dracaria'],
    ['Banqueiro e diabo disputam a mesma dívida, e a briga começa antes da primeira carta. Para chegar ao Salão, só passando pela legião dourada.','c:CDRA-6','m:CDRA-J']]}]},
 {n:'Ato 3',t:'O Salão da Balança',
  abre:[[SALAO,'c:ZMER-20'],['Azrael Voss, o Cobrador-Mor, fala à Mesa em nome de Kharos, que ninguém vê há séculos.','c:ZINF-14'],
   [CAMPO+' Paus e Ouros são rivais: o que é bom para um custa caro ao outro.','n:P']],m:[
  {adv:A.serafina,
   cena:[['A primeira cadeira é de Mercantia. Serafina Conta-Certa guarda a Rota Comercial, o mapa de todas as estradas e dívidas da galáxia, e nunca errou uma soma.','m:CMER-K'],
    ['Azrael quer as almas dos outros três planetas como aposta extra, e manda Pim levar as fichas. Serafina olha para Toco e pergunta, só por curiosidade, quanto ele deve. Ninguém sabe responder.','c:ZMER-13'],
    ['A cada rodada que passa, o livro dela se remenda.','c:CMER-10']]},
  {adv:A.elias,
   cena:[['A segunda cadeira é de Corsária. Muitos capitães assinaram pactos com Inférnia por vento a favor, e Azrael veio cobrar na mesa.','c:CPIR-4'],
    ['Elias Nove-Nós guarda o Diário do Primeiro Capitão e paga dívida do jeito pirata: tirando do bolso de quem cobra.','m:CPIR-K']]},
  {adv:A.helena,
   cena:[['A terceira cadeira é de Terrânia. Azrael ofereceu a vitória ao General em troca de um pacto. Quem veio dizer não foi a Chanceler Helena Dorn.','m:CHUM-K'],
    ['Enquanto os adultos jogam, uma mensageira de patins conta a Toco que, em Terrânia, os operários também têm correntes. Só não são de ferro.','c:ZTER-5'],
    ['Pim arranca as páginas da União e pensa na vírgula.','c:CHUM-10']]}]},
 {n:'Ato 4',t:'A Última Mão',m:[
  {adv:A.azrael,
   cena:[['Pim acha a vírgula numa cópia do Cartório, onde a Irmã Cinzia disse que estaria. Para ler o original, só existe um jeito: ganhar o Contrato Primordial de quem o carrega.','m:CINF-K'],
    ['Azrael Voss aceita com gosto. Aposta a dívida de Toco contra a alma de Pim, e não levanta a voz.','c:ZINF-14'],
    ['A Garra de Kharos dá força a ele em troca de vida. E, diante do Contrato, o ouro não vale nada.','m:CINF-J','c:CINF-10']],
   pos:[['O rolo tem quilômetros. A falha tem o tamanho de uma vírgula, escrita pela mão de Lilitu: a dívida de todos os Condenados termina no dia em que Inférnia deixar de existir.','c:CINF-10'],
    ['Toco entende devagar. Se o planeta dele for o devorado, ele está livre. Ele e todos os outros.','c:CINF-15'],
    ['Gorath já sabia, e ainda não decidiu. Agora a escolha tem dois donos.','c:ZINF-18']]}]},
 {n:'Final',t:'A Mesa dos Quatro',
  abre:[['Azrael, humilhado, some antes da última mesa. A cadeira de Inférnia fica com um diabrete e um menino que deve o que não sabe.','c:ZINF-2','c:ZINF-8'],
   ['Toco pode perder de propósito e soltar todas as correntes de uma vez. Olha para Pim. Decide jogar para ganhar: liberdade que custa um mundo inteiro é só outra dívida.','c:ZMER-20']],m:[
  {adv:A.baltazar,cena:[['Baltazar Ouro-Fino já vendeu almas a Azrael e quer todas de volta. Com o Cobrador fora, cobra do estagiário.','m:CMER-J','c:CMER-10']]},
  {adv:A.varga,cena:[['O General Augusto Varga recusou o pacto de Inférnia e quer provar à Mesa que a ordem vence o fogo.','c:ZTER-18','m:CHUM-J']]},
  {adv:A.morena,cena:[['Resta a Capitã Morena Vela-Rubra, que deve a Inférnia o vento de vinte anos. Ela joga sem olhar as cartas. Olha para os quatro Grimórios.','m:CPIR-J','c:CPIR-10']]}]}],
 fim:queda('É Toco quem vê primeiro.',[
  ['Inférnia sobrevive ao ano. Na volta, a Irmã Cinzia lê a vírgula em voz alta na Chaminé dos Quitados, para quem quiser ouvir.','c:CINF-4'],
  ['Nenhuma corrente cai. Mas agora todo Infernal sabe que os Condenados conhecem o preço da própria liberdade e escolheram não cobrar. Ainda.','p:infernia']])},

// ------------------------------------------------------------------ CORSÁRIA
corsaria:{nome:'Corsária',sub:'A Última Página',dupla:'Grumete Lico e Bolha',
 abre:[
  ['Porto Sem-Bandeira é uma cidade de navios amarrados uns nos outros. Antes de cada abordagem, lê-se em voz alta o Diário do Primeiro Capitão, sempre pulando a última página.','p:corsaria','m:CPIR-K'],
  ['Lico é grumete e quer ser capitão. Tem um segredo que daria chibata: joga comida ao mar, escondido.','c:ZCOR-7'],
  ['Quem come é Bolha, um filhote de leviatã que nunca viu um arpão e segue o navio dele desde que nasceu.','c:ZCOR-8'],
  ['Quando a Capitã Morena Vela-Rubra aceita o convite da Mesa dos Quatro, com um sorriso largo demais, Lico se oferece para a tripulação. Para embarcar, precisa primeiro de uma vaga.','c:CPIR-5']],
 atos:[
 {n:'Ato 1',t:'Em Casa',m:[
  {adv:{nome:'Domadores do Cais',pl:'corsaria',rels:[]},
   cena:[['No cais, os domadores de leviatã decidem quem sobe a bordo. Riem do grumete que divide a ração com um filhote.','c:ZCOR-13'],
    ['Em Corsária, vaga se toma com coragem. Aqui, se toma no baralho.','c:ZCOR-10']]},
  {adv:{nome:'Thalgor Sete-Arpões',pl:'corsaria',rels:['ZCOR-J'],chefe:1},
   cena:[['Thalgor Sete-Arpões carrega no couro os sete arpões que os Piratas lhe deram, e lembra o nome de cada navio.','c:ZCOR-16'],
    ['Ele quer que o Diário seja rasgado até a última página: acha que ali está escrito onde ficou o osso da Mãe-Leviatã. Barra a saída do porto e desafia quem levar o livro.','m:ZCOR-J'],
    ['Lico não leva o livro. Leva Bolha. É por causa do filhote que Thalgor aceita jogar contra um grumete.','c:ZCOR-8']],
   pos:[['Thalgor abre passagem. Antes, encosta a cabeça enorme na de Bolha, e os dois ficam um tempo assim. Lico não entende a língua. Entende que era uma despedida, ou um pedido.','c:ZCOR-16']]}]},
 {n:'Ato 2',t:'A Viagem',m:[
  {adv:{nome:'Profundos de Pelágia',pl:'pelagia',rels:['ZPEL-J']},
   cena:[['Corsária pediu ajuda ao mar profundo. Os Profundos de Pelágia aceitaram por um preço estranho: silêncio sobre a Mãe-Leviatã.','p:pelagia','c:ZPEL-16'],
    ['Quando sobem a bordo, querem a prova de que o grumete sabe guardar segredo. Quem perde na mesa deles fala demais, e quem fala demais não sai do fundo.','c:CPIR-9'],
    [APOSTA,'m:ZPEL-J']]},
  {adv:{nome:'Guerreiros de Brasão',pl:'brasao',rels:['CGUE-J']},
   cena:[['A Frota Unida de Terrânia caça piratas há gerações, e neste ano trouxe os Guerreiros de Brasão, que entram em qualquer luta que acharem justa.','p:brasao','c:CGUE-10'],
    ['Eles abordam o navio de Morena em pleno vazio. A capitã manda o grumete resolver: sai mais barato perder um grumete do que uma capitã.','c:ZBRA-10','m:CGUE-J']]}]},
 {n:'Ato 3',t:'O Salão da Balança',
  abre:[[SALAO,'c:ZMER-20'],['O Dente da Mãe vibra no cordão da Capitã Morena desde que Bolha chegou perto. Lico repara em outra coisa: os marujos contam os passos entre a mesa e os quatro Grimórios.','c:CPIR-10'],[CAMPO,'n:P']],m:[
  {adv:A.helena,
   cena:[['A primeira cadeira é de Terrânia. A Chanceler Helena Dorn remenda bandeiras e não gosta de piratas.','m:CHUM-K'],
    ['Com ela veio um cadete que sonha em pilotar. O pai dele já foi marinheiro num navio de Morena, e o menino olha para Lico como quem procura alguém.','c:ZTER-11']]},
  {adv:A.serafina,
   cena:[['A segunda cadeira é de Mercantia. Serafina Conta-Certa sabe o valor de cada coisa que os Piratas já roubaram das rotas, com juros.','m:CMER-K'],
    ['Ela oferece a Lico um preço pelo filhote. Lico não sabia que Bolha tinha preço. Joga para que não tenha.','c:ZMER-13','c:ZCOR-8']]},
  {adv:A.lilitu,
   cena:[['A terceira cadeira é de Inférnia. Lilitu Letra-Miúda traz uma pilha de pactos assinados por capitães de Corsária em troca de vento a favor.','c:ZINF-13'],
    ['Um deles tem a letra de Morena. Lilitu vira o papel para Lico ler o que a capitã deu em garantia: a tripulação.','m:CINF-K']]}]},
 {n:'Ato 4',t:'A Última Mão',m:[
  {adv:A.morena,
   cena:[['Na véspera da última mesa, Lico ouve o plano inteiro atrás de um barril. Corsária não veio ganhar o jogo. Veio roubar os quatro Grimórios e deixar os outros três mundos sem livro.','c:ZCOR-7'],
    ['Ele tenta avisar que alguém vai pagar por isso. Morena ri, tira o Diário do casaco e propõe o que todo pirata propõe: quem ganhar, manda.','m:CPIR-K'],
    ['O olho de âmbar dela nunca mostra as cartas.','m:CPIR-J','c:CPIR-12']],
   pos:[['Lico ganha o Diário e faz o que nenhum pirata fez: abre a última página. Estava colada com sal.','c:CPIR-10'],
    ['O Primeiro Capitão escreveu ali a única verdade do livro. A Mãe-Leviatã não morreu no dia do arpão. Dorme, presa à quilha do primeiro navio, de onde todos os navios descendem.','c:ZCOR-18','c:ZCOR-19'],
    ['Bolha canta baixinho do lado de fora do casco. Lá do fundo, alguma coisa responde.','c:ZCOR-8']]}]},
 {n:'Final',t:'A Fuga',
  abre:[['O plano de Morena é descoberto antes da última mão. A Mesa só tem um castigo: o Diário do Primeiro Capitão será rasgado até a última página, e Corsária cairá no centro.','c:ZMER-20'],
   ['Lico não pode mais salvar o planeta. Pode ganhar tempo. Cada mão que ele segurar na mesa é uma hora a mais para os navios soltarem as amarras do Porto Sem-Bandeira.','c:CPIR-5','c:CPIR-6']],m:[
  {adv:A.varga,cena:[['O General Augusto Varga senta primeiro. Caçou piratas a vida inteira e quer rasgar a página com as próprias mãos.','c:ZTER-18','m:CHUM-J']]},
  {adv:A.baltazar,cena:[['Baltazar Ouro-Fino senta em seguida. Para ele, um planeta a menos é uma conta fechada.','m:CMER-J','c:CMER-10']]},
  {adv:A.azrael,cena:[['Por último, Azrael Voss abre os pactos dos capitães. Quem cair com o planeta cai devendo, e ele veio cobrar antes.','c:ZINF-14','m:CINF-J']]}]}],
 fim:[
  ['Lico segura a mesa até o último navio soltar as amarras. Então a página é rasgada.','c:CPIR-6'],
  ['O mar vira papel em volta da frota.','c:CPIR-15'],
  ['Os Piratas fogem para o vazio e viram um povo sem planeta, vivendo de saque entre as estrelas.','c:CPIR-16'],
  ['Os Leviatãs não têm como fugir: fazem parte do mar, e caem com ele. Bolha não sobe a bordo. Olha para Lico uma vez e mergulha, atrás de uma voz que só ele ouve.','c:ZCOR-8'],
  ['No instante em que Corsária é puxada, a Mãe-Leviatã abre os olhos.','c:ZCOR-19'],
  ['Lico vira capitão de um navio sem porto. Toda noite, joga comida no vazio. Por via das dúvidas.','c:CPIR-18']]},

// ------------------------------------------------------------------ TERRÂNIA
terrania:{nome:'Terrânia',sub:'O Espaço em Branco',dupla:'Cadete Tomás Lume e Faísca',
 abre:[
  ['Cidade-Bandeira tem um mastro com as bandeiras de todas as nações de Terrânia. Os Humanos uniram o planeta sob um comando só, com fábricas e naves.','p:terrania','c:CHUM-10'],
  ['Tomás Lume é cadete e sonha em pilotar. O pai dele está do outro lado dos portões, com os operários que pararam de obedecer.','c:ZTER-11'],
  ['Faísca é mensageira e anda de patins. Leva escondidas, dentro da bota, as cartas que o pai escreve para ele.','c:ZTER-5'],
  ['O General Varga queria atacar o Salão da Balança. A Chanceler Helena Dorn assinou o convite da Mesa dos Quatro antes que ele pudesse impedir.','c:CHUM-7'],
  ['Agora a Frota precisa de pilotos, e os pilotos precisam das naves que estão paradas na Fábrica Um.','c:ZTER-18']],
 atos:[
 {n:'Ato 1',t:'Em Casa',m:[
  {adv:{nome:'Piquete da Fábrica Um',pl:'terrania',rels:[]},
   cena:[['O portão da Fábrica Um está soldado por dentro. Na Rua dos Portões Pintados ficam os nomes dos Mártires da Greve, e ninguém desliga uma sirene que toca sozinha.','c:ZTER-7'],
    ['O piquete não abre para farda. Mas operário respeita quem senta e joga. Faísca arruma a mesa; Tomás, as cartas.','c:ZTER-12']]},
  {adv:{nome:'Rosa Ferrolho',pl:'terrania',rels:['ZTER-J'],chefe:1},
   cena:[['Rosa Ferrolho quer ver a União das Nações em pedaços, e não esconde. O Velho Anselmo Torno desconfia de outra coisa: que o tratado tem um espaço em branco, e que ele sabe de quem era.','c:ZTER-15'],
    ['Rosa aposta as naves paradas contra a farda de Tomás.','c:ZTER-13'],
    ['Com ela, cada carta que você descarta custa uma página.','m:ZTER-J']],
   pos:[['Rosa libera uma nave, uma só. Na asa, alguém pintou um recado para o General: perguntem pelo espaço em branco. Tomás reconhece a letra do pai.','c:ZTER-16']]}]},
 {n:'Ato 2',t:'A Viagem',m:[
  {adv:{nome:'Guerreiros de Brasão',pl:'brasao',rels:['CGUE-K']},
   cena:[['Terrânia convocou os Guerreiros de Brasão, que negam o fim e entram em qualquer luta justa. Mas quem decide se a luta é justa são eles.','p:brasao'],
    ['A nave pousa na neve, diante do rei e do general de Brasão. Eles não aceitam ordens de um planeta que aponta naves para os próprios portões. Querem ver a honra do cadete na mesa.','c:CHUM-11','c:CGUE-7'],
    [APOSTA,'m:CGUE-K']]},
  {adv:{nome:'Profundos de Pelágia',pl:'pelagia',rels:['ZPEL-K']},
   cena:[['Para reabastecer, a nave pousa num mar que não está no mapa. Os Profundos de Pelágia sobem pelo casco: Corsária pediu ajuda ao fundo, e o fundo veio buscar.','p:pelagia','c:ZPEL-17'],
    ['Um deles reconhece o sobrenome Lume. O pai de Tomás já foi marinheiro num navio da Capitã Morena, e deixou dívidas com o mar.','c:ZPEL-19','m:ZPEL-K']]}]},
 {n:'Ato 3',t:'O Salão da Balança',
  abre:[[SALAO,'c:ZMER-20'],['O General Varga chega disposto a virar o tabuleiro se perder, e leva no bolso o parafuso do portão da Fábrica Um, que esfria quando uma ordem dele vai custar vidas.','m:CHUM-J'],[CAMPO,'n:E']],m:[
  {adv:A.elias,
   cena:[['A primeira cadeira é de Corsária. A Frota Unida caça piratas há gerações, e Elias Nove-Nós lembra de cada navio afundado.','m:CPIR-K','c:CPIR-6'],
    ['Ele conhece o pai de Tomás e cobra caro pela história. Um grumete que serve a mesa olha para o cadete como quem também procura alguém.','c:ZCOR-7']]},
  {adv:A.lilitu,
   cena:[['A segunda cadeira é de Inférnia. Azrael Voss ofereceu a vitória ao General em troca de um pacto, e Varga ainda não respondeu.','c:ZINF-14'],
    ['Lilitu Letra-Miúda mostra a minuta a Tomás: é o cadete quem entra como garantia. O parafuso no bolso do General está gelado.','c:ZINF-13','m:CINF-K']]},
  {adv:A.serafina,
   cena:[['A terceira cadeira é de Mercantia. As naves da Frota foram compradas a prazo, e Serafina Conta-Certa trouxe a conta.','m:CMER-K'],
    ['No fim da lista, uma linha que ninguém em Terrânia conhecia: o preço do silêncio sobre a Greve das Sirenes. Faísca lê duas vezes.','c:CMER-10']]}]},
 {n:'Ato 4',t:'A Última Mão',m:[
  {adv:A.varga,
   cena:[['Tomás leva ao General o recado da asa: e o espaço em branco? Varga manda o cadete se calar.','c:CHUM-7'],
    ['Faísca não é cadete. Repete a pergunta mais alto, no meio do Salão. Agora a Mesa inteira quer saber, e ali uma pergunta só se cala de um jeito: ganhando dela.','c:ZTER-5'],
    ['A nave de comando de Varga fura metade de qualquer escudo.','m:CHUM-J']],
   pos:[['O tratado original tem as assinaturas de todas as nações. E, no fim, um espaço em branco, com uma linha esperando.','m:CHUM-K'],
    ['Helena Dorn confirma, baixo: o lugar era dos operários. Eles construíram a União e nunca foram chamados para assinar.','c:ZTER-13'],
    ['O Velho Anselmo Torno tinha razão. E Rosa Ferrolho passou a vida querendo rasgar um papel onde faltava justamente o nome dela.','c:ZTER-15']]}]},
 {n:'Final',t:'A Mesa dos Quatro',
  abre:[['Varga tira o parafuso do bolso e o põe na mesa. Está frio. Ele entrega a cadeira de Terrânia a quem fez a pergunta.','c:CHUM-7'],
   ['Um cadete e uma mensageira seguram agora o Grimório de um planeta inteiro.','c:ZMER-20']],m:[
  {adv:A.baltazar,cena:[['Baltazar Ouro-Fino cobra as naves. Com juros, e com o silêncio da Greve incluído no preço.','m:CMER-J','c:CMER-10']]},
  {adv:A.azrael,cena:[['Azrael Voss traz o pacto que o General nunca assinou. Diz que basta uma rubrica de quem estiver na cadeira.','c:ZINF-14','m:CINF-J']]},
  {adv:A.morena,cena:[['Resta a Capitã Morena Vela-Rubra, que conheceu o pai de Tomás melhor do que ele. Ela joga sem olhar as cartas. Olha para os quatro Grimórios.','m:CPIR-J','c:CPIR-10']]}]}],
 fim:queda('É Faísca quem grita.',[
  ['Terrânia sobrevive ao ano. Na volta, a Fábrica Um abre o portão por dentro.','c:ZTER-20'],
  ['Helena Dorn leva o tratado até a Rua dos Portões Pintados, e o primeiro a assinar no espaço em branco é um operário de sobrenome Lume. Rosa Ferrolho assina depois. Por garantia, assina com força.','p:terrania']])}
};

// epílogo, aberto quando as quatro trilhas terminam
H.epilogo=[
 ['Quatro duplas viram a mesma mesa de quatro lados diferentes. Um mascate e uma menina sem contrato. Um diabrete e um menino que nasceu devendo. Um grumete e um filhote. Um cadete e uma mensageira.','c:ZMER-20'],
 ['Nenhum deles sabia do segredo dos adultos. Todos saíram do Salão da Balança sabendo de um.','u:05'],
 ['O centro da galáxia se apaga devagar, satisfeito. O ano de Ouros acabou, e ninguém mais lembra direito o nome do planeta dos navios.','n:O','c:CPIR-18'],
 ['Mas no fundo do vazio, onde antes havia um mar, alguma coisa enorme nada pela primeira vez em mil anos. E ela lembra de cada arpão.','c:ZCOR-19']];

// numeração das mesas: nível de cada uma e as regras que já estão valendo
H.lista=function(id){const tr=H.trilhas[id],v=[];let k=0;
  tr.atos.forEach((a,ai)=>a.m.forEach((m,mi)=>{const final=ai===4;k++;
    v.push({k:k-1,ato:ai,idx:mi,final,L:final?8+mi:k,aposta:k>=3,campo:k>=5,m,primeiraDoAto:mi===0,ultimaDoAto:mi===a.m.length-1,atoObj:a});}));
  return v;};
H.TOTAL=11;
G.PKH=H;
if(typeof module!=='undefined')module.exports=H;
})(typeof globalThis!=='undefined'?globalThis:window);
