// Poker do Grimório · base da tela (ícones, artes, cartas, progresso salvo, folhas de informação)
(function(G){
'use strict';
const D=G.PKD,P=G.PK,H=G.PKH,A=G.PKA,Sm=G.PKS,N=G.PKN,C=D.CFG;
const U={};G.PKU=U;
const q=U.q=(s,r)=>(r||document).querySelector(s);
const qa=U.qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=U.esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- ícones desenhados (traço único, no padrão dos outros jogos) ----------
const ICO={
 voltar:'<path d="M15 5l-7 7 7 7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.4v.4"/>',
 moeda:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/>',
 livro:'<path d="M4 5.5c2.5-1 5.5-1 8 .5 2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5zM12 6v13"/>',
 escudo:'<path d="M12 3l7.5 2.8v5.4c0 4.6-3.1 8-7.5 9.8-4.4-1.8-7.5-5.2-7.5-9.8V5.8z"/>',
 espada:'<path d="M20 4L8.5 15.5M20 4h-4.5L7 12.5M20 4v4.5L11.5 17M5.5 11.5l7 7M8 16l-4 4"/>',
 bolsa:'<path d="M9 7.5l-1.5-3h9L15 7.5M8.5 7.5h7c2.5 2.6 4 5.3 4 8 0 2.8-2.2 4.5-7.5 4.5S4.500 18.3 4.500 15.500c0-2.700 1.500-5.400 4-8z"/>',
 trocar:'<path d="M4 9a8 8 0 0114-3l2 2M20 4v4h-4M20 15a8 8 0 01-14 3l-2-2M4 20v-4h4"/>',
 jogar:'<path d="M12 19V6M6.500 11.500L12 6l5.500 5.500"/>',
 correr:'<path d="M6 21V4M6 5h11l-2.500 3.500L17 12H6"/>',
 aposta:'<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.700 3.100 3 7 3s7-1.300 7-3V7M5 12v5c0 1.700 3.100 3 7 3s7-1.300 7-3v-5"/>',
 cadeado:'<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V8a4 4 0 018 0v2.500"/>',
 check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 ajustes:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 trofeu:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5c0 3 1.500 4.500 3.200 4.800M16 6h3c0 3-1.500 4.500-3.200 4.800M12 13v4M8.500 20h7M9.500 17h5"/>',
 cartas:'<rect x="4" y="6" width="10" height="14" rx="1.500" transform="rotate(-8 9 13)"/><rect x="10" y="4" width="10" height="14" rx="1.500" transform="rotate(8 15 11)"/>',
 pessoas:'<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M3 19c.500-3.500 2.700-5.500 5.500-5.500s5 2 5.500 5.500M14.500 14c2.800-.300 5 1.500 5.500 5"/>',
 mapa:'<path d="M4 6.500l5-2 6 2 5-2v13l-5 2-6-2-5 2zM9 4.500v13M15 6.500v13"/>',
 infinito:'<path d="M7.500 8.500c-2.200 0-3.500 1.600-3.500 3.500s1.300 3.500 3.500 3.500c3.500 0 5.500-7 9-7 2.200 0 3.500 1.600 3.500 3.500s-1.300 3.500-3.500 3.500c-3.500 0-5.500-7-9-7z"/>',
 som:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a7.500 7.500 0 010 11"/>',
 nota:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 pular:'<path d="M6 6l6 6-6 6M13 6l6 6-6 6"/>',
 baralho:'<rect x="7" y="4" width="11" height="15" rx="1.500"/><path d="M5 7.500v11.500a1.500 1.500 0 001.500 1.500H15"/>',
 ordenar:'<path d="M8 5v14M8 19l-3-3M8 19l3-3M16 19V5M16 5l-3 3M16 5l3 3"/>',
 olho:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
 raio:'<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
 sair:'<path d="M10 5H5.500v14H10M14 8.500l4 3.500-4 3.500M18 12H9"/>',
 mais:'<path d="M12 6v12M6 12h12"/>',
 menos:'<path d="M6 12h12"/>',
 estrela:'<path d="M12 4l2.400 5 5.400.700-4 3.800 1 5.500L12 16.300 7.200 19l1-5.500-4-3.800 5.400-.700z"/>',
 refazer:'<path d="M5 12a7 7 0 1 0 2.300-5.200L5 9M5 4.500V9h4.500"/>',
 sobe:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 teste:'<path d="M9 3h6M10 3v6l-5 9.500A1.500 1.500 0 006.300 21h11.400a1.500 1.500 0 001.300-2.500L14 9V3"/>',
 lixo:'<path d="M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13"/>',
 amuleto:'<path d="M7 3.500c0 4 2 6.300 5 7.300 3-1 5-3.300 5-7.300"/><circle cx="12" cy="15.800" r="4.700"/>',
 aula:'<path d="M2.500 9.500L12 5l9.500 4.500L12 14z"/><path d="M6.500 11.700V16c1.600 1.400 3.400 2 5.500 2s3.900-.600 5.500-2v-4.300M21.500 9.500v5"/>',
 planeta:'<circle cx="12" cy="12" r="5.200"/><path d="M7.300 14.600c-3 1.600-4.600 3.100-4.200 4 .700 1.400 5.600-.100 10.900-3.200s9.100-6.700 8.400-8.100c-.400-.800-2.300-.600-4.900.300"/>',
 artefato:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3.500v3M12 17.500v3M3.500 12h3M17.500 12h3M6 6l2.100 2.100M15.900 15.900L18 18M18 6l-2.100 2.100M8.100 15.900L6 18"/>'
};
U.ico=(n,cls)=>'<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24">'+(ICO[n]||'')+'</svg>';
const NP={
 C:'<path d="M12 20.500S3.500 15 3.500 9.200C3.500 6.300 5.700 4.500 8 4.500c1.700 0 3.100.900 4 2.300.900-1.400 2.300-2.300 4-2.300 2.300 0 4.500 1.800 4.500 4.700 0 5.800-8.500 11.300-8.500 11.300z"/>',
 O:'<path d="M12 2.500l7.500 9.500-7.500 9.500L4.500 12z"/>',
 E:'<path d="M12 3S4 9.500 4 14c0 2.300 1.700 3.800 3.700 3.800 1.300 0 2.500-.600 3.300-1.600-.200 1.800-.900 3.300-2 4.300h6c-1.100-1-1.800-2.500-2-4.300.800 1 2 1.600 3.300 1.600 2 0 3.700-1.500 3.700-3.800C20 9.500 12 3 12 3z"/>',
 P:'<circle cx="12" cy="7.500" r="3.800"/><circle cx="7.300" cy="13.600" r="3.800"/><circle cx="16.700" cy="13.600" r="3.800"/><path d="M12 12.500c-.200 3.500-.900 6-2.200 8h4.400c-1.300-2-2-4.500-2.200-8z"/>'
};
U.np=s=>'<svg class="np n'+s+'" viewBox="0 0 24 24">'+NP[s]+'</svg>';

// ---------- endereços das artes (Supabase do jogo) ----------
const REN='https://jayfrrquibicrkhcezlk.supabase.co/storage/v1/render/image/public/gemini/';
const NAIPE_IMG={C:'copas-73ea90',E:'espadas-16ea22',O:'ouros-ad4ce8',P:'paus-e7f699'};
U.art={
 carta(code,n,w){const h=A.HD[code];if(!h)return'';const k=code.toLowerCase(),pasta=code[0]==='C'?k.slice(1):k;
   return REN+pasta+'/'+k+'-'+String(n).padStart(2,'0')+'-'+h.split(',')[n-2]+'.jpg?width='+w+'&height='+Math.round(w*1.5)+'&resize=cover&quality=80';},
 rel(id,w,h){return A.MAG[id]?REN+'magias-final/'+A.MAG[id]+'.jpg?width='+w+'&height='+(h||w)+'&resize=cover&quality=80':'';},
 planeta(id,w){const arq=id==='grimorio'?'17-grimorio':D.PL[id].num+'-'+id;return REN+'referencias/xadrez/cartas-planeta-v1/'+arq+'.png?width='+w+'&height='+Math.round(w*1.5)+'&resize=cover&quality=78';},
 mesa(id){return REN+'referencias/xadrez/mesas-v1/'+D.PL[id].num+'-'+id+'.png?width=900&quality=80';},
 universo(nn,w){return REN+'referencias/xadrez/universo-4-naipes-v1/opcao-'+nn+'.png?width='+(w||900)+'&quality=80';},
 naipe(s,w){return REN+'planetas2/'+NAIPE_IMG[s]+'.jpg?width='+(w||900)+'&quality=80';},
 // referência curta usada na história: c:CLASSE-N · m:CLASSE-L · p:planeta · t:planeta · u:NN · n:naipe
 ref(r,w){const i=r.indexOf(':'),t=r.slice(0,i),v=r.slice(i+1);w=w||900;
   if(t==='c'){const k=v.lastIndexOf('-');return U.art.carta(v.slice(0,k),+v.slice(k+1),w);}
   if(t==='m')return U.art.rel(v,w,Math.round(w*1.5));
   if(t==='p')return U.art.planeta(v,w);if(t==='t')return U.art.mesa(v);if(t==='u')return U.art.universo(v,w);if(t==='n')return U.art.naipe(v,w);return'';}
};
// qual arte de carta cada naipe usa: o naipe do planeta usa o povo dele; os outros, os povos aliados
const PELE={C:'COCE',O:'CDRA',E:'CGUE',P:'CNEC'},PELE_ADV={C:'ZPEL',O:'ZDRA',E:'ZBRA',P:'ZOSS'};
U.pele=function(pl,adv){const p=D.PL[pl],m=Object.assign({},adv?PELE_ADV:PELE);m[p.naipe]=adv?p.cs:p.cp;return m;};
const baseId=id=>String(id).split('#')[0];
// Valete, Dama, Rei e Ás usam as quatro figuras mais fortes de cada povo (cartas 17 a 20 das artes)
const ARTE_N={11:17,12:18,13:19,14:20};
U.rotulo=n=>D.LETRA[n]||n;
// ícone do tipo da relíquia (no lugar da letra): Talismã, Artefato, Feitiço, Grimório
const TIPO_ICO={A:'amuleto',J:'artefato',Q:'estrela',K:'livro'};
U.tipoIco=l=>U.ico(TIPO_ICO[l]);
// carta do baralho · o:{pele, cls, bonus, k}
U.carta=function(c,o){o=o||{};const code=(o.pele||PELE)[c.s],x=((ARTE_N[c.n]||c.n)-2)/18*100,bn=o.bonus&&o.bonus[baseId(c.id)];
  return '<div class="carta n'+c.s+(o.cls?' '+o.cls:'')+(c.w?' w':'')+(c.presa?' presa':'')+(o.vf!=null?' temvf':'')+'" data-id="'+c.id+'"'+(o.k!=null?' style="--k:'+o.k+'"':'')+'>'+
    '<i class="arte" style="background-image:url(../s/'+code+'.webp);background-position:'+x+'% 0"></i>'+
    '<b class="ix"><em>'+U.rotulo(c.n)+'</em>'+U.np(c.s)+'</b>'+(bn?'<span class="bn">+'+bn+'</span>':'')+(o.vf!=null?'<i class="vf">+'+o.vf+'</i>':'')+(c.w?'<u class="mg">'+U.ico('estrela')+'</u>':'')+(c.presa?U.ico('cadeado','tr'):'')+'</div>';};
U.costa=k=>'<div class="carta costa"'+(k!=null?' style="--k:'+k+'"':'')+'></div>';
U.rel=function(id,o){o=o||{};const r=D.REL[id];if(!r)return'';
  return '<div class="rel l'+r.letra+(o.cls?' '+o.cls:'')+'" data-rel="'+id+'"'+(o.i!=null?' data-i="'+o.i+'"':'')+'><img loading="lazy" src="'+U.art.rel(id,o.w||140,Math.round((o.w||140)*1.350))+'" alt="" onerror="this.remove()"><b class="lt">'+U.tipoIco(r.letra)+'</b>'+(o.extra||'')+'</div>';};
// etiqueta do estilo do planeta (Golpe, Defesa, Visão, Tesouro, Risco)
U.estilo=function(pl,so){const p=D.PL[pl],e=D.ESTILOS[p.est];return '<span class="est" style="--ec:'+e.cor+'">'+U.ico(e.ico)+(so?'':esc(e.nome))+'</span>';};
U.selo=(pl,cls)=>'<div class="selo'+(cls?' '+cls:'')+'" data-pl="'+pl+'"><img src="'+U.art.planeta(pl,180)+'" alt="" onerror="this.remove()">'+U.np(D.PL[pl].naipe)+'</div>';

// ---------- progresso salvo no aparelho ----------
const CHAVE='pkg_v2',ANTIGA='pkg_v1';
function novo(){return{v:2,cfg:{mus:.45,sfx:.8,rapido:false,teste:false},visto:{},tr:{},col:{rel:{},jog:{}},livre:{melhor:0,pl:{},run:null},on:{vit:0,der:0},abre:0};}
// progresso feito na v1 (baralho de 36): a ordem das jogadas mudou (Estandarte e Casa Cheia trocaram de lugar) e entrou a Quina
function converte(s){if(s.v!==1)return s;s.v=2;
  const corrida=R=>{if(!R||!Array.isArray(R.niv))return;while(R.niv.length<10)R.niv.push(0);const a=R.niv[5];R.niv[5]=R.niv[6];R.niv[6]=a;R.bar=1;R.inicial=1;};
  for(const k in (s.tr||{}))corrida(s.tr[k].run);if(s.livre&&s.livre.run)corrida(s.livre.run.R);
  const j=s.col&&s.col.jog;if(j){const a=j[5],c=j[6];delete j[5];delete j[6];if(c!=null)j[5]=c;if(a!=null)j[6]=a;}
  return s;}
function carrega(){try{const s=JSON.parse(localStorage.getItem(CHAVE)||localStorage.getItem(ANTIGA)||'null');if(s&&(s.v===1||s.v===2)){converte(s);const n=novo();for(const k in n)if(s[k]==null)s[k]=n[k];for(const k in n.cfg)if(s.cfg[k]==null)s.cfg[k]=n.cfg[k];return s;}}catch(e){}return novo();}
U.S=carrega();
U.recarrega=function(){U.S=carrega();};
let tNuvem=0;
U.grava=function(obj){try{localStorage.setItem(CHAVE,JSON.stringify(obj||U.S));}catch(e){}};
U.salva=function(){U.grava();clearTimeout(tNuvem);tNuvem=setTimeout(U.nuvem,3500);};
U.zera=function(){const cfg=U.S.cfg;U.S=novo();U.S.cfg=cfg;U.salva();};
U.trilha=function(id){const t=U.S.tr[id]||(U.S.tr[id]={feitas:0,max:0,run:null,fim:false});if(t.max==null)t.max=t.feitas||0;return t;};
const maxDe=id=>{const t=U.S.tr[id];return t?Math.max(t.max||0,t.feitas||0):0;};
U.mesasFeitas=()=>H.ORDEM.reduce((a,id)=>a+maxDe(id),0);
U.trilhasFim=()=>H.ORDEM.filter(id=>U.S.tr[id]&&U.S.tr[id].fim).length;
U.pontos=()=>U.mesasFeitas()*100+U.trilhasFim()*500+U.S.livre.melhor*60+U.S.on.vit*40;
// planetas da Mesa Livre: os 4 do ano já vêm abertos; cada ato vencido abre mais um
const LIBERA={mercantia:['nexo','dracaria','arcania'],infernia:['ignea','ossario','micora'],corsaria:['verdelia','pelagia','aurea'],terrania:['feralia','brasao','saharion']};
const CORTE=[2,4,7];
U.liberado=function(pl){if(U.S.cfg.teste||H.ORDEM.includes(pl))return true;
  for(const t of H.ORDEM){const k=LIBERA[t].indexOf(pl);if(k>=0)return maxDe(t)>=CORTE[k];}return false;};
U.comoLibera=function(pl){for(const t of H.ORDEM){const k=LIBERA[t].indexOf(pl);if(k>=0)return'Vença o Ato '+(k+1)+' da trilha de '+D.PL[t].nome+'.';}return'';};
U.liberaAgora=function(trilha,feitas){const k=CORTE.indexOf(feitas);return k>=0?LIBERA[trilha][k]:null;};
U.descobre=function(id){if(id&&!U.S.col.rel[id]){U.S.col.rel[id]=1;return true;}return false;};
// guarda o progresso na conta (quando a pessoa entrou com o Google)
U.nuvem=async function(){if(!N||!N.user)return;const s=U.S,leve=JSON.parse(JSON.stringify(s));
  await N.subir({pontos:U.pontos(),mesas:U.mesasFeitas(),livre:s.livre.melhor,online:s.on.vit,progresso:leve});};

// ---------- telas, avisos e folhas ----------
U.tela=function(nome,html,o){o=o||{};const cx=q('#telas'),t=document.createElement('section');t.className='tela'+(o.cls?' '+o.cls:'');if(o.id)t.id=o.id;t.innerHTML=html;cx.innerHTML='';cx.appendChild(t);U.atual=nome;
  U.fechaFolha();if(o.fundo!==undefined)U.fundo(o.fundo,o.reserva);q('#fundo').classList.toggle('esc',!!o.escuro);if(o.mus)Sm.musica(o.mus);return t;};
let fundoAtual='';
U.fundo=function(url,reserva){const f=q('#fundo');if(!url){fundoAtual='';f.classList.remove('on');return;}if(url===fundoAtual)return;fundoAtual=url;
  const poe=u=>{if(fundoAtual!==url)return;f.style.backgroundImage='url("'+u+'")';f.classList.add('on');};
  const im=new Image();im.onload=()=>poe(url);im.onerror=()=>{if(reserva)poe(reserva);else if(fundoAtual===url)f.classList.remove('on');};im.src=url;};
let tToast=0;
U.toast=function(txt,ms){const t=q('#toast');t.textContent=txt;t.classList.add('on');clearTimeout(tToast);tToast=setTimeout(()=>t.classList.remove('on'),ms||2200);};
U.folha=function(html,o){const f=q('#folha');f.innerHTML='<div class="cx">'+html+'</div>';f.classList.add('on');f.onclick=e=>{if(e.target===f&&!(o&&o.fixa))U.fechaFolha();};return q('.cx',f);};
U.fechaFolha=function(){const f=q('#folha');if(!f)return;f.classList.remove('on');f.innerHTML='';f.onclick=null;};
U.dorme=ms=>new Promise(r=>setTimeout(r,ms));
// toque longo (segurar o dedo) para ler; o clique que vem logo depois de segurar é ignorado
U._ignora=false;
document.addEventListener('pointerdown',()=>{U._ignora=false;},true);
document.addEventListener('click',e=>{if(U._ignora){U._ignora=false;e.stopPropagation();e.preventDefault();}},true);
U.segura=function(raiz,seletor,fn){let t=0,x=0,y=0;
  raiz.addEventListener('pointerdown',e=>{const alvo=e.target.closest(seletor);if(!alvo)return;x=e.clientX;y=e.clientY;clearTimeout(t);t=setTimeout(()=>{U._ignora=true;fn(alvo,e);},420);},{passive:true});
  const para=()=>clearTimeout(t);
  raiz.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>14)para();},{passive:true});
  ['pointerup','pointercancel','pointerleave'].forEach(n=>raiz.addEventListener(n,para,{passive:true}));
  raiz.addEventListener('contextmenu',e=>e.preventDefault());};
U.confirma=function(txt,sim,fn,nao){const cx=U.folha('<p style="font-family:var(--txf);font-size:16px;line-height:1.45;margin:4px 2px 0">'+esc(txt)+'</p><div class="fbts"><button class="bt" data-a="n">'+esc(nao||'Voltar')+'</button><button class="bt pri" data-a="s">'+esc(sim)+'</button></div>');
  cx.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;U.fechaFolha();if(b.dataset.a==='s')fn();};};

// ---------- folhas de informação ----------
// relíquia · o:{botoes:[{txt,cls,fn,off}], nota}
U.infoRel=function(id,o){o=o||{};const r=D.REL[id],p=D.PL[r.pl],povo=r.cls===p.cp?p.povo:p.viz;
  const bts=(o.botoes||[]).map((b,i)=>'<button class="bt'+(b.cls?' '+b.cls:'')+'" data-b="'+i+'"'+(b.off?' disabled':'')+'>'+b.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="im"><img src="'+U.art.rel(id,300,450)+'" alt="" onerror="this.remove()"></div><div><h3>'+esc(r.nome)+'</h3>'+
    '<div class="tp">'+U.tipoIco(r.letra)+esc(D.TIPO[r.letra])+' · '+U.np(p.naipe)+esc(povo)+'</div><p>'+esc(r.txt)+'</p>'+
    (r.u?'<p style="color:#8fd3ff;font-size:13px">Carta de poder, fora do baralho · toque para usar, uma vez por mesa</p>':'<p style="color:var(--gold);font-size:13px">Carta de poder, fora do baralho · vale sempre</p>')+
    (o.nota?'<p style="color:var(--verm);font-size:13.500px">'+esc(o.nota)+'</p>':'')+
    '<p class="adv">Na mão do adversário: '+esc(D.regraTxt(id))+'</p></div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''),{fixa:o.fixa});
  cx.onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;const fn=o.botoes[+b.dataset.b].fn;U.fechaFolha();fn();};};
// regra de uma relíquia vista do lado do adversário
U.infoRegra=function(id,anulada){const r=D.REL[id];
  U.folha('<div class="fi"><div class="im"><img src="'+U.art.rel(id,300,450)+'" alt="" onerror="this.remove()"></div><div><h3>'+esc(r.nome)+'</h3><div class="tp">Relíquia do adversário</div>'+
    '<p'+(anulada?' style="text-decoration:line-through;opacity:.6"':'')+'>'+esc(D.regraTxt(id))+'</p>'+(anulada?'<p style="color:var(--ok)">Sem efeito nesta mesa.</p>':'')+'</div></div>');};
U.infoPlaneta=function(pl,o){o=o||{};const p=D.PL[pl];
  const bts=(o.botoes||[]).map((b,i)=>'<button class="bt'+(b.cls?' '+b.cls:'')+'" data-b="'+i+'"'+(b.off?' disabled':'')+'>'+b.txt+'</button>').join('');
  const cx=U.folha('<div class="fi"><div class="im"><img src="'+U.art.planeta(pl,300)+'" alt="" onerror="this.remove()"></div><div><h3>'+esc(p.nome)+'</h3>'+
    '<div class="tp">'+U.np(p.naipe)+esc(D.NAIPES[p.naipe].nome)+' · '+esc(p.povo)+' e '+esc(p.viz)+'</div><div>'+U.estilo(pl)+'</div><p style="margin-top:8px"><b style="font-family:var(--tit);color:var(--gold2)">'+esc(p.poder)+'</b><br>'+esc(p.ptxt)+'</p>'+
    '<p class="comoj">'+U.ico('aula')+'<span>'+esc(p.dica)+'</span></p>'+
    (o.nota?'<p style="color:var(--mut);font-size:13px">'+esc(o.nota)+'</p>':'')+'</div></div>'+(bts?'<div class="fbts">'+bts+'</div>':''));
  cx.onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;const fn=o.botoes[+b.dataset.b].fn;U.fechaFolha();fn();};};
U.infoCarta=function(c,pele,bonus){const code=(pele||PELE)[c.s],bn=bonus&&bonus[baseId(c.id)]||0,fx=P.fichas(c.n);
  U.folha('<div class="fi"><div class="im"><img src="'+U.art.carta(code,ARTE_N[c.n]||c.n,360)+'" alt="" onerror="this.remove()"></div><div><h3 class="c'+c.s+'">'+D.nomeCarta(c.n)+' de '+D.NAIPES[c.s].nome+'</h3>'+
    '<div class="tp">'+U.np(c.s)+'vale '+(fx+bn)+' fichas'+(bn?' ('+fx+' + '+bn+')':'')+'</div>'+
    (c.w?'<p>Miragem: nesta rodada vale como qualquer carta.</p>':'')+(c.presa?'<p>Presa pelo adversário: não pode ser jogada nem descartada nesta rodada.</p>':'')+
    '<p class="adv">As fichas da carta só contam quando ela faz parte da jogada.</p></div></div>');};
// as jogadas e a legenda dos ícones (botão "i" da mesa)
U.ajuda=function(R,o){o=o||{};const niv=R?R.niv:[],dois=R&&R.bar===2;
  const linhas=D.JOGADAS.map((j,i)=>({j,i})).reverse().map(({j,i})=>'<tr><td>'+esc(j.nome)+(niv[i]?' <span style="color:var(--mut);font:600 10px Inter">nv '+(niv[i]+1)+'</span>':'')+'<small>'+esc(j.ex)+'</small></td><td class="f">'+(j.f+(niv[i]||0)*C.melhoria.f)+'</td><td style="color:var(--mut)">×</td><td class="m">'+(j.m+(niv[i]||0)*C.melhoria.m)+'</td></tr>').join('');
  U.folha('<h3 style="font-size:16px;color:var(--gold2)">Jogadas</h3><table class="jg">'+linhas+'</table>'+
   '<div class="leg">'+
   '<div>'+U.ico('cartas')+'<span>Baralho '+(dois?'duplo: 104 cartas (dois baralhos juntos)':'completo: 52 cartas')+', do 2 ao Ás. Valete, Dama e Rei valem 10 fichas; o Ás vale 11.'+(dois?'':' A Quina só sai com dois baralhos ou com miragem.')+'</span></div>'+
   '<div>'+U.ico('amuleto')+'<span>Relíquias são cartas de poder que ficam fora do baralho. As de marca azul você toca para usar; as douradas valem sempre.</span></div>'+
   '<div>'+U.ico('livro')+'<span>Fichas × multiplicador = páginas arrancadas do Grimório dele. Zere em até '+C.rodadas+' rodadas.</span></div>'+
   '<div>'+U.ico('espada')+'<span>Ele vai atacar: o número é quantas páginas você perde.</span></div>'+
   '<div>'+U.ico('escudo')+'<span>Ele vai se proteger: o seu golpe vale metade.</span></div>'+
   '<div>'+U.ico('bolsa')+'<span>Ele vai roubar: meio golpe e uma moeda.</span></div>'+
   '<div>'+U.ico('trocar')+'<span>Uma vez por rodada: Trocar cartas, ou virar Escudo ('+C.escudoCarta+' por carta).</span></div>'+
   (o.aposta?'<div>'+U.ico('aposta')+'<span>Aposta Alta, uma por mesa: jogada mais forte que a dele dobra o seu golpe e devolve a aposta em dobro. Mais fraca: você perde as moedas e ele bate o dobro.</span></div>':'')+
   (o.campo?'<div>'+U.np('O')+'<span>Naipe da rodada: +'+C.campo.bom+' fichas por carta desse naipe, '+C.campo.ruim+' por carta do naipe rival (Copas × Espadas, Ouros × Paus).</span></div>':'')+
   '<div>'+U.ico('cartas')+'<span>As cartas dele: a cada rodada ele fica com as 5 melhores de 7, duas abertas. Elas não tiram páginas suas (o golpe dele é o número da espada); valem para comparar jogadas na Aposta Alta e para algumas relíquias.</span></div>'+
   '<div>'+U.ico('moeda')+'<span>Moedas: +'+C.premioMesa+' por mesa vencida, +1 por rodada que sobrar (até '+C.premioSobra+') e +'+C.premioChefe+' em chefe. No Mercado elas viram relíquias, níveis de jogada e páginas.</span></div>'+
   '<div>'+U.ico('refazer')+'<span>Na história, cada derrota na mesma mesa alivia a próxima tentativa: o Grimório dele volta '+C.alivio+'% menor e o seu começa com mais páginas.</span></div>'+
   '<div>'+U.ico('correr')+'<span>Sem carta escolhida, o botão vira Correr: você guarda a mão e leva só meio golpe.</span></div>'+
   '<div>'+U.ico('info')+'<span>Segure o dedo em qualquer carta, relíquia ou selo para ler.</span></div></div>');};
})(window);
