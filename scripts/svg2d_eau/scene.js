// ===== Et si tu buvais seulement de l'eau pendant 30 jours ? =====
const KEY=['soda','canette','supplie',"l'eau",'trente','tete','sucre','cafeine','sept','morceaux','mieux','minuit','toilettes','souvent','nette','merci','sucre','kilo','envie','fou'];
const DAYL=['JOUR 3','30 J','JOUR 1','JOUR 1','JOUR 7','JOUR 10','JOUR 14','JOUR 20','JOUR 30','JOUR 30'];
function can(x,y,s_,r=0,o={}){let s=`<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><rect x="-70" y="-120" width="140" height="240" rx="24" fill="#e8402a" stroke="#16083a" stroke-width="7"/><rect x="-60" y="-132" width="120" height="22" rx="8" fill="#c8d0e0" stroke="#16083a" stroke-width="5"/><path d="M-70,-10 q70,40 140,0 v30 q-70,40 -140,0Z" fill="#fff"/><text y="70" font-family="IB" font-size="40" fill="#fff" text-anchor="middle">SODA</text>`;
  if(o.x) s+=`<path d="M-110,-150 L110,150 M110,-150 L-110,150" stroke="#ff3355" stroke-width="26" stroke-linecap="round"/>`;return s+`</g>`}
function glass(x,y,s_,lvl=0.8,t=0){const h=260;return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-90,-${h/2} L-70,${h/2} h140 L90,-${h/2}Z" fill="#dff4ff" fill-opacity=".5" stroke="#16083a" stroke-width="7"/><path d="M${-90+20*(1-lvl)},${h/2-h*lvl} q45,${Math.sin(t*4)*10} 90,0 t90,0 L70,${h/2} h-140Z" fill="#5ac8ff" opacity=".85"/><circle cx="-30" cy="40" r="10" fill="#fff" opacity=".7"/><circle cx="20" cy="0" r="7" fill="#fff" opacity=".7"/></g>`}
function cube(x,y,s_,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})"><path d="M-40,-20 l40,-20 l40,20 v50 l-40,20 l-40,-20Z" fill="#fff" stroke="#16083a" stroke-width="5"/><path d="M-40,-20 l40,20 l40,-20 M0,0 v70" stroke="#c8d0e0" stroke-width="5" fill="none"/></g>`}
function bolt(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})"><path d="M0,-60 l-30,60 h25 l-15,60 l45,-75 h-28 l18,-45Z" fill="#ffd23a" stroke="#16083a" stroke-width="5"/></g>`}
function tooth(x,y,s_,t){return `<g transform="translate(${x},${y+Math.sin(t*5)*12}) scale(${s_})" filter="url(#ds)"><path d="M-90,-80 q-20,-60 40,-60 q50,0 50,20 q0,-20 50,-20 q60,0 40,60 q-10,60 -30,150 q-10,30 -25,0 l-35,-70 l-35,70 q-15,30 -25,0 q-20,-90 -30,-150Z" fill="#fff" stroke="#16083a" stroke-width="8"/><circle cx="-35" cy="-40" r="10" fill="#16083a"/><circle cx="35" cy="-40" r="10" fill="#16083a"/><path d="M-30,0 q30,30 60,0" stroke="#16083a" stroke-width="8" fill="none"/><text x="110" y="-110" font-family="IB" font-size="60" fill="#ffd23a">✦</text></g>`}
function wcDoor(x,y,open){return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="-170" y="-420" width="340" height="840" rx="10" fill="#5a3a2a"/><rect x="-150" y="-400" width="300" height="800" fill="${open?'#2a2040':'#c8854a'}"/><rect x="-80" y="-360" width="160" height="90" rx="14" fill="#fff"/><text y="-295" font-family="IB" font-size="64" fill="#2f7bff" text-anchor="middle">WC</text><circle cx="110" cy="20" r="16" fill="#ffd23a"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  if(i===0){const q=rel(0,'ton');
    if(lt<q){c.s+=room(false,t)+H(540,1840,600,{t,mood:'sad',blink});c.ui+=can(540,560,1.2*back(lt/0.3),Math.sin(t*12)*8,{x:true});c.capY=1150;c.shake=lt<0.3?0.5:0;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+brain(540,900,1.3,t,{eyes:true});c.ui+=speech(540,480,'UNE CANETTE…|S’IL TE PLAÎT !',back((lt-q)/0.3),0,'#fff',60)+can(820,1250,0.8,Math.sin(t*6)*15);for(let k=0;k<2;k++)c.ui+=`<path d="M${470+k*140},${905} q-8,30 0,44 q8,-14 0,-44Z" fill="#5ac8ff"/>`;c.shake=0.12;c.capY=1500;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#0a5aa8"/>`;for(let k=0;k<14;k++){const ph=(t*0.3+rnd(k))%1;c.s+=`<circle cx="${rnd(k+1)*1080}" cy="${1920-ph*2000}" r="${10+rnd(k)*25}" fill="#fff" opacity=".25"/>`;}
    c.s+=glass(540,880,2.2,0.3+0.5*ease(lt/1.5),t);c.ui+=badge('30 JOURS',540,1320,back((lt-rel(1,'trente'))/0.3),'#ffd23a',100)+can(880,520,0.6,20,{x:true});c.capY=1550;}
  else if(i===2){const q=rel(2,"c'est");
    if(lt<q){c.s+=room(false,t)+H(540,1840,600,{t,mood:'sad',blink:true,tilt:Math.sin(t*10)*4});for(let k=0;k<4;k++)c.ui+=bolt(540+Math.cos(k*1.6+t*3)*260,880+Math.sin(k*1.6+t*3)*120,1,k*30);c.shake=0.3;c.capY=1150;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;c.ui+=`<g transform="translate(320,880)">${cube(0,0,2.2)}<text y="260" font-family="IB" font-size="64" fill="#fff" text-anchor="middle">SUCRE</text><text y="-160" font-family="IB" font-size="140" fill="#ff3355" text-anchor="middle">▼</text></g>`+
      `<g transform="translate(760,880) scale(${back((lt-rel(2,'cafeine'))/0.3)})"><path d="M-90,-70 h180 l-20,150 h-140Z" fill="#fff" stroke="#16083a" stroke-width="7"/><path d="M90,-40 q60,0 50,50 q-10,30 -60,30" fill="none" stroke="#16083a" stroke-width="12"/><rect x="-80" y="-60" width="160" height="26" fill="#6a3a1e"/><text y="260" font-family="IB" font-size="64" fill="#fff" text-anchor="middle">CAFÉINE</text><text y="-160" font-family="IB" font-size="140" fill="#ff3355" text-anchor="middle">▼</text></g>`;c.capY=1500;}}
  else if(i===3){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;c.s+=can(540,620,1.4,lt>rel(3,'sept')-0.6?150:0);
    const n=Math.min(7,Math.max(0,Math.floor((lt-rel(3,'environ')+0.2)*7)));for(let k=0;k<n;k++){const row=k<4?0:k<6?1:2,col=k<4?k:k<6?k-4:0,w=row===0?4:row===1?2:1;c.s+=cube(540+(col-(w-1)/2)*110,1420-row*95,1.25);}
    c.ui+=`<text x="860" y="1200" font-family="IB" font-size="150" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14">${n?'×'+n:''}</text>`;c.capY=1650;}
  else if(i===4){const q=rel(4,'plus');
    if(lt<q){c.s+=room(true,t)+bed(true)+`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'happy',blink:true})}</g>`;for(let k=0;k<3;k++){const ph=(t*0.6+k/3)%1;c.ui+=`<text x="${560+ph*120}" y="${1150-ph*240}" font-family="IB" font-size="${60+ph*50}" fill="#fff" opacity="${1-ph}">Z</text>`;}c.capY=1700;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#fff"/>`;const k=ease((lt-q)/0.8);let a='',b='';for(let j=0;j<=60;j++){const x=140+j*13.3;const f=j/60;a+=(j?'L':'M')+x+','+(1000-Math.exp(-Math.pow((f-0.7)*9,2))*500);b+=(j?'L':'M')+x+','+(1000-Math.sin(f*20)*15);}
      c.ui+=`<g filter="url(#ds)"><path d="${a}" fill="none" stroke="#ff3355" stroke-width="12" opacity="${1-k*0.8}"/><path d="${b}" fill="none" stroke="#3cd070" stroke-width="14" stroke-dasharray="1200" stroke-dashoffset="${1200*(1-k)}"/><line x1="140" y1="1050" x2="940" y2="1050" stroke="#16083a" stroke-width="6"/><text x="${140+0.7*800}" y="1110" font-family="IB" font-size="50" fill="#16083a" text-anchor="middle">00:00</text><text x="${140+0.7*800}" y="440" font-family="IB" font-size="56" fill="#ff3355" text-anchor="middle" opacity="${1-k}">PIC DE SUCRE</text></g>`;c.capY=1450;}}
  else if(i===5){const n=Math.min(9,Math.floor(lt*2.2));c.s+=`<rect width="1080" height="1920" fill="#cfe9ff"/><rect y="1500" width="1080" height="420" fill="#9ab8d8"/>`+wcDoor(760,1080,Math.floor(lt*2.2)%2);
    const dir=Math.floor(lt*2.2)%2;const x=dir?lerp(260,560,(lt*2.2)%1):lerp(560,260,(lt*2.2)%1);c.s+=H(x,1840,480,{t,mood:'scared',walk:t*14,blink:false});
    c.ui+=`<g transform="translate(260,520)" filter="url(#ds)"><rect x="-150" y="-90" width="300" height="180" rx="30" fill="#16083a"/><text y="40" font-family="IB" font-size="120" fill="#5ac8ff" text-anchor="middle">×${n}</text></g>`;c.capY=1650;}
  else if(i===6){const q=rel(6,'tes');
    if(lt<q){c.s+=room(false,t)+`<g filter="url(#ds)"><rect x="190" y="330" width="700" height="940" rx="350" fill="#bfe6ff" stroke="#c8a070" stroke-width="22"/></g>`;
      c.s+=`<g transform="translate(540,960) scale(1.6) translate(-540,-900)">${H(540,1840,560,{t,mood:'happy',blink})}</g>`;for(let k=0;k<6;k++)c.ui+=`<text x="${330+rnd(k)*420}" y="${560+rnd(k+3)*380}" font-family="IB" font-size="${50+Math.abs(Math.sin(t*5+k))*40}" fill="#fff" paint-order="stroke" stroke="#ffd23a" stroke-width="6">✦</text>`;c.capY=1500;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#5ac8ff"/>`+tooth(540,880,2.2,t);c.ui+=speech(540,380,'MERCI !',back((lt-rel(6,'merci'))/0.3),0,'#fff',80);c.capY=1500;}}
  else if(i===7){const q=rel(7,'et');c.s+=street(t);
    if(lt<q){c.s+=H(540,1820,600,{t,mood:'happy',armR:-90,blink})+can(800,1100,0.7,-30);c.capY=1050;}
    else{c.cut=q;c.s+=`<g transform="translate(540,960) scale(1.5) translate(-540,-820)">${H(540,1820,600,{t,mood:'scared',blink:false,tilt:-8})}${can(800,1100,0.7,-30)}</g>`;c.ui+=stamp('TROP SUCRÉ',540,560,back((lt-rel(7,'sucre'))/0.25),'#ff3355',-8,100);c.shake=0.3;c.capY=1500;}}
  else if(i===8){const q=rel(8,'avec');c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;
    if(lt<q){c.ui+=`<text x="540" y="1000" font-family="IB" font-size="300" fill="#3cff6b" text-anchor="middle">30</text><text x="540" y="1140" font-family="IB" font-size="90" fill="#fff" text-anchor="middle">JOURS</text>`;c.capY=1500;}
    else{c.cut=q;const n=Math.floor(ease((lt-q)/2.2)*36);let k=0;for(let r=0;r<8&&k<n;r++)for(let j=0;j<8-r&&k<n;j++,k++) c.s+=cube(540+(j-(7-r)/2)*100,1600-r*85,1.1);
      for(let j=0;j<Math.min(30,Math.floor(ease((lt-q)/2)*30));j++) c.s+=can(80+(j%10)*102,300+Math.floor(j/10)*120,0.3,0,{x:true});
      c.ui+=badge('+ 1 KG DE SUCRE',540,800,back((lt-rel(8,'kilo'))/0.3),'#ffd23a',80);c.capY=1750;}}
  else if(i===9){const q=rel(9,'maintenant');c.s+=room(false,t)+H(440,1840,600,{t,mood:lt>q?'happy':'wow',armR:-110,blink})+glass(760,1040,1.1,0.8,t);
    if(lt>q){c.ui+=hearts(t,8);c.ui+=badge('ENVIE D’EAU',540,520,back((lt-rel(9,"l'eau"))/0.3),'#5ac8ff',90);}else c.ui+=`<text x="540" y="620" font-family="IB" font-size="200" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14">?!</text>`;c.capY=1300;}
  c.ui=clockHud(DAYL[i],lt,i===0||DAYL[i]!==DAYL[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
