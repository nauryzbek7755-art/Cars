// ===== Et si la Lune s'écrasait sur la Terre ? =====
var SNOW=0;
const LX=`<radialGradient id="moonB" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#f4f2ea"/><stop offset=".7" stop-color="#c9c6bc"/><stop offset="1" stop-color="#8a877e"/></radialGradient>
<radialGradient id="moonGlow"><stop offset=".6" stop-color="#dfe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#dfe6ff" stop-opacity="0"/></radialGradient>
<radialGradient id="earthB" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4cb0ff"/><stop offset="1" stop-color="#0a3f8a"/></radialGradient>
<linearGradient id="ringG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9c0" stop-opacity="0"/><stop offset=".2" stop-color="#ffe9c0" stop-opacity=".7"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".8" stop-color="#d8c8ff" stop-opacity=".7"/><stop offset="1" stop-color="#d8c8ff" stop-opacity="0"/></linearGradient>`;
function moon(x,y,r,crack=0,t=0){let s=`<circle cx="${x}" cy="${y}" r="${r*1.35}" fill="url(#moonGlow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#moonB)"/>`;
  const cr=[[-.35,-.25,.18],[.3,-.1,.12],[-.1,.3,.22],[.4,.35,.1],[-.45,.25,.08],[.05,-.45,.1],[.15,.05,.07]];
  for(const [a,b,c] of cr) s+=`<circle cx="${x+a*r}" cy="${y+b*r}" r="${c*r}" fill="#a8a49a" opacity=".7"/><circle cx="${x+a*r+c*r*0.2}" cy="${y+b*r+c*r*0.2}" r="${c*r*0.8}" fill="#bcb8ae" opacity=".6"/>`;
  if(crack>0) for(let k=0;k<7;k++){const a=k/7*Math.PI*2;let d=`M${x},${y}`;for(let j=1;j<=4;j++) d+=` L${x+Math.cos(a+(rnd(k*5+j)-.5)*0.6)*r*j/4*crack*1.05},${y+Math.sin(a+(rnd(k*7+j)-.5)*0.6)*r*j/4*crack*1.05}`;s+=`<path d="${d}" stroke="#ff7a3a" stroke-width="${r*0.04}" fill="none" opacity="${Math.min(1,crack*1.5)}"/>`;}
  return s}
function chunks(x,y,r,p,t){let s='';for(let k=0;k<22;k++){const a=rnd(k)*Math.PI*2,sp=r*(0.4+rnd(k+3)*1.6)*p,cx=x+Math.cos(a)*sp*1.6,cy=y+Math.sin(a)*sp*0.5,rr=r*(0.08+rnd(k+5)*0.18)*(1-p*0.3);
  s+=`<g transform="rotate(${t*40*(rnd(k)-.5)} ${cx} ${cy})"><path d="M${cx-rr},${cy} L${cx-rr*0.3},${cy-rr} L${cx+rr*0.8},${cy-rr*0.6} L${cx+rr},${cy+rr*0.4} L${cx},${cy+rr}Z" fill="url(#moonB)" stroke="#8a877e" stroke-width="2"/></g>`;}return s}
function nightParis(t,moonR,moonY=520,lightK=0){let s=`<rect width="1080" height="1920" fill="url(#skyNight)"/>`+stars(t).replace(/<circle cx="820" cy="260" r="150"[\s\S]*$/,'');
  s+=moon(540,moonY,moonR,0,t);
  if(lightK>0) s+=`<rect width="1080" height="1920" fill="#dfe6ff" opacity="${0.18*lightK}"/>`;
  s+=parisSkyline(t,0);return s}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.12) i=k; const lt=t-S[i];
  const blink=(t%3.1)>2.98; let s=DEFS.replace('</defs>',AX+LX+'</defs>'); let shake=0;
  if(i===0){
    const g=easeIn(t/3.5), R=lerp(90,330,g);
    s+=nightParis(t,R,lerp(420,560,g),g);
    s+=crowd(t,9,1640,2.0,true);
    s+=hero(560,1900,280,{t,mood:'scared',look:[0,-1.2],armR:-150,blink:false});
    shake=g*0.1;
    s+=bigText([["LA LUNE",110,'#ffffff'],["FONCE SUR NOUS !",96,'#ffd45a']],200,back((t-0.1)/0.3));
  } else if(i===1&&t<6.0){
    const n=Math.floor(lerp(1,30,clamp(lt/2.3))), R=lerp(330,560,clamp(lt/2.3));
    s+=nightParis(t,R,620,1);
    s+=`<g transform="translate(540,260)"><rect x="-230" y="-70" width="460" height="130" rx="30" fill="#120a1c" opacity=".85"/><text y="22" font-family="IB" font-size="80" fill="#ffd45a" text-anchor="middle">NUIT ${n}</text></g>`;
    s+=hero(560,1900,280,{t,mood:'wow',look:[0,-1.2],blink:false});
  } else if(i===1){
    // giant tides flooding the coast
    const lt2=t-6.0, rise=ease(lt2/2.2);
    s+=`<rect width="1080" height="1920" fill="url(#skyNight)"/>`+moon(540,330,420,0,t);
    s+=`<g transform="translate(540,1500) scale(.5)">${city(-1300,1300,'night',0.3,0,71)}</g><rect x="0" y="1500" width="1080" height="420" fill="#1c1a2a"/>`;
    const wy=lerp(1620,1180,rise);
    let d=`M0,${wy}`;for(let x=0;x<=1080;x+=30) d+=` L${x},${wy+Math.sin(x/70+t*5)*22}`;d+=` L1080,1920 L0,1920Z`;
    s+=`<path d="${d}" fill="#1a6ac8" opacity=".92"/><path d="${d.split(' L1080,1920')[0]}" stroke="#bfe6ff" stroke-width="10" fill="none"/>`;
    for(let k=0;k<12;k++){const p=((t*1.2+k*0.1)%1);s+=`<circle cx="${rnd(k)*1080}" cy="${wy-p*120}" r="${8+p*10}" fill="#e8f8ff" opacity="${1-p}"/>`;}
    shake=0.12;
    s+=bigText([["MARÉES",110,'#4cc3ff'],["× 8",130,'#ffffff']],1180-900,back((lt2-0.05)/0.3));
  } else if(i===2){
    s+=nightParis(S[2],560,620,1)+`<rect width="1080" height="1920" fill="#000" opacity=".3"/><text x="60" y="140" font-family="IB" font-size="60" fill="#fff">II PAUSE</text>`;
    s+=button('+ Abonne-toi',1300,lt);const cp=easeOut((lt-0.35)/0.4);s+=cursor(lerp(900,640,cp),lerp(1500,1330,cp),lt>0.8&&lt<1.0);
  } else if(i===3||i===4){
    s+=spaceBG(t);
    // Earth bottom, Roche limit, Moon approaching
    s+=`<circle cx="540" cy="1650" r="420" fill="url(#earthB)"/><path d="M300,1450 q60,-60 140,-20 q40,60 -20,90 q-80,10 -120,-70Z M620,1380 q80,-40 140,10 q10,80 -60,90Z" fill="#3fae5a"/>`;
    const rocheR=640; s+=`<circle cx="540" cy="1650" r="${rocheR}" fill="none" stroke="#ff7a3a" stroke-width="6" stroke-dasharray="26 18" opacity="${i===4?1:0.4}"/>`;
    if(i===4) s+=`<text x="900" y="${1650-rocheR+200}" font-family="IB" font-size="50" text-anchor="middle" fill="#ff7a3a">18 000 KM</text>`;
    const mp=i===3?clamp(lt/2.8)*0.6:0.6+clamp(lt/1.5)*0.4, my=lerp(300,1650-rocheR+20,mp);
    const crack=i===4?clamp((t-15.9)/0.6):0, br=i===4?clamp((t-16.3)/1.0):0;
    if(br<0.05) s+=moon(540,my,200,crack,t); else s+=chunks(540,my,200,br,t);
    if(i===3) s+=bigText([["EN UN SEUL",90,'#ffffff'],["MORCEAU ?",110,'#ffd45a']],230,back((t-11.9)/0.3));
    if(i===4&&t>15.9) s+=bigText([["DÉCHIRÉE !",120,'#ff5a3a']],230,back((t-15.9)/0.3));
  } else if(i===5){
    s+=`<rect width="1080" height="1920" fill="url(#skyNight)"/>`+stars(t).replace(/<circle cx="820" cy="260" r="150"[\s\S]*$/,'');
    // rings arcing across the sky
    for(let k=0;k<5;k++) s+=`<ellipse cx="540" cy="${1350+k*16}" rx="${1100+k*60}" ry="${680+k*30}" fill="none" stroke="url(#ringG)" stroke-width="${24-k*3}" opacity="${0.9-k*0.12}" transform="rotate(-12 540 1350)"/>`;
    for(let k=0;k<5;k++){const p=((t*0.7+k*0.2)%1);const x=1100-p*900-k*60,y=200+k*90+p*500;s+=`<line x1="${x}" y1="${y}" x2="${x+160}" y2="${y-90}" stroke="#fff6c0" stroke-width="5" opacity="${1-p}"/>`;}
    s+=parisSkyline(t,0);
    s+=hero(560,1900,280,{t,mood:'wow',look:[0,-1.2],armR:-140,blink});
    s+=bigText([["DES ANNEAUX",104,'#ffffff'],["COMME SATURNE",90,'#ffd45a']],200,back((t-18.6)/0.3));
  } else {
    s+=`<rect width="1080" height="1920" fill="#1a1440"/>`;
    s+=`<rect x="40" y="560" width="480" height="900" rx="40" fill="#2a2a6a"/><rect x="560" y="560" width="480" height="900" rx="40" fill="#1a3a5a"/>`;
    s+=`<g transform="translate(280,880)"><circle r="60" fill="#ffd45a"/>${[0,1,2].map(k=>`<ellipse rx="${170-k*14}" ry="${40-k*4}" fill="none" stroke="#ffe9c0" stroke-width="${10-k*2}" transform="rotate(-15)"/>`).join('')}</g>`;
    s+=moon(800,880,120,0,t);
    s+=`<text x="280" y="1290" font-family="IB" font-size="62" text-anchor="middle" fill="#fff">ANNEAUX</text><text x="800" y="1290" font-family="IB" font-size="62" text-anchor="middle" fill="#fff">LA LUNE</text>`;
    s+=`<g transform="translate(540,1010) scale(${1+0.06*Math.sin(t*6)})"><circle r="70" fill="#fe2c55"/><text y="22" font-family="IB" font-size="56" text-anchor="middle" fill="#fff">OU</text></g>`;
    s+=bigText([["TU PRÉFÈRES… ?",100,'#ffffff']],250,back(lt/0.3));
    s+=button('Commente !',440,lt-1.3);
  }
  const dt=t-S[i]; const cut=(i===1&&Math.abs(t-6.0)<0.1);
  if((i>0&&dt<0.1&&i!==2)||cut) s+=`<rect width="1080" height="1920" fill="#fff" opacity="${cut?0.5*(1-Math.abs(t-6.0)/0.1):(1-dt/0.1)*0.55}"/>`;
  s+=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(t>T-0.35) s+=`<rect width="1080" height="1920" fill="#000" opacity="${(t-(T-0.35))/0.35}"/>`;
  const sx=Math.sin(t*61)*24*shake, sy=Math.cos(t*53)*18*shake, kick=1+0.05*Math.exp(-Math.max(0,dt)*6);
  SV.innerHTML=`<g transform="translate(${540+sx},${960+sy}) scale(${kick}) translate(-540,-960)">${s}</g>`;
}
function spaceBG(t){let s=`<rect width="1080" height="1920" fill="#04061a"/>`;for(let k=0;k<160;k++) s+=`<circle cx="${rnd(k)*1080}" cy="${rnd(k+300)*1920}" r="${.8+rnd(k+9)*2}" fill="#fff" opacity="${.3+.6*(.5+.5*Math.sin(t*3+k))}"/>`;return s}
render(0);
