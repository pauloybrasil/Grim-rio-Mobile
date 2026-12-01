// Modo de teste: abrir com ?teste. Pergunta no início "Tudo liberado" ou "Normal".
// No "Tudo liberado" o progresso fica separado (gm-hist-teste) e o progresso real não muda.
(function(){
 const q=new URLSearchParams(location.search);
 if(q.has('teste'))sessionStorage.setItem('gm-teste','?');
 if(q.has('normal'))sessionStorage.removeItem('gm-teste');
 const modo=sessionStorage.getItem('gm-teste');
 if(!modo)return;
 window.GM_TESTE=modo;
 if(modo==='tudo'){
  const g=Storage.prototype.getItem,s=Storage.prototype.setItem,r=Storage.prototype.removeItem,map=k=>k==='gm-hist'?'gm-hist-teste':k;
  Storage.prototype.getItem=function(k){return g.call(this,map(k));};
  Storage.prototype.setItem=function(k,v){return s.call(this,map(k),v);};
  Storage.prototype.removeItem=function(k){return r.call(this,map(k));};
 }
 const st=document.createElement('style');st.textContent=`
 #tstEsc{position:fixed;inset:0;z-index:100000;background:radial-gradient(circle at 50% 40%,rgba(20,40,46,.96),rgba(4,8,10,.98));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px}
 #tstEsc h2{font:700 22px Cinzel,serif;letter-spacing:.12em;color:#e8d9a8;margin:0 0 6px;text-align:center}
 #tstEsc button{width:min(320px,86vw);height:74px;border-radius:12px;border:1px solid #6b5a2e;background:linear-gradient(#1d2a2e,#101719);color:#e8d9a8;display:flex;align-items:center;gap:14px;padding:0 18px;font:700 17px Cinzel,serif;letter-spacing:.06em}
 #tstEsc button.ouro{background:linear-gradient(#d8b25a,#a07a2a);color:#1a1208;border-color:#f0d27a}
 #tstEsc svg{width:32px;height:32px;flex:none}
 #tstSelo{position:fixed;left:6px;bottom:6px;z-index:99999;font:700 10px system-ui;letter-spacing:.08em;color:#1a1208;background:#d8b25a;border-radius:8px;padding:4px 7px;opacity:.85}`;
 document.head.appendChild(st);
 const cad='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>';
 const fech='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
 addEventListener('load',()=>{
  if(modo==='?'){
   const d=document.createElement('div');d.id='tstEsc';d.innerHTML=`<h2>Versão de teste</h2><button class="ouro" data-m="tudo">${cad}Tudo liberado</button><button data-m="normal">${fech}Normal</button>`;
   document.body.appendChild(d);
   d.querySelectorAll('button').forEach(b=>b.onclick=()=>{sessionStorage.setItem('gm-teste',b.dataset.m);location.replace(location.pathname+location.hash);});
   return;
  }
  if(modo==='tudo'){try{HS.lib=CLASSES.map(c=>c.code);hSalva();if(typeof hAjustaEsc==='function')hAjustaEsc();if(typeof cDesenha==='function')cDesenha();}catch(e){console.error(e);}}
  const s=document.createElement('div');s.id='tstSelo';s.textContent=modo==='tudo'?'TESTE · TUDO LIBERADO':'TESTE · NORMAL';
  s.onclick=()=>{sessionStorage.setItem('gm-teste','?');location.reload();};document.body.appendChild(s);
 });
})();
