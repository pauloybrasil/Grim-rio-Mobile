// Poker do Grimório · a mesa de jogo (tela, toques e a contagem animada do golpe)
(function(G){
'use strict';
const U=G.PKU,D=G.PKD,P=G.PK,C=D.CFG,Sm=G.PKS,q=U.q,esc=U.esc;
const ORD_NAIPE={C:0,O:1,E:2,P:3};

// o:{R,cfg,titulo,onFim(res,info),extraVitoria(premio),extraDerrota(),dica,online,guia}
// guia: roteiro da partida tutorial. A mesa avisa o que acontece (guia.passo) e pergunta o que pode ser tocado (guia.bloqueia)
U.abrirMesa=function(o){
  const R=o.R,on=o.online||null,guia=o.guia||null,ini=P.novaMesa(R,o.cfg),M=ini.M,A=M.adv;
  const peleEu=U.pele(R.pl,false),peleAdv=U.pele(on?on.adv.pl:A.pl,!on);
  if(!guia){A.rels.forEach(U.descobre);R.rels.forEach(r=>U.descobre(r.id));}
  let ocupadoAnim=false,sel=[],ocupado=true,fator=1,ordem=U.S.cfg.ordem||'n',correrArmado=0,vivo=true,med={w:390,cw:62};
  let meu=null,meuRes=false,deleRes=false,acabouOnline=false,resolvida=0,ultAcao='';const jogs={};
  const V={};
  const emb=on?U.art.planeta(on.adv.pl,200):(A.rels.length?U.art.rel(A.rels[0],200):U.art.planeta(A.pl,200));

  const tela=U.tela('mesa',
   '<div class="m-topo"><button class="bt ico" id="mSair">'+U.ico('voltar')+'</button>'+
    '<div class="m-rod"><b id="mTit"></b><div class="pips" id="mPips"></div></div>'+
    '<div class="pilula" id="mMoeCx">'+U.ico('moeda')+'<span id="mMoe">0</span></div>'+
    '<button class="bt ico" id="mInfo">'+U.ico('info')+'</button></div>'+
   '<div class="m-adv"><div class="a-cab"><div class="a-emb'+(A.chefe?' chefe':'')+'" id="aEmb"><img src="'+emb+'" alt="" onerror="this.remove()"></div>'+
    '<div class="a-nm"><b id="aNome"></b><div class="a-rels" id="aRels"></div></div><div class="a-int" id="aInt"></div></div>'+
    '<div class="barra adv" id="aBarCx"><i id="aBar"></i><b id="aPag"></b></div><div class="a-mao" id="aMao"></div><div class="a-jog" id="aJog"></div></div>'+
   '<div class="m-centro" id="mCentro"><div class="m-chips" id="mChips"></div>'+
    '<div class="placar" id="placar"><div class="pj"><span id="pjNome"></span><small id="pjNv"></small></div><div class="pfm"><b class="pf" id="pF">0</b><i>×</i><b class="pm" id="pM">0</b></div><div class="pt" id="pT"></div></div>'+
    '<div class="jogo" id="jogo"></div></div>'+
   '<div class="m-eu"><div class="e-rels"><span id="eSelo">'+U.selo(R.pl)+'</span><div class="rels" id="eRels"></div><div class="e-deck" id="eDeck"></div></div>'+
    '<div class="e-st"><div class="barra eu" id="eBarCx"><i id="eBar"></i><b id="ePag"></b></div><div class="e-esc" id="eEsc"></div><button class="ord" id="bOrd">'+U.ico('ordenar')+'</button></div>'+
    '<div class="mao" id="mao"></div>'+
    '<div class="acoes"><button class="bt sec" id="bTrocar">'+U.ico('trocar')+'<span>Trocar</span></button><button class="bt sec" id="bEscudo"></button><button class="bt pri" id="bJogar"></button></div></div>'+
   '<div id="mOver"></div>',
   {id:'mesa',fundo:U.art.mesa(on?on.adv.pl:A.pl),reserva:'ui/mesa.webp',mus:A.chefe?'chefe':'mesa'});
  const $=s=>q(s,tela),bT=$('#bTrocar'),bE=$('#bEscudo'),bJ=$('#bJogar');

  function medidas(){const app=q('#app'),w=app.clientWidth,h=app.clientHeight;let cw=Math.max(48,Math.min(76,Math.floor((w-24)/5.500)));if(h<700)cw=Math.min(cw,Math.max(46,Math.floor((h-470)/1.340)));
    med={w,cw};tela.style.setProperty('--cw',cw+'px');tela.style.setProperty('--cwj',Math.min(cw,Math.floor((w-44)/5))+'px');}
  const advMax=()=>on?on.adv.pagMax:A.pagMax;
  function sync(tudo){V.mao=M.mao.slice();V.rod=M.rod;V.rodMax=M.rodMax;V.campo=M.campo;V.int=A.int;V.travado=M.buffs.travado;V.atk=P.ataque(R,M);V.escudo=M.escudo;V.jogo=[];V.placar=null;
    if(on){if(!V.advMao)V.advMao=[];V.ab=V.advMao.map((_,k)=>k);}else{V.advMao=A.mao.slice();V.ab=P.abertas(R,M);V.advJog='';}
    if(tudo){V.pag=R.pag;V.moedas=R.moedas;if(!on)V.advPag=A.pag;}}

  // ---------- desenho ----------
  function dTopo(){$('#mTit').textContent=o.titulo;let h='';if(on)h='<span style="font:800 11px Inter;color:var(--mut)">rodada '+V.rod+'</span>';else for(let i=1;i<=V.rodMax;i++)h+='<i class="'+(i<V.rod?'f':i===V.rod?'a':'')+'"></i>';
    $('#mPips').innerHTML=h;$('#mMoe').textContent=V.moedas;if(on)$('#mMoeCx').style.visibility='hidden';}
  function dInt(){const e=$('#aInt');if(on){e.style.display='none';return;}e.className='a-int '+(V.travado?'proteger':V.int);
    e.innerHTML=V.travado?U.ico('cadeado'):V.int==='proteger'?U.ico('escudo'):U.ico(V.int==='roubar'?'bolsa':'espada')+'<span>'+V.atk+'</span>';}
  function dAdvPag(){$('#aBar').style.width=Math.max(0,Math.min(100,V.advPag/advMax()*100))+'%';$('#aPag').innerHTML=U.ico('livro')+V.advPag;}
  function dAdvMao(){$('#aMao').innerHTML=V.advMao.map((c,k)=>V.ab.includes(k)?U.carta(c,{pele:peleAdv,k}):U.costa(k)).join('');const j=$('#aJog');j.textContent=V.advJog||'';j.classList.toggle('on',!!V.advJog);}
  function dAdv(){$('#aNome').textContent=on?on.adv.nome:A.nome;
    $('#aRels').innerHTML=(on?on.adv.rels:A.rels).map(id=>U.rel(id,{cls:!on&&M.anulada?'anul':'',w:80})).join('');dInt();dAdvPag();dAdvMao();}
  function dChips(){let h='';if(V.campo){const r=P.rivalDe(V.campo);h+='<div class="chip" id="cCampo">'+U.np(V.campo)+'+'+C.campo.bom+'<em>'+U.np(r)+C.campo.ruim+'</em></div>';}
    if(M.cfg.aposta&&!on){if(!M.aposta.usada)h+='<button class="chip ap" id="cAp">'+U.ico('aposta')+'Apostar</button>';else if(M.aposta.valor>0&&M.aposta.rod===M.rod)h+='<div class="chip ap on">'+U.ico('aposta')+M.aposta.valor+'</div>';}
    $('#mChips').innerHTML=h;}
  function previa(){return!V.placar&&sel.length?P.pontua(R,M,sel):null;}
  function dPlacar(pv){const pl=V.placar;if(pv===undefined)pv=previa();const b=pv?pv.passos[0]:null;
    $('#pjNome').textContent=pl?pl.nome:b?b.nome:'';const j=pl?pl.j:b?b.jb:-1;$('#pjNv').textContent=j>=0&&R.niv[j]?'nv '+(R.niv[j]+1):'';
    $('#pF').textContent=pl?pl.F:b?b.F:0;$('#pM').textContent=pl?pl.M:b?b.M:0;
    const t=$('#pT');if(pl&&pl.total!=null){t.textContent=pl.total;t.classList.add('on');}else{t.textContent='';t.classList.remove('on');}}
  function dJogo(){$('#jogo').innerHTML=V.jogo.map(c=>U.carta(c,{pele:peleEu,bonus:R.bonus,cls:'nova'+(c.pt?'':' apaga')})).join('');}
  function dRels(){const l=P.minhas(R,M);let h=l.map(r=>{const u=r.def.u,cls=(u?(r.st.usado?'usada':'pronta'):'')+(r.temp?' temp':'');return U.rel(r.id,{i:r.i,cls,extra:r.st.g?'<span class="gz">+'+r.st.g+'</span>':''});}).join('');
    for(let i=R.rels.length;i<C.maxReliquias;i++)h+='<div class="rel vazia"></div>';$('#eRels').innerHTML=h;}
  function dEuPag(){$('#eBar').style.width=Math.max(0,Math.min(100,V.pag/R.pagMax*100))+'%';$('#ePag').innerHTML=U.ico('livro')+V.pag;}
  function dEsc(){const e=$('#eEsc');e.innerHTML=U.ico('escudo')+V.escudo;e.classList.toggle('zero',!V.escudo);}
  function dDeck(){let h=U.ico('baralho')+M.deck.length;if(R.pl==='pelagia')h=P.proximas(M,3).map(c=>U.carta(c,{pele:peleEu})).join('')+h;$('#eDeck').innerHTML=h;}
  function ordenada(){const l=V.mao.slice();if(ordem==='n')l.sort((a,b)=>b.n-a.n||ORD_NAIPE[a.s]-ORD_NAIPE[b.s]);else l.sort((a,b)=>ORD_NAIPE[a.s]-ORD_NAIPE[b.s]||b.n-a.n);return l;}
  function dMao(novas,pv){const l=ordenada(),n=l.length,ml=n>1?Math.min(5,((med.w-24)-n*med.cw)/(n-1)):0,m=$('#mao');m.style.setProperty('--ml',ml+'px');if(pv===undefined)pv=previa();
    const vf={};if(pv)pv.passos.forEach(p=>{if(p.t==='carta')vf[p.id]=p.f;});   // quanto cada carta escolhida soma em fichas
    m.innerHTML=l.map(c=>{let cls='';if(sel.includes(c.id))cls='sel'+(pv&&!pv.pts.includes(c.id)?' fora':'');if(novas&&novas.includes(c.id))cls+=' nova';return U.carta(c,{pele:peleEu,bonus:R.bonus,cls,vf:sel.includes(c.id)?vf[c.id]:null});}).join('');}
  function dBotoes(){const n=sel.length,pode=!ocupado&&!M.fim,desc=pode&&n>=1&&M.descUsos<P.descMax(R,M),por=P.regra(M,'fraco')?2:C.escudoCarta;
    bT.disabled=!desc;bE.disabled=!desc;bE.innerHTML=U.ico('escudo')+'<span>Escudo'+(n?' +'+por*n:'')+'</span>';
    if(n||on){bJ.className='bt pri';bJ.innerHTML=U.ico('jogar')+'<span>Jogar</span>';bJ.disabled=!pode||!n;}
    else{bJ.className='bt sec';bJ.innerHTML=U.ico('correr')+'<span>Correr</span>';bJ.disabled=!pode;}}
  function desenha(novas){dTopo();dAdv();dChips();const pv=previa();dPlacar(pv);dJogo();dRels();dEuPag();dEsc();dDeck();dMao(novas,pv);dBotoes();}
  function escolha(){const pv=previa();dPlacar(pv);dMao(null,pv);dBotoes();if(guia)guia.passo('escolha',{sel:sel.slice(),pv});}

  // ---------- efeitos ----------
  const dorme=ms=>new Promise(r=>setTimeout(r,Math.max(16,ms*fator)));
  function pop(alvo,txt,cls,dx,dy){if(!alvo||!vivo)return;const r=alvo.getBoundingClientRect(),b=tela.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+cls;e.textContent=txt;
    e.style.left=(r.left-b.left+r.width/2+(dx||0))+'px';e.style.top=(r.top-b.top+(dy||0))+'px';tela.appendChild(e);setTimeout(()=>e.remove(),1100);}
  function pulsa(el,cls){if(!el)return;cls=cls||'pulsa';el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
  function faixa(txt){if(!vivo)return;const e=document.createElement('div');e.className='faixa';e.textContent=txt;tela.appendChild(e);setTimeout(()=>e.remove(),1500);}
  // contador do total: sobe na tela quadro a quadro, mas termina no tempo certo mesmo com a aba em segundo plano
  function conta(el,de,para,ms){const dur=Math.max(60,ms*fator),t0=performance.now();let fim=false;
    return new Promise(res=>{const acaba=()=>{if(fim)return;fim=true;el.textContent=para;res();};
      const passo=()=>{if(fim)return;const k=Math.min(1,(performance.now()-t0)/dur);el.textContent=Math.round(de+(para-de)*k);if(k<1&&vivo)requestAnimationFrame(passo);else acaba();};
      passo();setTimeout(acaba,dur+80);});}
  const fonte=de=>!de?$('#placar'):de.tipo==='rel'?$('#eRels [data-i="'+de.i+'"]')||$('#placar'):de.tipo==='planeta'?$('#eSelo .selo'):$('#placar');

  // toca a lista de acontecimentos que o motor devolveu
  async function anima(ev,snap,leve){ocupado=true;fator=U.S.cfg.rapido?.500:1;dBotoes();let tom=0,revelou=false;
    const revela=()=>{if(revelou||!snap||on)return;revelou=true;const antes=V.ab.slice();V.advMao=snap.mao;V.ab=[0,1,2,3,4];V.advJog=D.JOGADAS[snap.jog.j].nome;
      $('#aMao').innerHTML=V.advMao.map((c,k)=>U.carta(c,{pele:peleAdv,k,cls:antes.includes(k)?'':'vira'})).join('');const j=$('#aJog');j.textContent=V.advJog;j.classList.add('on');Sm.sfx('vira',.600);};
    for(const e of ev){if(!vivo||!document.body.contains(tela))return;
     switch(e.t){
      case'jogada':{const orig={};V.mao.forEach(c=>orig[c.id]=c);V.mao=V.mao.filter(c=>!e.ids.includes(c.id));V.jogo=e.cartas.map(c=>({id:c.id,n:c.n,s:c.s,w:orig[c.id]&&orig[c.id].w,pt:e.pts.includes(c.id)}));
        dMao();dJogo();Sm.sfx('vira');await dorme(420);break;}
      case'base':V.placar={nome:e.nome,j:e.jb,F:e.F,M:e.M,total:null};dPlacar(null);pulsa($('#placar'));await dorme(460);break;
      case'carta':{const el=$('#jogo [data-id="'+e.id+'"]');pulsa(el,'bate');pop(el,'+'+e.f,'f');V.placar.F=e.F;$('#pF').textContent=e.F;Sm.sfx('ficha',.850,1+tom*.090);tom++;await dorme(310);break;}
      case'bonus':{const el=fonte(e.de);pulsa(el);if(e.xf)pop(el,'×'+e.xf+' fichas','f');else if(e.x)pop(el,'×'+e.x,'m');else{if(e.f)pop(el,(e.f>0?'+':'')+e.f,'f',e.m?-22:0);if(e.m)pop(el,(e.m>0?'+':'')+e.m+' mult','m',e.f?24:0);}
        V.placar.F=e.F;V.placar.M=e.M;$('#pF').textContent=e.F;$('#pM').textContent=e.M;Sm.sfx('bonus',.550,1+tom*.060);tom++;await dorme(450);break;}
      case'total':{V.placar.total=e.total;const t=$('#pT');t.classList.add('on');Sm.sfx('total',.900);await conta(t,0,e.total,520);await dorme(360);revela();await dorme(snap&&!on?380:60);break;}
      case'correu':faixa('Você correu');revela();await dorme(700);break;
      case'aposta':revela();faixa(e.res==='ganhou'?'Aposta ganha · golpe em dobro':e.res==='perdeu'?'Aposta perdida · ele bate o dobro':'Aposta empatada');Sm.sfx(e.res==='ganhou'?'total':'apanha',.800);await dorme(1100);break;
      case'golpe':{V.advPag=e.adv;dAdvPag();pulsa($('#aBarCx'),'treme');pop($('#aBarCx'),'−'+e.v,'d');if(e.protegido)pop($('#aInt'),'metade','e',0,-4);if(e.bloqueado)pop($('#aRels'),'bloqueou '+e.bloqueado,'e',0,-2);
        Sm.sfx('golpe',.900);Sm.sfx('rasga',.600);await dorme(780);break;}
      case'direto':V.advPag=e.adv;if(!on){dAdvPag();pulsa($('#aBarCx'),'treme');}pop(on?$('#placar'):$('#aBarCx'),(on?'+':'−')+e.v,'d');if(e.de)pop(on?$('#placar'):$('#aBarCx'),e.de,'r',0,52);Sm.sfx('rasga',.500,1.150);await dorme(520);break;
      case'adv':{const ic=$('#aInt');if(e.travado){pulsa(ic);pop(ic,'preso','e');await dorme(520);break;}
        if(e.int==='proteger'){await dorme(120);break;}
        pulsa(ic);await dorme(260);
        if(e.errou)pop($('#eBarCx'),'errou','c');else if(e.imune)pop($('#eBarCx'),'sem dano','c');else if(e.refletiu)pop($('#eBarCx'),'voltou para ele','c');
        else{if(e.bloqueado){V.escudo=e.escudo;dEsc();pulsa($('#eEsc'));pop($('#eEsc'),'−'+e.bloqueado,'e');Sm.sfx('bloqueia',.800);}if(e.perda>0){pulsa($('#eBarCx'),'treme');Sm.sfx('apanha',.900);}else if(!e.bloqueado)pop($('#eBarCx'),'0','c');}
        await dorme(420);break;}
      case'perde':V.pag=e.pag;dEuPag();pop($('#eBarCx'),'−'+e.v,'d');if(e.de!=='ataque')Sm.sfx('rasga',.450,.900);await dorme(e.de==='ataque'?420:340);break;
      case'cura':V.pag=e.pag;dEuPag();pop($('#eBarCx'),'+'+e.v,'c');await dorme(320);break;
      case'moeda':V.moedas=e.moedas;$('#mMoe').textContent=V.moedas;pop($('#mMoeCx'),(e.v>0?'+':'')+e.v,'o',0,34);Sm.sfx('moeda',.500,1.700);await dorme(300);break;
      case'roubo':V.moedas=e.moedas;$('#mMoe').textContent=V.moedas;pop($('#mMoeCx'),'−'+e.v,'d',0,34);Sm.sfx('moeda',.400,1.200);await dorme(340);break;
      case'advcura':V.advPag=e.adv;dAdvPag();pop($('#aBarCx'),'+'+e.v,'c');await dorme(340);break;
      case'escudo':V.escudo=e.total;dEsc();if(e.v){pulsa($('#eEsc'));pop($('#eEsc'),'+'+e.v,'e');Sm.sfx('bloqueia',.500,1.200);}await dorme(260);break;
      case'cresce':{const el=$('#eRels [data-i="'+e.i+'"]');pulsa(el);pop(el,'+'+e.v,'m');await dorme(280);break;}
      case'uso':{pulsa($('#eRels [data-i="'+e.i+'"]'));await dorme(200);break;}
      case'modulo':pop($('#eDeck'),'+'+e.v+' fichas','f');await dorme(240);break;
      case'info':faixa(e.txt);await dorme(900);break;
      case'online':meu={rod:M.rod,pontos:e.pontos};break;
      case'rodada':if(leve)break;await dorme(420);sync(false);desenha(e.novas);Sm.sfx('carta',.800);await dorme(420);break;
      case'fim':await dorme(350);return;
     }
     // tutorial: o guia pode parar a conta neste passo para explicar
     if(guia&&guia.durante){const p=guia.durante(e);if(p)await p;if(!vivo)return;}}}
  function depois(){if(!vivo)return;sync(true);desenha();ocupado=false;dBotoes();if(M.fim&&!on)fim();else if(guia)guia.passo('depois',{acao:ultAcao});}

  // ---------- ações do jogador ----------
  async function executa(ids,op){const snap={mao:A.mao.slice(),jog:Object.assign({},A.jog)},pv=ids.length?P.pontua(R,M,ids):null,ev=P.jogar(R,M,ids,op);if(!ev){U.toast('Não dá para jogar essas cartas.');return;}
    sel=[];if(pv&&!guia){const j=U.S.col.jog;j[pv.j]=Math.max(j[pv.j]||0,pv.total);}
    ultAcao=op&&op.correu?'correr':'jogar';if(guia)guia.passo('acao',{acao:ultAcao,pv,ev});
    ocupadoAnim=true;await anima(ev,snap);ocupadoAnim=false;if(!vivo)return;
    if(on){ocupado=true;dBotoes();const ult=ev.find(e=>e.t==='jogada');if(!meu)meu={rod:M.rod,pontos:0};on.enviar('jog',{rod:M.rod,pontos:meu.pontos,nome:pv?pv.nome:'',cartas:ult?ult.cartas:[]});if(jogs[M.rod])resolve();else espera(true);return;}
    depois();}
  function aJogar(){if(ocupado||M.fim)return;if(!sel.length){if(on)return;const t=Date.now();if(t-correrArmado>2600){correrArmado=t;U.toast('Correr: você guarda a mão e leva só meio golpe. Toque de novo.',2600);return;}correrArmado=0;executa([],{correu:true});return;}
    executa(sel.slice());}
  async function acao(ev,novas,som,tipo){ultAcao=tipo||'';if(guia)guia.passo('acao',{acao:ultAcao,ev});ocupado=true;V.mao=M.mao.slice();V.escudo=M.escudo;sel=sel.filter(id=>M.mao.some(c=>c.id===id&&!c.presa));dMao(novas);dEsc();dRels();dBotoes();Sm.sfx(som||'carta');await anima(ev,null,true);depois();}
  function aTrocar(){if(ocupado||!sel.length)return;const ev=P.trocar(R,M,sel.slice());if(!ev){U.toast('Carta presa não pode ser trocada.');return;}const t=ev.find(e=>e.t==='troca');acao(ev,t?t.novas:[],null,'trocar');}
  function aEscudo(){if(ocupado||!sel.length)return;const ev=P.escudar(R,M,sel.slice());if(!ev){U.toast('Carta presa não pode virar escudo.');return;}acao(ev,[],'bloqueia','escudo');}
  function usaRel(i){if(ocupado)return;const ev=P.usar(R,M,i,sel.slice());if(!ev)return;const novas=[];ev.forEach(e=>{if(e.t==='troca')novas.push(...e.novas);});acao(ev,novas,'reliquia','usar');}
  function tocaRel(i){const r=P.minhas(R,M).find(x=>x.i===i);if(!r)return;let bot=[],nota='';
    if(r.def.u&&!M.fim){const m=r.st.usado?'Já usada nesta mesa.':ocupado?'Espere a sua vez.':P.podeUsar(R,M,i,sel);nota=m;bot=[{txt:'Usar',cls:'pri',off:!!m,fn:()=>usaRel(i)}];}
    U.infoRel(r.id,{botoes:bot,nota,fixa:!!guia});if(guia)guia.passo('folha',{rel:r.id});}
  function tocaSelo(){const bot=[];let nota='';
    if(R.pl==='infernia'){const n=M.buffs.pacto||0,pode=!ocupado&&!M.fim&&n<3&&R.pag>5;nota='Pactos nesta rodada: '+n+' de 3.';bot.push({txt:'Fazer pacto',cls:'pri',off:!pode,fn:()=>{const ev=P.pacto(R,M);if(ev)acao(ev,[],'reliquia','pacto');}});}
    U.infoPlaneta(R.pl,{botoes:bot,nota});}
  function abreAposta(){if(ocupado||M.fim)return;const max=Math.min(5,R.moedas);if(max<1){U.toast('Você não tem moedas para apostar.');return;}let v=Math.min(2,max);
    const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Aposta Alta</h3><p style="font-family:var(--txf);font-size:14.500px;line-height:1.450;margin:8px 0 0">Vale para esta rodada. Jogada mais forte que a dele: o seu golpe dobra e a aposta volta em dobro. Mais fraca: você perde as moedas e ele bate o dobro.</p>'+
      '<div class="passo"><button class="bt ico" data-a="-">'+U.ico('menos')+'</button><b id="apV">'+v+'</b><button class="bt ico" data-a="+">'+U.ico('mais')+'</button></div><div class="fbts"><button class="bt" data-a="n">Voltar</button><button class="bt pri" data-a="s">'+U.ico('aposta')+'Apostar</button></div>');
    cx.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='-'||a==='+'){v=Math.max(1,Math.min(max,v+(a==='+'?1:-1)));q('#apV',cx).textContent=v;Sm.sfx('toque',.500);return;}
      U.fechaFolha();if(a==='s'){const ev=P.apostar(R,M,v);if(ev){V.moedas=R.moedas;dTopo();dChips();Sm.sfx('moeda',.700);}}};}
  // as cartas do adversário: o que são e para que servem (texto só ao tocar)
  function infoCartasDele(){const ap=M.cfg.aposta?'':' A Aposta Alta entra a partir da mesa '+C.apostaDe+'.';
    U.folha('<h3 style="font-size:17px;color:var(--gold2)">As cartas dele</h3><div class="leg" style="margin-top:8px">'+
      '<div>'+U.ico('cartas')+'<span>A cada rodada ele recebe 7 cartas do baralho dele e fica com as 5 melhores. Duas ficam abertas; as outras viram depois da sua jogada.</span></div>'+
      '<div>'+U.ico('espada')+'<span>Elas não tiram páginas suas. O golpe dele é sempre o número ao lado da espada.</span></div>'+
      '<div>'+U.ico('aposta')+'<span>Servem para comparar jogadas: na Aposta Alta, jogada mais forte que a dele dobra o seu golpe; mais fraca, ele bate o dobro.'+ap+' Algumas relíquias também olham para elas.</span></div></div>');}
  function infoAdv(){if(on){U.infoPlaneta(on.adv.pl);return;}const p=D.PL[A.pl],regras=A.rels.map(id=>'<div class="regra">'+U.rel(id,{w:80,cls:M.anulada?'anul':''})+'<span>'+esc(D.regraTxt(id))+'</span></div>').join('');
    U.folha('<div class="painel" style="border:0;background:none;box-shadow:none;padding:0;max-width:none"><h3>'+esc(A.nome)+'</h3><p>'+U.np(p.naipe)+' '+esc(p.nome)+' · Grimório de '+A.pagMax+' páginas · golpe '+A.atk+'</p>'+(regras||'<p style="color:var(--mut)">Sem relíquia nesta mesa.</p>')+'</div>');}
  // o baralho aberto: o que ainda pode ser comprado (as apagadas já saíram)
  function verBaralho(){const cont={};M.deck.forEach(c=>{const k=c.s+c.n;cont[k]=(cont[k]||0)+1;});const ordem=[14,13,12,11,10,9,8,7,6,5,4,3,2];
    let h='<h3 style="font-size:17px;color:var(--gold2)">Seu baralho</h3><p style="font-family:var(--txf);font-size:14px;margin:6px 0 10px;color:var(--txt)">Restam '+M.deck.length+' de '+(52*(R.bar||1))+' cartas para comprar. As apagadas já saíram.</p><div class="bv">';
    for(const s of ['C','O','E','P'])h+='<div class="bvl c'+s+'">'+U.np(s)+ordem.map(n=>{const k=cont[s+n]||0;return'<i class="'+(k?'':'z')+'">'+U.rotulo(n)+(k>1?'<sup>'+k+'</sup>':'')+'</i>';}).join('')+'</div>';
    h+='</div><p class="adv" style="font-size:12.500px;color:var(--mut);margin-top:10px">Na sua mão: '+M.mao.length+' · No cemitério: '+M.descarte.length+'. As cartas do cemitério voltam para o baralho quando ele acaba.</p>';U.folha(h);}
  function cartaPorId(id){return V.mao.find(c=>c.id===id)||V.jogo.find(c=>c.id===id)||null;}

  // ---------- começo e fim ----------
  function over(html,aoTocar){const e=$('#mOver');e.innerHTML=html;e.classList.add('on');e.onclick=aoTocar?ev=>aoTocar(ev):null;return e;}
  function fechaOver(){const e=$('#mOver');e.classList.remove('on');e.innerHTML='';e.onclick=null;}
  function intro(){const p=D.PL[on?on.adv.pl:A.pl],regras=on?'':A.rels.map(id=>'<div class="regra">'+U.rel(id,{w:80})+'<span>'+esc(D.regraTxt(id))+'</span></div>').join('');
    over('<div class="painel"><div class="emb"><img src="'+emb+'" alt="" onerror="this.remove()"></div><h3>'+esc(on?on.adv.nome:A.nome)+'</h3>'+
      '<p>'+U.np(p.naipe)+' '+esc(p.nome)+(on?'':' · '+A.pagMax+' páginas · golpe '+A.atk)+'</p>'+regras+'<div class="dica">Toque para começar</div></div>',async()=>{fechaOver();Sm.sfx('livro',.700);
      for(const e of ini.ev)if(e.t==='info'){faixa(e.txt);await U.dorme(1000);}
      if(guia){ocupado=false;dBotoes();guia.comeco({tela,M,R,sel:()=>sel.slice(),pontua:ids=>P.pontua(R,M,ids)});return;}
      if(o.dica&&!U.S.visto.dica)await dicas();ocupado=false;dBotoes();});}
  function dicas(){return new Promise(fim=>{const PS=[['cartas','Toque nas cartas para montar uma jogada. Duplas, trincas e fileiras valem mais. O baralho vai do 2 ao Ás.'],['jogar','Jogar: fichas × multiplicador viram páginas arrancadas do Grimório dele.'],['trocar','Uma vez por rodada, você pode Trocar cartas ou virar Escudo contra o golpe dele.'],['amuleto','Relíquias são cartas de poder que ficam fora do baralho. As de marca azul você toca para usar; as douradas valem sempre.'],['info','Zere as páginas dele em até '+C.rodadas+' rodadas. Segure o dedo em qualquer coisa para ler.']];let k=0;
    const mostra=()=>{const cx=U.folha('<div class="leg" style="margin:0"><div>'+U.ico(PS[k][0])+'<span style="font-size:16px">'+PS[k][1]+'</span></div></div><div class="fbts"><button class="bt pri" data-a="s">'+(k<PS.length-1?'Seguir':'Jogar')+'</button></div>',{fixa:true});
      cx.onclick=e=>{if(!e.target.closest('[data-a]'))return;k++;if(k<PS.length)mostra();else{U.fechaFolha();U.S.visto.dica=1;U.salva();fim();}};};mostra();});}
  function verMesa(volta){fechaOver();const b=document.createElement('button');b.className='bt pri verMesa';b.innerHTML='Continuar';tela.appendChild(b);b.onclick=()=>{b.remove();volta();};}
  function fim(){ocupado=true;dBotoes();U.fechaFolha();
    if(M.fim==='vitoria'){const pr=P.premio(R,M);if(pr.saque)U.descobre(pr.saque);const extra=o.extraVitoria?o.extraVitoria(pr)||[]:[];Sm.musica('vitoria');Sm.sfx('livro');
      const mostra=()=>{over('<div class="painel"><h3 class="v">Vitória</h3><div class="linhas">'+
        '<div class="ln" id="lnMoe"><span>Moedas</span><b>'+U.ico('moeda')+'+'+pr.moedas+'</b></div>'+
        '<div class="ln det" id="lnDet"><span>mesa +'+pr.base+(pr.sobra?' · rodadas que sobraram +'+pr.sobra:'')+(pr.chefe?' · chefe +'+pr.chefe:'')+pr.extras.map(x=>' · '+esc(x)).join('')+'</span></div>'+
        (pr.cura?'<div class="ln" id="lnCura"><span>Páginas recuperadas</span><b>'+U.ico('livro')+'+'+pr.cura+'</b></div>':'')+
        (pr.saque?'<div class="ln"><span>Saque: '+esc(D.REL[pr.saque].nome)+'</span>'+U.rel(pr.saque,{w:80})+'</div>':'')+
        (pr.perdeu?'<div class="ln"><span>'+esc(D.REL[pr.perdeu].nome)+' foi embora (sem moeda para o contrato)</span></div>':'')+
        extra.map(x=>'<div class="ln"><span>'+x+'</span></div>').join('')+
        '</div><div class="bts">'+(guia?'':'<button class="bt" data-a="v">'+U.ico('olho')+'Mesa</button>')+'<button class="bt pri" data-a="c" id="bCont">Continuar</button></div></div>',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='v')verMesa(mostra);else sai('vitoria',pr);});};mostra();if(guia)guia.passo('vitoria',{pr});}
    else{const motivo=R.pag<=0?'O seu Grimório chegou à última página.':'As '+M.rodMax+' rodadas acabaram e o Grimório dele ainda tem páginas.';Sm.musica('derrota');
      const extra=o.extraDerrota?o.extraDerrota()||[]:[];
      const mostra=()=>{over('<div class="painel"><h3 class="d">Derrota</h3><p>'+motivo+'</p>'+(extra.length?'<div class="linhas">'+extra.map(x=>'<div class="ln"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'</div>':'')+'<div class="bts"><button class="bt" data-a="v">'+U.ico('olho')+'Mesa</button><button class="bt pri" data-a="c">Continuar</button></div></div>',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='v')verMesa(mostra);else sai('derrota',{mesa:R.mesa});});};mostra();}}
  function sai(res,info){vivo=false;G.removeEventListener('resize',aoMedir);if(on){on.aoMsg=null;on.aoSair=null;}o.onFim(res,info);}

  // ---------- online: os dois jogam ao mesmo tempo e trocam os golpes ----------
  function espera(liga){let e=$('.espera');if(liga){if(!e){e=document.createElement('div');e.className='espera';e.textContent='Esperando o amigo…';tela.appendChild(e);}}else if(e)e.remove();}
  async function resolve(){if(resolvida===M.rod)return;resolvida=M.rod;const dele=jogs[M.rod];espera(false);V.advMao=dele.cartas||[];V.ab=V.advMao.map((_,k)=>k);V.advJog=(dele.nome||'Sem jogada')+' · '+dele.pontos;dAdvMao();Sm.sfx('vira',.600);await U.dorme(700);
    const ev=P.recebeOnline(R,M,dele.pontos);await anima(ev,null,true);if(!vivo)return;on.enviar('res',{rod:M.rod,pag:R.pag});meuRes=true;fecha();}
  function fecha(){if(!(meuRes&&deleRes)||acabouOnline)return;meuRes=deleRes=false;V.pag=R.pag;dEuPag();
    const eu=R.pag,ele=V.advPag;let res='';
    const dele=jogs[M.rod]||{pontos:0},mp=meu?meu.pontos:0;if(eu<=0||ele<=0)res=eu>0?'vitoria':ele>0?'derrota':(mp>dele.pontos?'vitoria':mp<dele.pontos?'derrota':'empate');
    else if(M.rod>=12)res=eu>ele?'vitoria':eu<ele?'derrota':'empate';
    if(res){fimOnline(res);return;}
    meu=null;V.advMao=[];V.advJog='';const ev=P.proximaRodadaOnline(R,M);sync(true);desenha((ev.find(e=>e.t==='rodada')||{}).novas);Sm.sfx('carta',.800);ocupado=false;dBotoes();}
  function fimOnline(res,motivo){if(acabouOnline)return;acabouOnline=true;ocupado=true;dBotoes();espera(false);U.fechaFolha();Sm.musica(res==='derrota'?'derrota':'vitoria');
    over('<div class="painel"><h3 class="'+(res==='derrota'?'d':'v')+'">'+(res==='vitoria'?'Vitória':res==='derrota'?'Derrota':'Empate')+'</h3>'+(motivo?'<p>'+esc(motivo)+'</p>':'')+
      '<div class="linhas"><div class="ln"><span>Suas páginas</span><b>'+U.ico('livro')+Math.max(0,R.pag)+'</b></div><div class="ln"><span>Páginas dele</span><b>'+U.ico('livro')+Math.max(0,V.advPag)+'</b></div></div>'+
      '<div class="bts"><button class="bt pri" data-a="c">Continuar</button></div></div>',e=>{if(e.target.closest('[data-a]'))sai(res,{});});}
  if(on){V.advPag=on.adv.pagMax;V.advMao=[];
    on.aoMsg=(ev,d)=>{if(!vivo||acabouOnline)return;
      if(ev==='jog'){jogs[d.rod]=d;if(d.rod===M.rod){if(meu&&meu.rod===d.rod&&!ocupadoAnim)resolve();else if(!meu)U.toast('O amigo já jogou.');}}
      else if(ev==='res'){const antes=V.advPag;V.advPag=d.pag;dAdvPag();if(antes>d.pag){pulsa($('#aBarCx'),'treme');pop($('#aBarCx'),'−'+(antes-d.pag),'d');Sm.sfx('golpe',.800);}deleRes=true;fecha();}};
    on.aoSair=()=>{if(vivo&&!acabouOnline)fimOnline('vitoria','O amigo saiu da sala.');};}

  // ---------- toques ----------
  U.segura(tela,'.carta[data-id]',el=>{if(guia)return;const id=el.dataset.id,c=cartaPorId(id);if(c){U.infoCarta(c,peleEu,R.bonus);return;}const k=V.advMao.findIndex(x=>x.id===id);if(k>=0&&V.ab.includes(k))U.infoCarta(V.advMao[k],peleAdv);});
  tela.addEventListener('click',e=>{const t=e.target;if(guia&&guia.bloqueia(t))return;
    const c=t.closest('#mao .carta');if(c){if(ocupado||M.fim)return;const id=c.dataset.id,obj=V.mao.find(x=>x.id===id);if(!obj)return;
      if(sel.includes(id))sel=sel.filter(x=>x!==id);else{if(obj.presa){U.toast('Carta presa nesta rodada.');return;}if(sel.length>=C.jogada){U.toast('No máximo '+C.jogada+' cartas.');return;}sel.push(id);}
      Sm.sfx('escolhe',.550,1+sel.length*.050);escolha();return;}
    if(t.closest('#bJogar')){aJogar();return;}if(t.closest('#bTrocar')){aTrocar();return;}if(t.closest('#bEscudo')){aEscudo();return;}
    if(t.closest('#bOrd')){ordem=ordem==='n'?'s':'n';U.S.cfg.ordem=ordem;U.salva();dMao();Sm.sfx('toque',.500);return;}
    const r=t.closest('#eRels .rel[data-rel]');if(r){tocaRel(+r.dataset.i);return;}
    const ar=t.closest('#aRels .rel[data-rel]');if(ar){if(on)U.infoRel(ar.dataset.rel);else U.infoRegra(ar.dataset.rel,M.anulada);return;}
    if(t.closest('#eSelo')){tocaSelo();return;}if(t.closest('#aEmb')||t.closest('#aInt')||t.closest('#aNome')){infoAdv();return;}
    if(t.closest('#cAp')){abreAposta();return;}
    if(t.closest('#cCampo')){U.toast(D.NAIPES[V.campo].nome+' em alta: +'+C.campo.bom+' fichas por carta. '+D.NAIPES[P.rivalDe(V.campo)].nome+': '+C.campo.ruim+'.',3200);return;}
    if(t.closest('#mInfo')){U.ajuda(R,{aposta:M.cfg.aposta&&!on,campo:M.cfg.campo});return;}
    if(t.closest('#mSair')){U.confirma(on?'Sair da partida? O amigo vence.':'Sair desta mesa? Ela recomeça do início quando você voltar.','Sair',()=>{if(on&&!acabouOnline)S_derrotaOnline();sai('saiu',{});});return;}
    if(t.closest('#eDeck')){verBaralho();return;}
    if(!on&&(t.closest('#aMao')||t.closest('#aJog'))){infoCartasDele();return;}
    if(t.closest('#eEsc')){U.toast('Escudo: segura o golpe dele nesta rodada.');return;}
    if(ocupado&&t.closest('#mCentro,.m-adv'))fator=.150;});
  // arrastar uma carta da mão para cima joga a jogada (a carta arrastada entra na escolha)
  let arr=null;const mao=$('#mao');
  mao.addEventListener('pointerdown',e=>{const c=e.target.closest('.carta');arr=c?{id:c.dataset.id,x:e.clientX,y:e.clientY}:null;},{passive:true});
  tela.addEventListener('pointerup',e=>{const a=arr;arr=null;if(!a||ocupado||M.fim||guia)return;if(a.y-e.clientY<56||Math.abs(e.clientX-a.x)>90)return;
    const obj=V.mao.find(x=>x.id===a.id);if(!obj||obj.presa)return;U._ignora=true;setTimeout(()=>{U._ignora=false;},350);
    if(!sel.includes(a.id)){if(sel.length>=C.jogada)return;sel.push(a.id);}aJogar();},{passive:true});
  tela.addEventListener('pointercancel',()=>{arr=null;},{passive:true});
  function S_derrotaOnline(){U.S.on.der++;U.salva();}
  const aoMedir=()=>{if(!vivo)return;medidas();dMao();};
  G.addEventListener('resize',aoMedir);

  medidas();sync(true);desenha();intro();
  U._mesa={M,R};
  return{M,R,fecha:()=>{vivo=false;}};
};
})(window);
