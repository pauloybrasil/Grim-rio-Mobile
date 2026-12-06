// Poker do Grimório · telas (início, história, mercado, mesa livre, online, coleção, ranking, ajustes)
(function(G){
'use strict';
const U=G.PKU,D=G.PKD,P=G.PK,H=G.PKH,C=D.CFG,Sm=G.PKS,N=G.PKN,q=U.q,esc=U.esc;
const topo=(tit,sub,dir)=>'<div class="topo"><button class="bt ico" data-ir="volta">'+U.ico('voltar')+'</button><h2>'+esc(tit)+(sub?'<small>'+esc(sub)+'</small>':'')+'</h2>'+(dir||'<span class="vz"></span>')+'</div>';
const moedas=n=>'<span class="pilula">'+U.ico('moeda')+n+'</span>';
const toque=()=>Sm.sfx('toque',.500);

// ================= INÍCIO =================
const CAPAS=['u:06','c:ZMER-20','u:01','c:CPIR-10','u:03','c:CINF-10','u:08','c:CMER-6','u:02','c:CHUM-16','u:05','c:CPIR-6','u:09','c:CMER-10','u:04','u:07','u:10'];
let capa='';
function tInicio(){if(!capa){capa=CAPAS[U.S.abre%CAPAS.length];U.S.abre++;U.salva();}
  const p=N.perfil&&N.perfil();
  const t=U.tela('inicio','<div class="logo"><small>Grimório</small><h1>Poker do<br>Grimório</h1><em>A Mesa dos Quatro</em><div class="nps">'+['C','O','E','P'].map(U.np).join('')+'</div></div>'+
   '<div style="width:100%"><div class="menu">'+
   '<button class="mi g" data-ir="historia">'+U.ico('mapa')+'<span>História</span></button>'+
   '<button class="mi" data-ir="livre">'+U.ico('infinito')+'<span>Mesa Livre</span></button>'+
   '<button class="mi" data-ir="online">'+U.ico('pessoas')+'<span>Online</span></button>'+
   '<button class="mi" data-ir="colecao">'+U.ico('cartas')+'<span>Coleção</span></button>'+
   '<button class="mi" data-ir="ranking">'+U.ico('trofeu')+'<span>Ranking</span></button>'+
   '<button class="mi" data-ir="ajustes">'+U.ico('ajustes')+'<span>Ajustes</span></button>'+
   '<button class="mi" data-ir="planetas">'+U.ico('planeta')+'<span>Planetas</span></button>'+
   '<button class="mi t2'+(U.S.visto.tutorial?'':' novo')+'" data-ir="tutorial">'+U.ico('aula')+'<span>Tutorial<small>partida guiada · 3 min</small></span></button>'+
   '<button class="mi" data-ir="regras">'+U.ico('info')+'<span>Jogadas</span></button>'+
   '</div><div class="rodape"><span>'+D.VERSAO+'</span><span class="conta" data-ir="ranking">'+(p?(p.foto?'<img src="'+esc(p.foto)+'" alt="" referrerpolicy="no-referrer">':'')+esc(p.nome.split(' ')[0]):'')+'</span></div></div>',
   {cls:'inicio',fundo:U.art.ref(capa,900),reserva:'ui/mesa.webp',mus:'menu'});
  const vai={historia:tHistoria,livre:tLivre,online:tOnline,colecao:tColecao,ranking:tRanking,ajustes:tAjustes,regras:()=>U.ajuda(null,{aposta:1,campo:1}),planetas:()=>tPlanetas(),tutorial:()=>U.tutorial(tInicio)};
  t.onclick=e=>{const b=e.target.closest('[data-ir]');if(!b)return;toque();const a=b.dataset.ir;
    // primeira vez: oferece a partida tutorial antes de sentar à mesa
    if((a==='historia'||a==='livre')&&!U.S.visto.tutorial&&!U.mesasFeitas()&&!U.S.livre.melhor){U.S.visto.tutorial=1;U.salva();
      const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Primeira vez na mesa?</h3><p style="font-family:var(--txf);font-size:15px;line-height:1.45;margin:8px 0 0">A partida tutorial mostra onde fica cada coisa, como se perde página, como se ganha moeda e como uma relíquia muda o jogo.</p><div class="fbts"><button class="bt" data-a="n">Agora não</button><button class="bt pri" data-a="s">'+U.ico('aula')+'Jogar o tutorial</button></div>',{fixa:true});
      cx.onclick=ev=>{const k=ev.target.closest('[data-a]');if(!k)return;U.fechaFolha();(k.dataset.a==='s'?vai.tutorial:vai[a])();};return;}
    vai[a]();};}

// ================= PLANETAS: a diferença entre eles =================
// lista agrupada por estilo (Golpe, Defesa, Visão, Tesouro, Risco) · o:{ids, trava(id), dir(id,ok)}
function listaPlanetas(o){o=o||{};let h='';
  D.ORDEM_ESTILOS.forEach(e=>{const E=D.ESTILOS[e],l=D.PLANETAS.filter(p=>p.est===e&&(!o.ids||o.ids.includes(p.id)));if(!l.length)return;
    h+='<h4 class="eh" style="--ec:'+E.cor+'">'+U.ico(E.ico)+'<b>'+esc(E.nome)+'</b><small>'+esc(E.txt)+'</small></h4>'+
      l.map(p=>{const ok=!o.trava||o.trava(p.id);return '<button class="plin'+(ok?'':' tr')+'" data-pl="'+p.id+'" style="--ec:'+E.cor+'"><span class="th"><img loading="lazy" src="'+U.art.planeta(p.id,120)+'" alt="" onerror="this.remove()"></span>'+
        '<span class="tx"><b>'+U.np(p.naipe)+'<u>'+esc(p.nome)+'</u><i>'+esc(p.poder)+'</i></b><small>'+esc(p.curto)+'</small></span>'+(o.dir?o.dir(p.id,ok):'')+'</button>';}).join('');});
  return '<div class="plist">'+h+'</div>';}
// tela para comparar os planetas · o:{titulo, sub, fim, nota}
function tPlanetas(o){o=o||{};
  const t=U.tela('planetas',topo(o.titulo||'Planetas',o.sub||'Cada um joga de um jeito')+'<div class="rol comp">'+(o.nota?'<p class="pnota">'+o.nota+'</p>':'')+
    listaPlanetas({trava:U.liberado,dir:(id,ok)=>ok?'':'<span class="pr">'+U.ico('cadeado')+'</span>'})+'</div>'+
    (o.fim?'<div class="pe"><button class="bt" data-ir="livre">'+U.ico('infinito')+'Mesa Livre</button><button class="bt pri" data-ir="historia">'+U.ico('mapa')+'História</button></div>':''),
    {fundo:U.art.ref('u:04',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{const b=e.target.closest('[data-ir],[data-pl]');if(!b)return;toque();
    if(b.dataset.pl){const pl=b.dataset.pl;U.infoPlaneta(pl,{nota:U.liberado(pl)?'':U.comoLibera(pl)});return;}
    ({volta:tInicio,livre:tLivre,historia:tHistoria})[b.dataset.ir]();};}
U.telaPlanetas=tPlanetas;

// ================= CENAS DA HISTÓRIA =================
function partes(t){const fr=t.match(/[^.!?…]+[.!?…]+\s*/g)||[t],out=[];let cur='';fr.forEach(f=>{if(cur&&(cur+f).length>190){out.push(cur.trim());cur=f;}else cur+=f;});if(cur.trim())out.push(cur.trim());return out;}
function cena(trechos,fim,titulo){
  // cada trecho vira um ou mais quadros (texto longo é dividido); as imagens do trecho entram junto com o texto dele
  const qs=[];trechos.forEach(b=>{const ps=partes(b[0]),im=b.slice(1),s=ps.length,m=im.length;ps.forEach((tx,j)=>qs.push({tx,im:im.slice(Math.ceil(j*m/s),Math.ceil((j+1)*m/s))}));});
  const n=qs.length,todas=qs.flatMap(x=>x.im);let k=0,lado=0,relogio=0,vivo=true,vista=-1;
  const t=U.tela('cena','<div class="ims" style="background:#04090c url(ui/mesa.webp) center/cover"><div class="im" id="imA"></div><div class="im" id="imB"></div></div><div class="vn"></div><div class="toq"></div>'+
    '<button class="bt ico pular" id="cPular">'+U.ico('pular')+'</button><div class="cx">'+(titulo?'<div class="tt">'+esc(titulo)+'</div>':'')+'<div class="tx" id="cTx"></div><div class="pg" id="cPg"></div></div>',{id:'cena',fundo:null,mus:'menu'});
  function img(ref){if(!vivo||!ref)return;const url=U.art.ref(ref,900),el=q(lado?'#imB':'#imA',t),outro=q(lado?'#imA':'#imB',t);lado=1-lado;
    const im=new Image();im.onload=()=>{if(!vivo)return;el.style.backgroundImage='url("'+url+'")';el.classList.add('on');outro.classList.remove('on');};im.src=url;
    vista=Math.max(vista,todas.indexOf(ref));const prox=todas[vista+1];if(prox){const pre=new Image();pre.src=U.art.ref(prox,900);}}
  function mostra(){clearInterval(relogio);const x=qs[k],tx=q('#cTx',t);tx.textContent=x.tx;tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';
    q('#cPg',t).innerHTML=qs.map((_,i)=>'<i class="'+(i<=k?'f':'')+'"></i>').join('');
    if(x.im.length){let j=0;img(x.im[0]);if(x.im.length>1)relogio=setInterval(()=>{j++;if(j>=x.im.length){clearInterval(relogio);return;}img(x.im[j]);},3400);}
    Sm.sfx('vira',.300);}
  const sai=()=>{if(!vivo)return;vivo=false;clearInterval(relogio);fim();};
  t.onclick=e=>{if(e.target.closest('#cPular')){sai();return;}k++;if(k>=n)sai();else mostra();};mostra();}
U.cenas=function(lista,fim,titulo){let i=0;const prox=()=>{if(i>=lista.length){fim();return;}cena(lista[i++],prox,titulo);};prox();};

// ================= HISTÓRIA =================
function tHistoria(){if(!U.S.visto.prologo){U.S.visto.prologo=1;U.salva();U.cenas([H.prologo],tHistoria,'A Mesa dos Quatro');return;}
  const cards=H.ORDEM.map(id=>{const T=H.trilhas[id],tr=U.trilha(id),p=D.PL[id];
    return '<button class="pcard'+(tr.fim?' fim':'')+'" data-tr="'+id+'"><img src="'+U.art.planeta(id,360)+'" alt="" onerror="this.remove()"><span class="pr">'+(tr.fim?U.ico('check'):'')+tr.feitas+'/'+H.TOTAL+'</span>'+
     '<span class="tx"><b>'+U.np(p.naipe)+esc(T.nome)+'</b><small>'+esc(T.sub)+'</small><span class="pw">'+U.estilo(id)+'<em>'+esc(p.curto)+'</em></span></span></button>';}).join('');
  const t=U.tela('historia',topo('História','Quatro mundos, uma mesa','<button class="bt ico" data-ir="prologo">'+U.ico('livro')+'</button>')+'<div class="rol"><div class="cartoes">'+cards+'</div>'+
   (U.trilhasFim()===4?'<div class="fbts"><button class="bt" data-ir="epilogo">'+U.ico('estrela')+'Epílogo</button></div>':'')+'</div>',{fundo:U.art.ref('c:ZMER-20',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{const b=e.target.closest('[data-ir],[data-tr]');if(!b)return;toque();if(b.dataset.tr){tTrilha(b.dataset.tr);return;}
    if(b.dataset.ir==='volta')tInicio();else if(b.dataset.ir==='prologo')U.cenas([H.prologo],tHistoria,'A Mesa dos Quatro');else U.cenas([H.epilogo],tHistoria,'Epílogo');};}
const embAdv=(a,w)=>a.rels&&a.rels.length?U.art.rel(a.rels[0],w):U.art.planeta(a.pl,w);
const poolHist=()=>D.RELIQUIAS.filter(r=>H.CLASSES.includes(r.cls)).map(r=>r.id);
function resumoRun(R){return '<div class="resumo"><span class="pilula">'+U.ico('livro')+R.pag+'/'+R.pagMax+'</span>'+moedas(R.moedas)+'<div class="rels">'+R.rels.map(r=>U.rel(r.id,{w:80})).join('')+'</div></div>';}
function tTrilha(pl){const T=H.trilhas[pl],tr=U.trilha(pl),lista=H.lista(pl),p=D.PL[pl];let h='';
  T.atos.forEach((a,ai)=>{h+='<div class="ato"><h3>'+esc(a.n)+'<small>'+esc(a.t)+'</small></h3><div class="nos">'+lista.filter(x=>x.ato===ai).map(x=>{const est=x.k<tr.feitas?'feita':x.k===tr.feitas?'atual':'tr';
      return '<button class="no '+est+'" data-k="'+x.k+'"><span class="im">'+(est==='tr'?U.ico('cadeado'):'<img src="'+embAdv(x.m.adv,160)+'" alt="" onerror="this.remove()">')+'</span><small>'+esc(est==='tr'?'· · ·':x.m.adv.nome)+'</small></button>';}).join('')+'</div></div>';});
  const atual=lista[tr.feitas],fim=tr.feitas>=H.TOTAL;
  const t=U.tela('trilha',topo(T.nome,T.sub+' · '+T.dupla,tr.feitas>0?'<button class="bt ico" data-ir="zera">'+U.ico('refazer')+'</button>':'')+(tr.run&&!fim?resumoRun(tr.run):'')+'<div class="rol">'+h+'</div>'+
   '<div class="pe">'+(fim?'<button class="bt" data-ir="final">'+U.ico('livro')+'Rever o final</button>':(tr.run&&tr.feitas>0?'<button class="bt" data-ir="merc" style="flex:0 0 auto">'+U.ico('moeda')+'Mercado</button>':'')+'<button class="bt pri" data-ir="joga">'+U.ico('jogar')+esc((atual.final?'Final':'Mesa '+(atual.k+1))+' · '+atual.m.adv.nome)+'</button>')+'</div>',
   {fundo:U.art.planeta(pl,700),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{const r=e.target.closest('.resumo .rel');if(r){U.infoRel(r.dataset.rel);return;}const b=e.target.closest('[data-ir],[data-k]');if(!b)return;toque();
    if(b.dataset.k!=null){const k=+b.dataset.k;if(k===tr.feitas)jogarMesa(pl,k,true);else if(k<tr.feitas){const it=lista[k],cs=[it.m.cena];if(it.m.pos)cs.push(it.m.pos);U.cenas(cs,()=>tTrilha(pl),it.atoObj.n+' · '+it.atoObj.t);}else U.toast('Vença a mesa anterior primeiro.');return;}
    const a=b.dataset.ir;if(a==='volta')tHistoria();else if(a==='joga')jogarMesa(pl,tr.feitas);else if(a==='merc')U.mercado({R:tr.run,pool:poolHist(),sub:'Salão da Balança',onSeguir:()=>{U.salva();tTrilha(pl);}});else if(a==='final')U.cenas([T.fim],()=>tTrilha(pl),'Fim do ano');
    else if(a==='zera')U.confirma('Recomeçar a trilha de '+T.nome+' do início? Relíquias e moedas desta trilha voltam ao zero. A coleção e os planetas abertos continuam.','Recomeçar',()=>{tr.feitas=0;tr.run=null;tr.cenaVista=0;tr.quedas=0;U.salva();tTrilha(pl);});};}
function jogarMesa(pl,k,rever){const tr=U.trilha(pl),T=H.trilhas[pl],it=H.lista(pl)[k],rot=it.atoObj.n+' · '+it.atoObj.t;
  if(tr.cenaVista===k+1&&!rever){mesaHist(pl,k);return;}
  const cs=[];if(k===0)cs.push(T.abre);if(it.primeiraDoAto&&it.atoObj.abre)cs.push(it.atoObj.abre);cs.push(it.m.cena);
  U.cenas(cs,()=>{tr.cenaVista=k+1;U.salva();mesaHist(pl,k);},rot);}
function mesaHist(pl,k){const tr=U.trilha(pl),T=H.trilhas[pl],it=H.lista(pl)[k];if(!tr.run){tr.run=P.novaRun(pl,'historia');U.salva();}
  if(!tr.run.inicial){escolheInicial(tr.run,()=>mesaHist(pl,k),()=>tTrilha(pl));return;}
  // cada derrota nesta mesa: o seu Grimório começa com mais páginas e o dele com menos
  const qd=Math.min(C.alivioMax,tr.quedas||0),R=tr.run;R.pag=Math.max(R.pag,Math.min(R.pagMax,C.pisoMesa+C.pisoDerrota*qd));const foto=JSON.stringify(R);U.salva();
  const volta=()=>{const r=JSON.parse(foto);r.tent=(r.tent||0)+1;tr.run=r;U.salva();};
  U.abrirMesa({R,cfg:{L:it.L,adv:it.m.adv,aposta:it.aposta,campo:it.campo,alivio:C.alivio*qd,pag:it.final?C.finalPag[it.idx]:0,atk:it.final?C.finalAtk[it.idx]:0},titulo:it.final?'Final · '+(it.idx+1)+' de 3':'Mesa '+(k+1)+' de 8',dica:true,
    extraDerrota:()=>{const n=Math.min(C.alivioMax,(tr.quedas||0)+1),piso=Math.min(R.pagMax,C.pisoMesa+C.pisoDerrota*n);
      return[['Na próxima, o Grimório dele','−'+C.alivio*n+'%'],['O seu começa com pelo menos',U.ico('livro')+piso],['Mercado aberto antes de tentar',U.ico('moeda')+R.moedas]];},
    extraVitoria:()=>{const novo=U.liberaAgora(pl,k+1);return novo&&(tr.max||0)<k+1&&!U.S.cfg.teste?['Novo planeta na Mesa Livre: <b style="color:var(--gold2)">'+esc(D.PL[novo].nome)+'</b>']:[];},
    onFim:res=>{
      if(res==='vitoria'){tr.feitas=k+1;tr.max=Math.max(tr.max||0,tr.feitas);tr.cenaVista=0;tr.quedas=0;U.salva();
        const segue=()=>{if(k+1>=H.TOTAL){tr.fim=true;U.salva();const cs=[T.fim];if(U.trilhasFim()===4&&!U.S.visto.epilogo){U.S.visto.epilogo=1;U.salva();cs.push(H.epilogo);}U.cenas(cs,()=>tTrilha(pl),'Fim do ano');}
          else U.mercado({R,pool:poolHist(),sub:'Salão da Balança',onSeguir:()=>{U.salva();tTrilha(pl);}});};
        if(it.m.pos)U.cenas([it.m.pos],segue,it.atoObj.n+' · '+it.atoObj.t);else segue();}
      else{volta();if(res==='derrota'){tr.quedas=(tr.quedas||0)+1;tr.run.lojaN=(tr.run.lojaN||0)+1;U.salva();}tTrilha(pl);if(res==='derrota')U.toast(tr.feitas>0?'A mesa recomeça. O Mercado está aberto antes de tentar de novo.':'A mesa recomeça do início.',3400);}}});}

// ================= PRIMEIRA RELÍQUIA =================
// as relíquias são cartas de poder que ficam fora do baralho; a primeira é escolhida aqui, as outras vêm do Mercado
function escolheInicial(R,fim,volta){const p=D.PL[R.pl],tres=P.embaralha(D.RELIQUIAS.filter(r=>r.pl===R.pl).map(r=>r.id),P.rng(R.seed+77)).slice(0,3);
  const t=U.tela('inicial',topo('Sua primeira relíquia','Uma carta de poder de '+p.nome)+'<div class="centro" style="justify-content:flex-start;padding-top:8px"><p>As relíquias ficam fora do baralho e mudam as suas jogadas. Escolha uma para começar; as outras você compra no Mercado.</p><div class="ofs tres">'+
    tres.map(id=>{const r=D.REL[id];return '<button class="of l'+r.letra+'" data-of="'+id+'"><img src="'+U.art.rel(id,300,450)+'" alt="" onerror="this.remove()"><b class="lt">'+U.tipoIco(r.letra)+'</b><span class="nm" style="bottom:7px">'+esc(r.nome)+'</span></button>';}).join('')+'</div></div>',
    {fundo:U.art.planeta(R.pl,700),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{if(e.target.closest('[data-ir="volta"]')){toque();volta();return;}const b=e.target.closest('.of[data-of]');if(!b)return;toque();const id=b.dataset.of;
    U.infoRel(id,{botoes:[{txt:'Escolher',cls:'pri',fn:()=>{R.rels.push({id,usado:false,g:0});R.inicial=1;U.descobre(id);Sm.sfx('reliquia');U.salva();fim();}}]});};}

// ================= MERCADO =================
// o:{R,pool,sub,onSeguir}
// o:{R,pool,sub,onSeguir,ofertas,guia} · as ofertas de cada parada ficam guardadas na corrida: voltar ao Mercado antes da mesa mostra as mesmas
// (as ofertas só mudam depois de uma derrota de verdade: sair da mesa e voltar não troca a vitrine)
U.mercado=function(o){const R=o.R,g=o.guia||null,vez=R.lojaN||0,chave=R.mesa+':'+vez,volta=!o.ofertas&&R.loja&&R.loja.k===chave;
  const rnd=P.rng(R.seed+R.mesa*31+5+vez*7+(volta?(R.loja.of.trocas+1)*977:0));
  let of=o.ofertas?JSON.parse(JSON.stringify(o.ofertas)):volta?R.loja.of:P.ofertas(R,o.pool,rnd);const levou=volta?R.loja.levou:{};
  const guarda=()=>{if(!o.ofertas)R.loja={k:chave,of,levou};};guarda();
  function desenha(){const cheio=R.rels.length>=C.maxReliquias,pt=C.precoTroca+of.trocas,pj=P.precoMelhoria(R,of.jogada),jg=D.JOGADAS[of.jogada];
    const t=U.tela('mercado',topo('Mercado',o.sub||'',moedas(R.moedas))+'<div class="rol merc"><h4 style="margin-top:2px">Relíquias à venda</h4><div class="ofs">'+
      of.rels.map(id=>{const r=D.REL[id],pr=P.precoRel(R,id);return '<button class="of l'+r.letra+(levou[id]?' vend':'')+(R.moedas<pr?' caro':'')+'" data-of="'+id+'"><img loading="lazy" src="'+U.art.rel(id,220,330)+'" alt="" onerror="this.remove()"><b class="lt">'+U.tipoIco(r.letra)+'</b><span class="nm">'+esc(r.nome)+'</span><span class="pc">'+U.ico('moeda')+pr+'</span></button>';}).join('')+'</div>'+
      '<h4>Serviços</h4><div class="svc">'+
      '<button class="sv'+(R.moedas<pj?' caro':'')+'" data-s="jog">'+U.ico('sobe')+'<span><b>'+esc(jg.nome)+'</b><em>nível '+(R.niv[of.jogada]+1)+' → '+(R.niv[of.jogada]+2)+'</em><small>'+U.ico('moeda')+pj+'</small></span></button>'+
      '<button class="sv'+(R.moedas<C.precoPaginas||R.pag>=R.pagMax?' caro':'')+'" data-s="pag">'+U.ico('livro')+'<span><b>+'+C.paginasCompra+' páginas</b><em>'+R.pag+' de '+R.pagMax+'</em><small>'+U.ico('moeda')+C.precoPaginas+'</small></span></button>'+
      '<button class="sv'+(R.moedas<pt?' caro':'')+'" data-s="troca">'+U.ico('refazer')+'<span><b>Outras ofertas</b><small>'+U.ico('moeda')+pt+'</small></span></button>'+
      '<button class="sv" data-s="ajuda">'+U.ico('info')+'<span><b>Jogadas</b><em>ver a tabela</em></span></button></div>'+
      '<h4>Suas relíquias · '+R.rels.length+' de '+C.maxReliquias+'</h4><div class="ofs">'+(R.rels.map((r,i)=>{const d=D.REL[r.id];return '<button class="of l'+d.letra+'" data-meu="'+i+'"><img loading="lazy" src="'+U.art.rel(r.id,220,330)+'" alt="" onerror="this.remove()"><b class="lt">'+U.tipoIco(d.letra)+'</b><span class="nm" style="bottom:6px">'+esc(d.nome)+'</span></button>';}).join('')||'<div class="vazio" style="grid-column:1/-1;padding:10px">Nenhuma ainda.</div>')+'</div></div>'+
      '<div class="pe"><button class="bt pri" data-ir="segue">Seguir'+U.ico('pular')+'</button></div>',{fundo:U.art.ref('c:ZMER-10',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
    t.onclick=e=>{if(g&&g.bloqueia(e.target))return;const b=e.target.closest('[data-of],[data-s],[data-meu],[data-ir]');if(!b)return;toque();
      if(b.dataset.of){const id=b.dataset.of,pr=P.precoRel(R,id),nota=cheio?'Sem espaço: venda uma relíquia antes.':R.moedas<pr?'Faltam moedas.':'';
        U.infoRel(id,{nota,fixa:!!g,botoes:[{txt:U.ico('moeda')+'Comprar · '+pr,cls:'pri',off:!!nota,fn:()=>{if(P.comprarRel(R,id)){levou[id]=1;if(!g)U.descobre(id);Sm.sfx('reliquia');guarda();U.salva();desenha();if(g)g.passo('comprou',{id});}}}]});if(g)g.passo('folha',{id});return;}
      if(b.dataset.meu!=null){const i=+b.dataset.meu,r=R.rels[i],v=Math.floor(D.REL[r.id].preco/2);
        U.infoRel(r.id,{botoes:[{txt:U.ico('moeda')+'Vender · +'+v,cls:'per',fn:()=>{P.venderRel(R,i);Sm.sfx('moeda',.700);U.salva();desenha();}}]});return;}
      const s=b.dataset.s;
      if(s==='jog'){if(P.comprarMelhoria(R,of.jogada)){Sm.sfx('bonus',.700);U.salva();desenha();}else U.toast('Faltam moedas.');}
      else if(s==='pag'){if(R.pag>=R.pagMax)U.toast('Seu Grimório já está inteiro.');else if(P.comprarPaginas(R)){Sm.sfx('livro',.700);U.salva();desenha();}else U.toast('Faltam moedas.');}
      else if(s==='troca'){if(R.moedas<pt){U.toast('Faltam moedas.');return;}R.moedas-=pt;const n=of.trocas+1;of=P.ofertas(R,o.pool,rnd);of.trocas=n;Sm.sfx('vira');guarda();U.salva();desenha();}
      else if(s==='ajuda')U.ajuda(R,{aposta:1,campo:1});
      else if(b.dataset.ir==='segue')o.onSeguir();
      else if(b.dataset.ir==='volta'){if(g)g.sair();else o.onSeguir();}};}
  desenha();if(g)g.comeco({R});};

// ================= MESA LIVRE =================
function advLivre(R,n){const rnd=P.rng(R.seed+n*977+3),outros=D.PLANETAS.filter(p=>p.id!==R.pl),p=outros[Math.floor(rnd()*outros.length)],chefe=n%4===0;
  const qt=n<=1?0:chefe||n>=9?2:1,ids=P.embaralha(D.RELIQUIAS.filter(r=>r.pl===p.id).map(r=>r.id),rnd).slice(0,qt);
  return{nome:chefe?'Campeão de '+p.nome:(rnd()<.500?p.povo:p.viz)+' de '+p.nome,pl:p.id,rels:ids,chefe:chefe?1:0};}
function tLivre(){const L=U.S.livre,run=L.run;
  const lista=listaPlanetas({trava:U.liberado,dir:(id,ok)=>ok?(L.pl[id]?'<span class="pr">'+U.ico('trofeu')+L.pl[id]+'</span>':''):'<span class="pr">'+U.ico('cadeado')+'</span>'});
  const dois=r=>r.R.bar===2?' · 2 baralhos':'';
  const t=U.tela('livre',topo('Mesa Livre','Mesas sem fim · recorde '+L.melhor)+'<div class="rol">'+(run?'<div class="fbts" style="margin:0 0 14px"><button class="bt pri" data-ir="cont">'+U.ico('jogar')+'Continuar · Mesa '+run.n+' · '+esc(D.PL[run.R.pl].nome)+dois(run)+'</button></div>':'')+lista+'</div>',
   {fundo:U.art.ref('u:04',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{const b=e.target.closest('[data-ir],[data-pl]');if(!b)return;toque();
    if(b.dataset.ir==='volta'){tInicio();return;}if(b.dataset.ir==='cont'){mesaLivre();return;}
    const pl=b.dataset.pl;if(!U.liberado(pl)){U.infoPlaneta(pl,{nota:U.comoLibera(pl)});return;}
    const comeca=q=>{const vai=()=>{U.S.livre.run={R:P.novaRun(pl,'livre',undefined,q),n:1};U.salva();mesaLivre();};if(run)U.confirma('Começar outra mesa livre? A que está em andamento (Mesa '+run.n+') será encerrada.','Começar',vai);else vai();};
    U.infoPlaneta(pl,{nota:(L.pl[pl]?'Seu recorde com este planeta: '+L.pl[pl]+' mesas. ':'')+'Com 2 baralhos são 104 cartas juntas: saem mais trincas e Conselhos, e dá para fazer a Quina (5 cartas iguais).',
      botoes:[{txt:U.ico('cartas')+'1 baralho',cls:'pri',fn:()=>comeca(1)},{txt:U.ico('cartas')+'2 baralhos',fn:()=>comeca(2)}]});};}
function mesaLivre(){const L=U.S.livre.run;if(!L){tLivre();return;}if(!L.R.inicial){escolheInicial(L.R,mesaLivre,tLivre);return;}const R=L.R,n=L.n,adv=advLivre(R,n),foto=JSON.stringify(R);
  U.abrirMesa({R,cfg:{L:n,adv,aposta:n>=C.apostaDe,campo:n>=C.campoDe},titulo:'Mesa Livre · '+n,dica:true,
    onFim:res=>{const S=U.S;
      if(res==='vitoria'){L.n=n+1;S.livre.melhor=Math.max(S.livre.melhor,n);S.livre.pl[R.pl]=Math.max(S.livre.pl[R.pl]||0,n);U.salva();
        U.mercado({R,pool:D.RELIQUIAS.map(r=>r.id),sub:'Mesa '+n+' vencida',onSeguir:()=>{U.salva();mesaLivre();}});}
      else if(res==='derrota'){S.livre.run=null;U.salva();fimLivre(R.pl,n-1,R.bar);}
      else{const r=JSON.parse(foto);r.tent=(r.tent||0)+1;L.R=r;U.salva();tLivre();}}});}
function fimLivre(pl,venceu,bar){const S=U.S,t=U.tela('fimlivre','<div class="centro"><div>'+U.selo(pl,'g')+'</div><h2 style="font-size:24px;color:var(--gold2)">'+venceu+(venceu===1?' mesa vencida':' mesas vencidas')+'</h2>'+
   '<p>'+esc(D.PL[pl].nome)+(bar===2?' · 2 baralhos':'')+' · recorde deste planeta: '+(S.livre.pl[pl]||0)+' · seu recorde geral: '+S.livre.melhor+'</p>'+
   '<div class="fbts" style="width:100%;max-width:320px"><button class="bt" data-ir="volta">Sair</button><button class="bt pri" data-ir="de novo">'+U.ico('refazer')+'De novo</button></div></div>',{fundo:U.art.planeta(pl,700),reserva:'ui/mesa.webp',mus:'menu'});
  t.onclick=e=>{const b=e.target.closest('[data-ir]');if(!b)return;toque();if(b.dataset.ir==='volta')tLivre();else{U.S.livre.run={R:P.novaRun(pl,'livre',undefined,bar),n:1};U.salva();mesaLivre();}};}

// ================= ONLINE =================
let ON=null;
function sairOnline(){if(ON&&ON.canal)try{ON.canal.sair();}catch(e){}if(ON)clearInterval(ON.relogio);ON=null;}
function tOnline(){sairOnline();
  const t=U.tela('online',topo('Online','Jogue com um amigo')+'<div class="centro">'+U.ico('pessoas')+'<p>Os dois jogam ao mesmo tempo, cada um com o próprio baralho. O golpe de cada um arranca páginas do Grimório do outro. Quem ficar sem páginas perde.</p>'+
   '<div class="fbts" style="width:100%;max-width:330px;flex-direction:column"><button class="bt pri" data-ir="cria">'+U.ico('mais')+'Criar sala</button><button class="bt" data-ir="entra">'+U.ico('sair')+'Entrar com código</button></div>'+
   '<p style="font-size:13px;color:var(--mut)">Vitórias online: '+U.S.on.vit+'</p></div>',{fundo:U.art.ref('u:07',900),reserva:'ui/mesa.webp',mus:'menu'});
  q('.centro>.ic',t).style.cssText='font-size:44px;color:var(--gold)';
  t.onclick=e=>{const b=e.target.closest('[data-ir]');if(!b)return;toque();const a=b.dataset.ir;if(a==='volta'){tInicio();return;}ON={papel:a==='cria'?'casa':'visita'};onPlaneta();};}
function onPlaneta(){
  const t=U.tela('onpl',topo('Seu planeta','Escolha com quem você joga')+'<div class="rol">'+listaPlanetas({ids:D.PLANETAS.filter(p=>U.liberado(p.id)).map(p=>p.id)})+'</div>',{escuro:true});
  t.onclick=e=>{const b=e.target.closest('[data-ir],[data-pl]');if(!b)return;toque();if(b.dataset.ir==='volta'){tOnline();return;}const pl=b.dataset.pl;
    U.infoPlaneta(pl,{botoes:[{txt:'Escolher',cls:'pri',fn:()=>{ON.pl=pl;onRels();}}]});};}
function onRels(){const pool=P.embaralha(D.RELIQUIAS.filter(D.relOnline).map(r=>r.id),P.rng((Math.random()*2**31)|0)).slice(0,6);let esc3=[];
  const t=U.tela('onrel',topo('Suas relíquias','Escolha 3 · segure para ler')+'<div class="rol merc esc5"><div class="ofs" id="orOf"></div></div><div class="pe"><button class="bt pri" id="orOk" disabled>Pronto · 0 de 3</button></div>',{escuro:true});
  const des=()=>{q('#orOf',t).innerHTML=pool.map(id=>{const r=D.REL[id];return '<button class="of l'+r.letra+(esc3.includes(id)?' sel':'')+'" data-of="'+id+'"><img loading="lazy" src="'+U.art.rel(id,220,330)+'" alt="" onerror="this.remove()"><b class="lt">'+U.tipoIco(r.letra)+'</b><span class="nm" style="bottom:6px">'+esc(r.nome)+'</span></button>';}).join('');
    const b=q('#orOk',t);b.disabled=esc3.length!==3;b.textContent='Pronto · '+esc3.length+' de 3';};
  U.segura(t,'.of[data-of]',el=>U.infoRel(el.dataset.of));
  t.onclick=e=>{if(e.target.closest('[data-ir="volta"]')){toque();onPlaneta();return;}if(e.target.closest('#orOk')){toque();ON.rels=esc3.slice();if(ON.papel==='casa')onCria();else onEntra();return;}
    const b=e.target.closest('.of[data-of]');if(!b)return;const id=b.dataset.of;if(esc3.includes(id))esc3=esc3.filter(x=>x!==id);else if(esc3.length<3)esc3.push(id);else{U.toast('São só 3. Toque numa escolhida para trocar.');return;}Sm.sfx('escolhe',.600);des();};des();}
function meuNome(){const p=N.perfil&&N.perfil();return p?p.nome.split(' ')[0]:'Jogador';}
function onLiga(codigo){ON.codigo=codigo;ON.on={enviar:(ev,d)=>ON&&ON.canal&&ON.canal.enviar(ev,d),adv:null,aoMsg:null,aoSair:null};ON.mesa=false;ON.presente=false;
  const pagMax=C.onlinePaginas+(ON.pl==='aurea'?30:0),oi=()=>ON&&ON.canal&&ON.canal.enviar('oi',{nome:meuNome(),pl:ON.pl,rels:ON.rels,pagMax});
  ON.canal=N.sala(codigo,ON.papel,(ev,d)=>{if(!ON)return;
    if(ev==='oi'){if(ON.mesa)return;const primeiro=!ON.on.adv;ON.on.adv={nome:String(d.nome||'Amigo').slice(0,20),pl:D.PL[d.pl]?d.pl:'mercantia',rels:(d.rels||[]).filter(id=>D.REL[id]).slice(0,3),pagMax:+d.pagMax||C.onlinePaginas};
      if(primeiro)oi();if(ON.papel==='casa'){const seed=(Math.random()*2**30)|0;ON.canal.enviar('comeca',{seed});setTimeout(()=>ON&&!ON.mesa&&onComeca(seed),150);}}
    else if(ev==='comeca'){if(!ON.mesa&&ON.on.adv)onComeca(+d.seed||1);}
    else if(ON.mesa&&ON.on.aoMsg)ON.on.aoMsg(ev,d);},
   ok=>{if(!ON)return;if(ok&&!ON.presente){ON.presente=true;oi();clearInterval(ON.relogio);let n=0;ON.relogio=setInterval(()=>{if(!ON||ON.mesa||++n>8){clearInterval(ON&&ON.relogio);return;}oi();},1500);}
     else if(!ok&&ON.presente){ON.presente=false;if(ON.mesa&&ON.on.aoSair)ON.on.aoSair();}});
  if(!ON.canal){U.toast('Sem conexão com o servidor.');tOnline();return false;}return true;}
function onCria(){const codigo=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
  const t=U.tela('oncria',topo('Sua sala','Mande o código para o amigo')+'<div class="centro"><div class="cod">'+codigo+'</div><p>No aparelho dele: Online → Entrar com código.</p><div class="gira"></div><p style="color:var(--mut);font-size:13px">Esperando o amigo entrar…</p></div>',{});
  t.onclick=e=>{if(e.target.closest('[data-ir="volta"]')){toque();tOnline();}};onLiga(codigo);}
function onEntra(){const t=U.tela('onentra',topo('Entrar na sala','Digite o código do amigo')+'<div class="centro"><input class="inp" id="oeC" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="····"><button class="bt pri" id="oeOk" style="width:100%;max-width:300px">Entrar</button><p id="oeM" style="color:var(--mut);font-size:13px"></p></div>',{});
  const vai=()=>{const c=q('#oeC',t).value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4){U.toast('O código tem 4 letras.');return;}q('#oeOk',t).disabled=true;q('#oeM',t).textContent='Procurando a sala…';if(onLiga(c))setTimeout(()=>{if(ON&&!ON.mesa&&U.atual==='onentra'){q('#oeM',t).textContent='Ninguém na sala ainda. Confira o código com o amigo.';q('#oeOk',t).disabled=false;if(ON.canal)ON.canal.sair();ON.canal=null;clearInterval(ON.relogio);}},9000);};
  t.onclick=e=>{if(e.target.closest('[data-ir="volta"]')){toque();tOnline();}else if(e.target.closest('#oeOk')){toque();vai();}};}
function onComeca(seed){if(!ON||ON.mesa)return;ON.mesa=true;clearInterval(ON.relogio);const R=P.novaRun(ON.pl,'online',seed+(ON.papel==='casa'?11:23));R.rels=ON.rels.map(id=>({id,usado:false,g:0}));R.moedas=0;R.pagMax=C.onlinePaginas+(ON.pl==='aurea'?30:0);R.pag=R.pagMax;
  U.abrirMesa({R,cfg:{L:C.onlineNivel,adv:{nome:ON.on.adv.nome,pl:ON.on.adv.pl,rels:[]},online:true,aposta:false,campo:false},titulo:'Sala '+ON.codigo,online:ON.on,
    onFim:res=>{if(res==='vitoria')U.S.on.vit++;else if(res==='derrota')U.S.on.der++;U.salva();tOnline();}});}

// ================= COLEÇÃO =================
let abaCol='rel';
function tColecao(){const S=U.S,tot=D.RELIQUIAS.length,tem=D.RELIQUIAS.filter(r=>S.col.rel[r.id]).length;let corpo='';
  if(abaCol==='rel'){corpo='<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--gold2)"><span>Relíquias encontradas</span><b>'+tem+' de '+tot+'</b></div><div class="prog"><i style="width:'+(tem/tot*100)+'%"></i></div>'+
    D.PLANETAS.map(p=>{const l=D.RELIQUIAS.filter(r=>r.pl===p.id),n=l.filter(r=>S.col.rel[r.id]).length;return '<div class="grp"><h4>'+U.np(p.naipe)+esc(p.nome)+'<small>'+n+' de '+l.length+'</small></h4><div class="grd">'+l.map(r=>U.rel(r.id,{w:100,cls:S.col.rel[r.id]?'':'nv'})).join('')+'</div></div>';}).join('');}
  else if(abaCol==='pl'){const ab=D.PLANETAS.filter(p=>U.liberado(p.id)).length;corpo='<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--gold2)"><span>Planetas na Mesa Livre</span><b>'+ab+' de 16</b></div><div class="prog"><i style="width:'+(ab/16*100)+'%"></i></div><div class="cartoes c4">'+
    D.PLANETAS.map(p=>'<button class="pcard'+(U.liberado(p.id)?'':' tr')+'" data-pl="'+p.id+'"><img loading="lazy" src="'+U.art.planeta(p.id,200)+'" alt="" onerror="this.remove()"><span class="tx"><b>'+U.np(p.naipe)+esc(p.nome)+'</b></span></button>').join('')+'</div>';}
  else{const fez=D.JOGADAS.filter((_,i)=>S.col.jog[i]).length;corpo='<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--gold2)"><span>Jogadas feitas</span><b>'+fez+' de '+D.JOGADAS.length+'</b></div><div class="prog"><i style="width:'+(fez/D.JOGADAS.length*100)+'%"></i></div><table class="jg">'+
    D.JOGADAS.map((j,i)=>({j,i})).reverse().map(({j,i})=>'<tr'+(S.col.jog[i]?'':' style="opacity:.45"')+'><td>'+esc(j.nome)+'<small>'+esc(j.ex)+(j.c1==='sempre'?' · sempre dá para fazer':/^\d/.test(j.c1)?' · aparece em '+j.c1+' das mãos':' · '+j.c1+' ou com 2 baralhos')+'</small></td><td class="f">'+j.f+'</td><td style="color:var(--mut)">×</td><td class="m">'+j.m+'</td><td style="text-align:right;font-weight:800;color:#ffe9a8">'+(S.col.jog[i]||'—')+'</td></tr>').join('')+'</table><p style="font-size:12px;color:var(--mut);margin-top:10px">A última coluna é o seu maior golpe com cada jogada. As chances valem para o baralho completo de 52 cartas.</p>';}
  const t=U.tela('colecao',topo('Coleção','História: '+U.mesasFeitas()+' de 44 mesas · '+U.trilhasFim()+' de 4 trilhas')+'<div class="abas"><button data-aba="rel" class="'+(abaCol==='rel'?'on':'')+'">Relíquias</button><button data-aba="pl" class="'+(abaCol==='pl'?'on':'')+'">Planetas</button><button data-aba="jog" class="'+(abaCol==='jog'?'on':'')+'">Jogadas</button></div><div class="rol">'+corpo+'</div>',{fundo:U.art.ref('u:09',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  t.onclick=e=>{const b=e.target.closest('[data-ir],[data-aba],[data-rel],[data-pl]');if(!b)return;toque();
    if(b.dataset.ir==='volta')tInicio();else if(b.dataset.aba){abaCol=b.dataset.aba;tColecao();}
    else if(b.dataset.rel){if(S.col.rel[b.dataset.rel])U.infoRel(b.dataset.rel);else U.toast('Ainda não encontrada. Ela aparece no Mercado ou na mão de um adversário.',2800);}
    else if(b.dataset.pl)U.infoPlaneta(b.dataset.pl,{nota:U.liberado(b.dataset.pl)?'':U.comoLibera(b.dataset.pl)});};}

// ================= RANKING =================
async function tRanking(){const p=N.perfil&&N.perfil();
  const desenha=(lista,falhou)=>{const linhas=falhou||!N.cli()?'<div class="vazio">Sem conexão com o servidor. Tente de novo daqui a pouco.</div>':lista==null?'<div class="vazio"><div class="gira" style="margin:0 auto 12px"></div>Carregando…</div>':lista.length?lista.map((r,i)=>'<div class="rk'+(p&&r.id===p.id?' eu':'')+'"><span class="po">'+(i+1)+'</span>'+(r.foto?'<img src="'+esc(r.foto)+'" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<span class=av></span>\'">':'<span class="av"></span>')+'<span class="nm">'+esc(r.nome)+'<small>'+r.mesas+' mesas · livre '+r.livre+' · online '+r.online+'</small></span><b>'+r.pontos+'</b></div>').join(''):'<div class="vazio">Ninguém no ranking ainda. Seja o primeiro.</div>';
    const t=U.tela('ranking',topo('Ranking','Seus pontos: '+U.pontos())+'<div class="rol">'+(p?'':'<div class="fbts" style="margin:0 0 14px"><button class="bt pri" data-ir="entra">Entrar com Google</button></div><p style="font-family:var(--txf);font-size:13.500px;color:var(--mut);margin:0 0 14px;line-height:1.400">Entrando, seus pontos aparecem aqui e o progresso fica guardado na sua conta.</p>')+linhas+
      (p?'<div class="fbts"><button class="bt" data-ir="sai">'+U.ico('sair')+'Sair da conta</button></div>':'')+'</div>',{fundo:U.art.ref('u:10',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
    t.onclick=async e=>{const b=e.target.closest('[data-ir]');if(!b)return;toque();const a=b.dataset.ir;if(a==='volta')tInicio();else if(a==='entra'){const m=await N.entrar();if(m)U.toast(m,3200);}else if(a==='sai'){await N.sair();tRanking();}};};
  desenha(N.lista||null);if(p)await U.nuvem();const l=await N.ranking();if(U.atual==='ranking')desenha(l||N.lista,!l&&!N.lista);}

// ================= AJUSTES =================
function tAjustes(){const S=U.S,c=S.cfg,p=N.perfil&&N.perfil();
  const t=U.tela('ajustes',topo('Ajustes',D.VERSAO)+'<div class="rol">'+
   '<div class="aj">'+U.ico('nota')+'<span>Música</span><input type="range" min="0" max="100" value="'+Math.round(c.mus*100)+'" data-v="mus"></div>'+
   '<div class="aj">'+U.ico('som')+'<span>Efeitos</span><input type="range" min="0" max="100" value="'+Math.round(c.sfx*100)+'" data-v="sfx"></div>'+
   '<div class="aj" data-l="rapido">'+U.ico('raio')+'<span>Contagem rápida</span><i class="lig'+(c.rapido?' on':'')+'"></i></div>'+
   '<div class="aj" data-l="teste">'+U.ico('teste')+'<span>Modo teste: liberar todos os planetas</span><i class="lig'+(c.teste?' on':'')+'"></i></div>'+
   '<div class="aj" data-ir="conta">'+U.ico('pessoas')+'<span>'+(p?'Conta: '+esc(p.nome):'Entrar com Google')+'</span>'+U.ico(p?'sair':'voltar')+'</div>'+
   '<div class="aj" data-ir="apaga">'+U.ico('lixo')+'<span>Apagar o progresso deste aparelho</span></div>'+
   '<div class="aj" data-ir="v2">'+U.ico('refazer')+'<span>Versão anterior guardada: v2-baralho-completo</span>'+U.ico('pular')+'</div>'+
   '<div class="aj" data-ir="v1">'+U.ico('refazer')+'<span>Versão guardada: v1-mesa-dos-quatro</span>'+U.ico('pular')+'</div>'+
   '<p style="font-family:var(--txf);font-size:13px;color:var(--mut);line-height:1.450;margin-top:16px">Poker do Grimório · A Mesa dos Quatro. Um jogo do universo Grimório. Durante a contagem do golpe, toque na mesa para acelerar.</p></div>',{fundo:U.art.ref('u:02',900),reserva:'ui/mesa.webp',mus:'menu',escuro:true});
  q('.aj[data-ir="conta"] .ic:last-child',t).style.transform=p?'':'rotate(180deg)';
  t.oninput=e=>{const r=e.target.closest('[data-v]');if(!r)return;const v=+r.value/100;c[r.dataset.v]=v;Sm.volume(r.dataset.v,v);if(r.dataset.v==='sfx')Sm.sfx('ficha',.800);U.salva();};
  t.onclick=async e=>{const l=e.target.closest('[data-l]');if(l){toque();c[l.dataset.l]=!c[l.dataset.l];U.salva();q('.lig',l).classList.toggle('on',c[l.dataset.l]);return;}
    const b=e.target.closest('[data-ir]');if(!b)return;toque();const a=b.dataset.ir;if(a==='volta')tInicio();else if(a==='v2'||a==='v1')location.href=a+'/';
    else if(a==='conta'){if(p){await N.sair();tAjustes();}else{const m=await N.entrar();if(m)U.toast(m,3200);}}
    else if(a==='apaga')U.confirma('Apagar todo o progresso deste aparelho: trilhas, coleção e recordes? Isso não pode ser desfeito.','Apagar',()=>{U.zera();U.toast('Progresso apagado.');tAjustes();});};}

// ================= PARTIDA =================
async function aoEntrar(){const d=await N.baixar();
  if(d&&d.progresso&&(d.progresso.v===1||d.progresso.v===2)&&(d.pontos||0)>U.pontos()){const cfg=U.S.cfg;d.progresso.cfg=cfg;U.grava(d.progresso);U.recarrega();U.toast('Progresso da sua conta carregado.',2600);}
  else U.nuvem();
  if(U.atual==='inicio')tInicio();else if(U.atual==='ranking')tRanking();else if(U.atual==='ajustes')tAjustes();}
function partida(){Sm.inicia(U.S.cfg);
  if(N&&N.inicia)N.inicia((u,novo)=>{if(novo)aoEntrar();else if(!u&&(U.atual==='ranking'||U.atual==='ajustes'||U.atual==='inicio'))({ranking:tRanking,ajustes:tAjustes,inicio:tInicio})[U.atual]();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&U.S)U.grava();});
  try{history.pushState({pk:1},'');G.addEventListener('popstate',()=>{history.pushState({pk:1},'');if(q('#folha.on')){U.fechaFolha();return;}const b=q('#telas [data-ir="volta"]')||q('#mSair');if(b)b.click();});}catch(e){}
  tInicio();}
U.inicio=tInicio;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',partida);else partida();
})(window);
