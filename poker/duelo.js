// Poker do Grimório · DUELO (rascunho do modo novo, página separada: não mexe no jogo publicado)
// Os dois lados jogam igual: 8 cartas, uma troca por turno, até 5 cartas no embate reveladas uma a uma,
// aposta obrigatória em páginas que cresce a cada turno, figuras que podem ir ao centro como relíquias.
(function(G){
'use strict';
const NO=typeof module!=='undefined'&&module.exports;
const D=NO?require('./dados.js'):G.PKD,P=NO?require('./motor.js'):G.PK;

// ---------- números do rascunho (provisórios: a calibragem vem depois, com simulação) ----------
const VERSAO='d2-duelo-rascunho';
// d2: sem multiplicador por turno (o que cresce é a aposta obrigatória) e postura escolhida no começo do turno
const K={pag:200,mao:8,max:5,centro:4,trocaMax:5,blind:t=>5*t,mult:t=>1,aumentos:[5,10,20],bonusK:2,bonusQ:15};
// efeitos provisórios das figuras quando vão ao centro (os definitivos seguem o planeta)
const EF={
  14:{letra:'A',tipo:'Instantânea',ico:'raio',quando:'Use durante a revelação, já neste turno.',txt:'Vira a sua postura: Atacar vira Guardar, e o contrário.'},
  11:{letra:'J',tipo:'Equipamento',ico:'artefato',quando:'Use durante a revelação, já neste turno.',txt:'Uma carta numérica sua já revelada passa a valer em dobro.'},
  12:{letra:'Q',tipo:'Feitiço',ico:'estrela',quando:'Vale no próximo turno, uma vez.',txt:'A sua jogada vale +'+K.bonusQ+' pontos no embate.'},
  13:{letra:'K',tipo:'Encantamento',ico:'livro',quando:'Vale a partir do próximo turno e fica até o fim.',txt:'Cada carta sua no embate vale +'+K.bonusK+' pontos.'}};
const fig=c=>c.n>10,val=c=>c.n<=10?c.n:0;
// cartas da mesa que podem receber equipamento: numéricas, já reveladas, sem equipamento e que pontuam na jogada
function equipaveis(L,turno){const p=pontos(L,turno);return L.mesa.filter((m,i)=>m.ab&&val(m.c)&&!m.eq&&p.pts.includes(i));}

// ---------- regras (sem tela) ----------
function novoLado(nome,pl,rnd){return{nome,pl,pag:K.pag,deck:P.embaralha(P.baralho(1),rnd),mao:[],centro:[],mesa:[],postura:'atacar',posOk:false,largou:false,aposta:0};}
function compra(L,rnd,ate){ate=ate==null?K.mao:ate;while(L.mao.length<ate){if(!L.deck.length){const fora=new Set(L.mao.concat(L.centro.map(x=>x.c),L.mesa.map(x=>x.c)).map(c=>c.id));L.deck=P.embaralha(P.baralho(1).filter(c=>!fora.has(c.id)),rnd);if(!L.deck.length)break;}L.mao.push(L.deck.pop());}}
// pontos de um conjunto de cartas no embate: jogada + cartas numéricas que pontuam (figura vale 0) + centro
function pontos(L,turno,cartas){const ms=cartas?cartas.map(c=>({c})):L.mesa,cs=ms.map(m=>m.c);
  if(!cs.length)return{j:-1,nome:'Sem cartas',base:0,cartas:0,bonus:0,soma:0,pts:[]};
  const r=P.avalia(cs),J=D.JOGADAS[r.j];let num=0;r.pts.forEach(i=>{num+=val(ms[i].c)*(ms[i].eq?2:1);});
  const ks=L.centro.filter(x=>x.c.n===13&&x.t<turno).length,qs=L.centro.filter(x=>x.c.n===12&&x.t<turno).length;
  const bonus=ks*K.bonusK*cs.length+qs*K.bonusQ;
  return{j:r.j,nome:J.nome,base:J.f,cartas:num,bonus,soma:J.f+num+bonus,pts:r.pts.slice()};}
// melhor conjunto de até 5 cartas da mão (para a IA e para a dica de pontos)
function melhor(L,turno,mao){mao=mao||L.mao;let best=null;const n=mao.length,ix=[];
  const rec=st=>{if(ix.length){const cs=ix.map(i=>mao[i]),p=pontos(L,turno,cs),key=p.soma*100+p.j;if(!best||key>best.key)best={key,cs,p};}if(ix.length===K.max)return;for(let i=st;i<n;i++){ix.push(i);rec(i+1);ix.pop();}};
  rec(0);return best;}
// aposta: tira páginas do Grimório e põe na mesa (nunca deixa em zero: quem mata é o embate)
function aposta(L,v){v=Math.max(0,Math.min(v,L.pag-1));L.pag-=v;L.aposta+=v;return v;}
// fim do turno: quem perde a comparação perde a aposta e leva o dano; quem vence recebe a aposta de volta
// posturas iguais = dano inteiro; posturas diferentes = só a diferença
function resolve(S,manter){const a=S.L[0],b=S.L[1],m=K.mult(S.t),res={mult:m,largou:-1,venc:-1,dano:0,inteiro:false,p:[null,null],tot:[0,0],aposta:[a.aposta,b.aposta]};
  if(a.largou||b.largou){const f=a.largou?0:1,g=1-f;res.largou=f;res.venc=g;S.L[g].pag+=S.L[g].aposta;}
  else{res.p=[pontos(a,S.t),pontos(b,S.t)];res.tot=[res.p[0].soma*m,res.p[1].soma*m];
    if(res.tot[0]===res.tot[1]){a.pag+=a.aposta;b.pag+=b.aposta;}
    else{const g=res.tot[0]>res.tot[1]?0:1,f=1-g;res.venc=g;res.inteiro=a.postura===b.postura;res.dano=res.inteiro?res.tot[g]:res.tot[g]-res.tot[f];
      S.L[g].pag+=S.L[g].aposta;S.L[f].pag=Math.max(0,S.L[f].pag-res.dano);}}
  res.fim=a.pag<=0?1:b.pag<=0?0:-1;if(!manter)limpa(S);return res;}
// limpa a mesa; feitiços que valeram neste turno saem do centro
function limpa(S){S.L.forEach(L=>{L.centro=L.centro.filter(x=>!(x.c.n===12&&x.t<S.t));L.mesa=[];L.aposta=0;L.largou=false;L.posOk=false;});}

// ---------- IA simples, por regras ----------
const IA={
  // figura vai ao centro quando não faz falta na melhor jogada da mão
  centro(L,t){const pos=[];for(const n of [13,12,11]){for(const c of L.mao.filter(x=>x.n===n)){if(L.centro.length+pos.length>=K.centro)break;
        const com=melhor(L,t).p.soma,sem=melhor(L,t,L.mao.filter(x=>x!==c&&!pos.includes(x))).p.soma;if(sem>=com-6)pos.push(c);}}return pos;},
  troca(L,t){const b=melhor(L,t),fica=new Set(b.cs.filter((c,i)=>b.p.pts.includes(i)).map(c=>c.id));
    return L.mao.filter(c=>!fica.has(c.id)&&!fig(c)).sort((x,y)=>x.n-y.n).slice(0,4);},
  // postura no começo do turno: ataca com mão forte, guarda com mão fraca, e às vezes blefa
  postura(L,t,rnd){const b=melhor(L,t),forte=b.p.soma>=42||b.p.j>=3;let p=forte?'atacar':'guardar';if(rnd()<.18)p=p==='atacar'?'guardar':'atacar';return p;},
  monta(L,t){const b=melhor(L,t);return{cs:b.cs,forca:b.p.soma};},
  // primeiro a falar: aumenta com mão forte, às vezes blefa
  abre(L,forca,rnd,max){if(max<5)return 0;if(forca>=50&&rnd()<.6)return Math.min(10,max);if(forca>=38&&rnd()<.3)return 5;if(rnd()<.08)return 5;return 0;},
  // respondendo a um aumento: paga com mão boa ou aumento pequeno; senão larga
  paga(L,forca,v,rnd){if(forca>=48)return true;if(forca>=34&&v<=10)return true;if(v<=5&&rnd()<.6)return true;return rnd()<.15;}
};

if(NO){module.exports={K,EF,novoLado,compra,pontos,melhor,aposta,resolve,limpa,IA};return;}

// ================= TELA =================
const U=G.PKU,q=U.q,esc=U.esc,dorme=ms=>new Promise(r=>setTimeout(r,ms));
let S=null,ui=null,pend=null,vivo=0;
const espera=()=>new Promise(r=>{pend=r;}),resp=v=>{const r=pend;pend=null;if(r)r(v);};
const rapido=()=>/[?&]rapido=1/.test(location.search);
const pausa=ms=>dorme(rapido()?Math.min(60,ms/8):ms);

function cartaCentro(x,lado,t){const e=EF[x.c.n],dorme_=(x.c.n===13||x.c.n===12)&&x.t>=t,usa=lado===0&&(x.c.n===11||x.c.n===14)&&ui.rev;
  return '<div class="dct'+(dorme_?' esp':'')+(usa?' usa':'')+'" data-ct="'+x.c.id+'" data-l="'+lado+'">'+U.carta(x.c,{pele:lado?S.peleB:S.peleA})+'<b>'+U.ico(e.ico)+'</b></div>';}
function linhaCentro(l){const L=S.L[l];let h=L.centro.map(x=>cartaCentro(x,l,S.t)).join('');for(let i=L.centro.length;i<K.centro;i++)h+='<i class="dslot"></i>';return h;}
function linhaMesa(l){const L=S.L[l];let h=L.mesa.map((m,i)=>{if(!m.ab)return l===0?'<div class="dmv meu'+(ui.rev&&!ui.equipa?' pode':'')+'" data-mv="'+i+'">'+U.carta(m.c,{pele:S.peleA,cls:'apaga'})+'</div>':'<div class="dmv">'+U.costa()+'</div>';
    return '<div class="dmv ab'+(l===0&&ui.equipa&&equipaveis(L,S.t).includes(m)?' pode':'')+'" data-ma="'+i+'" data-l="'+l+'">'+U.carta(m.c,{pele:l?S.peleB:S.peleA})+(m.eq?'<u class="deq">×2</u>':'')+'</div>';}).join('');
  for(let i=L.mesa.length;i<K.max;i++)h+='<i class="dslot"></i>';return h;}
function postura(l,mostra){const L=S.L[l];if(!L.posOk)return '';if(!mostra)return '<span class="dchip">'+U.ico('olho')+'?</span>';
  return '<span class="dchip '+(L.postura==='atacar'?'atk':'grd')+'">'+U.ico(L.postura==='atacar'?'espada':'escudo')+(L.postura==='atacar'?'Atacar':'Guardar')+'</span>';}
function desenha(){if(!S)return;const a=S.L[0],b=S.L[1],m=K.mult(S.t),sel=ui.sel||[];
  let pv=null;if(ui.fase==='montar'&&sel.length)pv=pontos(a,S.t,a.mao.filter(c=>sel.includes(c.id)));else if(a.mesa.length)pv=pontos(a,S.t);
  const barra=(L,cls)=>'<div class="dbar '+cls+'"><i style="width:'+Math.max(0,Math.min(100,L.pag/K.pag*100))+'%"></i><b>'+U.ico('livro')+L.pag+'</b></div>'+(L.aposta?'<span class="dchip ap">'+U.ico('aposta')+L.aposta+'</span>':'');
  const mao=a.mao.map(c=>U.carta(c,{pele:S.peleA,cls:(sel.includes(c.id)?'sel':'')+(ui.fase==='centro'&&fig(c)&&a.centro.length<K.centro?' figc':'')})).join('');
  const bts=(ui.bts||[]).map((x,i)=>'<button class="bt'+(x.pri?' pri':'')+'" data-b="'+i+'"'+(x.off?' disabled':'')+'>'+(x.ico?U.ico(x.ico):'')+'<span>'+x.txt+'</span></button>').join('');
  q('#duelo').innerHTML=
   '<div class="dtop"><button class="bt ico" data-a="sair">'+U.ico('voltar')+'</button><h2>Duelo · turno '+S.t+'<small>aposta do turno '+K.blind(S.t)+'</small></h2><button class="bt ico" data-a="info">'+U.ico('info')+'</button></div>'+
   '<div class="dlado"><span class="dnome">'+esc(b.nome)+'</span>'+barra(b,'adv')+postura(1,ui.mostra)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(1)+'</div>'+
   '<div class="dlinha dmesa">'+linhaMesa(1)+'</div>'+
   '<div class="dmeio"><div class="dpl">'+(pv?'<span>'+esc(pv.nome)+'</span><b class="f">'+pv.soma+'</b><i>pontos</i>':'<span>Sua jogada</span><b class="f">0</b>')+'</div></div>'+
   '<div class="dlinha dmesa">'+linhaMesa(0)+'</div>'+
   '<div class="dlinha dcentro">'+linhaCentro(0)+'</div>'+
   '<div class="dlado"><span class="dnome">Você</span>'+barra(a,'eu')+postura(0,true)+'</div>'+
   '<div class="dmao" id="dMao">'+mao+'</div>'+
   '<div class="dprompt">'+(ui.txt||'')+'</div><div class="dbts">'+bts+'</div>';}
function diz(txt,bts,extra){ui=Object.assign({fase:ui.fase,sel:[],mostra:false},extra||{},{txt,bts:bts||[]});desenha();}
function pop(sel,txt,cls){const el=q(sel),app=q('#app');if(!el)return;const r=el.getBoundingClientRect(),b=app.getBoundingClientRect(),e=document.createElement('div');e.className='pop '+(cls||'d');e.textContent=txt;e.style.left=(r.left-b.left+r.width/2)+'px';e.style.top=(r.top-b.top)+'px';app.appendChild(e);setTimeout(()=>e.remove(),1100);}

function infoCarta(c,opcoes){const e=EF[c.n];const bts=(opcoes||[]).map((o,i)=>'<button class="bt'+(o.pri?' pri':'')+'" data-o="'+i+'">'+o.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="img" style="width:74px">'+U.carta(c,{pele:S.peleA})+'</div><div class="tx"><h3>'+e.letra+' · '+e.tipo+'</h3><p>'+esc(e.txt)+'</p><p class="adv">'+esc(e.quando)+' No embate, a figura ajuda a formar a jogada, mas vale 0 ponto.</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b)return;U.fechaFolha();opcoes[+b.dataset.o].fn();};}
// retrato da tela: tudo o que está à vista, em dados (vai junto com a observação e permite remontar a tela)
function retrato(){const id=c=>c.id,o=q('#dOver');return{v:VERSAO,t:S.t,vez:S.vez,fase:ui.fase||'',txt:ui.txt||'',bts:(ui.bts||[]).map(b=>b.txt),sel:ui.sel||[],rev:!!ui.rev,mostra:!!ui.mostra,
  L:S.L.map(L=>({nome:L.nome,pag:L.pag,aposta:L.aposta,postura:L.postura,posOk:!!L.posOk,largou:!!L.largou,mao:L.mao.map(id),centro:L.centro.map(x=>({id:x.c.id,t:x.t})),mesa:L.mesa.map(m=>({id:m.c.id,ab:!!m.ab,eq:!!m.eq}))})),
  painel:o?o.innerText.replace(/\s+/g,' ').slice(0,400):'',tela:[innerWidth,innerHeight],ua:navigator.userAgent.slice(0,140)};}
// remonta uma tela a partir de um retrato (para ler uma observação recebida)
function remonta(e){vivo++;pend=null;const carta=id=>({id,s:id[0],n:+id.slice(1)});
  S={t:e.t,vez:e.vez,rnd:P.rng(1),peleA:U.pele('terrania'),peleB:U.pele('mercantia',true),L:e.L.map(L=>({nome:L.nome,pl:'',pag:L.pag,aposta:L.aposta,postura:L.postura,posOk:L.posOk,largou:L.largou,deck:[],mao:L.mao.map(carta),centro:L.centro.map(x=>({c:carta(x.id),t:x.t})),mesa:L.mesa.map(m=>({c:carta(m.id),ab:m.ab,eq:m.eq}))}))};
  ui={fase:e.fase,txt:e.txt,bts:(e.bts||[]).map(t=>({txt:t})),sel:e.sel||[],rev:e.rev,mostra:e.mostra};desenha();}
const nota={txt:'',imgs:[],estado:null};try{nota.txt=localStorage.getItem('pkg_duelo_nota')||'';}catch(e){}
const FASES={blind:'aposta',postura:'postura',centro:'centro',troca:'troca',montar:'escolha das cartas',revelar:'revelação',fim:'resultado',acabou:'fim da partida'};
function encolhe(arq){return new Promise(r=>{const im=new Image(),u=URL.createObjectURL(arq);im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.6));};im.onerror=()=>{URL.revokeObjectURL(u);r('');};im.src=u;});}
function textoRegras(){return '<div class="leg" style="margin-top:8px">'+
  '<div>'+U.ico('cartas')+'<span>Os dois jogam igual: '+K.pag+' páginas, 8 cartas na mão, uma troca por turno e até 5 cartas no embate.</span></div>'+
  '<div>'+U.ico('aposta')+'<span>Todo turno começa com aposta obrigatória em páginas, que cresce: 5, 10, 15... Quem perde a comparação perde o que apostou; quem vence recebe de volta.</span></div>'+
  '<div>'+U.ico('espada')+'<span>Logo depois você escolhe a postura do turno, em segredo: atacar ou guardar. Posturas iguais: quem tem menos pontos leva o dano inteiro. Posturas diferentes: leva só a diferença.</span></div>'+
  '<div>'+U.ico('estrela')+'<span>Figura (A, J, Q, K) pode ir ao centro como relíquia. No embate ela ajuda a formar a jogada, mas vale 0 ponto. O 10 é carta comum.</span></div>'+
  '<div>'+U.ico('olho')+'<span>As cartas do embate começam viradas e abrem uma a uma, alternando: eu, você, você, eu... Depois da 1ª, da 3ª e da 5ª carta abre uma aposta: aumentar, pagar ou largar a mão.</span></div>'+
  '<div>'+U.ico('info')+'<span>Pontos = jogada + cartas numéricas que pontuam + centro. Não há multiplicador. Efeitos e números são provisórios.</span></div></div>';}
function regras(){nota.estado=retrato();
  const cx=U.folha('<h3 style="font-size:17px;color:var(--gold2)">Observações</h3><p style="margin:2px 0 8px;font:700 10.5px Inter;letter-spacing:.08em;color:var(--mut)">'+VERSAO+'</p>'+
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
  compra(eu,S.rnd);compra(ele,S.rnd);ui={fase:'blind',sel:[]};
  const b=K.blind(t);aposta(eu,b);aposta(ele,b);diz('Aposta obrigatória: '+b+' páginas de cada um');await pausa(1100);if(fora())return;
  // postura do turno, em segredo: atacar ou guardar
  ele.postura=IA.postura(ele,t,S.rnd);ele.posOk=true;ui.fase='postura';
  for(;;){diz('Postura deste turno: atacar ou guardar?',[{txt:'Guardar',ico:'escudo'},{txt:'Atacar',pri:true,ico:'espada'}]);const r=await espera();if(fora())return;if(r==='b0'||r==='b1'){eu.postura=r==='b1'?'atacar':'guardar';eu.posOk=true;break;}}
  // centro
  IA.centro(ele,t).forEach(c=>{ele.mao=ele.mao.filter(x=>x!==c);ele.centro.push({c,t});});
  ui.fase='centro';
  for(;;){const tem=eu.mao.some(fig)&&eu.centro.length<K.centro;if(!tem){diz('Centro');await pausa(500);if(fora())return;break;}
    diz('Toque em uma figura para pôr no centro',[{txt:'Seguir',pri:true,ico:'jogar'}]);const r=await espera();if(fora())return;if(r==='b0')break;}
  // troca
  const tr=IA.troca(ele,t),antes=ele.mao.length;ele.mao=ele.mao.filter(c=>!tr.includes(c));compra(ele,S.rnd,antes);
  ui.fase='troca';
  for(;;){const n=ui.sel?ui.sel.length:0;diz('Troca: escolha até '+K.trocaMax+' cartas',[{txt:n?'Trocar '+n:'Não trocar',pri:true,ico:'trocar'}],{sel:ui.sel||[]});const r=await espera();if(fora())return;
    if(r==='b0'){if(n){const antes=eu.mao.length;eu.mao=eu.mao.filter(c=>!ui.sel.includes(c.id));compra(eu,S.rnd,antes);}break;}}
  // montar o embate
  const ia=IA.monta(ele,t);ele.mao=ele.mao.filter(c=>!ia.cs.includes(c));ele.mesa=P.embaralha(ia.cs.map(c=>({c,ab:false})),S.rnd);
  ui.fase='montar';ui.sel=[];
  for(;;){const n=ui.sel.length;diz('Escolha até 5 cartas para o embate',[{txt:n?'Baixar '+n+(n>1?' cartas':' carta'):'Baixar',pri:true,ico:'jogar',off:!n}],{sel:ui.sel});const r=await espera();if(fora())return;
    if(r==='b0'&&n){const cs=eu.mao.filter(c=>ui.sel.includes(c.id));eu.mao=eu.mao.filter(c=>!ui.sel.includes(c.id));eu.mesa=cs.map(c=>({c,ab:false}));break;}}
  // revelar em ordem de cobra, com três apostas
  ui.fase='revelar';const v=S.vez,ordem=v===0?[0,1,1,0,0,1,1,0,0,1]:[1,0,0,1,1,0,0,1,1,0];let acabou=false;
  for(let k=0;k<ordem.length&&!acabou;k++){const l=ordem[k],L=S.L[l],resta=L.mesa.filter(m=>!m.ab);
    if(resta.length){if(l===1){diz('Ele revela...',[],{vez:1});await pausa(650);if(fora())return;resta[0].ab=true;
        const j=ele.centro.find(x=>x.c.n===11),alvo=equipaveis(ele,t).sort((x,y)=>val(y.c)-val(x.c))[0];if(j&&alvo&&val(alvo.c)>=7){alvo.eq=true;ele.centro=ele.centro.filter(x=>x!==j);}
        desenha();await pausa(450);}
      else{for(;;){diz(ui.equipa?'Toque na carta que recebe o equipamento':'Sua vez: toque em uma carta para revelar',[],{vez:0,rev:true,equipa:ui.equipa});const r=await espera();if(fora())return;if(r==='rev')break;}}}
    if(k===1||k===5||k===9){acabou=await janela(v);if(fora())return;}}
  // resultado
  const posA=eu.postura,posB=ele.postura,largou=eu.largou||ele.largou;if(!largou)S.L.forEach(L=>L.mesa.forEach(m=>{m.ab=true;}));
  ui={fase:'fim',sel:[],mostra:!largou};desenha();await pausa(700);if(fora())return;
  const res=resolve(S,true);S.ultimo={res,posA,posB};await mostraFim(res,posA,posB);if(fora())return;limpa(S);
  if(res.fim>=0){fimPartida(res.fim===0);return;}
  S.t++;S.vez=1-S.vez;turno();}
// uma janela de aposta: quem começou o turno fala primeiro; se passar, o outro pode aumentar. Devolve true se alguém largou a mão.
async function janela(v){const eu=S.L[0],ele=S.L[1],meu=vivo,forca=pontos(ele,S.t).soma,max=Math.min(eu.pag,ele.pag)-1;if(max<5)return false;
  const botao=async()=>{for(;;){const r=await espera();if(meu!==vivo)return -1;if(/^b\d$/.test(r))return +r.slice(1);}};
  // eu falo: devolve 'passou', false (aumentei e ele pagou) ou true (ele largou)
  const euFalo=async()=>{const op=K.aumentos.filter(x=>x<=max);diz('Aposta: aumentar ou passar?',[{txt:'Passar'}].concat(op.map(x=>({txt:'+'+x,ico:'aposta',pri:x===op[0]}))),{vez:0});
    const i=await botao();if(i<0)return true;if(!i)return 'passou';const x=op[i-1];aposta(eu,x);diz('Você aumentou '+x+'...',[],{vez:1});await pausa(800);if(meu!==vivo)return true;
    if(IA.paga(ele,forca,x,S.rnd)){aposta(ele,x);diz('Ele pagou',[],{vez:1});await pausa(650);return false;}ele.largou=true;diz('Ele largou a mão',[],{vez:1});await pausa(900);return true;};
  // ele fala: devolve 'passou', false (aumentou e eu paguei) ou true (larguei)
  const eleFala=async()=>{diz('Ele pensa...',[],{vez:1});await pausa(600);if(meu!==vivo)return true;const x=IA.abre(ele,forca,S.rnd,max);if(!x)return 'passou';aposta(ele,x);
    diz('Ele aumentou '+x+'. Pagar ou largar a mão?',[{txt:'Largar',ico:'correr'},{txt:'Pagar '+x,pri:true,ico:'aposta'}],{vez:0});const i=await botao();if(i<0)return true;if(i===1){aposta(eu,x);return false;}eu.largou=true;return true;};
  const r=await(v===0?euFalo():eleFala());if(r!=='passou')return r;const r2=await(v===0?eleFala():euFalo());return r2==='passou'?false:r2;}
function mostraFim(res,posA,posB){const m=res.mult,nomeP=p=>p==='atacar'?'Atacar':'Guardar';let h='<div class="painel"><h3>'+(res.venc===0?'Você venceu o turno':res.venc===1?'Ele venceu o turno':'Empate')+'</h3><div class="linhas">';
  if(res.largou>=0)h+='<div class="ln"><span>'+(res.largou===0?'Você largou a mão':'Ele largou a mão')+'</span><b>sem embate</b></div>';
  else{h+='<div class="ln"><span>Você · '+esc(res.p[0].nome)+' · '+nomeP(posA)+'</span><b>'+res.tot[0]+'</b></div><div class="ln"><span>Ele · '+esc(res.p[1].nome)+' · '+nomeP(posB)+'</span><b>'+res.tot[1]+'</b></div>';
    if(res.venc>=0)h+='<div class="ln"><span>'+(res.inteiro?'Posturas iguais: dano inteiro':'Posturas diferentes: só a diferença')+'</span><b>'+(res.venc===0?'ele':'você')+' −'+res.dano+'</b></div>';}
  if(res.venc>=0)h+='<div class="ln det"><span>aposta: '+(res.venc===0?'você recebe '+res.aposta[0]+' de volta, ele perde '+res.aposta[1]:'ele recebe '+res.aposta[1]+' de volta, você perde '+res.aposta[0])+'</span></div>';
  h+='</div><div class="bts"><button class="bt pri" data-b="0">Seguir</button></div></div>';
  ui.txt='';ui.bts=[];desenha();const o=document.createElement('div');o.id='dOver';o.innerHTML=h;q('#duelo').appendChild(o);return espera();}
function fimPartida(ganhei){ui={fase:'acabou',sel:[],mostra:true,txt:'',bts:[]};desenha();const o=document.createElement('div');o.id='dOver';
  o.innerHTML='<div class="painel"><h3'+(ganhei?'':' class="d"')+'>'+(ganhei?'Vitória':'Derrota')+'</h3><p>'+(ganhei?'O Grimório dele ficou sem páginas':'O seu Grimório ficou sem páginas')+' no turno '+S.t+'.</p><div class="bts"><button class="bt pri" data-a="novo">Jogar de novo</button></div></div>';q('#duelo').appendChild(o);}

function nova(){vivo++;const rnd=P.rng((Date.now()^(Math.random()*1e9))>>>0);
  S={t:1,vez:0,rnd,L:[novoLado('Você','terrania',rnd),novoLado('Guarda da Balança','mercantia',rnd)],peleA:U.pele('terrania'),peleB:U.pele('mercantia',true)};ui={fase:'',sel:[]};pend=null;G._duelo={S,K,get ui(){return ui;},retrato,remonta};turno();}
function toque(e){const t=e.target;if(!S)return;const a=t.closest('[data-a]');
  if(a){const k=a.dataset.a;if(k==='info')regras();else if(k==='novo')nova();else if(k==='sair')location.href='./';return;}
  const b=t.closest('[data-b]');if(b){resp('b'+b.dataset.b);return;}
  const eu=S.L[0],ct=t.closest('[data-ct]');
  if(ct){const l=+ct.dataset.l,x=S.L[l].centro.find(y=>y.c.id===ct.dataset.ct);if(!x)return;const op=[];
    if(l===0&&ui.rev&&!ui.equipa){if(x.c.n===14)op.push({txt:'Virar a postura',pri:true,fn:()=>{eu.postura=eu.postura==='atacar'?'guardar':'atacar';eu.centro=eu.centro.filter(y=>y!==x);desenha();pop('.dlado:last-of-type','postura virada','e');}});
      if(x.c.n===11&&equipaveis(eu,S.t).length)op.push({txt:'Equipar uma carta',pri:true,fn:()=>{ui.equipa=x;resp('eq');}});}
    if(l===0&&ui.fase==='centro'&&x.t===S.t)op.push({txt:'Voltar para a mão',fn:()=>{eu.centro=eu.centro.filter(y=>y!==x);eu.mao.push(x.c);resp('ct');}});
    infoCarta(x.c,op);return;}
  const mv=t.closest('[data-mv]');if(mv&&ui.rev&&!ui.equipa&&pend){eu.mesa[+mv.dataset.mv].ab=true;resp('rev');return;}
  const ma=t.closest('[data-ma]');if(ma&&ui.equipa&&+ma.dataset.l===0){const m=eu.mesa[+ma.dataset.ma];if(m&&equipaveis(eu,S.t).includes(m)){m.eq=true;eu.centro=eu.centro.filter(y=>y!==ui.equipa);ui.equipa=null;resp('eqok');}return;}
  const c=t.closest('#dMao .carta');if(!c)return;const id=c.dataset.id,carta=eu.mao.find(x=>x.id===id);if(!carta)return;
  if(ui.fase==='centro'){if(fig(carta)&&eu.centro.length<K.centro)infoCarta(carta,[{txt:'Colocar no centro',pri:true,fn:()=>{eu.mao=eu.mao.filter(x=>x!==carta);eu.centro.push({c:carta,t:S.t});resp('ct');}}]);return;}
  if(ui.fase==='troca'||ui.fase==='montar'){const lim=ui.fase==='troca'?K.trocaMax:K.max,i=ui.sel.indexOf(id);if(i>=0)ui.sel.splice(i,1);else if(ui.sel.length<lim)ui.sel.push(id);resp('sel');}}
function inicia(){const t=U.tela('duelo','<div id="duelo"></div>',{id:'tDuelo',escuro:true,fundo:'ui/mesa.webp'});t.addEventListener('click',toque);nova();if(!/[?&]rapido=1/.test(location.search))regras();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})(typeof window!=='undefined'?window:globalThis);
