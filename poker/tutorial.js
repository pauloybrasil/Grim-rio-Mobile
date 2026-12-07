// Poker do Grimório · partida tutorial: duas mesas de treino guiadas, com o Mercado no meio.
// Mostra onde fica cada coisa, como se perde página, como se ganha e gasta moeda, e uma relíquia entrando na conta.
(function(G){
'use strict';
const U=G.PKU,D=G.PKD,P=G.PK,C=D.CFG,Sm=G.PKS,q=U.q;

// ---------- foco: escurece a tela, acende o alvo e mostra um balão curto ----------
const F={};
F.tira=function(){const e=q('#foco');if(e)e.remove();};
F.mostra=function(o){F.tira();const app=q('#app'),cx=document.createElement('div');cx.id='foco';cx.className=(o.botao?'trava':'')+(o.alto?' alto':'');
  const els=[].concat(o.alvo||[]).map(a=>typeof a==='string'?q(a):a).filter(e=>e&&e.getClientRects().length);
  if(els[0]&&els[0].closest('.rol'))els[0].scrollIntoView({block:'nearest'});
  const b=app.getBoundingClientRect();let r=null;
  els.forEach(e=>{const k=e.getBoundingClientRect();r=r?{l:Math.min(r.l,k.left),t:Math.min(r.t,k.top),r:Math.max(r.r,k.right),b:Math.max(r.b,k.bottom)}:{l:k.left,t:k.top,r:k.right,b:k.bottom};});
  const pad=o.pad==null?5:o.pad;let bur='left:50%;top:-80px;width:0;height:0',pos='top:50%;transform:translateY(-50%)';
  if(r){const x=Math.max(3,r.l-b.left-pad),y=Math.max(3,r.t-b.top-pad),w=Math.min(b.width-3-x,r.r-b.left+pad-x),h=Math.min(b.height-3-y,r.b-b.top+pad-y);
    bur='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
    const acima=y,abaixo=b.height-(y+h);pos=abaixo>=acima?'top:'+(y+h+12)+'px':'bottom:'+(b.height-y+12)+'px';}
  cx.innerHTML='<i class="buraco'+(r?'':' sem')+'" style="'+bur+'"></i><div class="balao" style="'+pos+'">'+(o.rot?'<small>'+o.rot+'</small>':'')+'<p>'+o.txt+'</p>'+
    (o.botao?'<button class="bt pri" data-f="s">'+o.botao+'</button>':'<em>'+U.ico(o.ico||'jogar')+'<span>'+(o.acao||'Sua vez')+'</span></em>')+'</div>';
  app.appendChild(cx);
  if(o.botao)cx.onclick=e=>{if(e.target.closest('[data-f]')){Sm.sfx('toque',.500);F.tira();if(o.aoSeguir)o.aoSeguir();return;}
    // o botão de sair continua valendo por baixo do escuro
    const s=q('#mSair')||q('#telas [data-ir="volta"]');if(s){const k=s.getBoundingClientRect();if(e.clientX>=k.left&&e.clientX<=k.right&&e.clientY>=k.top&&e.clientY<=k.bottom)s.click();}};
};
U.foco=F;

// ---------- guia: o roteiro fala e espera; a mesa e o Mercado avisam o que aconteceu ----------
function Guia(sair){const g={p:null,esp:null,fim:false,sair,durante:null};
  // balão com botão: a pessoa lê e toca em Seguir
  g.fala=(alvo,txt,o)=>new Promise(r=>{if(g.fim)return;o=o||{};g.p={fala:1};F.mostra({alvo,txt,rot:o.rot,botao:o.botao||'Seguir',alto:o.alto,pad:o.pad,aoSeguir:()=>{g.p={fala:1};r();}});});
  // balão sem botão: a pessoa faz a ação pedida (só o que o passo libera responde ao toque)
  g.pede=o=>{if(g.fim)return;g.p={cartas:o.cartas||[],toque:o.toque||[]};const m=()=>{if(!g.fim)F.mostra({alvo:o.alvo,txt:o.txt,rot:o.rot,acao:o.acao,ico:o.ico,alto:o.alto,pad:o.pad});};
    if(o.alto){F.tira();setTimeout(m,330);}else m();};
  g.ate=(ev,cond)=>new Promise(r=>{if(g.fim)return;g.esp={ev,cond,r};});
  g.passo=(ev,d)=>{const e=g.esp;d=d||{};if(e&&e.ev===ev&&(!e.cond||e.cond(d))){g.esp=null;e.r(d);}};
  g.limpa=()=>{g.p={fala:1};F.tira();};
  g.bloqueia=t=>{if(t.closest('#mSair,[data-ir="volta"]'))return false;const p=g.p;if(!p||p.fala)return true;
    const c=t.closest('#mao .carta');if(c)return!p.cartas.includes(c.dataset.id);
    return!p.toque.some(s=>t.closest(s));};
  // pede um toque que abre uma folha e depois o botão dela; se a folha for fechada sem usar (botão de voltar do aparelho), pede de novo
  g.naFolha=async(abre,txt1,txt2,ev,o1,o2)=>{for(;;){g.pede(Object.assign({alvo:abre,toque:[abre],txt:txt1},o1));await g.ate('folha');
    g.pede(Object.assign({alvo:'#folha .cx',alto:true,txt:txt2},o2));let olha=true;
    const fechou=new Promise(r=>{const t=setInterval(()=>{if(!olha||g.fim){clearInterval(t);return;}if(!q('#folha.on')){clearInterval(t);r('fechou');}},300);});
    const res=await Promise.race([g.ate(ev),fechou]);olha=false;if(res!=='fechou')return res;g.esp=null;}};
  g.acaba=()=>{g.fim=true;g.p=null;g.esp=null;g.durante=null;F.tira();};
  return g;}
const tem=(ids)=>d=>d.sel.length===ids.length&&ids.every(x=>d.sel.includes(x));
// figuras dos balões: quanto vale cada carta e o multiplicador de algumas jogadas
const VALORES='<span class="tval"><i><b>2 a 10</b><em>o número</em></i><i><b>J · Q · K</b><em>10</em></i><i><b>Ás</b><em>11</em></i></span>';
const tabJog=()=>'<span class="tjog">'+[1,3,5,7].map(j=>{const J=D.JOGADAS[j];return '<i><u>'+J.nome+'</u><span><b class="f">'+J.f+'</b>×<b class="m">'+J.m+'</b></span></i>';}).join('')+'</span>';
const escolhidas=()=>[...document.querySelectorAll('#mao .carta.sel')];
const CONTA=['#placar','#jogo'];   // a conta parada: o placar e as cartas jogadas ficam acesos
const fichasDe=r=>r.passos.filter(p=>p.t==='carta').map(p=>p.f);

// cartas combinadas de cada mesa (a ordem em que saem do baralho)
const M1={reis:['C13','E13'],fora:['P3','O4','P6'],noves:['O9','E9'],troca:['E7','P10','O12','O3'],copas:['C11','C10','C8','C5','C2'],
  deck:['C13','E13','O9','E9','P3','O4','P6','C5', 'C8','C2', 'C11','E7','P10','O12','O3', 'C10','E5','P12','O7', 'E2','P4','O6','E8']};
const M2={ases:['E14','O14'],setes:['C7','P7'],deck:['E14','O14','C7','P7','O13','E5','C3','O2', 'P9','E4', 'O8','P5','E6','C9']};
const LAMINA='CGUE-J',SANGUE='ZBRA-A',VITRINE=[LAMINA,SANGUE,'CANJ-J'];
const INTS1=['atacar','atacar','atacar','atacar','atacar','atacar','atacar','atacar'],INTS2=['atacar','atacar','atacar','atacar','atacar','atacar','atacar','atacar'];
const ADV1={nome:'Aprendiz da Balança',pl:'mercantia',rels:[]},ADV2={nome:'Guarda da Balança',pl:'terrania',rels:[]};

// ensaio sem tela: joga o roteiro no motor para saber quanto cada jogada arranca (os números dos balões vêm daqui)
function ensaio1(R0){const R=JSON.parse(JSON.stringify(R0)),M=P.novaMesa(R,{L:1,pag:99999,atk:9,adv:ADV1,deck:M1.deck,ints:INTS1}).M,d=[];
  const bate=ids=>{const a=M.adv.pag;P.jogar(R,M,ids);d.push(a-M.adv.pag);};
  bate(M1.reis);P.escudar(R,M,M1.fora);bate(M1.noves);P.trocar(R,M,M1.troca);bate(M1.copas);return d;}
function ensaio2(R0){const R=JSON.parse(JSON.stringify(R0)),M=P.novaMesa(R,{L:1,pag:99999,atk:8,adv:ADV2,deck:M2.deck,ints:INTS2}).M,d=[];
  const bate=ids=>{const a=M.adv.pag;P.jogar(R,M,ids);d.push(a-M.adv.pag);};
  bate(M2.ases);const i=P.minhas(R,M).find(r=>r.id===SANGUE);if(i)P.usar(R,M,i.i,[]);bate(M2.setes);return d;}
U._ensaioTutorial={ensaio1,ensaio2,M1,M2,LAMINA,SANGUE};

U.tutorial=function(volta){
  const R=P.novaRun('corsaria','tutorial',20261206);R.moedas=2;R.inicial=1;
  let g=null;
  const encerra=()=>{if(g)g.acaba();U.fechaFolha();U.S.visto.tutorial=1;U.salva();volta();};
  const sair=()=>{const f=q('#foco');if(f)f.style.display='none';
    const cx=U.folha('<p style="font-family:var(--txf);font-size:16px;line-height:1.45;margin:4px 2px 0">Sair do tutorial? Você pode voltar a ele pelo início.</p><div class="fbts"><button class="bt" data-a="n">Continuar o tutorial</button><button class="bt pri" data-a="s">Sair</button></div>',{fixa:true});
    cx.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;U.fechaFolha();if(b.dataset.a==='s')encerra();else if(f)f.style.display='';};};

  // ================= mesa 1: quanto vale a carta, a conta passo a passo, páginas, escudo, troca, moedas =================
  function mesa1(){g=Guia(sair);const d=ensaio1(R),pag=Math.floor((d[0]+d[1]+d[2]*.5)/10)*10;
    g.comeco=async a=>{const A=a.M.adv,R_=a.R;
      await g.fala('#aBarCx','Este é o <b>Grimório dele</b>: '+A.pagMax+' páginas. Arranque todas para vencer a mesa.',{rot:'Treino · 1 de 2'});
      await g.fala(['#aMao','#aInt'],'Estas são as <b>cartas dele</b>. A cada rodada ele recebe 7 e fica com as <b>5 melhores</b>; duas ficam abertas. Elas <b>não tiram páginas suas</b>: o golpe dele é o número ao lado da espada.');
      await g.fala('#eBarCx','Este é o <b>seu Grimório</b>: '+R_.pag+' páginas. Se ele zerar, a mesa é dele.');
      await g.fala('#mPips','Cada mesa tem <b>'+C.rodadas+' rodadas</b>. Em cada rodada você faz <b>uma jogada</b>. Se as rodadas acabarem, a mesa também é dele.');
      // ---- a primeira jogada: quanto vale cada carta e como a conta é feita
      g.pede({alvo:'#mao',cartas:M1.reis,txt:'Sua mão tem '+C.mao+' cartas. Duas cartas iguais formam uma <b>Dupla</b>. Toque nos dois <b>Reis</b>.',acao:'Toque nos dois Reis',ico:'cartas'});
      await g.ate('escolha',tem(M1.reis));
      const r1=a.pontua(M1.reis),b1=r1.passos[0],f1=fichasDe(r1);
      await g.fala(escolhidas(),'Cada carta vale <b>fichas</b>. A etiqueta azul mostra quanto: cada Rei vale <b>'+f1[0]+'</b>.'+VALORES);
      await g.fala('#pF','A caixa <b>azul</b> junta as fichas. A Dupla já começa com <b>'+b1.F+'</b>, e as cartas somam em cima.');
      await g.fala('#pM','A caixa <b>vermelha</b> é o <b>multiplicador</b>. Na Dupla ele é <b>'+b1.M+'</b>: no fim, as fichas são multiplicadas por ele.');
      g.pede({alvo:'#bJogar',toque:['#bJogar'],txt:'Toque em <b>Jogar</b> e acompanhe a conta. Ela vai parar em cada passo.',acao:'Toque em Jogar'});
      await g.ate('acao');g.limpa();let nc=0;
      g.durante=e=>{
        if(e.t==='carta'){nc++;return g.fala(CONTA,nc===1?'Primeiro Rei: <b>+'+e.f+' fichas</b>. '+b1.F+' + '+e.f+' = <b>'+e.F+'</b> na caixa azul.':'Segundo Rei: <b>+'+e.f+'</b>. Agora são <b>'+e.F+' fichas</b>.');}
        if(e.t==='total')return g.fala(CONTA,'Agora multiplica: '+e.F+' fichas × '+e.M+' = <b>'+e.total+'</b>. Esse é o seu golpe.')
          .then(()=>{const j=(q('#aJog')||{}).textContent||'';return g.fala(['#aMao','#aJog'],'Depois da sua jogada, as cartas dele <b>viram</b>'+(j?': nesta rodada ele tinha <b>'+j+'</b>':'')+'. Isso serve para <b>comparar jogadas</b> na Aposta Alta, que entra na mesa '+C.apostaDe+'. Na próxima rodada ele recebe cartas novas.');});};
      await g.ate('depois');g.durante=null;
      await g.fala('#aBarCx','<b>'+r1.total+' páginas</b> arrancadas do Grimório dele. Sobraram '+A.pag+'.');
      await g.fala(null,'O multiplicador vem da <b>jogada</b>. Quanto mais difícil de montar, maior ele é:'+tabJog()+'Por isso vale buscar jogadas melhores, e não só cartas altas.');
      await g.fala('#eBarCx','Depois da sua jogada, <b>ele ataca</b>: você perdeu '+(R_.pagMax-R_.pag)+' páginas. É assim que o seu Grimório se gasta.');
      // ---- escudo
      await g.fala('#aInt','Aqui ele avisa o que vai fazer. <b>Espada</b>: ataca, e o número é quantas páginas você perde. <b>Escudo</b>: ele se protege e o seu golpe vale metade. <b>Bolsa</b>: rouba uma moeda.');
      g.pede({alvo:'#mao',cartas:M1.fora,txt:'Ele vai bater '+A.atk+' de novo. Escolha 3 cartas que você não vai usar: o <b>3</b>, o <b>4</b> e o <b>6</b>.',acao:'Toque no 3, no 4 e no 6',ico:'cartas'});
      await g.ate('escolha',tem(M1.fora));
      g.pede({alvo:'#bEscudo',toque:['#bEscudo'],txt:'Cada carta descartada vira <b>'+C.escudoCarta+' de escudo</b> nesta rodada. Toque em <b>Escudo</b>.',acao:'Toque em Escudo',ico:'escudo'});
      await g.ate('acao');g.limpa();await g.ate('depois');
      await g.fala('#eEsc','Escudo '+a.M.escudo+': segura o golpe desta rodada. Uma vez por rodada você escolhe entre <b>Escudo</b> e <b>Trocar</b>.');
      g.pede({alvo:'#mao',cartas:M1.noves,txt:'Agora a jogada. Escolha os dois <b>Noves</b>.',acao:'Toque nos dois Noves',ico:'cartas'});
      await g.ate('escolha',tem(M1.noves));
      const r2=a.pontua(M1.noves),b2=r2.passos[0],f2=fichasDe(r2);
      g.pede({alvo:'#bJogar',toque:['#bJogar'],txt:'A mesma conta, com cartas menores: ('+b2.F+' + '+f2.join(' + ')+') × '+b2.M+' = <b>'+r2.total+'</b>. Toque em <b>Jogar</b>.',acao:'Toque em Jogar'});
      await g.ate('acao');g.limpa();await g.ate('depois');
      await g.fala('#eBarCx','O escudo segurou o golpe inteiro: <b>nenhuma página perdida</b> nesta rodada.');
      // ---- trocar e uma jogada de multiplicador maior
      g.pede({alvo:'#mao',cartas:M1.troca,txt:'Você tem <b>4 cartas de Copas</b>. Com 5 do mesmo naipe sai um <b>Estandarte</b>, que multiplica por '+D.JOGADAS[5].m+'. Escolha as 4 que <b>não</b> são de Copas.',acao:'Toque nas 4 que não são de Copas',ico:'cartas'});
      await g.ate('escolha',tem(M1.troca));
      g.pede({alvo:'#bTrocar',toque:['#bTrocar'],txt:'<b>Trocar</b> descarta as escolhidas e compra cartas novas do baralho.',acao:'Toque em Trocar',ico:'trocar'});
      await g.ate('acao');g.limpa();await g.ate('depois');
      g.pede({alvo:'#mao',cartas:M1.copas,txt:'Veio a quinta. Escolha as <b>5 cartas de Copas</b>.',acao:'Toque nas 5 de Copas',ico:'cartas'});
      await g.ate('escolha',tem(M1.copas));
      const r3=a.pontua(M1.copas),b3=r3.passos[0],f3=fichasDe(r3),s3=f3.reduce((x,y)=>x+y,0);
      await g.fala('#placar','<b>'+b3.nome+'</b> começa com '+b3.F+' fichas e multiplica por <b>'+b3.M+'</b>.');
      await g.fala(escolhidas(),'As etiquetas das cartas somam '+f3.join(' + ')+' = <b>'+s3+' fichas</b>.');
      g.pede({alvo:'#bJogar',toque:['#bJogar'],txt:'Conta: ('+b3.F+' + '+s3+') × '+b3.M+' = <b>'+r3.total+'</b>. Cartas baixas, multiplicador alto. Toque em <b>Jogar</b>.',acao:'Toque em Jogar'});
      await g.ate('acao');g.limpa();const v=await g.ate('vitoria');
      // ---- moedas e páginas de volta
      await g.fala(['#lnMoe','#lnDet'],'Mesa vencida: <b>+'+v.pr.moedas+' moedas</b>. São '+v.pr.base+' pela mesa e +1 por rodada que sobrou (até '+C.premioSobra+'). Chefes pagam +'+C.premioChefe+'.');
      await g.fala('#lnCura','Ao vencer, o seu Grimório recupera até <b>'+C.curaVitoria+' páginas</b>.');
      g.pede({alvo:'#bCont',txt:'As moedas viram poder no <b>Mercado</b>. Toque em <b>Continuar</b>.',acao:'Toque em Continuar'});};
    U.abrirMesa({R,guia:g,titulo:'Treino · mesa 1 de 2',cfg:{L:1,pag,atk:9,adv:ADV1,deck:M1.deck,ints:INTS1},
      onFim:res=>{g.acaba();if(res==='vitoria')mercado();else encerra();}});}

  // ================= Mercado: comprar relíquias =================
  function mercado(){g=Guia(sair);const of=id=>'[data-of="'+id+'"]';
    g.comeco=async()=>{
      await g.fala('.topo .pilula','Você tem <b>'+R.moedas+' moedas</b>. Aqui é o Mercado: ele aparece depois de cada mesa vencida.',{rot:'Treino · Mercado'});
      await g.naFolha(of(LAMINA),'<b>Relíquias</b> são cartas de poder que ficam <b>fora do baralho</b>. Toque na <b>'+D.REL[LAMINA].nome+'</b>.','Aqui está o que ela faz e quanto custa. Toque em <b>Comprar</b>.','comprou',{acao:'Toque na relíquia'},{acao:'Toque em Comprar',ico:'moeda'});
      await g.fala('[data-meu="0"]','Pronto: ela já está <b>em jogo</b>. Marca <b>dourada</b> vale sempre, sem você fazer nada.');
      await g.naFolha(of(SANGUE),'Agora uma de marca <b>azul</b>. Toque em <b>'+D.REL[SANGUE].nome+'</b>.','Marca azul: na mesa, você <b>toca para usar</b>, uma vez por mesa. Toque em <b>Comprar</b>.','comprou',{acao:'Toque na relíquia'},{acao:'Toque em Comprar',ico:'moeda'});
      await g.fala('.svc','<b>Serviços</b>: subir o nível de uma jogada (+'+C.melhoria.f+' fichas e +'+C.melhoria.m+' no multiplicador, para sempre), comprar '+C.paginasCompra+' páginas para o seu Grimório, ou trocar a vitrine.');
      g.pede({alvo:'[data-ir="segue"]',toque:['[data-ir="segue"]'],txt:'Você leva até '+C.maxReliquias+' relíquias. Toque em <b>Seguir</b> para a próxima mesa.',acao:'Toque em Seguir'});};
    U.mercado({R,pool:VITRINE,ofertas:{rels:VITRINE,jogada:1,trocas:0},sub:'Treino',guia:g,onSeguir:()=>{g.acaba();mesa2();}});}

  // ================= mesa 2: a relíquia em jogo, mexendo no multiplicador =================
  function mesa2(){g=Guia(sair);const d=ensaio2(R),pag=Math.max(60,Math.floor((d[0]+d[1])/10)*10-10);
    const iL=R.rels.findIndex(r=>r.id===LAMINA),iS=R.rels.findIndex(r=>r.id===SANGUE),nL=D.REL[LAMINA].nome,nS=D.REL[SANGUE].nome;
    g.comeco=async a=>{
      await g.fala('#eRels','Suas relíquias ficam aqui, <b>fora do baralho</b>. Segurar o dedo em uma delas mostra o que ela faz.',{rot:'Treino · 2 de 2'});
      g.pede({alvo:'#mao',cartas:M2.ases,txt:'Escolha os dois <b>Ases</b>. O Ás é a carta que mais vale: 11 fichas.',acao:'Toque nos dois Ases',ico:'cartas'});
      await g.ate('escolha',tem(M2.ases));
      const r1=a.pontua(M2.ases),b1=r1.passos[0];
      g.pede({alvo:'#bJogar',toque:['#bJogar'],txt:'Sem relíquia, seria ('+b1.F+' + '+fichasDe(r1).join(' + ')+') × '+b1.M+' = '+(r1.F*b1.M)+'. Toque em <b>Jogar</b> e veja a <b>'+nL+'</b> entrar na conta.',acao:'Toque em Jogar'});
      await g.ate('acao');g.limpa();
      g.durante=e=>{
        if(e.t==='bonus'&&e.x)return g.fala(CONTA,'A <b>'+nL+'</b> entra aqui: o multiplicador '+(e.M/e.x)+' vira <b>'+e.M+'</b> (vezes '+e.x+').');
        if(e.t==='total')return g.fala(CONTA,e.F+' fichas × '+e.M+' = <b>'+e.total+'</b>. A relíquia não mexeu nas cartas: mexeu no multiplicador.');};
      await g.ate('depois');g.durante=null;
      // ---- onde fica o resto
      await g.fala('#aMao','Lembra das cartas dele? Na <b>Aposta Alta</b> você aposta moedas na sua jogada contra a dele. Ganhando, o seu golpe <b>dobra</b>; perdendo, ele bate o dobro. As duas abertas são a sua pista.');
      await g.fala('#eDeck','O seu baralho. Toque aqui, quando quiser, para ver as cartas que ainda podem sair.');
      await g.fala('#eSelo','O selo do <b>seu planeta</b>. Cada planeta tem um poder próprio; no fim eu mostro todos.');
      await g.fala('#mInfo','No <b>i</b> ficam a tabela de jogadas, com as fichas e o multiplicador de cada uma, e a legenda da mesa.');
      // ---- a relíquia de usar
      await g.naFolha('#eRels [data-i="'+iS+'"]','Agora a de marca <b>azul</b>. Toque em <b>'+nS+'</b>.','Toque em <b>Usar</b>. O efeito vale só nesta rodada.','acao',{acao:'Toque na relíquia azul'},{acao:'Toque em Usar'});
      g.limpa();await g.ate('depois');
      g.pede({alvo:'#mao',cartas:M2.setes,txt:'Ela fica apagada até a próxima mesa. Agora escolha os dois <b>Setes</b>.',acao:'Toque nos dois Setes',ico:'cartas'});
      await g.ate('escolha',tem(M2.setes));
      g.pede({alvo:'#bJogar',toque:['#bJogar'],txt:'Dupla de Setes é uma jogada pequena. Toque em <b>Jogar</b> e veja as duas relíquias no multiplicador.',acao:'Toque em Jogar'});
      await g.ate('acao');g.limpa();
      g.durante=e=>{
        if(e.t==='bonus'&&e.m&&!e.x)return g.fala(CONTA,'<b>'+nS+'</b>: multiplicador '+(e.M-e.m)+' + '+e.m+' = <b>'+e.M+'</b>.');
        if(e.t==='bonus'&&e.x)return g.fala(CONTA,'<b>'+nL+'</b>: '+(e.M/e.x)+' × '+e.x+' = <b>'+e.M+'</b>.');
        if(e.t==='total')return g.fala(CONTA,e.F+' fichas × '+e.M+' = <b>'+e.total+' páginas</b> com dois Setes.');};
      await g.ate('vitoria');g.durante=null;
      await g.fala('.painel','É assim que se vencem as mesas grandes: as <b>cartas</b> dão as fichas, a <b>jogada</b> dá o multiplicador e as <b>relíquias</b> aumentam os dois.');
      g.pede({alvo:'#bCont',txt:'Fim do treino. Toque em <b>Continuar</b> para conhecer os planetas.',acao:'Toque em Continuar'});};
    U.abrirMesa({R,guia:g,titulo:'Treino · mesa 2 de 2',cfg:{L:1,pag,atk:8,adv:ADV2,deck:M2.deck,ints:INTS2},
      onFim:res=>{g.acaba();if(res==='vitoria')fim();else encerra();}});}

  function fim(){U.S.visto.tutorial=1;U.S.visto.dica=1;U.salva();
    U.telaPlanetas({titulo:'Treino concluído',sub:'Agora escolha um planeta',fim:true,
      nota:'Cada planeta tem um <b>poder próprio</b> e pede um jeito de jogar. Toque em um deles para ler. Mais adiante entram a <b>Aposta Alta</b> (mesa '+C.apostaDe+') e o <b>naipe da rodada</b> (mesa '+C.campoDe+'): o <b>i</b> da mesa explica.'});}
  mesa1();
};
})(window);
