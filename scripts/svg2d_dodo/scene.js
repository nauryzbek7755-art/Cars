// ===== Et si tu ne dormais que 4 h par nuit pendant une semaine ? =====
const KEY=['quatre','bien','piege','secondes','micro','fini','faim','hormones','placard','frigo','yaourt','pleures','bu','reaction','contraire','douze','humain'];
const DAY=['NUIT 1','JOUR 2','JOUR 2','JOUR 3','JOUR 4','JOUR 4','JOUR 5','JOUR 7','NUIT 8'];
const BAT=[0.8,0.6,0.5,0.42,0.3,0.25,0.18,0.1,1];
function battery(t,i,lt){const prev=i?BAT[i-1]:1;let v=lerp(prev,BAT[i],easeOut(lt/0.6));if(i===8)v=lt<rel(8,'et')?0.08:lerp(0.08,1,easeOut((lt-rel(8,'et'))/0.8));
  const col=v>0.5?'#3cff6b':v>0.25?'#ffb020':'#ff3355';const bl=v<0.2&&Math.sin(t*12)>0?0.35:1;
  return `<g transform="translate(870,170)" filter="url(#ds)" opacity="${bl}"><rect x="-150" y="-55" width="280" height="110" rx="22" fill="#16083a" stroke="#fff" stroke-width="7"/><rect x="130" y="-22" width="22" height="44" rx="6" fill="#fff"/><rect x="-136" y="-41" width="${252*v}" height="82" rx="12" fill="${col}"/><text x="-10" y="18" font-family="IB" font-size="48" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="8">${Math.round(v*100)}%</text></g>`}
function zzz(x,y,t,n=3){let s='';for(let k=0;k<n;k++){const ph=(t*0.6+k/n)%1;s+=`<text x="${x+ph*120+k*10}" y="${y-ph*240}" font-family="IB" font-size="${60+ph*50}" fill="#fff" opacity="${1-ph}" paint-order="stroke" stroke="#16083a" stroke-width="8">Z</text>`;}return s}
function bigClock(x,y,txt,col='#ff3355',s_=1){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-250" y="-110" width="500" height="200" rx="30" fill="#0a0a14" stroke="#444" stroke-width="10"/><text y="50" font-family="IB" font-size="150" fill="${col}" text-anchor="middle">${txt}</text></g>`}
function fridge(x,y,open){let s=`<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="-170" y="-520" width="340" height="1000" rx="30" fill="#e8f0ff" stroke="#16083a" stroke-width="8"/>`;
  if(open){s+=`<rect x="-150" y="-500" width="300" height="960" rx="16" fill="#cfefff"/>`+[-260,-20,220].map(yy=>`<rect x="-150" y="${yy}" width="300" height="12" fill="#fff"/>`).join('')+`<rect x="-310" y="-520" width="150" height="1000" rx="24" fill="#d8e2f6" stroke="#16083a" stroke-width="8"/>`;}
  else s+=`<rect x="110" y="-420" width="18" height="200" rx="9" fill="#9aa3c4"/><line x1="-170" y1="-140" x2="170" y2="-140" stroke="#16083a" stroke-width="6"/>`;
  return s+`</g>`}
function milk(x,y,s_=1){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-50,-60 L-50,90 L50,90 L50,-60 L25,-110 L-25,-110Z" fill="#fff" stroke="#16083a" stroke-width="7"/><rect x="-50" y="-10" width="100" height="50" fill="#2f7bff"/><text y="30" font-family="IB" font-size="30" fill="#fff" text-anchor="middle">LAIT</text></g>`}
function food(x,y,k){const f=k%3;if(f===0)return `<g transform="translate(${x},${y})"><path d="M-70,0 q70,-80 140,0Z" fill="#e8a040" stroke="#16083a" stroke-width="5"/><rect x="-72" y="0" width="144" height="16" fill="#5a2a10"/><rect x="-74" y="16" width="148" height="10" fill="#3cd070"/><path d="M-70,26 h140 q0,26 -20,26 h-100 q-20,0 -20,-26Z" fill="#e8a040" stroke="#16083a" stroke-width="5"/></g>`;
  if(f===1)return `<g transform="translate(${x},${y})"><path d="M-40,-60 L40,-60 L30,40 L-30,40Z" fill="#e8402a" stroke="#16083a" stroke-width="5"/>${[-25,-8,8,25].map(a=>`<rect x="${a-5}" y="-100" width="10" height="50" fill="#ffd23a"/>`).join('')}</g>`;
  return `<g transform="translate(${x},${y})"><circle r="55" fill="#c8854a" stroke="#16083a" stroke-width="5"/><circle r="20" fill="#ffe2b0"/><circle cx="-25" cy="-25" r="6" fill="#ff3fa4"/><circle cx="25" cy="-15" r="6" fill="#3cf0ff"/></g>`}
function yaourt(x,y,s_=1){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-70,-60 L70,-60 L55,80 L-55,80Z" fill="#fff" stroke="#16083a" stroke-width="7"/><rect x="-78" y="-80" width="156" height="24" rx="8" fill="#ff7ad9" stroke="#16083a" stroke-width="6"/><text y="20" font-family="IB" font-size="30" fill="#ff3fa4" text-anchor="middle">YAOURT</text><text y="60" font-family="IB" font-size="34" fill="#ff3fa4" text-anchor="middle">♥</text></g>`}
function tears(x,hc,K,t){let s='';for(const side of [-1,1]){const ph=(t*1.8+(side>0?0.5:0))%1;s+=`<path d="M${x+side*0.11*K},${hc+0.06*K+ph*0.3*K} q-22,38 0,54 q22,-16 0,-54Z" fill="#5ac8ff" opacity="${1-ph}"/>`;}return s}
function chart(x,y,lt,p){const w=760,h=420;const k=ease(p);let a='',b='';for(let j=0;j<=40;j++){const f=j/40*k;const xx=x-w/2+f*w;a+=(j?'L':'M')+xx+','+(y-h*0.75+Math.sin(f*12)*6);b+=(j?'L':'M')+xx+','+(y-h*0.75+f*h*0.65+Math.sin(f*20)*8);}
  return `<g filter="url(#ds)"><rect x="${x-w/2-40}" y="${y-h-40}" width="${w+80}" height="${h+120}" rx="30" fill="#fff" stroke="#16083a" stroke-width="7"/><line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}" stroke="#16083a" stroke-width="5"/><line x1="${x-w/2}" y1="${y}" x2="${x-w/2}" y2="${y-h}" stroke="#16083a" stroke-width="5"/>
  <path d="${a}" fill="none" stroke="#2f7bff" stroke-width="12" stroke-linecap="round"/><path d="${b}" fill="none" stroke="#ff3355" stroke-width="12" stroke-linecap="round"/>
  <text x="${x+w/2-10}" y="${y-h*0.75-24}" font-family="IB" font-size="38" fill="#2f7bff" text-anchor="end">CE QUE TU RESSENS</text><text x="${x+w/2-10}" y="${y-h*0.1+44}" font-family="IB" font-size="38" fill="#ff3355" text-anchor="end">${k>0.6?'TON CERVEAU':''}</text></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const LIE=(mood,bl)=>`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood,blink:bl})}</g>`;
  if(i===0){const q=rel(0,'tu'),p=rel(0,"c'est");
    if(lt<q){c.s+=room(true,t)+bed(true)+LIE('sad',false)+bigClock(540,640,Math.floor(lt*3)%2?'03:00':'03:00','#ff3355',1)+zzz(560,1150,t);
      c.ui+=badge('4 H',540,900,back((lt-rel(0,'quatre'))/0.3),'#ffd23a',110);c.capY=1650;}
    else{c.cut=q;c.s+=room(false,t)+H(540,1800,600,{t,mood:'happy',armR:-150,armL:20,blink});
      if(lt>p){c.s+=`<rect width="1080" height="1920" fill="#ff0030" opacity="${0.25*ease((lt-p)/0.3)}"/>`;c.ui+=stamp('C’EST UN PIÈGE',540,620,back((lt-p)/0.25));c.shake=lt-p<0.4?0.7:0;c.zoom=1+0.15*ease((lt-p)/0.6);c.zy=700;}
      else c.ui+=badge('TOUT VA BIEN',540,620,back((lt-q)/0.3),'#3cff6b',80);c.capY=1650;}}
  else if(i===1){const q=rel(1,'ton');c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;
    const off=lt>rel(1,'quelques')-0.1&&(Math.floor((lt)*2.2)%3===0);c.s+=brain(540,860,1.3,t,{eyes:!off});
    c.ui+=`<g transform="translate(540,1300)" filter="url(#ds)"><rect x="-120" y="-70" width="240" height="140" rx="30" fill="#fff" stroke="#16083a" stroke-width="8"/><rect x="${off?-100:0}" y="-50" width="100" height="100" rx="20" fill="${off?'#ff3355':'#3cff6b'}"/><text x="${off?50:-50}" y="16" font-family="IB" font-size="44" fill="#16083a" text-anchor="middle">${off?'OFF':'ON'}</text></g>`;
    if(off) c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".75"/>`+zzz(700,700,t);
    if(lt>rel(1,'micro')-0.1) c.ui+=badge('MICRO-SOMMEILS',540,520,back((lt-rel(1,'micro')+0.1)/0.3),'#ff3fa4',70);c.capY=1580;}
  else if(i===2){const q=rel(2,'et');
    if(lt<q){c.s+=classroom(t)+H(540,1840,560,{t,mood:'neutral',blink:lt>rel(2,'fermes'),tilt:lt>rel(2,'fermes')?12:0});if(lt>rel(2,'fermes'))c.s+=zzz(700,900,t);
      c.s+=`<rect width="1080" height="1920" fill="#000" opacity="${0.8*ease((lt-rel(2,'seconde'))/0.5)}"/>`;c.capY=1100;}
    else{c.cut=q;c.s+=classroom(t)+`<rect width="1080" height="1920" fill="#ffb020" opacity=".18"/>`+H(540,1840,560,{t,mood:'wow',blink:false});
      c.ui+=bigClock(540,560,'17:00','#ffd23a',0.9)+stamp('COURS FINI',540,860,back((lt-rel(2,'fini'))/0.25),'#ff3355',-8,90);c.shake=lt-q<0.3?0.5:0;c.capY=1150;}}
  else if(i===3){const q=rel(3,'le');c.s+=kitchen(t);
    if(lt<q){const n=Math.min(9,Math.floor((lt-rel(3,'faim')+0.3)*6));for(let k=0;k<Math.max(0,n);k++) c.s+=food(240+(k%3)*300,1500-Math.floor(k/3)*130,k);
      c.s+=H(540,1840,520,{t,mood:'happy',armR:-100+Math.sin(t*14)*20,armL:100-Math.sin(t*14)*20,blink});c.s=c.s;c.ui+=meter(540,560,ease((lt-0.8)/1.5),'FAIM','#ff5b3a');}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;const k=ease((lt-q-0.3)/0.8);
      c.ui+=`<g transform="translate(330,1200)"><rect x="-90" y="${-500*(0.3+0.7*k)}" width="180" height="${500*(0.3+0.7*k)}" rx="20" fill="#ff5b3a"/><text y="80" font-family="IB" font-size="50" fill="#fff" text-anchor="middle">FAIM</text><text y="${-500*(0.3+0.7*k)-30}" font-family="IB" font-size="90" fill="#ff5b3a" text-anchor="middle">▲</text></g>`+
      `<g transform="translate(750,1200)"><rect x="-90" y="${-500*(1-0.7*k)}" width="180" height="${500*(1-0.7*k)}" rx="20" fill="#3cf0ff"/><text y="80" font-family="IB" font-size="50" fill="#fff" text-anchor="middle">SATIÉTÉ</text><text y="${-500*(1-0.7*k)-30}" font-family="IB" font-size="90" fill="#3cf0ff" text-anchor="middle">▼</text></g>`;c.capY=480;}}
  else if(i===4){const q=rel(4,'et');c.s+=kitchen(t);
    if(lt<q){c.s+=`<g filter="url(#ds)"><rect x="560" y="420" width="420" height="380" rx="16" fill="#c87a40" stroke="#16083a" stroke-width="8"/><rect x="580" y="440" width="380" height="340" fill="#5a3018"/></g>`+milk(770,660,1.1)+H(330,1840,540,{t,mood:'happy',armR:-120,blink});
      c.ui+=badge('PLACARD',770,360,back((lt-rel(4,'placard'))/0.3),'#ffd23a',56);c.capY=1100;}
    else{c.cut=q;c.s+=fridge(720,1300,true)+phone(720,1170,0.8)+H(300,1840,540,{t,mood:'neutral',blink,tilt:-6});c.ui+=`<text x="300" y="840" font-family="IB" font-size="120" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">?</text>`;c.capY=520;}}
  else if(i===5){c.s+=`<rect width="1080" height="1920" fill="#3a1a60"/>`+tv(540,640,0.5,t)+yaourt(540,640,1.4+0.05*Math.sin(t*4))+couch();
    c.s+=H(540,1830,520,{t,mood:'scared',blink:false,sit:1})+tears(540,930,520,t)+`<rect x="40" y="1440" width="1000" height="240" rx="60" fill="#e06a10"/><rect x="20" y="1300" width="120" height="380" rx="50" fill="#c85a00"/><rect x="940" y="1300" width="120" height="380" rx="50" fill="#c85a00"/>`;
    c.shake=Math.sin(t*20)>0.6?0.15:0;c.capY=1650;}
  else if(i===6){const q=rel(6,'ton');c.s+=street(t);
    const wob=Math.sin(t*3)*0.06;c.s+=`<g opacity=".45" transform="translate(${30+Math.sin(t*2)*25},0)">${H(540,1820,600,{t,mood:'neutral',walk:t*5,blink:false})}</g>`+`<g transform="rotate(${wob*57} 540 1820)">${H(540,1820,600,{t,mood:'neutral',walk:t*5,blink:false})}</g>`;
    if(lt>q){c.ui+=`<g transform="translate(540,560) scale(${back((lt-q)/0.3)})" filter="url(#ds)"><rect x="-380" y="-120" width="760" height="240" rx="30" fill="#16083a" stroke="#ffd23a" stroke-width="7"/><text x="-190" y="30" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">4 H</text><text x="0" y="30" font-family="IB" font-size="90" fill="#ffd23a" text-anchor="middle">=</text><g transform="translate(190,0)"><rect x="-50" y="-60" width="100" height="130" rx="10" fill="#ffb020" stroke="#fff" stroke-width="6"/><path d="M50,-30 h25 q20,0 20,20 v30 q0,20 -20,20 h-25" fill="none" stroke="#fff" stroke-width="10"/><ellipse cx="0" cy="-62" rx="60" ry="26" fill="#fff"/></g></g>`;}
    c.capY=1050;}
  else if(i===7){const q=rel(7,'les');
    if(lt<q){c.s+=street(t)+H(540,1820,600,{t,mood:'happy',armR:-150,blink});c.ui+=speech(560,560,'JE GÈRE.',back((lt-rel(7,'tu'))/0.3),40,'#fff',80);c.capY=1050;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;c.ui+=chart(540,1150,lt,(lt-q)/1.2);c.capY=1500;}}
  else if(i===8){const q=rel(8,'et');
    if(lt<q){c.s+=room(true,t)+bed(true)+LIE('happy',true)+zzz(560,1150,t,5);const h=Math.floor(ease(lt/q)*12);c.ui+=bigClock(540,640,`${String((22+h)%24).padStart(2,'0')}:00`,'#3cff6b',1)+badge('12 H',540,900,back((lt-rel(8,'douze'))/0.3),'#3cff6b',100);c.capY=1650;}
    else{c.cut=q;c.s+=room(false,t)+H(540,1800,600,{t,mood:'happy',armR:-150,armL:150,blink});for(let k=0;k<8;k++)c.ui+=`<text x="${150+k*110}" y="${700+Math.sin(t*4+k)*50}" font-family="IB" font-size="70" fill="#ffd23a">✦</text>`;c.ui+=badge('HUMAIN ✓',540,560,back((lt-rel(8,'humain'))/0.3),'#3cff6b',90);c.capY=1650;}}
  c.ui=clockHud(DAY[i],lt,i===0||DAY[i]!==DAY[i-1])+battery(t,i,lt)+c.ui;
  finish(t,i,lt,c);
}
render(0);
