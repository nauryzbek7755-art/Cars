// ===== Et si tu pouvais parler à toi-même à 10 ans ? =====
const KEY=['sonne','enfant','fixe','toi','dix','ans','toi-meme','riche','compte','silence','chien','course','non','telephone','comprend','dessines','arrete','quinze','mille','conseils','heureux','repart','crayon'];
function kid(x,y,o={}){return H(x,y,380,{...o})}
function door(x,y,open){return `<g filter="url(#ds)"><rect x="${x-170}" y="${y-760}" width="340" height="760" fill="#fff4e0"/><rect x="${x-170}" y="${y-760}" width="340" height="760" fill="none" stroke="#8a5a3a" stroke-width="22"/>${open?`<path d="M${x-170},${y-760} L${x-60},${y-720} L${x-60},${y+20} L${x-170},${y}Z" fill="#a8744a"/>`:`<rect x="${x-160}" y="${y-750}" width="320" height="750" fill="#a8744a"/><circle cx="${x+110}" cy="${y-380}" r="18" fill="#ffd23a"/>`}</g>`}
function sketch(x,y,s_,p,dust){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-260" y="-190" width="520" height="380" rx="14" fill="#fffaf0" stroke="#16083a" stroke-width="6"/>`;
  if(p>0)s+=`<path d="M-200,100 Q-120,-120 -40,40 T120,-60 T220,60" stroke="#16083a" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="${900*(1-p)}"/><circle cx="160" cy="-110" r="${40*clamp(p*2-1)}" fill="none" stroke="#ffb020" stroke-width="8"/>`;
  if(dust)s+=`<rect x="-260" y="-190" width="520" height="380" rx="14" fill="#9a8a70" opacity=".55"/>`+[...Array(14)].map((_,k)=>`<circle cx="${(rnd(k)-.5)*480}" cy="${(rnd(k+3)-.5)*340}" r="${4+rnd(k+1)*6}" fill="#7a6a50" opacity=".7"/>`).join('');
  return s+'</g>'}
function pencil(x,y,r){return `<g transform="translate(${x},${y}) rotate(${r})" filter="url(#ds)"><rect x="-14" y="-160" width="28" height="200" fill="#ffd23a"/><rect x="-14" y="-180" width="28" height="24" fill="#ff7ad9"/><path d="M-14,40 L14,40 L0,80Z" fill="#ffcf9a"/><path d="M-5,66 L5,66 L0,80Z" fill="#16083a"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98,kb=(t%2.7)>2.58;
  if(i===0){const a=rel(0,'un'),b=rel(0,'c\'est');
    if(lt<a){c.s+=room(false,t)+door(300,1440,false)+H(760,1820,560,{t,mood:'neutral',blink,look:[-1,0]});c.ui+=`<text x="300" y="560" font-family="IB" font-size="110" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12" transform="rotate(${Math.sin(lt*30)*6},300,560)">DING !</text>`;c.capY=1650;}
    else if(lt<b){c.cut=a;c.s+=room(false,t)+door(540,1440,true)+`<rect x="390" y="700" width="280" height="740" fill="#8fd0ff"/>`+kid(540,1700,{t,mood:'neutral',blink:kb});c.zoom=1+0.15*ease(clamp((lt-a)/1.5));c.zy=1100;c.capY=1750;}
    else{c.cut=b;c.s+=room(false,t)+H(300,1820,560,{t,mood:'wow',blink})+kid(760,1820,{t,mood:'wow',blink:kb,look:[-1,0]});c.ui+=badge('TOI · 10 ANS',760,960,back((lt-rel(0,'dix'))/0.3),'#ffd23a',70);c.capY=640;}}
  else if(i===1){const p=ease(clamp(lt/0.6));c.s+=`<rect width="540" height="1920" fill="#ffcfa0"/><rect x="540" width="540" height="1920" fill="#8fd0ff"/><rect x="530" width="20" height="1920" fill="#fff"/>`;
    c.s+=H(270-200*(1-p),1820,520,{t,mood:'neutral',blink})+kid(810+200*(1-p),1820,{t,mood:'happy',blink:kb});c.ui+=badge('AUJOURD’HUI',270,420,back((lt-0.2)/0.3),'#ff5b3a',54)+badge('10 ANS',810,420,back((lt-rel(1,'dix'))/0.3),'#2f7bff',70);c.capY=640;}
  else if(i===2){const a=rel(2,'tu'),b=rel(2,'silence');
    if(lt<a){c.s+=room(false,t)+H(300,1820,560,{t,mood:'neutral',blink})+kid(760,1820,{t,mood:'happy',blink:kb,look:[-1,-0.3]});c.ui+=speech(720,420,'On est riche ?',back((lt-rel(2,'on'))/0.3),1,'#fff',64);c.capY=640;}
    else if(lt<b){c.cut=a;c.s+=`<rect width="1080" height="1920" fill="#2a2050"/><g transform="translate(540,980) scale(3.4)">${phone(0,0,1,{on:true})}</g>`;
      c.s+=`<text x="540" y="760" font-family="IB" font-size="56" fill="#bfe6ff" text-anchor="middle">SOLDE</text><text x="540" y="920" font-family="IB" font-size="150" fill="#fff" text-anchor="middle">${(37.12).toFixed(2).replace('.',',')} €</text>`;
      for(let k=0;k<4;k++)c.s+=`<rect x="300" y="${1060+k*110}" width="480" height="80" rx="16" fill="#fff" opacity=".15"/><text x="330" y="${1115+k*110}" font-family="IB" font-size="40" fill="#ff7a9a">− ${[12,49,8,23][k]},99 €</text>`;c.capY=1700;}
    else{c.cut=b;c.s+=room(false,t)+H(300,1820,560,{t,mood:'sad',blink:false})+kid(760,1820,{t,mood:'neutral',blink:kb,look:[-1,0]});c.ui+=`<text x="540" y="620" font-family="IB" font-size="200" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14" y="420">…</text>`;c.capY=640;}}
  else if(i===3){const a=rel(3,'une'),n1=rel(3,'non'),n2=rel(3,'et');c.s+=room(false,t)+H(300,1820,560,{t,mood:lt>n1?'sad':'neutral',blink,tilt:lt>n1?Math.sin(lt*14)*6:0})+kid(760,1820-(lt<n1?Math.abs(Math.sin(lt*7))*60:0),{t,mood:lt>n1?'sad':'happy',blink:kb,armL:lt<n1?60:0,armR:lt<n1?-60:0});
    if(lt<a)c.ui+=speech(720,400,'On a un chien ?',back((lt-rel(3,'on'))/0.3),1,'#fff',60);else if(lt<n1)c.ui+=speech(700,380,'Une voiture|de course ?',back((lt-a)/0.3),1,'#fff',60);
    c.ui+=stamp('NON',300,820,clamp((lt-n1)/0.3),'#ff3355',-10,110)+stamp('NON',760,1000,clamp((lt-rel(3,'non',1))/0.3),'#ff3355',8,110);c.capY=640;}
  else if(i===4){const q=rel(4,'il',1);c.s+=street(t);
    for(let k=0;k<4;k++){const x=120+k*280+(k>1?60:0);if(k===2)continue;c.s+=person(x,1820,340,t+k,PAL[k+2],{mood:'neutral',blink:true,look:[0,1],hair:k%2?'long':undefined})+phone(x+50,1820-1.1*340,0.35,{on:true});}
    c.s+=kid(640,1820,{t,mood:lt>q?'sad':'wow',blink:kb,look:[lt>q?0:-1,0]});c.ui+=`<text x="640" y="${980+Math.sin(t*4)*10}" font-family="IB" font-size="150" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12" opacity="${clamp((lt-q)/0.3)}">?</text>`+badge('TÊTES BAISSÉES',540,420,back((lt-rel(4,'tete'))/0.3),'#ff5b3a',70);c.capY=1000;}
  else if(i===5){const q=rel(5,'tu');
    if(lt<q){c.s+=room(false,t)+H(300,1820,560,{t,mood:'neutral',blink})+kid(760,1820,{t,mood:'happy',blink:kb,look:[-1,-0.3]});c.ui+=speech(640,380,'Tu dessines|quoi en ce moment ?',back((lt-rel(5,'demande'))/0.3),1,'#fff',54);c.capY=640;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#6a4a3a"/><rect x="80" y="700" width="920" height="760" rx="20" fill="#3a2418"/>`+sketch(540,1080,1.4,1,true)+`<rect x="80" y="1440" width="920" height="90" fill="#8a5a3a"/>`;c.ui+=badge('15 ANS',540,420,back((lt-rel(5,'quinze'))/0.3),'#ffd23a',110);c.capY=1700;}}
  else if(i===6){const q=rel(6,'mais');
    if(lt<q){c.s+=room(false,t)+H(300,1820,560,{t,mood:'happy',blink,armR:-50})+kid(760,1820,{t,mood:'neutral',blink:kb,look:[-1,0]});const tips=['Économise !','Fais du sport','Dis-le-lui','Apprends l’anglais','Dors plus'];tips.forEach((tp,k)=>{const p=back((lt-rel(6,'mille')-k*0.18)/0.3);c.ui+=speech(270+(k%2)*540,330+k*95,tp,p,0,'#fff',44);});c.capY=1400;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#8fd0ff"/>`;c.zoom=1;c.s+=`<g transform="translate(540,2700) scale(1)">${H(0,0,1250,{t,mood:'neutral',blink:kb})}</g>`;c.ui+=speech(540,420,'Tu es heureux ?',back((lt-rel(6,'est'))/0.3),0,'#fff',80);c.capY=1700;}}
  else if(i===7){const q=rel(7,'et');
    if(lt<q){c.s+=room(false,t)+door(540,1440,true)+`<rect x="390" y="700" width="280" height="740" fill="#ffd88a"/>`;const p=clamp(lt/q);c.s+=`<g opacity="${1-p*0.8}">${kid(540,1650-p*80,{t,mood:'happy',blink:kb,walk:true})}</g>`;c.s+=`<g transform="translate(540,1700) scale(${1-p*0.4})"></g>`;c.capY=1750;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#ffd8a0"/><rect y="1300" width="1080" height="620" fill="#c88a5a"/>`;const p=clamp((lt-rel(7,'reprends'))/2);c.s+=sketch(540,1250,1.3,p,false)+pencil(540+Math.sin(lt*6)*160*(p<1?1:0)+120,1150+Math.cos(lt*7)*60*(p<1?1:0),25);
      c.s+=`<circle cx="900" cy="300" r="120" fill="#fff4c0" opacity=".7"/>`;c.capY=1700;}}
  finish(t,i,lt,c);
}
render(0);
