// ===== Et si les animaux pouvaient parler pendant une heure ? =====
const KEY=['chat','parle','animaux','heure','chien','aime','cinquante','gamelle','inacceptable','pigeons','habites','poisson','blague','boucle','mouettes','frites','avocat','hamster','roue','nulle','derniere','personne','miaou'];
const CD=['60:00','60:00','59:00','45:00','30:00','22:00','15:00','08:00','00:10','00:00'];
const mo=(t,on)=>on?Math.abs(Math.sin(t*17)):0;
function cat(x,y,s_,t,o={}){const m=o.m||0,bl=(t%2.7)>2.6,tail=Math.sin(t*2)*20;let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)">`;
  s+=`<path d="M120,60 Q${260+tail},0 ${220+tail},-180" stroke="#ff9a3a" stroke-width="40" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="0" cy="40" rx="170" ry="150" fill="#ff9a3a"/><ellipse cx="0" cy="70" rx="90" ry="100" fill="#ffe0c0"/><ellipse cx="-80" cy="180" rx="50" ry="28" fill="#ff9a3a"/><ellipse cx="80" cy="180" rx="50" ry="28" fill="#ff9a3a"/>`;
  s+=`<g transform="translate(0,-170)"><path d="M-130,-40 L-120,-170 L-40,-100Z M130,-40 L120,-170 L40,-100Z" fill="#ff9a3a"/><path d="M-115,-70 L-110,-140 L-65,-100Z M115,-70 L110,-140 L65,-100Z" fill="#ffb0c0"/><ellipse rx="150" ry="125" fill="#ff9a3a"/>`;
  s+=`<path d="M-60,-110 l10,40 M0,-120 l0,40 M60,-110 l-10,40" stroke="#e07a1a" stroke-width="12" stroke-linecap="round"/>`;
  for(const sd of [-1,1]){if(bl||o.wink&&sd>0) s+=`<path d="M${sd*55-28},-10 q28,16 56,0" stroke="#16083a" stroke-width="10" fill="none" stroke-linecap="round"/>`;else s+=`<ellipse cx="${sd*55}" cy="-10" rx="30" ry="${o.squint?14:36}" fill="#c8f04a"/><ellipse cx="${sd*55}" cy="-10" rx="10" ry="${o.squint?12:30}" fill="#16083a"/><circle cx="${sd*55-10}" cy="-22" r="7" fill="#fff"/>`;}
  if(o.brows) s+=`<path d="M-90,-60 L-25,-40 M90,-60 L25,-40" stroke="#16083a" stroke-width="12" stroke-linecap="round"/>`;
  s+=`<path d="M-14,30 L14,30 L0,44Z" fill="#ff6a8a"/><path d="M0,44 q-24,${20} -44,6 M0,44 q24,${20} 44,6" stroke="#16083a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="${62+m*14}" rx="${22}" ry="${m*24}" fill="#5a1525"/>`;
  s+=`<path d="M-60,40 L-190,20 M-60,52 L-190,60 M60,40 L190,20 M60,52 L190,60" stroke="#fff" stroke-width="5"/>`;
  return s+`</g></g>`}
function dog(x,y,s_,t,o={}){const m=o.m||0,wag=Math.sin(t*18)*30;let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)">`;
  s+=`<path d="M140,40 q60,-40 ${60+wag},-140" stroke="#c88a4a" stroke-width="36" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="60" rx="180" ry="140" fill="#c88a4a"/><ellipse cx="0" cy="90" rx="90" ry="90" fill="#f4e0c0"/>`;
  s+=`<g transform="translate(0,-160)"><ellipse rx="150" ry="135" fill="#c88a4a"/><ellipse cx="-150" cy="20" rx="50" ry="110" fill="#7a4a2a" transform="rotate(${15+Math.sin(t*8)*5} -150 -60)"/><ellipse cx="150" cy="20" rx="50" ry="110" fill="#7a4a2a" transform="rotate(${-15-Math.sin(t*8)*5} 150 -60)"/>`;
  s+=`<ellipse cx="0" cy="55" rx="85" ry="65" fill="#f4e0c0"/><ellipse cx="0" cy="20" rx="30" ry="22" fill="#16083a"/>`;
  for(const sd of [-1,1]) s+=`<circle cx="${sd*55}" cy="-30" r="24" fill="#16083a"/><circle cx="${sd*55-8}" cy="-38" r="8" fill="#fff"/>`;
  s+=`<path d="M0,42 v20 M-40,62 q40,${30+m*20} 80,0" stroke="#16083a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-20,${70+m*10} q20,${50+m*30} 40,0Z" fill="#ff6a8a"/>`;
  return s+`</g></g>`}
function pigeon(x,y,s_,t,o={}){const m=o.m||0,b=Math.sin(t*6+x)*8;return `<g transform="translate(${x},${y+b}) scale(${s_})" filter="url(#ds)"><path d="M90,0 L200,-30 L190,40Z" fill="#5a6a8a"/><ellipse cx="0" cy="0" rx="130" ry="95" fill="#8a9ab8"/><path d="M-30,-20 Q60,-60 120,10 Q40,40 -30,-20Z" fill="#6a7a98"/><line x1="-30" y1="90" x2="-40" y2="140" stroke="#ff8a3a" stroke-width="12"/><line x1="30" y1="90" x2="30" y2="140" stroke="#ff8a3a" stroke-width="12"/>
  <g transform="translate(-100,-90)"><ellipse rx="70" ry="64" fill="#8a9ab8"/><path d="M-30,30 Q0,60 40,40" stroke="#4ac0a0" stroke-width="20" fill="none"/><circle cx="-18" cy="-10" r="16" fill="#ff7a2a"/><circle cx="-18" cy="-10" r="7" fill="#16083a"/>${o.sus?`<path d="M-44,-34 L4,-20" stroke="#16083a" stroke-width="9" stroke-linecap="round"/>`:''}<path d="M-64,0 L-110,${10} L-64,${16}Z" fill="#f4c070"/><path d="M-64,${16+m*4} L-104,${16+m*14} L-64,${24+m*12}Z" fill="#e0a050"/></g></g>`}
function bowl(x,y,s_,t,o={}){const m=o.m||0;const fx=Math.sin(t*1.5)*80;return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><circle r="230" fill="#bfe6ff" opacity=".7" stroke="#fff" stroke-width="10"/><path d="M-225,-40 A230,230 0 0,0 225,-40Z" fill="#5ab0ff" opacity=".6"/><rect x="-150" y="-250" width="300" height="40" rx="20" fill="#dff4ff" stroke="#fff" stroke-width="6"/>
  <g transform="translate(${fx},40) scale(${Math.cos(t*1.5)>0?1:-1},1)"><path d="M60,0 L130,-50 L130,50Z" fill="#ff7a1a"/><ellipse rx="85" ry="60" fill="#ff9a2a"/><circle cx="-40" cy="-12" r="18" fill="#fff"/><circle cx="-44" cy="-12" r="9" fill="#16083a"/><ellipse cx="-78" cy="14" rx="${8+m*6}" ry="${4+m*12}" fill="#c84a10"/></g>${[0,1,2].map(k=>{const ph=(t*0.8+k/3)%1;return `<circle cx="${fx-90}" cy="${20-ph*200}" r="${8+k*3}" fill="none" stroke="#fff" stroke-width="4" opacity="${1-ph}"/>`}).join('')}</g>`}
function gull(x,y,s_,t,o={}){const m=o.m||0,w=Math.sin(t*10)*25;return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-20,-20 Q-160,${-120-w} -260,${-60-w} Q-140,-40 -20,20Z" fill="#c8d0dc"/><ellipse rx="140" ry="80" fill="#fff"/><path d="M110,-10 L200,-40 L190,30Z" fill="#9aa0b0"/><g transform="translate(-110,-80)"><circle r="60" fill="#fff"/><circle cx="-14" cy="-10" r="10" fill="#16083a"/>${o.angry?`<path d="M-40,-36 L8,-20" stroke="#16083a" stroke-width="9" stroke-linecap="round"/>`:''}<path d="M-50,0 L-130,10 L-50,20Z" fill="#ffc83a"/><path d="M-50,${20+m*2} L-120,${22+m*14} L-50,${30+m*10}Z" fill="#f0a020"/><circle cx="-120" cy="14" r="8" fill="#ff3355"/></g><path d="M-20,-20 Q-100,${-60+w} -200,${-20+w} Q-100,0 -20,20Z" fill="#dfe4ec"/></g>`}
function fries(x,y,s_){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)">`;for(let k=0;k<7;k++)s+=`<rect x="${-80+k*24}" y="${-150+rnd(k)*40}" width="20" height="160" rx="6" fill="#ffd23a" transform="rotate(${(k-3)*5})"/>`;return s+`<path d="M-100,-40 L100,-40 L80,120 L-80,120Z" fill="#ff3355"/></g>`}
function wheel(x,y,s_,t,run=true){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-40,250 L0,0 L40,250Z" fill="#9aa0b0"/><g transform="rotate(${run?t*300:0})"><circle r="240" fill="none" stroke="#5ad0ff" stroke-width="22"/>${[...Array(12)].map((_,k)=>`<line x1="0" y1="0" x2="${Math.cos(k*0.5236)*240}" y2="${Math.sin(k*0.5236)*240}" stroke="#5ad0ff" stroke-width="6"/>`).join('')}</g><circle r="24" fill="#16083a"/></g>`;return s}
function hamster(x,y,s_,t,o={}){const m=o.m||0,b=o.run?Math.abs(Math.sin(t*20))*12:0;return `<g transform="translate(${x},${y-b}) scale(${s_})" filter="url(#ds)"><ellipse rx="120" ry="90" fill="#f0b060"/><ellipse cx="10" cy="20" rx="70" ry="55" fill="#fff0d8"/><circle cx="-70" cy="-80" r="30" fill="#f0b060"/><circle cx="70" cy="-80" r="30" fill="#f0b060"/><circle cx="-70" cy="-80" r="16" fill="#ffb0c0"/><circle cx="70" cy="-80" r="16" fill="#ffb0c0"/><circle cx="-40" cy="-20" r="14" fill="#16083a"/><circle cx="40" cy="-20" r="14" fill="#16083a"/><circle cx="-44" cy="-24" r="5" fill="#fff"/><circle cx="36" cy="-24" r="5" fill="#fff"/><ellipse cx="0" cy="6" rx="12" ry="8" fill="#ff6a8a"/><ellipse cx="0" cy="${26+m*6}" rx="12" ry="${m*14}" fill="#5a1525"/><ellipse cx="-60" cy="${90+(o.run?Math.sin(t*20)*14:0)}" rx="26" ry="14" fill="#f0b060"/><ellipse cx="60" cy="${90-(o.run?Math.sin(t*20)*14:0)}" rx="26" ry="14" fill="#f0b060"/></g>`}
function cow(x,y,s_,t){return ''}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  if(i===0){const a=rel(0,'il'),b=rel(0,'il',1);
    if(lt<a){c.s+=room(true,t)+couch()+cat(540,1300,1.5,t,{squint:1});c.capY=1700;}
    else if(lt<b){c.cut=a;c.s+=room(true,t)+cat(540,1500,2.6,t,{m:Math.min(1,(lt-a)*2)*0.6});c.capY=1750;c.zoom=1+0.1*ease((lt-a)/1.5);c.zy=700;}
    else{c.cut=b;c.s+=room(true,t)+cat(760,1650,1.4,t,{m:mo(t,lt-b<1.3),brows:1})+H(260,1820,520,{t,mood:'scared',blink:false});c.ui+=speech(700,700,'IL FAUT QU’ON|PARLE.',back((lt-b)/0.3),20,'#fff',62);c.capY=1150;}}
  else if(i===1){c.s+=park(t);c.s+=cat(230,1650,0.8,t,{m:mo(t,1)})+dog(560,1700,0.8,t,{m:mo(t+0.3,1)})+pigeon(880,1700,0.9,t,{m:mo(t+0.6,1)});
    for(let k=0;k<6;k++){const ph=(t*0.7+k/6)%1;c.ui+=`<text x="${100+rnd(k)*880}" y="${1300-ph*700}" font-family="IB" font-size="80" fill="${PAL[k]}" opacity="${1-ph}">${['bla','?!','…','bla','!','ok'][k]}</text>`;}
    c.ui+=badge('1 HEURE',540,420,back((lt-rel(1,'heure'))/0.3),'#ffd23a',100);c.capY=1150;}
  else if(i===2){const a=rel(2,'encore'),b=rel(2,'pendant');c.s+=room(false,t);
    if(lt<b){c.s+=H(300,1820,560,{t,mood:'happy',blink})+dog(760,1560,0.95,t,{m:mo(t,1)});const n=lt<a?1:lt<rel(2,'et')?2:3;for(let k=0;k<n;k++)c.ui+=speech(700-k*60,560+k*190,'JE T’AIME !',back((lt-[0,a,rel(2,'et')][k])/0.3),20,'#ffe6f4',58);c.ui+=hearts(t,6);c.capY=1650;}
    else{c.cut=b;c.s+=H(540,1820,600,{t,mood:'sad',blink})+dog(820,1780,0.7,t,{m:mo(t,1)});for(let k=0;k<12;k++)c.ui+=`<text x="${80+rnd(k)*700}" y="${300+k*90}" font-family="IB" font-size="48" fill="#ff3fa4" opacity=".8">je t’aime</text>`;c.ui+=badge('59 MIN',540,1240,back((lt-rel(2,'cinquante'))/0.3),'#ff3fa4',90);c.capY=1650;}}
  else if(i===3){const q=rel(3,'ma');c.s+=kitchen(t);
    c.s+=`<g transform="translate(700,1700)" filter="url(#ds)"><path d="M-160,-40 L160,-40 L120,60 L-120,60Z" fill="#2f7bff"/><ellipse cx="0" cy="-40" rx="160" ry="34" fill="#1a4a9a"/><ellipse cx="-30" cy="-50" rx="80" ry="16" fill="#a0602a"/></g>`;
    c.s+=cat(330,1640,1.0,t,{m:mo(t,lt>q),brows:lt>q,squint:lt<q});if(lt>q)c.ui+=speech(400,800,'À MOITIÉ|VIDE.',back((lt-q)/0.3),-20,'#fff',66);
    c.ui+=stamp('INACCEPTABLE',540,520,back((lt-rel(3,'inacceptable'))/0.25),'#ff3355',-6,84);c.capY=1250;}
  else if(i===4){const q=rel(4,'on');c.s+=street(t);
    if(lt<q){for(let k=0;k<5;k++)c.s+=pigeon(150+k*200,1650+(k%2)*60,0.7,t,{});c.capY=1100;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".35"/>`+pigeon(540,1300,2.0,t,{m:mo(t,1),sus:1});c.ui+=speech(540,520,'ON SAIT OÙ|TU HABITES.',back((lt-q)/0.3),0,'#fff',70);c.shake=0.05;c.capY=1700;}}
  else if(i===5){const q=rel(5,'en');c.s+=room(false,t)+`<rect x="160" y="1300" width="760" height="40" rx="10" fill="#8a5a3a"/>`+bowl(540,1050,1.4,t,{m:mo(t,1)});
    c.ui+=speech(540,420,lt<q?'C’EST UN POISSON…':'C’EST UN POISSON…',1,0,'#fff',56);if(lt>q)c.ui+=`<text x="540" y="1600" font-family="IB" font-size="180" fill="#fff" text-anchor="middle" transform="rotate(${-(lt-q)*300} 540 1540)">↺</text>`;c.capY=1750;}
  else if(i===6){const q=rel(6,'avec');c.s+=street(t)+`<rect y="1500" width="1080" height="420" fill="#f0d8a0"/>`;
    c.s+=H(300,1820,540,{t,mood:'scared',blink:false,armR:-40})+fries(300+0.3*540,1820-1.15*540,0.8);
    c.s+=gull(800,900+Math.sin(t*3)*30,1.1,t,{m:mo(t,1),angry:1});
    if(lt<q)c.ui+=speech(780,520,'NOS FRITES !',back(lt/0.3),10,'#fff',66);
    else{c.cut=q;c.s+=gull(820,1550,0.9,t,{m:mo(t+0.4,1)})+`<g transform="translate(700,1480)" filter="url(#ds)"><rect x="-40" y="-60" width="80" height="20" rx="6" fill="#16083a"/><rect x="-90" y="-40" width="180" height="120" rx="14" fill="#5a3a1a"/></g>`;c.ui+=badge('+ AVOCAT',540,420,back((lt-rel(6,'avocat'))/0.3),'#ffd23a',90);}c.capY=1250;}
  else if(i===7){const q=rel(7,'pourquoi');c.s+=room(false,t)+wheel(540,1100,1.3,t,lt<q)+hamster(540,1340,1.0,t,{run:lt<q,m:mo(t,lt>q)});
    if(lt>q)c.ui+=speech(540,420,'ÇA VA OÙ ?',back((lt-q)/0.3),0,'#fff',80);if(lt>rel(7,'nulle'))c.ui+=badge('NULLE PART',540,1700,back((lt-rel(7,'nulle'))/0.3),'#ff3355',80);c.capY=1600;}
  else if(i===8){c.s+=room(true,t)+`<rect width="1080" height="1920" fill="#ff8a1f" opacity=".15"/>`+cat(540,1400,2.0,t,{});c.zoom=1+0.08*ease(lt/D);c.zy=800;c.capY=1750;}
  else if(i===9){const q=rel(9,'puis');
    if(lt<q){c.s+=room(true,t)+cat(760,1650,1.4,t,{m:mo(t,1),wink:lt>1.2})+H(260,1820,520,{t,mood:'happy',blink});c.ui+=speech(640,640,'NE DIS À PERSONNE|QUE JE T’AIME BIEN.',back(lt/0.3),20,'#fff',50)+hearts(t,4);c.capY=1150;}
    else{c.cut=q;c.s+=room(true,t)+cat(540,1500,2.2,t,{m:mo(t,lt-q>0.6&&lt-q<1.2)});c.ui+=speech(540,560,'MIAOU.',back((lt-rel(9,'miaou'))/0.3),0,'#fff',110);c.capY=1750;}}
  c.ui=clockHud(CD[i],lt,i>0&&CD[i]!==CD[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
