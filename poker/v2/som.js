// Poker do Grimório · som (efeitos de mesa de madeira e livro + trilha)
// Os efeitos são os mesmos aprovados no Xadrez do Grimório (sons de jogo de tabuleiro, nada de sintetizador).
(function(G){
const MUS_BASE='https://jayfrrquibicrkhcezlk.supabase.co/storage/v1/object/public/gemini/referencias/2026-12-01/xadrez/';
const MUS={menu:'mus-menu-v1.mp3',mesa:'mus-partida-v1.mp3',chefe:'mus-batalha-v1.mp3',vitoria:'mus-vitoria-v1.mp3',derrota:'mus-derrota-v1.mp3'};
const SEM_LOOP={vitoria:1,derrota:1};
const v=(p,n)=>Array.from({length:n},(_,i)=>p+String(i).padStart(3,'0'));
// cada efeito sorteia uma das variações
const SFX={
 toque:['impact_wood_light_002'],
 escolhe:v('impact_wood_light_',5),
 carta:['book_place_1','book_place_2','book_place_3'],
 vira:['book_flip_1','book_flip_2','book_flip_3'],
 ficha:v('impact_wood_light_',5),
 bonus:['impact_bell_heavy_003','impact_bell_heavy_004'],
 total:['impact_bell_heavy_000','impact_bell_heavy_001'],
 golpe:v('impact_punch_heavy_',4),
 rasga:['knife_slice','knife_slice_2'],
 apanha:v('impact_soft_heavy_',4),
 bloqueia:v('impact_wood_heavy_',5),
 moeda:['impact_bell_heavy_002'],
 reliquia:['draw_knife_1','draw_knife_2','draw_knife_3'],
 livro:['book_open']
};
const S={ctx:null,buf:{},vol:{mus:.45,sfx:.8},el:null,atual:'',quer:'',livre:false,carregou:false};
const arquivos=[...new Set(Object.values(SFX).flat())];

function ctx(){if(!S.ctx){try{S.ctx=new (G.AudioContext||G.webkitAudioContext)();}catch(e){}}if(S.ctx&&S.ctx.state==='suspended')S.ctx.resume().catch(()=>{});return S.ctx;}
async function carrega(){if(S.carregou)return;S.carregou=true;const c=ctx();if(!c)return;
  await Promise.all(arquivos.map(async n=>{try{const b=await fetch('../sfx/'+n+'.mp3').then(r=>r.arrayBuffer());S.buf[n]=await c.decodeAudioData(b);}catch(e){}}));}

// efeito: nome, volume (0 a 1) e tom (1 = normal; maior = mais agudo)
S.sfx=function(nome,vol,tom){const l=SFX[nome];if(!l||!S.livre||S.vol.sfx<=0)return;const c=ctx();if(!c)return;
  const b=S.buf[l[Math.floor(Math.random()*l.length)]];if(!b)return;
  try{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=tom||1;g.gain.value=(vol==null?1:vol)*S.vol.sfx;s.connect(g).connect(c.destination);s.start();}catch(e){}};

function some(el,ms){if(!el)return;const v0=el.volume,t0=performance.now();const passo=()=>{const k=Math.min(1,(performance.now()-t0)/ms);try{el.volume=v0*(1-k);}catch(e){}if(k<1)requestAnimationFrame(passo);else{try{el.pause();}catch(e){}}};passo();}
function sobe(el,alvo,ms){const t0=performance.now();const passo=()=>{if(S.el!==el)return;const k=Math.min(1,(performance.now()-t0)/ms);try{el.volume=alvo*k;}catch(e){}if(k<1)requestAnimationFrame(passo);};passo();}
// trilha: troca com meio segundo de subida
S.musica=function(k){S.quer=k;if(!S.livre||S.atual===k)return;S.atual=k;const velho=S.el;S.el=null;some(velho,400);
  if(!k||!MUS[k]||S.vol.mus<=0)return;
  const a=new Audio(MUS_BASE+MUS[k]);a.loop=!SEM_LOOP[k];a.volume=0;a.preload='auto';S.el=a;
  a.play().then(()=>sobe(a,S.vol.mus,500)).catch(()=>{if(S.el===a){S.el=null;S.atual='';}});
  if(SEM_LOOP[k])a.onended=()=>{if(S.el===a){S.el=null;S.atual='';}};};
S.volume=function(tipo,val){if(S.mudo)val=0;S.vol[tipo]=val;if(tipo==='mus'){if(S.el)try{S.el.volume=val;}catch(e){}if(val<=0){const e=S.el;S.el=null;S.atual='';some(e,200);}else if(!S.el&&S.quer){const q=S.quer;S.atual='';S.musica(q);}}};
// o navegador só deixa tocar depois do primeiro toque na tela
function libera(){if(S.livre)return;S.livre=true;ctx();carrega();if(S.quer){const q=S.quer;S.atual='';S.musica(q);}}
S.inicia=function(vol){if(vol){S.vol.mus=vol.mus;S.vol.sfx=vol.sfx;}
  if(/[?&]mudo=1/.test(location.search)){S.vol.mus=0;S.vol.sfx=0;S.mudo=true;}
  ['pointerdown','keydown','touchend'].forEach(e=>G.addEventListener(e,libera,{once:false,passive:true}));
  // tenta já tocar ao abrir (funciona quando o navegador confia no site)
  if(!S.mudo)try{const a=new Audio(MUS_BASE+MUS.menu);a.volume=0;a.loop=true;a.play().then(()=>{if(S.livre){a.pause();return;}S.livre=true;S.el=a;S.atual='menu';if(S.quer&&S.quer!=='menu'){S.atual='';S.el=null;a.pause();S.musica(S.quer);}else sobe(a,S.vol.mus,500);ctx();carrega();}).catch(()=>{});}catch(e){}
  document.addEventListener('visibilitychange',()=>{if(!S.el)return;if(document.hidden)S.el.pause();else S.el.play().catch(()=>{});});};
G.PKS=S;
})(window);
