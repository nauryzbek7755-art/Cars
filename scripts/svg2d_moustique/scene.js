// ===== Et si un moustique faisait ta taille ? =====
const KEY=['porte','taille','soif','moustique','humain','trois','poids','sang','quarante','repas','bzzz','moteur','souffle','dix','cacher','jamais','exister','pattes','cheveux','casseraient','etoufferait','tubes','tranquille','histoire','petits'];
function mosq(x,y,s_,t,o={}){const fl=Math.sin(t*60)*0.5+0.5;const dead=o.dead;const brk=o.broken||0;
  const leg=(sx,a,b,k)=>{const kx=sx*a,ky=-40,fx=sx*b,fy=260;const bend=brk&&k%2?`M${kx*0.6},${ky+90} l${sx*40},${60}`:'';return `<path d="M${sx*20},${30} L${kx},${ky} L${fx},${fy}" stroke="#2a1a12" stroke-width="7" fill="none" stroke-linejoin="round"/>${brk&&k%2?`<text x="${fx*0.7}" y="${120}" font-family="IB" font-size="40" fill="#ff3355">✕</text>`:''}`};
  let s=`<g transform="translate(${x},${y}) scale(${s_})">`;
  s+=`<g opacity=".55"><ellipse cx="-110" cy="-90" rx="${150}" ry="${40+fl*14}" fill="#dff4ff" stroke="#9ab" stroke-width="3" transform="rotate(${-25-fl*20} -20 -40)"/><ellipse cx="110" cy="-90" rx="150" ry="${40+fl*14}" fill="#dff4ff" stroke="#9ab" stroke-width="3" transform="rotate(${25+fl*20} 20 -40)"/></g>`;
  s+=[[-1,120,190],[-1,160,240],[-1,90,130],[1,120,190],[1,160,240],[1,90,130]].map((l,k)=>leg(l[0],l[1],l[2],k)).join('');
  s+=`<ellipse cx="0" cy="130" rx="38" ry="120" fill="#5a3a2a" stroke="#16083a" stroke-width="6"/>${[0,1,2,3,4].map(k=>`<rect x="-36" y="${50+k*38}" width="72" height="12" rx="6" fill="#d8c0a0"/>`).join('')}`;
  s+=`<ellipse cx="0" cy="0" rx="58" ry="62" fill="#4a3022" stroke="#16083a" stroke-width="6"/>`;
  s+=`<circle cx="0" cy="-85" r="44" fill="#4a3022" stroke="#16083a" stroke-width="6"/><circle cx="-24" cy="-95" r="20" fill="${dead?'#fff':'#ff3355'}"/><circle cx="24" cy="-95" r="20" fill="${dead?'#fff':'#ff3355'}"/>${dead?`<path d="M-34,-105 l20,20 M-14,-105 l-20,20 M14,-105 l20,20 M34,-105 l-20,20" stroke="#16083a" stroke-width="5"/>`:`<circle cx="-20" cy="-100" r="6" fill="#fff"/><circle cx="28" cy="-100" r="6" fill="#fff"/>`}`;
  s+=`<path d="M0,-50 L0,${o.prob||70}" stroke="#16083a" stroke-width="7"/><path d="M-12,-125 q-30,-60 -70,-70 M12,-125 q30,-60 70,-70" stroke="#16083a" stroke-width="5" fill="none"/>`;
  return s+`</g>`}
function drop(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M0,-60 q50,60 40,90 q-10,30 -40,30 q-30,0 -40,-30 q-10,-30 40,-90Z" fill="#e8102a" stroke="#16083a" stroke-width="6"/><ellipse cx="-14" cy="10" rx="8" ry="14" fill="#fff" opacity=".5"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;const hov=Math.sin(t*3)*20;
  if(i===0){const q=rel(0,'il',1);
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#1a1430"/><g filter="url(#ds)"><rect x="240" y="300" width="600" height="1300" rx="10" fill="#7a4a2a" stroke="#16083a" stroke-width="10"/><circle cx="540" cy="760" r="60" fill="#c8a060" stroke="#16083a" stroke-width="8"/><circle cx="780" cy="1000" r="24" fill="#ffd23a"/></g>`+H(540,1900,420,{t,mood:'scared',blink:false,look:[0,-1]});c.shake=Math.sin(t*30)>0.7?0.15:0;c.capY=1700;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#000"/><clipPath id="ph"><circle cx="540" cy="900" r="460"/></clipPath><g clip-path="url(#ph)">${street(t,true)}${mosq(540,820+hov,2.4,t)}</g><circle cx="540" cy="900" r="460" fill="none" stroke="#333" stroke-width="40"/>`;
      if(lt>rel(0,'soif')) c.ui+=stamp('SOIF',540,1500,back((lt-rel(0,'soif'))/0.25),'#ff3355',-8,120);c.capY=1650;}}
  else if(i===1){c.s+=street(t,true)+H(300,1820,560,{t,mood:'scared',blink:false})+mosq(760,1000+hov,1.9,t);c.ui+=`<g><line x1="80" y1="${1820-1.95*560}" x2="80" y2="1820" stroke="#ffd23a" stroke-width="8"/><text x="100" y="1300" font-family="IB" font-size="54" fill="#ffd23a" transform="rotate(-90 100 1300)">1 M 75</text></g>`;c.capY=1150;}
  else if(i===2){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+mosq(380,900,1.1,t);for(let k=0;k<3;k++){const p=back((lt-rel(2,'trois')-k*0.2)/0.25);if(p>0.02)c.ui+=drop(720,600+k*260,1.6*p);}c.ui+=badge('× 3 SON POIDS',540,1450,back((lt-rel(2,'poids'))/0.3),'#ff3355',80);c.capY=1650;}
  else if(i===3){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;const n=Math.min(40,Math.floor(ease((lt-rel(3,'quarante')+0.3)/1.2)*40));
    for(let k=0;k<40;k++){const x=140+(k%8)*115,y=500+Math.floor(k/8)*190;c.s+=`<g transform="translate(${x},${y})" opacity="${k<n?1:0.25}"><circle cy="-40" r="26" fill="${k<n?'#ff3355':'#9aa3c4'}"/><path d="M-36,40 q0,-56 36,-56 q36,0 36,56Z" fill="${k<n?'#ff3355':'#9aa3c4'}"/></g>`;}
    c.ui+=`<text x="540" y="1620" font-family="IB" font-size="140" fill="#ff3355" text-anchor="middle">${n||''}</text>`;c.capY=1780;}
  else if(i===4){const q=rel(4,'ce');c.s+=street(t,true);
    if(lt<q){c.s+=mosq(540,900+hov,0.5,t);c.ui+=`<text x="540" y="1200" font-family="IB" font-size="60" fill="#fff" text-anchor="middle" opacity=".8">bzzz…</text>`;c.capY=1450;}
    else{c.cut=q;c.s+=mosq(540,900+hov,2.2,t);for(let k=1;k<5;k++){const r=((lt*400+k*120)%500)+100;c.s+=`<circle cx="540" cy="820" r="${r}" fill="none" stroke="#fff" stroke-width="10" opacity="${1-r/600}"/>`;}c.ui+=`<text x="540" y="1520" font-family="IB" font-size="150" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="16">VRRRRR</text>`;c.shake=0.6;c.capY=1700;}}
  else if(i===5){c.s+=park(t)+H(220,1820,440,{t,mood:'scared',blink})+mosq(860,1000+hov,0.9,t);
    for(let k=0;k<6;k++){const ph=((lt*0.8+k/6)%1);c.s+=`<path d="M${300+ph*480},${1820-1.6*440+Math.sin(ph*12)*30} q20,-20 40,0 t40,0" stroke="#bfe6ff" stroke-width="10" fill="none" opacity="${1-ph}"/>`;}
    c.ui+=`<g><line x1="260" y1="1880" x2="860" y2="1880" stroke="#ffd23a" stroke-width="8" stroke-dasharray="20 14"/><text x="560" y="1860" font-family="IB" font-size="70" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="10">10 M</text></g>`+badge('CO₂',560,600,back((lt-rel(5,'souffle'))/0.3),'#3cf0ff',90);c.capY=1150;}
  else if(i===6){c.s+=`<rect width="1080" height="1920" fill="#1fa060"/>`+mosq(540,900,1.6,t,{});c.ui+=stamp('IMPOSSIBLE',540,1450,back((lt-rel(6,'jamais'))/0.25),'#fff',-6,110);c.capY=1700;}
  else if(i===7){const q=rel(7,'se');const br=lt>q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/><rect y="1460" width="1080" height="460" fill="#3a2a60"/>`+mosq(540,br?1180:1100,2.0,t,{broken:br});
    if(br){c.ui+=`<text x="540" y="560" font-family="IB" font-size="150" fill="#ff3355" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="12">CRAC !</text>`;c.shake=lt-q<0.4?0.7:0;}c.capY=1700;}
  else if(i===8){const q=rel(8,'les');c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;
    if(lt<q){c.s+=mosq(540,900,1.8,t,{dead:true});c.capY=1600;}
    else{c.cut=q;c.s+=`<g filter="url(#ds)"><rect x="140" y="420" width="800" height="800" rx="40" fill="#fff"/></g>`;for(let k=0;k<5;k++){c.s+=`<path d="M220,${520+k*150} q160,-60 320,0 t320,0" stroke="#3cf0ff" stroke-width="${18-k*2}" fill="none"/>`;const ph=(t*1.2+k*0.2)%1;c.s+=`<circle cx="${220+ph*640}" cy="${520+k*150+Math.sin(ph*6.28)*-30}" r="12" fill="#2f7bff" opacity="${ph<0.5?1:0.2}"/>`;}
      c.ui+=`<text x="540" y="1340" font-family="IB" font-size="70" fill="#fff" text-anchor="middle">L’AIR N’ARRIVE PAS</text>`+badge('TROP GRAND',540,1450,back((lt-rel(8,'petite'))/0.3),'#ff3355',80);c.capY=1650;}}
  else if(i===9){const q=rel(9,'enfin');c.s+=room(true,t)+bed(true)+`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:lt>q?'wow':'happy',blink:lt<q})}</g>`;
    if(lt>q){const a=t*5;c.s+=mosq(760+Math.cos(a)*80,1150+Math.sin(a*1.3)*40,0.18,t);c.ui+=`<text x="${760+Math.cos(a)*80+40}" y="${1100}" font-family="IB" font-size="50" fill="#fff">bzz</text>`;}
    c.capY=1700;}
  c.ui=clockHud(['23:00','23:00','23:00','23:00','23:00','23:00','23:00','23:00','23:00','03:00'][i],lt,i===0||i===9)+c.ui;
  finish(t,i,lt,c);
}
render(0);
