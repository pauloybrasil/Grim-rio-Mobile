// Poker do Grimório · motor do jogo (regras puras, sem tela)
// Roda no navegador e no Node (para os testes). Lê os números de dados.js.
(function(G){
const D=G.PKD||require('./dados.js'),C=D.CFG,P={};
const NA=D.ORDEM_NAIPES,cor=s=>D.NAIPES[s].cls;

// ---------- sorteio ----------
P.rng=seed=>{let a=(seed>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
P.embaralha=(v,rnd)=>{for(let i=v.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[v[i],v[j]]=[v[j],v[i]];}return v;};
// baralho completo: 2 a 10, Valete (11), Dama (12), Rei (13) e Ás (14). q = quantos baralhos juntos (1 ou 2)
P.baralho=q=>{const b=[];for(let k=1;k<=(q||1);k++)for(const s of NA)for(let n=2;n<=14;n++)b.push({id:s+n+(k>1?'.'+k:''),n,s});return b;};
// fichas de cada carta: o número dela; Valete, Dama e Rei valem 10; o Ás vale 11
P.fichas=n=>n<=10?n:n===14?11:10;
const baseId=id=>id.split('#')[0];

// ---------- avaliar a jogada ----------
function avaliaFixo(cs){
  const n=cs.length;if(!n)return{j:-1,pts:[]};
  const porN={};cs.forEach((c,i)=>(porN[c.n]=porN[c.n]||[]).push(i));
  const g=Object.values(porN).sort((a,b)=>b.length-a.length||cs[b[0]].n-cs[a[0]].n);
  const flush=n===5&&cs.every(c=>c.s===cs[0].s);
  const ns=[...new Set(cs.map(c=>c.n))].sort((a,b)=>a-b);
  // Fileira: 5 números seguidos; o Ás fecha por cima (10 a Ás) ou por baixo (Ás a 5)
  const seq=n===5&&ns.length===5&&(ns[4]-ns[0]===4||ns.join(',')==='2,3,4,5,14');
  const todos=cs.map((_,i)=>i);
  if(g[0].length>=5)return{j:9,pts:todos};
  if(seq&&flush)return{j:8,pts:todos};
  if(g[0].length>=4)return{j:7,pts:g[0].slice(0,4)};
  if(g[0].length===3&&g[1]&&g[1].length>=2)return{j:6,pts:[...g[0],...g[1].slice(0,2)]};
  if(flush)return{j:5,pts:todos};
  if(seq)return{j:4,pts:todos};
  if(g[0].length===3)return{j:3,pts:g[0].slice()};
  if(g[0].length===2&&g[1]&&g[1].length===2)return{j:2,pts:[...g[0],...g[1]]};
  if(g[0].length===2)return{j:1,pts:g[0].slice()};
  let m=0;cs.forEach((c,i)=>{if(c.n>cs[m].n)m=i;});return{j:0,pts:[m]};
}
const soma=(r,cs)=>r.pts.reduce((a,i)=>a+cs[i].n,0);
// com miragens (cartas w): testa todas as cartas possíveis e fica com a melhor jogada
P.avalia=function(cs){
  let wi=[];cs.forEach((c,i)=>{if(c.w)wi.push(i);});
  if(!wi.length){const r=avaliaFixo(cs);r.cartas=cs;r.soma=soma(r,cs);return r;}
  wi=wi.slice(0,2);
  let best=null;const arr=cs.map(c=>({...c}));
  const rec=k=>{if(k===wi.length){const r=avaliaFixo(arr),s=soma(r,arr),key=r.j*1000+s;if(!best||key>best.key)best={key,r,s,arr:arr.map(c=>({...c}))};return;}
    for(const s of NA)for(let n=14;n>=2;n--){arr[wi[k]].n=n;arr[wi[k]].s=s;rec(k+1);}};
  rec(0);best.r.cartas=best.arr;best.r.soma=best.s;return best.r;
};
// melhor jogada de 5 entre as cartas dadas (usado pelo adversário)
P.melhor5=function(cs){let best=null;const n=cs.length,ix=[];
  const rec=(st,k)=>{if(k===Math.min(5,n)){const sel=ix.map(i=>cs[i]),r=avaliaFixo(sel),s=soma(r,sel),key=r.j*1000+s;if(!best||key>best.key)best={key,j:r.j,soma:s,ix:ix.slice(),pts:r.pts.slice()};return;}
    for(let i=st;i<n;i++){ix.push(i);rec(i+1,k+1);ix.pop();}};
  rec(0,0);return best;};

// ---------- trilha / corrida ----------
P.novaRun=function(pl,modo,seed,baralhos){const p=D.PL[pl];
  const R={modo:modo||'livre',pl,seed:seed||((Math.random()*2**31)|0),pagMax:C.paginas+(pl==='aurea'?30:0),moedas:C.moedasIniciais,
    rels:[],niv:Array(10).fill(0),bonus:{},perdidas:0,vit:0,mesa:0,naipe:p.naipe,bar:baralhos===2?2:1};
  R.pag=R.pagMax;return R;};
P.nivelPag=L=>L<=8?C.mesaPag[L-1]:Math.round(C.mesaPag[7]*Math.pow(C.crescePag,L-8)/10)*10;
P.nivelAtk=L=>L<=8?C.mesaAtk[L-1]:C.mesaAtk[7]+C.cresceAtk*(L-8);

// relíquias que valem para o jogador nesta mesa (as dele + as roubadas ou copiadas)
P.minhas=function(R,M){const v=R.rels.map((r,i)=>({id:r.id,def:D.REL[r.id],st:r,i,temp:false}));
  if(M)M.temp.forEach((t,k)=>v.push({id:t.id,def:D.REL[t.id],st:t,i:R.rels.length+k,temp:true}));return v;};
function flag(R,M,f){for(const r of P.minhas(R,M))for(const o of r.def.p)if(o.k==='FLAG'&&o.f===f)return o;return null;}
function ops(R,M,k){const v=[];for(const r of P.minhas(R,M))for(const o of r.def.p)if(o.k===k)v.push({o,r});return v;}
// regras do adversário (vêm das relíquias que ele segura)
P.regra=function(M,k){if(M.anulada)return 0;let t=0,b=null;for(const id of M.adv.rels){const ini=D.REL[id].ini;if(ini[0]===k){if(typeof ini[1]==='number')t+=Math.abs(ini[1]);else b=ini[1]||true;}}return b||t;};

function conta(per,x){switch(per){case undefined:case null:return 1;
  case'carta':return x.sc.length;case'carta3':return Math.max(0,x.sc.length-2);
  case'C':case'O':case'E':case'P':return x.sc.filter(c=>c.s===per).length;
  case'naipes':return new Set(x.sc.map(c=>c.s)).size;case'mao':return x.sobra;
  case'desc':return x.M.descN;case'rod':return x.M.rod;case'rod0':return x.M.rod-1;
  case'moedas3':return Math.floor(x.R.moedas/3);case'falta15':return Math.floor((x.R.pagMax-x.R.pag)/15);
  case'falta10':return Math.floor((x.R.pagMax-x.R.pag)/10);case'pag25':return Math.floor(x.R.pag/25);
  case'cem':return x.M.cemN;case'cem6':return Math.floor(x.M.cemN/6);case'rel':return x.R.rels.length;
  case'vit':return x.R.vit;case'perd25':return Math.floor(x.R.perdidas/25);case'usadas':return x.M.usadas;
  case'esc':return x.M.escudo;case'maoO':return x.M.mao.filter(c=>c.s==='O').length;}return 0;}
function cond(se,x){if(!se)return true;
  if(se.startsWith('j:'))return se.slice(2).split(',').map(Number).includes(x.j);
  if(se.startsWith('j>='))return x.j>=+se.slice(3);
  if(se==='n<=2')return x.n>0&&x.n<=2;if(se==='sofreu')return!!x.M.sofreuAnt;
  if(se==='metade')return x.R.pag*2<=x.R.pagMax;if(se==='advmetade')return x.M.adv.pag*2<=x.M.adv.pagMax;
  if(se==='esc')return x.M.escudo>0;if(se==='esc10')return x.M.escudo>=10;
  if(se==='vodu'){const ab=P.abertas(x.R,x.M).map(i=>x.M.adv.mao[i].n);return x.jog.some(c=>ab.includes(c.n));}
  return false;}
function valor(o,x){const c=conta(o.per,x);let v=o.v<1&&o.v>0?Math.floor(o.v*c):o.v*c;if(o.max!=null)v=Math.min(o.max,v);return v;}
const ctx0=(R,M)=>({R,M,sc:[],jog:[],n:0,j:-1,sobra:M.mao.length});

// ---------- mesa ----------
// cfg: {L, adv:{nome,pl,rels:[],chefe}, aposta:bool, campo:bool, online:bool}
P.novaMesa=function(R,cfg){
  const rnd=P.rng(R.seed+R.mesa*7919+17+(R.tent||0)*104729);R.mesa++;
  const M={L:cfg.L,cfg,rnd,rod:0,rodMax:C.rodadas,deck:P.embaralha(P.baralho(R.bar),rnd),descarte:[],cemN:0,descN:0,mao:[],esporos:0,usadas:0,
    temp:[],anulada:false,aposta:{usada:false,valor:0,rod:0},explodiu:false,errou:false,sofreuAnt:false,ultInt:'',fim:null,seq:0,escudo:0,escResto:0,
    mb:{mult:0,fichas:0,marca:0,atkadv:0,decai:false,decaiN:0,ferida:0,escudo:0,veu:0,ignea:0},buffs:{},
    adv:{nome:cfg.adv.nome,pl:cfg.adv.pl,rels:(cfg.adv.rels||[]).slice(),chefe:!!cfg.adv.chefe,deck:[],mao:[],jog:{j:0,soma:0},ab:[]}};
  if(cfg.deck){const topo=[];cfg.deck.forEach(id=>{const k=M.deck.findIndex(c=>c.id===id);if(k>=0)topo.push(M.deck.splice(k,1)[0]);});M.deck=M.deck.concat(topo.reverse());}
  R.rels.forEach(r=>{r.usado=false;r.g=0;});
  let padv=0;ops(R,M,'PADV').forEach(({o})=>padv+=o.v);
  const A=M.adv;A.pagMax=Math.max(10,Math.round((cfg.pag||P.nivelPag(cfg.L))*(1+P.regra(M,'pag')/100)*(1-Math.min(60,padv)/100)*(1-(cfg.alivio||0)/100)));A.pag=A.pagMax;A.atk=cfg.atk||P.nivelAtk(cfg.L);
  const ev=[];
  if(flag(R,M,'diario')&&A.rels.length){M.temp.push({id:A.rels[0],usado:false,g:0});ev.push({t:'info',txt:'Você copiou '+D.REL[A.rels[0]].nome+'.'});}
  if(flag(R,M,'codigo')){const ids=P.embaralha(M.deck.map(c=>c.id),rnd).slice(0,4);ids.forEach(id=>R.bonus[id]=(R.bonus[id]||0)+5);ev.push({t:'modulo',ids,v:5});}
  iniciaRodada(R,M,ev);return{M,ev};};

function compra1(M){if(!M.deck.length){if(!M.descarte.length)return null;M.deck=P.embaralha(M.descarte,M.rnd);M.descarte=[];}const c=M.deck.pop();delete c.w;delete c.presa;M.mao.push(c);return c;}
P.tamMao=function(R,M){let n=C.mao+(R.pl==='arcania'?1:0)-(P.regra(M,'mao')?1:0);const x=ctx0(R,M);ops(R,M,'MAO').forEach(({o})=>{if(cond(o.se,x))n+=o.v;});return Math.max(5,n);};
P.descMax=(R,M)=>1+ops(R,M,'DESC').reduce((a,{o})=>a+o.v,0);
P.abertas=function(R,M){if(R.pl==='arcania'||M.buffs.ve)return[0,1,2,3,4];if(P.regra(M,'cego'))return[];return M.adv.ab;};
P.proximas=(M,n)=>M.deck.slice(-n).reverse();
// golpe que o adversário vai dar nesta rodada (para mostrar na tela antes de jogar)
P.ataque=function(R,M){const A=M.adv;let atk=A.atk+P.regra(M,'atk')-M.mb.atkadv-M.mb.decaiN;const x=ctx0(R,M);ops(R,M,'ATK').forEach(({o})=>atk+=valor(o,x));atk=Math.max(0,atk);
  if(P.regra(M,'furia')&&A.pag*2<=A.pagMax)atk*=2;if(A.int==='roubar')atk=Math.ceil(atk/2);if(M.mb.veu>0)atk=Math.ceil(atk/2);return atk;};
// escudo que vale de verdade contra o golpe (dobro, metade, furado)
P.escudoVale=function(R,M){const fat=(flag(R,M,'esc2x')?2:1)*(flag(R,M,'esc_meio')?.5:1);let ef=Math.floor(M.escudo*fat);if(P.regra(M,'fura'))ef=Math.floor(ef/2);return ef;};
P.rivalDe=s=>D.NAIPES[s].rival;

function perdePag(R,M,n,de,ev){n=Math.max(0,Math.round(n));if(!n)return 0;n=Math.min(n,R.pag);R.pag-=n;R.perdidas+=n;M.perdaRod=(M.perdaRod||0)+n;
  ev.push({t:'perde',v:n,de,pag:R.pag});
  const c=flag(R,M,'contrato');if(c&&M.adv.pag>0)direto(R,M,c.v*M.L*n,'Contrato Primordial',ev,true);
  if(de!=='pago')P.minhas(R,M).forEach(r=>r.def.p.forEach(o=>{if(o.k==='CRESCE'&&o.quando==='dano_recebido'){r.st.g=(r.st.g||0)+o.v;ev.push({t:'cresce',i:r.i,v:o.v});}}));
  if(R.pag<=0&&!M.fim){M.fim='derrota';ev.push({t:'fim',res:'derrota',motivo:'paginas'});}
  return n;}
function direto(R,M,v,de,ev,cru){v=Math.round(v*(!cru&&flag(R,M,'dano2x')?2:1));if(v<=0)return;if(M.cfg.online){M.onPts=(M.onPts||0)+v;ev.push({t:'direto',v,de,adv:0});return;}if(M.adv.pag<=0)return;v=Math.min(v,M.adv.pag);M.adv.pag-=v;ev.push({t:'direto',v,de,adv:M.adv.pag});checaAdv(R,M,ev);}
function checaAdv(R,M,ev){const A=M.adv;
  if(A.pag<=0&&!M.fim){M.fim='vitoria';ev.push({t:'fim',res:'vitoria'});return;}
  const ex=P.regra(M,'explode');if(ex&&!M.explodiu&&A.pag*2<=A.pagMax&&!M.fim){M.explodiu=true;ev.push({t:'info',txt:'Ele explode!'});perdePag(R,M,ex,'explode',ev);}}
function cura(R,v,ev){v=Math.min(Math.round(v),R.pagMax-R.pag);if(v>0){R.pag+=v;ev.push({t:'cura',v,pag:R.pag});}}
function moeda(R,v,ev){if(!v)return;R.moedas=Math.max(0,R.moedas+v);ev.push({t:'moeda',v,moedas:R.moedas});}
function cresce(R,M,quando,vezes,ev){P.minhas(R,M).forEach(r=>r.def.p.forEach(o=>{if(o.k==='CRESCE'&&o.quando===quando){const antes=r.st.g||0;let g=antes+o.v*vezes;if(o.max!=null)g=Math.min(o.max,g);r.st.g=g;if(g>antes)ev.push({t:'cresce',i:r.i,v:g-antes});}}));}

function iniciaRodada(R,M,ev){
  M.rod++;M.perdaRod=0;M.descUsos=0;
  M.buffs={mult:0,xmult:1,fichasCarta:0,dobro:false,fichasPor:[],multPor:[],surto:0,imune:false,reflete:0,travado:false,semEscudo:false,inveja:false,ouroCarta:false,ve:false,pacto:0};
  M.mao=M.mao.filter(c=>!c.tmp);M.mao.forEach(c=>{delete c.w;delete c.presa;});
  const novas=[];while(M.mao.length<P.tamMao(R,M)){const c=compra1(M);if(!c)break;novas.push(c.id);}
  // escudo da rodada
  const x=ctx0(R,M);let esc=(flag(R,M,'esc_carry')?M.escResto:0)+M.mb.escudo+(R.pl==='ignea'?6:0);
  ops(R,M,'ESC').forEach(({o})=>esc+=valor(o,x));M.escudo=esc;
  // adversário: mão, jogada e intenção
  const A=M.adv;if(A.deck.length<7)A.deck=P.embaralha(P.baralho(),M.rnd);
  const sete=A.deck.splice(-7),b=P.melhor5(sete);A.mao=b.ix.map(i=>sete[i]);A.jog={j:b.j,soma:b.soma,pts:b.pts};
  const ord=P.embaralha([0,1,2,3,4],M.rnd);A.ab=ord.slice(0,2).sort();
  let it='atacar';if(!M.cfg.online){const r=M.rnd();
    if(P.regra(M,'sempre')||(M.ultInt&&M.ultInt!=='atacar'))it='atacar';else it=r<.5?'atacar':r<.76?'proteger':(R.moedas>0?'roubar':'atacar');
    if(M.rod===1&&M.L===1)it='atacar';
    if(M.cfg.ints&&M.cfg.ints[M.rod-1])it=M.cfg.ints[M.rod-1];}
  A.int=it;M.ultInt=it;
  if(flag(R,M,'pri_trava')&&M.rod===1)M.buffs.travado=true;
  M.campo=M.cfg.campo?NA[Math.floor(M.rnd()*4)]:null;
  ev.push({t:'rodada',rod:M.rod,campo:M.campo,int:it,escudo:M.escudo,novas});
  // efeitos de começo de rodada
  const ven=P.regra(M,'veneno');if(ven)perdePag(R,M,ven,'veneno',ev);
  if(flag(R,M,'garra')&&R.pag>2)perdePag(R,M,2,'pago',ev);
  const vf=flag(R,M,'veneno');if(vf)direto(R,M,vf.v*M.L,'Ferrão Parasita',ev);
  const livres=()=>M.mao.filter(c=>!c.w&&!c.presa);
  if(R.pl==='saharion'){const l=livres();if(l.length){const c=l[Math.floor(M.rnd()*l.length)];c.w=true;ev.push({t:'marca',id:c.id,tipo:'miragem'});}}
  if(flag(R,M,'oasis')&&M.rod%2===0){const l=livres();if(l.length){const c=l[Math.floor(M.rnd()*l.length)];c.w=true;ev.push({t:'marca',id:c.id,tipo:'miragem'});}}
  if(P.regra(M,'prende')){const l=livres();if(l.length){const c=l[Math.floor(M.rnd()*l.length)];c.presa=true;ev.push({t:'marca',id:c.id,tipo:'presa'});}}
}

// ---------- descartar ----------
function tira(M,ids){const out=[];ids.forEach(id=>{const k=M.mao.findIndex(c=>c.id===id);if(k>=0)out.push(M.mao.splice(k,1)[0]);});return out;}
function aoDescartar(R,M,cs,ev){const n=cs.length;cs.forEach(c=>{if(!c.tmp)M.descarte.push(c);});M.cemN+=n;M.descN+=n;
  if(R.pl==='micora')M.esporos+=n;
  const g=flag(R,M,'granada');if(g)direto(R,M,g.v*M.L*n,'Granada',ev);
  const e=P.regra(M,'espinho');if(e)perdePag(R,M,e*n,'espinho',ev);}
function podeDesc(R,M,ids){return!M.fim&&M.descUsos<P.descMax(R,M)&&ids.length>=1&&ids.length<=5&&ids.every(id=>{const c=M.mao.find(k=>k.id===id);return c&&!c.presa;});}
P.trocar=function(R,M,ids){if(!podeDesc(R,M,ids))return null;const ev=[],cs=tira(M,ids);M.descUsos++;aoDescartar(R,M,cs,ev);
  const novas=[];for(let i=0;i<cs.length;i++){const c=compra1(M);if(c)novas.push(c.id);}ev.unshift({t:'troca',saem:ids,novas});return ev;};
P.escudar=function(R,M,ids){if(!podeDesc(R,M,ids))return null;const ev=[],cs=tira(M,ids);M.descUsos++;
  const por=P.regra(M,'fraco')?2:C.escudoCarta;M.escudo+=por*cs.length;ev.push({t:'escudo',saem:ids,v:por*cs.length,total:M.escudo});
  aoDescartar(R,M,cs,ev);cresce(R,M,'desc_escudo',cs.length,ev);return ev;};

// ---------- relíquias de uso ----------
P.podeUsar=function(R,M,i,ids){const r=P.minhas(R,M)[i];if(!r||!r.def.u||r.st.usado||M.fim)return'Não dá para usar agora.';const u=r.def.u,c=u.custo||{};
  if(c.pag&&R.pag<=c.pag)return'Faltam páginas para pagar.';if(c.moedas&&R.moedas<c.moedas)return'Faltam moedas.';
  const precisa={coringa:[1,1],copia:[1,1],devora:[1,u.n],detona:[1,u.n],queima:[1,u.n],fichas_perm:[1,u.n],troca:[1,5]}[u.k];
  if(precisa){if(ids.length<precisa[0]||ids.length>precisa[1])return precisa[1]===1?'Escolha 1 carta antes.':`Escolha de 1 a ${precisa[1]} cartas antes.`;
    if(ids.some(id=>{const k=M.mao.find(z=>z.id===id);return!k||k.presa;}))return'Carta presa não pode ser usada.';}
  if((u.k==='anula'||u.k==='abordagem')&&(!M.adv.rels.length||M.anulada))return'O adversário não tem relíquia ativa.';
  if(u.k==='levanta'&&!M.descarte.length)return'O cemitério está vazio.';
  if(u.k==='esc_mult'&&M.escudo<3)return'Você precisa de 3 de escudo ou mais.';
  return'';};
P.usar=function(R,M,i,ids){ids=ids||[];if(P.podeUsar(R,M,i,ids))return null;const r=P.minhas(R,M)[i],u=r.def.u,ev=[{t:'uso',i,id:r.id}],B=M.buffs,L=M.L,x=ctx0(R,M);
  r.st.usado=true;M.usadas++;
  if(u.custo){if(u.custo.pag)perdePag(R,M,u.custo.pag,'pago',ev);if(u.custo.moedas)moeda(R,-u.custo.moedas,ev);}
  switch(u.k){
   case'cura':cura(R,u.v,ev);break;
   case'moedas':moeda(R,u.v,ev);break;
   case'moedas_por':moeda(R,Math.max(u.min||0,conta(u.per,x)),ev);break;
   case'dano':{let v=u.v*L;if(u.exec&&M.adv.pag*2<=M.adv.pagMax)v*=u.exec;direto(R,M,v,r.def.nome,ev);break;}
   case'dano_pct':direto(R,M,M.adv.pagMax*u.v/100,r.def.nome,ev);break;
   case'dano_pct_resta':direto(R,M,M.adv.pag*u.v/100,r.def.nome,ev);break;
   case'escudo':M.escudo+=u.v;ev.push({t:'escudo',v:u.v,total:M.escudo});break;
   case'escudo_mesa':M.mb.escudo+=u.v;M.escudo+=u.v;ev.push({t:'escudo',v:u.v,total:M.escudo});break;
   case'mult':{let v=u.v;if(u.pri&&M.rod===1)v=u.pri;if(u.metade&&R.pag*2<=R.pagMax)v=u.metade;B.mult+=v;break;}
   case'xmult':B.xmult*=u.v;if(u.sem_escudo){M.escudo=0;B.semEscudo=true;ev.push({t:'escudo',v:0,total:0});}break;
   case'mult_por':B.multPor.push({v:u.v,per:u.per,pag:u.pag_carta||0});break;
   case'fichas_por':B.fichasPor.push({v:u.v,per:u.per});break;
   case'fichas_carta':B.fichasCarta+=u.v;break;
   case'fichas_mesa':M.mb.fichas+=u.v;break;
   case'dobro':B.dobro=true;break;
   case'compra':{const nv=[];for(let k=0;k<u.v;k++){const c=compra1(M);if(c)nv.push(c.id);}if(u.mult)B.mult+=u.mult;ev.push({t:'troca',saem:[],novas:nv});break;}
   case'troca':{const cs=tira(M,ids);aoDescartar(R,M,cs,ev);const nv=[];cs.forEach(()=>{const c=compra1(M);if(c)nv.push(c.id);});ev.push({t:'troca',saem:ids,novas:nv});if(u.cura)cura(R,u.cura*cs.length,ev);break;}
   case'maonova':{const cs=M.mao.splice(0).filter(c=>!c.tmp);M.deck.push(...cs);P.embaralha(M.deck,M.rnd);const nv=[];for(let k=0;k<P.tamMao(R,M);k++){const c=compra1(M);if(c)nv.push(c.id);}ev.push({t:'troca',saem:cs.map(c=>c.id),novas:nv});break;}
   case'anula':M.anulada=true;ev.push({t:'info',txt:'A relíquia do adversário perdeu o efeito.'});if(u.dano)direto(R,M,u.dano*L,r.def.nome,ev);break;
   case'abordagem':{const id=M.adv.rels[0];M.anulada=true;M.temp.push({id,usado:false,g:0});ev.push({t:'info',txt:'Você tomou '+D.REL[id].nome+'.'});break;}
   case'trava':B.travado=true;break;
   case'imune':B.imune=true;break;
   case'reflete':B.reflete=u.v;break;
   case'veu':M.mb.veu=u.v;break;
   case'atkadv':M.mb.atkadv+=u.v;break;
   case'decai':M.mb.decai=true;break;
   case'marca':M.mb.marca+=u.v;break;
   case'ferida':M.mb.ferida+=u.v;break;
   case'surto':B.surto+=u.v;break;
   case'inveja':B.inveja=true;break;
   case've':B.ve=true;if(u.moedas)moeda(R,u.moedas,ev);break;
   case'ouro_carta':B.ouroCarta=true;break;
   case'rodada_extra':M.rodMax++;ev.push({t:'info',txt:'Esta rodada não conta.'});break;
   case'coringa':{const c=M.mao.find(z=>z.id===ids[0]);c.w=true;ev.push({t:'marca',id:c.id,tipo:'miragem'});break;}
   case'cria_coringa':{const c={id:'W#'+(++M.seq),n:5,s:R.naipe,w:true,tmp:true};M.mao.push(c);ev.push({t:'troca',saem:[],novas:[c.id]});break;}
   case'copia':{const o=M.mao.find(z=>z.id===ids[0]),c={...o,id:baseId(o.id)+'#'+(++M.seq),tmp:true};delete c.presa;M.mao.push(c);ev.push({t:'troca',saem:[],novas:[c.id]});break;}
   case'devora':{const cs=tira(M,ids);aoDescartar(R,M,cs,ev);M.mb.mult+=u.v*cs.length;ev.push({t:'troca',saem:ids,novas:[]});if(u.pag)perdePag(R,M,u.pag*cs.length,'pago',ev);break;}
   case'detona':{const cs=tira(M,ids);aoDescartar(R,M,cs,ev);ev.push({t:'troca',saem:ids,novas:[]});direto(R,M,cs.reduce((a,c)=>a+u.v*P.fichas(c.n)*L,0),r.def.nome,ev);break;}
   case'queima':{const cs=tira(M,ids);aoDescartar(R,M,cs,ev);ev.push({t:'troca',saem:ids,novas:[]});direto(R,M,u.v*L*cs.length,r.def.nome,ev);break;}
   case'bomba':{const fora=M.mao.filter(c=>!ids.includes(c.id)&&!c.presa).map(c=>c.id),cs=tira(M,fora);aoDescartar(R,M,cs,ev);ev.push({t:'troca',saem:fora,novas:[]});direto(R,M,u.v*L*cs.length,r.def.nome,ev);break;}
   case'fichas_perm':ids.forEach(id=>{const b=baseId(id);R.bonus[b]=(R.bonus[b]||0)+u.v;});ev.push({t:'modulo',ids,v:u.v});break;
   case'fichas_perm_mao':{const l=M.mao.filter(c=>!c.tmp).map(c=>c.id);l.forEach(id=>R.bonus[id]=(R.bonus[id]||0)+u.v);ev.push({t:'modulo',ids:l,v:u.v});break;}
   case'recarga':P.minhas(R,M).forEach(o=>{if(o.i!==i)o.st.usado=false;});break;
   case'levanta':{const top=M.descarte.slice().sort((a,b)=>b.n-a.n).slice(0,u.v),nv=[];top.forEach(c=>{M.descarte.splice(M.descarte.indexOf(c),1);delete c.w;delete c.presa;M.mao.push(c);nv.push(c.id);});ev.push({t:'troca',saem:[],novas:nv});break;}
   case'esc_mult':{const g=Math.floor(M.escudo/3);B.mult+=g;M.escudo=0;ev.push({t:'escudo',v:0,total:0});break;}
  }
  return ev;};
// poder de Inférnia: paga 5 páginas, +2 no multiplicador nesta rodada (até 3 vezes)
P.pacto=function(R,M){if(R.pl!=='infernia'||M.fim||M.buffs.pacto>=3||R.pag<=5)return null;const ev=[];M.buffs.pacto++;M.buffs.mult+=2;perdePag(R,M,5,'pago',ev);return ev;};
P.apostar=function(R,M,v){if(!M.cfg.aposta||M.aposta.usada||M.fim||v<1||v>5||R.moedas<v)return null;M.aposta={usada:true,valor:v,rod:M.rod};R.moedas-=v;return[{t:'moeda',v:-v,moedas:R.moedas}];};

// ---------- pontuação ----------
// devolve {j,nome,F,M,total,passos:[...],pts:[ids],cartas}; seco=true não mexe em nada
P.pontua=function(R,M,ids){
  const sel=ids.map(id=>M.mao.find(c=>c.id===id)).filter(Boolean);if(!sel.length)return null;
  const r=P.avalia(sel),cs=r.cartas,sc=r.pts.map(i=>cs[i]),B=M.buffs,J=D.JOGADAS,ps=[];
  let jb=r.j;if(B.inveja&&M.adv.jog.j>r.j)jb=M.adv.jog.j;
  let F=J[jb].f+R.niv[jb]*C.melhoria.f,Mu=J[jb].m+R.niv[jb]*C.melhoria.m;
  ps.push({t:'base',j:r.j,jb,nome:J[r.j].nome,F,M:Mu});
  const x={R,M,sc,jog:cs,n:sel.length,j:r.j,sobra:M.mao.length-sel.length};
  const bloq=P.regra(M,'bloq');
  sc.forEach(c=>{let f=P.fichas(c.n)+(R.bonus[baseId(c.id)]||0);
    if(R.pl==='brasao'&&sc.some(o=>o!==c&&o.n===c.n))f+=6;
    if(R.pl==='feralia'&&sc.some(o=>o!==c&&cor(o.s)===cor(c.s)))f+=3;
    if(R.pl==='terrania'&&sc.some(o=>o!==c&&o.s===c.s))f+=5;
    f+=B.fichasCarta;if(B.dobro)f*=2;
    if(M.campo){if(c.s===M.campo)f+=C.campo.bom;else if(c.s===P.rivalDe(M.campo))f+=C.campo.ruim;}
    if(bloq===c.s)f=0;f=Math.max(0,f);F+=f;ps.push({t:'carta',id:c.id,f,F,M:Mu});});
  const bon=(de,f,m)=>{if(!f&&!m)return;F+=f||0;Mu+=m||0;ps.push({t:'bonus',de,f:f||0,m:m||0,F,M:Mu});};
  if(R.pl==='micora'&&M.esporos)bon({tipo:'planeta'},2*M.esporos,0);
  if(R.pl==='ossario'&&M.cemN)bon({tipo:'planeta'},M.cemN,0);
  if(R.pl==='ignea'&&M.mb.ignea)bon({tipo:'planeta'},0,M.mb.ignea);
  if(M.mb.fichas||M.mb.mult)bon({tipo:'mesa'},M.mb.fichas,M.mb.mult);
  let bf=0,bm=B.mult;B.fichasPor.forEach(o=>bf+=o.v*conta(o.per,x));B.multPor.forEach(o=>bm+=o.v*conta(o.per,x));
  if(bf||bm)bon({tipo:'rodada'},bf,bm);
  const xs=[];
  P.minhas(R,M).forEach(rel=>{let f=0,m=0;rel.def.p.forEach(o=>{if(!cond(o.se,x))return;
      if(o.k==='F')f+=valor(o,x);else if(o.k==='M')m+=valor(o,x);else if(o.k==='X')xs.push({i:rel.i,x:o.v});else if(o.k==='XF')xs.push({i:rel.i,xf:o.v});
      else if(o.k==='CRESCE'&&rel.st.g){if(o.alvo==='M')m+=rel.st.g;else f+=rel.st.g;}});
    if(f||m)bon({tipo:'rel',i:rel.i,id:rel.id},f,m);});
  if(P.regra(M,'mult')&&Mu>1){Mu=Math.max(1,Mu-1);ps.push({t:'bonus',de:{tipo:'regra'},f:0,m:-1,F,M:Mu});}
  xs.forEach(o=>{if(o.xf){F=Math.round(F*o.xf);ps.push({t:'bonus',de:{tipo:'rel',i:o.i},xf:o.xf,F,M:Mu});}});
  xs.forEach(o=>{if(o.x){Mu=Math.round(Mu*o.x*10)/10;ps.push({t:'bonus',de:{tipo:'rel',i:o.i},x:o.x,F,M:Mu});}});
  if(B.xmult!==1){Mu=Math.round(Mu*B.xmult*10)/10;ps.push({t:'bonus',de:{tipo:'rodada'},x:B.xmult,F,M:Mu});}
  F=Math.round(F);const total=Math.round(F*Mu);
  return{j:r.j,soma:r.soma,nome:J[r.j].nome,F,M:Mu,total,passos:ps,pts:sc.map(c=>c.id),cartas:cs,x};};

// ---------- jogar a mão ----------
// op: {correu:true} para fugir · devolve a lista de eventos para a tela animar
P.jogar=function(R,M,ids,op){op=op||{};if(M.fim)return null;const ev=[],A=M.adv,B=M.buffs,L=M.L;
  let res=null,dano=0;
  if(!op.correu){res=P.pontua(R,M,ids);if(!res)return null;
    const presas=ids.some(id=>(M.mao.find(c=>c.id===id)||{}).presa);if(presas||ids.length>C.jogada)return null;
    ev.push({t:'jogada',ids:ids.slice(),pts:res.pts,j:res.j,nome:res.nome,cartas:res.cartas.map(c=>({id:c.id,n:c.n,s:c.s}))});
    res.passos.forEach(p=>ev.push(p));ev.push({t:'total',F:res.F,M:res.M,total:res.total});dano=res.total;
  }else ev.push({t:'correu'});
  // aposta alta
  let apostaAdv=1;
  if(M.aposta.usada&&M.aposta.rod===M.rod&&M.aposta.valor>0){const v=M.aposta.valor;let g=0;
    if(res){g=res.j!==A.jog.j?Math.sign(res.j-A.jog.j):Math.sign(res.soma-A.jog.soma);}else g=-1;
    ev.push({t:'aposta',res:g>0?'ganhou':g<0?'perdeu':'empate',valor:v,advJ:A.jog.j});
    if(g>0){dano*=2;moeda(R,v*2,ev);}else if(g<0)apostaAdv=2;else moeda(R,v,ev);M.aposta.valor=0;}
  if(res&&res.j>A.jog.j)cresce(R,M,'mais_forte',1,ev);
  // golpe no Grimório do adversário
  const travado=B.travado,protege=A.int==='proteger'&&!travado;
  if(dano>0&&!M.cfg.online){let d=dano;const g=flag(R,M,'genes');
    if(protege){if(g){M.escudo+=6;ev.push({t:'escudo',v:6,total:M.escudo});}else if(!flag(R,M,'fura_protecao'))d=Math.ceil(d/2);}
    const cz=flag(R,M,'corrosao');d=Math.round(d*(1+M.mb.marca/100)*(1+(cz?cz.v*(M.rod-1)/100:0)));
    const arm=P.regra(M,'arm')*L,bl=Math.min(d,arm);d-=bl;d=Math.min(d,A.pag);A.pag-=d;
    ev.push({t:'golpe',v:d,protegido:protege&&!g&&!flag(R,M,'fura_protecao'),bloqueado:bl,adv:A.pag});checaAdv(R,M,ev);}
  if(res&&!M.fim){// dano direto e efeitos depois da jogada
    const x=res.x;ops(R,M,'DANO').forEach(({o,r})=>{if(cond(o.se,x))direto(R,M,valor(o,x)*L,r.def.nome,ev);});
    if(R.pl==='dracaria')direto(R,M,A.pagMax*.04,'Queimar',ev);
    if(B.surto)direto(R,M,B.surto*L*res.pts.length,'Surto',ev);
    if(M.mb.ferida)direto(R,M,M.mb.ferida*L,'Ferida Aberta',ev);}
  if(res){const x=res.x;
    B.multPor.forEach(o=>{if(o.pag)perdePag(R,M,o.pag*conta(o.per,x),'pago',ev);});
    if(R.pl==='nexo'){const l=res.pts.filter(id=>!id.includes('#'));l.forEach(id=>R.bonus[id]=(R.bonus[id]||0)+2);if(l.length)ev.push({t:'modulo',ids:l,v:2});}
    let o=0;ops(R,M,'OURO').forEach(({o:q})=>{if(cond(q.se,x))o+=valor(q,x);});if(B.ouroCarta)o+=res.pts.length;moeda(R,o,ev);}
  // vez do adversário
  if(!M.fim&&!M.cfg.online){
    if(travado)ev.push({t:'adv',int:A.int,travado:true});
    else{
      if(A.int==='atacar'||A.int==='roubar'){
        let atk=A.atk+P.regra(M,'atk')-M.mb.atkadv-M.mb.decaiN;const x=ctx0(R,M);ops(R,M,'ATK').forEach(({o})=>atk+=valor(o,x));atk=Math.max(0,atk);
        if(P.regra(M,'furia')&&A.pag*2<=A.pagMax)atk*=2;atk*=apostaAdv;
        if(A.int==='roubar')atk=Math.ceil(atk/2);if(op.correu)atk=Math.ceil(atk/2);
        if(res&&res.j>=4&&flag(R,M,'tridente'))atk=Math.ceil(atk/2);if(M.mb.veu>0)atk=Math.ceil(atk/2);
        const e={t:'adv',int:A.int,atk,bloqueado:0,perda:0};
        if(A.int==='atacar'&&flag(R,M,'erra1')&&!M.errou){M.errou=true;e.errou=true;e.atk=0;ev.push(e);}
        else if(B.imune){e.imune=true;ev.push(e);}
        else if(B.reflete&&A.int==='atacar'){e.refletiu=true;ev.push(e);direto(R,M,B.reflete*L,'Tentação',ev);}
        else{const fat=(flag(R,M,'esc2x')?2:1)*(flag(R,M,'esc_meio')?.5:1);let ef=Math.floor(M.escudo*fat);if(P.regra(M,'fura'))ef=Math.floor(ef/2);
          const bl=Math.min(ef,atk),perda=atk-bl;e.bloqueado=bl;e.perda=perda;M.escudo=Math.max(0,M.escudo-Math.ceil(bl/fat));e.escudo=M.escudo;ev.push(e);
          if(perda>0)perdePag(R,M,perda,'ataque',ev);else if(atk>0&&bl>0)cresce(R,M,'bloqueio',1,ev);}
        if(A.int==='atacar'&&!M.fim){const mi=flag(R,M,'minas');if(mi)direto(R,M,mi.v*L,'Campo Minado',ev);if(flag(R,M,'pedagio'))moeda(R,1,ev);if(M.mb.decai)M.mb.decaiN++;}
        if(A.int==='roubar'&&!M.fim){const ni=flag(R,M,'ninho');if(ni)direto(R,M,ni.v*L,'Ninho de Carne',ev);else if(R.moedas>0){R.moedas--;ev.push({t:'roubo',v:1,moedas:R.moedas});}}
      }else ev.push({t:'adv',int:'proteger'});
    }
    if(!M.fim){const cu=P.regra(M,'cura');if(cu&&A.pag<A.pagMax){const v=Math.min(A.pagMax-A.pag,Math.round(A.pagMax*cu/100));A.pag+=v;ev.push({t:'advcura',v,adv:A.pag});}
      if(P.regra(M,'rouba')&&M.rod%2===0&&!flag(R,M,'ninho')&&R.moedas>0){R.moedas--;ev.push({t:'roubo',v:1,moedas:R.moedas});}}
  }
  // fim da rodada do jogador
  if(res&&!M.fim){const x=res.x;let c=0;ops(R,M,'CURA').forEach(({o})=>{if(cond(o.se,x))c+=valor(o,x);});
    if(R.pl==='verdelia')c+=2*res.cartas.filter((k,i)=>res.pts.includes(k.id)&&k.s==='C').length;cura(R,c,ev);}
  if(!M.fim&&flag(R,M,'altar')&&R.pag>2){perdePag(R,M,2,'pago',ev);P.minhas(R,M).forEach(r=>{if(r.def.p.some(o=>o.f==='altar')){M.mb.mult+=1;ev.push({t:'cresce',i:r.i,v:1});}});}
  // cartas jogadas vão para o cemitério; as temporárias somem
  const jog=tira(M,ids);jog.forEach(c=>{if(!c.tmp)M.descarte.push(c);});M.cemN+=jog.length;
  if(flag(R,M,'caldeirao')){const l=M.mao.filter(c=>!c.tmp).map(c=>c.id);l.forEach(id=>R.bonus[id]=(R.bonus[id]||0)+1);}
  if(R.pl==='ignea'&&!M.perdaRod&&!M.fim)M.mb.ignea++;
  M.sofreuAnt=M.perdaRod>0;M.escResto=B.semEscudo?0:M.escudo;if(M.mb.veu>0)M.mb.veu--;
  if(!M.fim&&!M.cfg.online){
    if(M.rod>=M.rodMax){M.fim='derrota';ev.push({t:'fim',res:'derrota',motivo:'tempo'});}
    else iniciaRodada(R,M,ev);}
  if(M.cfg.online){ev.push({t:'online',pontos:dano+(M.onPts||0)});M.onPts=0;}
  return ev;};
P.proximaRodadaOnline=function(R,M){const ev=[];iniciaRodada(R,M,ev);return ev;};
// online: recebe os pontos do amigo
P.recebeOnline=function(R,M,pontos){const ev=[];let atk=Math.ceil(pontos/C.onlineDiv);if(M.mb.veu>0)atk=Math.ceil(atk/2);
  const fat=(flag(R,M,'esc2x')?2:1)*(flag(R,M,'esc_meio')?.5:1),ef=Math.floor(M.escudo*fat),bl=M.buffs.imune?atk:Math.min(ef,atk),perda=atk-bl;
  M.escudo=Math.max(0,M.escudo-Math.ceil(bl/fat));ev.push({t:'adv',int:'atacar',atk,bloqueado:bl,perda,escudo:M.escudo});if(perda>0)perdePag(R,M,perda,'ataque',ev);return ev;};

// ---------- prêmio e Mercado ----------
P.premio=function(R,M){const sobra=Math.min(C.premioSobra,Math.max(0,M.rodMax-M.rod)),chefe=M.adv.chefe?C.premioChefe:0;
  const o={moedas:C.premioMesa+sobra+chefe,base:C.premioMesa,sobra,chefe,extras:[],saque:null,perdeu:null};
  if(flag(R,M,'rota')){o.moedas+=3;o.extras.push('Rota Comercial +3');}
  if(flag(R,M,'soldo')){o.moedas+=2;o.extras.push('Soldo +2');}
  if(R.pl==='mercantia'){const j=Math.min(5,Math.floor(R.moedas/4));if(j){o.moedas+=j;o.extras.push('Juros +'+j);}}
  R.moedas+=o.moedas;R.vit++;
  const k=R.rels.findIndex(r=>D.REL[r.id].p.some(q=>q.f==='contrato_guerra'));
  if(k>=0){if(R.moedas>=1){R.moedas--;o.extras.push('Contrato de Guerra −1');}else{o.perdeu=R.rels[k].id;R.rels.splice(k,1);}}
  if(R.pl==='corsaria'&&M.adv.rels.length&&R.rels.length<C.maxReliquias){const id=M.adv.rels.find(z=>!R.rels.some(r=>r.id===z));if(id){R.rels.push({id,usado:false,g:0});o.saque=id;}}
  const antes=R.pag;R.pag=Math.min(R.pagMax,R.pag+C.curaVitoria);o.cura=R.pag-antes;return o;};
P.precoRel=(R,id)=>Math.max(1,D.REL[id].preco-(R.pl==='mercantia'?1:0));
P.precoMelhoria=(R,j)=>C.precoMelhoria+R.niv[j];
// pool: lista de ids de relíquia que podem aparecer
P.ofertas=function(R,pool,rnd,extra){const fora=new Set(R.rels.map(r=>r.id)),l=P.embaralha(pool.filter(id=>!fora.has(id)),rnd);
  const n=3+(extra?1:0)+(R.rels.some(r=>D.REL[r.id].p.some(q=>q.f==='rota'))?1:0);
  const js=[1,1,2,2,3,3,4,4,5,5,6,6,7,0];return{rels:l.slice(0,n),jogada:js[Math.floor(rnd()*js.length)],trocas:0};};
P.comprarRel=function(R,id){const p=P.precoRel(R,id);if(R.moedas<p||R.rels.length>=C.maxReliquias||R.rels.some(r=>r.id===id))return false;R.moedas-=p;R.rels.push({id,usado:false,g:0});return true;};
P.venderRel=function(R,i){const r=R.rels[i];if(!r)return 0;const v=Math.floor(D.REL[r.id].preco/2);R.rels.splice(i,1);R.moedas+=v;return v;};
P.comprarMelhoria=function(R,j){const p=P.precoMelhoria(R,j);if(R.moedas<p)return false;R.moedas-=p;R.niv[j]++;return true;};
P.comprarPaginas=function(R){if(R.moedas<C.precoPaginas||R.pag>=R.pagMax)return false;R.moedas-=C.precoPaginas;R.pag=Math.min(R.pagMax,R.pag+C.paginasCompra);return true;};

G.PK=P;
if(typeof module!=='undefined')module.exports=P;
})(typeof globalThis!=='undefined'?globalThis:window);
