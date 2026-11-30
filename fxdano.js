// v102 (mockup): 5 opções de efeito do dano da carta no jogador
(function(){
const st=document.createElement('style');st.textContent=`
.fx-vin{position:absolute;inset:0;z-index:80;pointer-events:none;box-shadow:inset 0 0 0 0 rgba(200,20,30,0);animation:fxVin .6s ease-out forwards}
@keyframes fxVin{0%{box-shadow:inset 0 0 90px 40px rgba(210,20,30,.75)}100%{box-shadow:inset 0 0 0 0 rgba(210,20,30,0)}}
.fx-shk{animation:fxShk .28s linear}@keyframes fxShk{20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-3px,-1px)}80%{transform:translate(2px,1px)}}
.fx-lv{position:relative}.fx-chip{position:absolute;left:0;right:0;bottom:-6px;height:4px;border-radius:2px;background:#3a0d10;overflow:hidden}.fx-chip i{position:absolute;left:0;top:0;bottom:0;background:#e23b3b;transition:width .25s}.fx-chip b{position:absolute;top:0;bottom:0;background:#fff;transition:width .45s .25s ease-in}
.fx-flash{position:absolute;z-index:79;border-radius:50%;pointer-events:none;background:#fff;mix-blend-mode:screen;animation:fxFl .14s ease-out forwards}@keyframes fxFl{from{opacity:.95}to{opacity:0}}
.fx-scr{position:absolute;inset:0;z-index:79;pointer-events:none;background:radial-gradient(circle at var(--x) var(--y),rgba(255,230,220,.55),rgba(255,60,50,.18) 45%,transparent 75%);animation:fxFl .18s ease-out forwards}
.fx-sq{animation:fxSq .32s cubic-bezier(.3,1.6,.5,1)}@keyframes fxSq{0%{transform:scale(1.18,.85) translateY(6px)}40%{transform:scale(.94,1.06) translateY(-2px)}100%{transform:none}}
.fx-spk{position:absolute;z-index:81;width:4px;height:10px;border-radius:2px;background:#ffd27a;box-shadow:0 0 6px #ffb347;pointer-events:none}
.fx-sym{position:absolute;z-index:82;font:700 34px/1 serif;pointer-events:none;text-shadow:0 0 12px currentColor,0 0 24px currentColor;margin:-17px 0 0 -12px}
.fx-trail{position:absolute;z-index:81;font:700 28px/1 serif;pointer-events:none;opacity:.45;margin:-14px 0 0 -10px}
.fx-ring{position:absolute;z-index:81;border-radius:50%;border:3px solid;pointer-events:none;transform:translate(-50%,-50%)}
.fx-cardvoa{position:absolute;z-index:83;pointer-events:none;border-radius:8px;box-shadow:0 14px 30px rgba(0,0,0,.7)}
.fx-cardvoa .card{width:100%;height:100%}
.fx-crack{position:absolute;z-index:82;pointer-events:none;transform:translate(-50%,-50%)}
.fx-lines{position:absolute;inset:0;z-index:78;pointer-events:none;background:repeating-conic-gradient(from 0deg at var(--x) var(--y),rgba(255,255,255,.0) 0 7deg,rgba(255,255,255,.22) 7deg 8deg);-webkit-mask:radial-gradient(circle at var(--x) var(--y),transparent 60px,#000 140px);mask:radial-gradient(circle at var(--x) var(--y),transparent 60px,#000 140px);animation:fxLn .45s ease-out forwards}@keyframes fxLn{from{opacity:1}to{opacity:0}}
.fx-big{position:absolute;z-index:84;pointer-events:none;font:800 46px/1 Cinzel,serif;color:#ff5a55;-webkit-text-stroke:2px #2a0507;text-shadow:0 4px 12px rgba(0,0,0,.8);transform:translate(-50%,-50%)}
`;document.head.appendChild(st);
const ph=()=>PH(),W=ms=>new Promise(r=>setTimeout(r,ms/(typeof SPD!=='undefined'&&SPD>1?SPD:1)));
const naipeDe=c=>{try{return NKY[c.s]||NKY[CL[c.code].s&&NAIPES[CL[c.code].s].k]||NAIPES.copas;}catch(e){return NAIPES.copas;}};
function el(cls,x,y,extra){const e=document.createElement('div');e.className=cls;if(x!=null){e.style.left=x+'px';e.style.top=y+'px';}if(extra)Object.assign(e.style,extra);ph().appendChild(e);return e;}
function faiscas(x,y,n,cor){for(let k=0;k<n;k++){const s=el('fx-spk',x,y,{background:cor||'#ffd27a'});const a=Math.random()*Math.PI*2,d=30+Math.random()*50;s.animate([{transform:`translate(-2px,-5px) rotate(${a}rad)`,opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+20}px) rotate(${a}rad) scaleY(.4)`,opacity:0}],{duration:420+Math.random()*200,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'}).onfinish=()=>s.remove();}}
function anel(x,y,cor,max,ms){const r=el('fx-ring',x,y,{borderColor:cor,width:'10px',height:'10px'});r.animate([{width:'10px',height:'10px',opacity:1},{width:max+'px',height:max+'px',opacity:0}],{duration:ms||320,easing:'ease-out',fill:'forwards'}).onfinish=()=>r.remove();}
function vidaChip(lado,n){const lv=$(lado==='m'?'#mLife':'#oLife');if(!lv)return;lv.classList.add('fx-lv');let ch=lv.querySelector('.fx-chip');if(!ch){ch=document.createElement('div');ch.className='fx-chip';ch.innerHTML='<b></b><i></i>';lv.appendChild(ch);}
 const v=lado==='m'?S.ml:S.ol,antes=v+n,M=Math.max(VIDA,antes),b=ch.querySelector('b'),i=ch.querySelector('i');b.style.transition='none';i.style.transition='none';b.style.width=(antes/M*100)+'%';i.style.width=(antes/M*100)+'%';
 requestAnimationFrame(()=>{b.style.transition='';i.style.transition='';i.style.width=(v/M*100)+'%';b.style.width=(v/M*100)+'%';});}
function conta(lado,n){const sp=$(lado==='m'?'#mLife span':'#oLife span');if(!sp)return;const fim=lado==='m'?S.ml:S.ol;let v=fim+n;sp.textContent=v;const t=setInterval(()=>{v--;sp.textContent=v;if(v<=fim){clearInterval(t);sp.textContent=fim;}},Math.max(40,260/n));}
const G=()=>window.__golpe||null;
window.FXD={
 // A: vinheta de sangue, retrato treme e a vida desce contando com o pedaço perdido drenando
 A:{nome:'Vinheta de sangue',ida:async(l,n,de,ra)=>{if(de)await orb(de,ra);},impacto:(l,n,ra,av)=>{if(l==='m')el('fx-vin').addEventListener('animationend',e=>e.target.remove());av.classList.remove('fx-shk');void av.offsetWidth;av.classList.add('fx-shk');conta(l,n);vidaChip(l,n);num(ra.cx+34,ra.cy,n);try{navigator.vibrate&&navigator.vibrate(30);}catch(e){}}},
 // B: golpe com pausa: congela, clarão branco, retrato achata e volta, faíscas
 B:{nome:'Golpe com pausa',ida:async(l,n,de,ra)=>{if(de){await orb(de,ra);}await W(90);},impacto:(l,n,ra,av)=>{el('fx-flash',ra.x-6,ra.y-6,{width:ra.w+12+'px',height:ra.h+12+'px'}).addEventListener('animationend',e=>e.target.remove());av.classList.remove('fx-sq');void av.offsetWidth;av.classList.add('fx-sq');faiscas(ra.cx,ra.cy,12);num(ra.cx+34,ra.cy,n);if(n>=4)quake();try{navigator.vibrate&&navigator.vibrate(35);}catch(e){}}},
 // C: o naipe da carta voa em arco com rastro e explode em anel na cor do naipe
 C:{nome:'Naipe em chamas',ida:async(l,n,de,ra)=>{if(!de)return;const N=naipeDe(G()||{}),s=el('fx-sym',de.cx,de.cy,{color:N.cor});s.textContent=N.sym;const dx=ra.cx-de.cx,dy=ra.cy-de.cy,mx=dx/2+(l==='m'?60:-60),my=dy/2-40,T=380;
   const t0=performance.now();await new Promise(res=>{const f=t=>{let k=Math.min(1,(t-t0)/T);const e=k*k*(3-2*k);const x=2*(1-e)*e*mx+e*e*dx,y=2*(1-e)*e*my+e*e*dy;s.style.transform=`translate(${x}px,${y}px) rotate(${e*360}deg) scale(${.8+e*.5})`;if(Math.random()<.6){const tr=el('fx-trail',de.cx+x,de.cy+y,{color:N.cor});tr.textContent=N.sym;tr.animate([{opacity:.45,transform:'scale(.9)'},{opacity:0,transform:'scale(.4)'}],{duration:220,fill:'forwards'}).onfinish=()=>tr.remove();}if(k<1)requestAnimationFrame(f);else{s.remove();res();}};requestAnimationFrame(f);});},
   impacto:(l,n,ra,av)=>{const N=naipeDe(G()||{});anel(ra.cx,ra.cy,N.cor,110,360);anel(ra.cx,ra.cy,'#fff',60,220);faiscas(ra.cx,ra.cy,14,N.cor);cls(av,'hit',400);num(ra.cx+34,ra.cy,n);if(n>=4)quake();}},
 // D: a própria carta voa, bate no retrato, racha ele e volta
 D:{nome:'Investida da carta',ida:async(l,n,de,ra)=>{const c=G();if(!de||!c)return;const f=el('fx-cardvoa',de.x,de.y,{width:de.w+'px',height:de.h+'px'});f.innerHTML=cardHTML(c);const dx=ra.cx-de.cx,dy=ra.cy-de.cy;
   await f.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx*-.06}px,${dy*-.06}px) rotate(${l==='m'?-6:6}deg) scale(1.05)`,offset:.25},{transform:`translate(${dx}px,${dy}px) rotate(${l==='m'?14:-14}deg) scale(.7)`}],{duration:360,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'}).finished;
   f.animate([{transform:`translate(${dx}px,${dy}px) rotate(${l==='m'?14:-14}deg) scale(.7)`},{transform:'translate(0,0) rotate(0) scale(1)',opacity:0}],{duration:320,easing:'ease-out',fill:'forwards'}).onfinish=()=>f.remove();},
   impacto:(l,n,ra,av)=>{const k=el('fx-crack',ra.cx,ra.cy);k.innerHTML='<svg width="70" height="70" viewBox="-35 -35 70 70"><g stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"><path d="M0 0L-14-20-10-30"/><path d="M0 0L18-12 30-14"/><path d="M0 0L6 20 2 32"/><path d="M0 0L-20 8-30 4"/></g></svg>';k.animate([{opacity:1,transform:'translate(-50%,-50%) scale(.6)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.3},{opacity:0,transform:'translate(-50%,-50%) scale(1.05)'}],{duration:700,fill:'forwards'}).onfinish=()=>k.remove();
   anel(ra.cx,ra.cy,'#ffd27a',120,380);av.classList.remove('fx-sq');void av.offsetWidth;av.classList.add('fx-sq');faiscas(ra.cx,ra.cy,10);num(ra.cx+34,ra.cy,n);quake();try{navigator.vibrate&&navigator.vibrate(40);}catch(e){}}},
 // E: impacto de cinema: pausa, mesa avança na direção do golpe, linhas de velocidade, número enorme
 E:{nome:'Impacto de cinema',ida:async(l,n,de,ra)=>{if(de)await orb(de,ra);const p=ph();p.style.transition='transform .1s ease-out';p.style.transformOrigin=`${ra.cx}px ${ra.cy}px`;p.style.transform=`scale(1.06) rotate(${l==='m'?-1.5:1.5}deg)`;await W(110);},
   impacto:(l,n,ra,av)=>{const p=ph();const ln=el('fx-lines');ln.style.setProperty('--x',ra.cx+'px');ln.style.setProperty('--y',ra.cy+'px');ln.addEventListener('animationend',()=>ln.remove());{const fl=el('fx-scr');fl.style.setProperty('--x',ra.cx+'px');fl.style.setProperty('--y',ra.cy+'px');fl.addEventListener('animationend',()=>fl.remove());}
   const b=el('fx-big',ra.cx+(l==='m'?60:-40),ra.cy-(l==='m'?40:-30));b.textContent='-'+n;b.animate([{transform:'translate(-50%,-50%) scale(2.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.2},{transform:'translate(-50%,-80%) scale(1)',opacity:1,offset:.75},{transform:'translate(-50%,-110%) scale(.9)',opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>b.remove();
   setTimeout(()=>{p.style.transition='transform .25s cubic-bezier(.3,1.4,.5,1)';p.style.transform='';},60);cls(av,'hit',400);faiscas(ra.cx,ra.cy,10,'#ff6b66');if(n>=3)quake();try{navigator.vibrate&&navigator.vibrate([30,40,50]);}catch(e){}}}
};
 // ACE (escolhida pelo Paulo): naipe em chamas + vinheta de sangue + impacto de cinema
 window.FXD.ACE={nome:'A + C + E',ida:async(l,n,de,ra)=>{await window.FXD.C.ida(l,n,de,ra);const p=ph();p.style.transition='transform .09s ease-out';p.style.transformOrigin=`${ra.cx}px ${ra.cy}px`;p.style.transform=`scale(1.05) rotate(${l==='m'?-1.2:1.2}deg)`;await W(90);},
  impacto:(l,n,ra,av)=>{const p=ph(),N=naipeDe(G()||{});
   if(l==='m')el('fx-vin').addEventListener('animationend',e=>e.target.remove());
   const ln=el('fx-lines');ln.style.setProperty('--x',ra.cx+'px');ln.style.setProperty('--y',ra.cy+'px');ln.addEventListener('animationend',()=>ln.remove());
   {const fl=el('fx-scr');fl.style.setProperty('--x',ra.cx+'px');fl.style.setProperty('--y',ra.cy+'px');fl.addEventListener('animationend',()=>fl.remove());}
   anel(ra.cx,ra.cy,N.cor,110,360);anel(ra.cx,ra.cy,'#fff',60,220);faiscas(ra.cx,ra.cy,14,N.cor);
   av.classList.remove('fx-shk');void av.offsetWidth;av.classList.add('fx-shk');conta(l,n);vidaChip(l,n);
   const b=el('fx-big',ra.cx+(l==='m'?60:-40),ra.cy-(l==='m'?40:-30));b.textContent='-'+n;b.animate([{transform:'translate(-50%,-50%) scale(2.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.2},{transform:'translate(-50%,-80%) scale(1)',opacity:1,offset:.75},{transform:'translate(-50%,-110%) scale(.9)',opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>b.remove();
   setTimeout(()=>{p.style.transition='transform .25s cubic-bezier(.3,1.4,.5,1)';p.style.transform='';},60);if(n>=3)quake();try{navigator.vibrate&&navigator.vibrate([30,40,50]);}catch(e){}}};
 if(!window.FX_DANO)window.FX_DANO='ACE';
})();
