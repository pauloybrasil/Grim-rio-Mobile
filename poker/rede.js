// Poker do Grimório · rede (conta Google, ranking e sala online)
// Usa o mesmo servidor dos outros jogos do Grimório. A chave abaixo é a chave pública do site (a mesma dos outros jogos).
(function(G){
const URL_SB='https://jayfrrquibicrkhcezlk.supabase.co',CHAVE='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpheWZycnF1aWJpY3JraGNlemxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NzcwMDIsImV4cCI6MjEwOTA1MzAwMn0.OxkSyMsO1jd82416c0gjqe6xF2fHlIBY8fxseABTzlM',TAB='gm_poker_jogadores';
const N={user:null,sb:null,lista:null,erro:''};
N.cli=function(){if(N.sb)return N.sb;if(!G.supabase)return null;try{N.sb=G.supabase.createClient(URL_SB,CHAVE,{realtime:{params:{eventsPerSecond:20}}});}catch(e){N.sb=null;}return N.sb;};
// avisa quando alguém entra ou sai da conta
N.inicia=function(aoMudar){const c=N.cli();if(!c)return;try{c.auth.onAuthStateChange((ev,s)=>{const u=s&&s.user||null,novo=!!u&&(!N.user||N.user.id!==u.id);N.user=u;setTimeout(()=>aoMudar(u,novo),0);});}catch(e){}};
N.entrar=async function(){const c=N.cli();if(!c)return'Sem conexão com o servidor.';
  try{const r=await fetch(URL_SB+'/auth/v1/settings',{headers:{apikey:CHAVE}}).then(x=>x.json());if(!(r&&r.external&&r.external.google))return'O login com Google ainda não está ligado no servidor.';}catch(e){}
  const {error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});return error?'Não foi possível abrir o login.':'';};
N.sair=async function(){const c=N.cli();if(c)try{await c.auth.signOut();}catch(e){}N.user=null;};
N.perfil=function(){const u=N.user;if(!u)return null;const m=u.user_metadata||{};return{id:u.id,nome:String(m.full_name||m.name||'Jogador').slice(0,40),foto:m.avatar_url||null};};
N.baixar=async function(){const c=N.cli();if(!c||!N.user)return null;try{const {data}=await c.from(TAB).select('pontos,progresso').eq('id',N.user.id).maybeSingle();return data||null;}catch(e){return null;}};
N.subir=async function(d){const c=N.cli(),p=N.perfil();if(!c||!p)return false;
  try{const {error}=await c.from(TAB).upsert({id:p.id,nome:p.nome,foto:p.foto,pontos:d.pontos,mesas:d.mesas,livre:d.livre,online:d.online,progresso:d.progresso,atualizado:new Date().toISOString()});return!error;}catch(e){return false;}};
N.ranking=async function(){const c=N.cli();if(!c)return null;try{const {data,error}=await c.from(TAB).select('id,nome,foto,pontos,mesas,livre,online').order('pontos',{ascending:false}).limit(50);if(error)return null;N.lista=data||[];return N.lista;}catch(e){return null;}};

// sala online: os dois aparelhos trocam mensagens pelo canal da sala (código de 4 letras)
// com ?local=1 no endereço usa um canal do próprio navegador (para testar em duas abas)
N.sala=function(codigo,papel,aoMsg,aoPresenca){const nome='gm-poker-'+codigo;
  if(/[?&]local=1/.test(location.search)){const bc=new BroadcastChannel(nome);
    bc.onmessage=e=>{const m=e.data;if(m.ev==='__oi'){aoPresenca(true);if(papel==='casa')bc.postMessage({ev:'__oi2'});}else if(m.ev==='__oi2')aoPresenca(true);else if(m.ev==='__tchau')aoPresenca(false);else aoMsg(m.ev,m.d);};
    setTimeout(()=>bc.postMessage({ev:'__oi'}),120);
    return{enviar:(ev,d)=>bc.postMessage({ev,d:JSON.parse(JSON.stringify(d||{}))}),sair:()=>{try{bc.postMessage({ev:'__tchau'});bc.close();}catch(e){}}};}
  const c=N.cli();if(!c)return null;
  const ch=c.channel(nome,{config:{broadcast:{self:false},presence:{key:papel}}});
  ch.on('broadcast',{event:'msg'},({payload})=>aoMsg(payload.ev,payload.d));
  ch.on('presence',{event:'sync'},()=>{aoPresenca(Object.keys(ch.presenceState()).length>=2);});
  ch.subscribe(async s=>{if(s==='SUBSCRIBED')try{await ch.track({papel,t:Date.now()});}catch(e){}});
  return{enviar:(ev,d)=>ch.send({type:'broadcast',event:'msg',payload:{ev,d:d||{}}}),sair:()=>{try{c.removeChannel(ch);}catch(e){}}};};
G.PKN=N;
})(window);
