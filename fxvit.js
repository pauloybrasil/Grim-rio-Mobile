// v104 (mockup): 5 opções de efeito de vitória, tocam na mesa antes da tela final
(function(){
const st=document.createElement('style');st.textContent=`
.fv-l{position:absolute;inset:0;z-index:90;pointer-events:none;overflow:hidden}
.fv-ban{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font:800 52px/1 Cinzel,serif;letter-spacing:3px;color:#ffe39a;-webkit-text-stroke:1.5px #4a2c05;text-shadow:0 0 18px rgba(255,190,80,.8),0 6px 18px rgba(0,0,0,.9);white-space:nowrap}
.fv-ray{position:absolute;left:50%;top:44%;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(rgba(255,214,120,.35) 0 8deg,transparent 8deg 30deg);-webkit-mask:radial-gradient(circle,#000 10%,transparent 60%);mask:radial-gradient(circle,#000 10%,transparent 60%)}
.fv-shard{position:absolute;width:12px;height:16px;background:linear-gradient(135deg,#fff3c4,#c9962e);clip-path:polygon(50% 0,100% 40%,70% 100%,0 70%)}
.fv-conf{position:absolute;top:-30px;font:700 22px/1 serif}
.fv-spk{position:absolute;width:4px;height:4px;border-radius:50%}
.fv-dim{position:absolute;inset:0;background:radial-gradient(circle at var(--x) var(--y),transparent 0,rgba(0,0,0,.55) 55%)}
.fv-fl{position:absolute;inset:0;background:#fff}
.fv-star{position:absolute;top:56%;width:44px;height:44px;margin:-22px 0 0 -22px}
.fv-ring{position:absolute;border:3px solid #ffd27a;border-radius:50%;transform:translate(-50%,-50%)}
`;document.head.appendChild(st);
const W=ms=>new Promise(r=>setTimeout(r,ms));
const NS=[['♥','#e0605a'],['♠','#7fc4ff'],['♦','#ffcf6a'],['♣','#b08ae0']];
function camada(){const l=document.createElement('div');l.className='fv-l';PH().appendChild(l);return l;}
function d(l,cls,css,txt){const e=document.createElement('div');e.className=cls;if(css)Object.assign(e.style,css);if(txt)e.textContent=txt;l.appendChild(e);return e;}
function anim(e,k,o){return e.animate(k,Object.assign({fill:'forwards'},o)).finished;}
function banner(l,atraso){const b=d(l,'fv-ban',{opacity:0},'VITÓRIA');setTimeout(()=>{anim(b,[{transform:'translate(-50%,-50%) scale(2.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:160,easing:'ease-in'}).then(()=>{quake();anim(b,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.04)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:900,iterations:2});});},atraso||0);return b;}
function raios(l,ms){const r=d(l,'fv-ray',{opacity:0});anim(r,[{opacity:0,transform:'rotate(0)'},{opacity:1,transform:'rotate(40deg)',offset:.2},{opacity:1,transform:'rotate(140deg)',offset:.8},{opacity:0,transform:'rotate(180deg)'}],{duration:ms||2000});}
function anel(l,x,y,cor,max){const r=d(l,'fv-ring',{left:x+'px',top:y+'px',borderColor:cor});anim(r,[{width:'10px',height:'10px',opacity:1},{width:max+'px',height:max+'px',opacity:0}],{duration:450,easing:'ease-out'});}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p);}catch(e){}}
const estrela='<svg viewBox="-12 -12 24 24" width="44" height="44"><path d="M0-11 3.2-3.5 11-3.4 4.8 1.6 7 9.5 0 5 -7 9.5 -4.8 1.6 -11-3.4 -3.2-3.5Z" fill="#ffd66b" stroke="#6b4210" stroke-width="1.2"/></svg>';
window.FXV={
 A:{nome:'Retrato estilhaça',run:async()=>{const l=camada(),av=$('#oAv'),r=R(av);
   await anim(av,[{transform:'none'},{transform:'translate(-3px,1px)'},{transform:'translate(3px,-1px)'},{transform:'translate(-2px,0)'},{transform:'none'}],{duration:300,iterations:2});
   av.style.visibility='hidden';const fl=d(l,'fv-fl',{opacity:.5});anim(fl,[{opacity:.5},{opacity:0}],{duration:200});vib([40,60,60]);quake();
   for(let k=0;k<26;k++){const s=d(l,'fv-shard',{left:r.cx+'px',top:r.cy+'px'});const a=Math.random()*6.28,dd=60+Math.random()*160;anim(s,[{transform:'translate(-6px,-8px) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*dd}px,${Math.sin(a)*dd+140}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.6,.4,1)'});}
   anel(l,r.cx,r.cy,'#ffd27a',160);banner(l,350);await W(2100);av.style.visibility='';l.remove();}},
 B:{nome:'Estandarte de luz',run:async()=>{const l=camada();vib([40,60,60]);raios(l,2200);banner(l,120);await W(2300);l.remove();}},
 C:{nome:'Chuva de naipes',run:async()=>{const l=camada(),w=PH().clientWidth;vib(30);
   for(let k=0;k<36;k++){const [s,c]=NS[k%4];const e=d(l,'fv-conf',{left:(Math.random()*w)+'px',color:c,textShadow:`0 0 8px ${c}`},s);anim(e,[{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translateY(${PH().clientHeight+60}px) rotate(${(Math.random()-.5)*900}deg)`,opacity:.9}],{duration:1500+Math.random()*900,delay:Math.random()*500,easing:'cubic-bezier(.3,.1,.6,1)'});}
   banner(l,250);await W(2400);l.remove();}},
 D:{nome:'Câmera lenta e estrelas',run:async()=>{const l=camada(),r=R($('#oAv')),p=PH();const dm=d(l,'fv-dim',{opacity:0});dm.style.setProperty('--x',r.cx+'px');dm.style.setProperty('--y',r.cy+'px');
   p.style.transformOrigin=`${r.cx}px ${r.cy}px`;anim(dm,[{opacity:0},{opacity:1}],{duration:500});await anim(p,[{transform:'scale(1)'},{transform:'scale(1.12)'}],{duration:700,easing:'ease-out'});
   const fl=d(l,'fv-fl',{opacity:.55});anim(fl,[{opacity:.55},{opacity:0}],{duration:220});vib([40,60,60]);p.getAnimations().forEach(a=>a.cancel());
   banner(l,0);const w=PH().clientWidth;for(let k=0;k<3;k++){setTimeout(()=>{const s=d(l,'fv-star',{left:(w/2+(k-1)*60)+'px'});s.innerHTML=estrela;anim(s,[{transform:'scale(0)'},{transform:'scale(1.4)',offset:.6},{transform:'scale(1)'}],{duration:280});anel(l,w/2+(k-1)*60,PH().clientHeight*.56,'#ffd27a',90);sfx&&sfx('hit');},380+k*160);}
   await W(2100);l.remove();}},
 E:{nome:'Fogos de naipe',run:async()=>{const l=camada(),w=PH().clientWidth,h=PH().clientHeight;vib(30);
   for(let f=0;f<5;f++){setTimeout(()=>{const x=w*(.2+Math.random()*.6),y=h*(.15+Math.random()*.3),[s,c]=NS[f%4];
     const t=d(l,'fv-spk',{left:x+'px',top:h+'px',background:c,boxShadow:`0 0 8px ${c}`});anim(t,[{transform:'translateY(0)'},{transform:`translateY(${y-h}px)`}],{duration:420,easing:'ease-out'}).then(()=>{t.remove();
     const n=d(l,'fv-conf',{left:x+'px',top:y+'px',color:c,margin:'-11px 0 0 -8px',textShadow:`0 0 12px ${c}`},s);anim(n,[{transform:'scale(.3)',opacity:1},{transform:'scale(2.2)',opacity:0}],{duration:600});anel(l,x,y,c,120);
     for(let k=0;k<14;k++){const p=d(l,'fv-spk',{left:x+'px',top:y+'px',background:c,boxShadow:`0 0 6px ${c}`});const a=k/14*6.28,dd=50+Math.random()*30;anim(p,[{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*dd}px,${Math.sin(a)*dd+30}px)`,opacity:0}],{duration:800,easing:'cubic-bezier(.2,.7,.4,1)'});}});},f*260);}
   banner(l,500);await W(2400);l.remove();}}
};
 if(!window.FX_VIT)window.FX_VIT='E';
})();
