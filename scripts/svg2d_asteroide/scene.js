// ===== Et si un astéroïde tombait sur Paris ? =====
var SNOW=0;
const AX=`<radialGradient id="fireG"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#fff3a0"/><stop offset=".55" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ff3b1a" stop-opacity="0"/></radialGradient>
<linearGradient id="trailG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5a1a" stop-opacity="0"/><stop offset=".7" stop-color="#ffb020" stop-opacity=".8"/><stop offset="1" stop-color="#fff6c0"/></linearGradient>
<linearGradient id="skyRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a2a"/><stop offset=".55" stop-color="#7a1f3a"/><stop offset="1" stop-color="#ff7a3a"/></linearGradient>
<radialGradient id="domeG" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fff6c0"/><stop offset=".4" stop-color="#ffb020"/><stop offset=".8" stop-color="#ff4a1a"/><stop offset="1" stop-color="#7a1a10"/></radialGradient>
<radialGradient id="rockG" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#8a7a6a"/><stop offset="1" stop-color="#3a3028"/></radialGradient>`;
function asteroid(x,y,r,ang,t,heat=1){let s='';
  // trail behind (opposite to motion direction, pointing up-right)
  s+=`<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0,${-r*0.9} L${r*9},${-r*0.3} L${r*9},${r*0.3} L0,${r*0.9}Z" fill="url(#trailG)" opacity="${heat}" transform="scale(-1,1)"/></g>`;
  s+=`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="url(#fireG)" opacity="${0.85*heat}"/>`;
  s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#rockG)"/>`;
  for(let k=0;k<5;k++){const a=k*1.3+t;s+=`<circle cx="${x+Math.cos(a)*r*0.5}" cy="${y+Math.sin(a)*r*0.45}" r="${r*0.14}" fill="#2a2018" opacity=".7"/>`;}
  s+=`<circle cx="${x}" cy="${y}" r="${r*1.05}" fill="none" stroke="#ffcf60" stroke-width="${r*0.15}" opacity="${0.8*heat}"/>`;
  return s}
function parisSkyline(t,glow=0,night=true){let s=`<g transform="translate(540,1500) scale(.5)">${city(-1300,1300,night?'night':'day',0.1,0,71)}</g>`;
  s+=towerImg(540,1500,1100,0);
  if(glow>0) s+=`<rect width="1080" height="1920" fill="#ff7a1a" opacity="${0.35*glow}"/>`;
  s+=`<rect x="0" y="1500" width="1080" height="420" fill="#1c1a2a"/>`;return s}
function crowd(t,n,y,sc,scared){let s='';for(let k=0;k<n;k++){const x=60+k*(960/(n-1));const a=Math.sin(t*12+k)*3;
  s+=`<g transform="translate(${x},${y}) scale(${sc})"><line x1="0" y1="-12" x2="${a}" y2="0" stroke="#2a2433" stroke-width="3"/><line x1="0" y1="-12" x2="${-a}" y2="0" stroke="#2a2433" stroke-width="3"/><rect x="-5" y="-26" width="10" height="15" rx="3" fill="${['#c0392b','#2e86c1','#f4d03f','#27ae60','#8e44ad'][k%5]}"/><circle cx="0" cy="-31" r="5" fill="#eab08c"/>${scared?`<line x1="4" y1="-24" x2="12" y2="-40" stroke="#2a2433" stroke-width="3"/>`:''}</g>`;}return s}
function parisMap(t,crater){let s=`<rect width="1080" height="1920" fill="#1a1428"/><rect x="60" y="460" width="960" height="1000" rx="40" fill="#e8e2d2"/>`;
  for(let k=0;k<26;k++) s+=`<line x1="${60+rnd(k)*960}" y1="460" x2="${60+rnd(k+5)*960}" y2="1460" stroke="#cfc6b0" stroke-width="4"/>`;
  s+=`<ellipse cx="540" cy="960" rx="380" ry="300" fill="none" stroke="#c9a030" stroke-width="16"/><text x="540" y="650" font-family="IXB" font-size="34" fill="#8a6a20" text-anchor="middle">PÉRIPHÉRIQUE</text>`;
  s+=`<path d="M60,820 Q300,760 420,900 Q520,1020 640,920 Q780,800 1020,980" stroke="#4a9ad8" stroke-width="30" fill="none"/><text x="230" y="860" font-family="IXB" font-size="32" fill="#2a6aa8">Seine</text>`;
  s+=`<g transform="translate(470,960) scale(.06)">${towerImg(0,0,1300,0)}</g>`;
  if(crater>0){const R=420*crater;s+=`<circle cx="540" cy="960" r="${R+30}" fill="#6a4a3a" opacity=".6"/><circle cx="540" cy="960" r="${R}" fill="#3a2a22"/><circle cx="540" cy="960" r="${R*0.7}" fill="#2a1e18"/><circle cx="540" cy="960" r="${R}" fill="none" stroke="#ff7a3a" stroke-width="10" opacity=".8"/>`;
    for(let k=0;k<8;k++){const p=((t*0.4+k/8)%1);s+=`<circle cx="${540+(rnd(k)-.5)*R}" cy="${960+(rnd(k+3)-.5)*R-p*300}" r="${40+p*80}" fill="#555" opacity="${(1-p)*0.6}"/>`;}}
  return s}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.12) i=k; const lt=t-S[i];
  const blink=(t%3.1)>2.98; let s=DEFS.replace('</defs>',AX+'</defs>'); let shake=0;
  if(i<=2){
    // approach: from top-right to tower top
    const total=S[3]-0.0, prog=i===2?clamp((S[2]-0.12)/S[3]):clamp(t/S[3]);
    const ax=lerp(930,620,prog), ay=lerp(150,560,prog), ar=lerp(55,150,prog);
    s+=`<rect width="1080" height="1920" fill="url(#skyRed)"/>`+stars(t).replace(/<circle cx="820" cy="260" r="150"[\s\S]*$/,'');
    s+=asteroid(ax,ay,ar,-140,i===2?S[2]:t);
    s+=parisSkyline(t,prog);
    s+=crowd(i===2?S[2]:t,9,1640,2.0,true);
    s+=hero(560,1900,280,{t:i===2?S[2]:t,mood:'scared',look:[0.8,-1.2],armR:-150,blink:false});
    shake=prog*0.12;
    if(i===0) s+=bigText([["UN ASTÉROÏDE",104,'#ffffff'],["SUR PARIS !",120,'#ff5a3a']],1180-940,back((t-0.1)/0.3));
    if(i===1){const left=Math.max(0,5-Math.floor((t-S[1])*5/(S[2]-S[1])*1.0));
      s+=`<g transform="translate(540,260)"><rect x="-260" y="-80" width="520" height="150" rx="34" fill="#120a1c" opacity=".85"/><text y="20" font-family="IB" font-size="96" fill="#ff5a3a" text-anchor="middle">20 km/s</text></g>`;
      s+=`<g transform="translate(900,1300)"><circle r="80" fill="#120a1c" stroke="#ff5a3a" stroke-width="8"/><text y="30" font-family="IB" font-size="90" fill="#fff" text-anchor="middle">${left}</text></g>`;}
    if(i===2){s+=`<rect width="1080" height="1920" fill="#000" opacity=".3"/><text x="60" y="140" font-family="IB" font-size="60" fill="#fff">II PAUSE</text>`;s+=button('+ Abonne-toi',1300,lt);const cp=easeOut((lt-0.35)/0.4);s+=cursor(lerp(900,640,cp),lerp(1500,1330,cp),lt>0.8&&lt<1.0);}
  } else if(i===3){
    const f=clamp(lt/0.25);
    s+=`<rect width="1080" height="1920" fill="url(#skyRed)"/>`;
    const R=lerp(80,1300,easeOut(lt/2.2));
    s+=`<ellipse cx="540" cy="1500" rx="${R*1.4}" ry="${R*0.25}" fill="none" stroke="#fff6e0" stroke-width="${20*(1-clamp(lt/2.2))}" opacity="${1-clamp(lt/2.2)}"/>`;
    s+=`<path d="M${540-R*0.7},1500 Q${540-R*0.7},${1500-R*0.9} 540,${1500-R*0.95} Q${540+R*0.7},${1500-R*0.9} ${540+R*0.7},1500Z" fill="url(#domeG)"/>`;
    for(let k=0;k<30;k++){const a=-Math.PI*(0.05+0.9*rnd(k)),sp=600+rnd(k+3)*900,tt=lt;const x=540+Math.cos(a)*sp*tt,y=1500+Math.sin(a)*sp*tt+600*tt*tt;if(y<1900) s+=`<rect x="${x}" y="${y}" width="${12+rnd(k)*16}" height="${10+rnd(k+1)*12}" fill="#3a2a22" transform="rotate(${tt*500*rnd(k)} ${x} ${y})"/>`;}
    s+=`<rect x="0" y="1500" width="1080" height="420" fill="#2a1a14"/>`;
    if(lt<0.25) s+=`<rect width="1080" height="1920" fill="#fff" opacity="${1-f*0.6}"/>`;
    shake=Math.exp(-lt*1.5)*0.8;
    if(lt>0.5) s+=bigText([["× 5 000 000",120,'#ffd45a'],["HIROSHIMA",100,'#ffffff']],230,back((lt-0.5)/0.3));
  } else if(i===4){
    const c=ease((lt-0.3)/1.2);
    s+=parisMap(t,c);
    s+=bigText([["PARIS DISPARAÎT",96,'#ff5a3a']],230,back((lt-0.05)/0.3));
    if(t>13.6) s+=bigText([["CRATÈRE > 10 KM",86,'#ffffff']],360,back((t-13.6)/0.3));
  } else if(i===5){
    s+=`<rect width="1080" height="1920" fill="#04061a"/>`;for(let k=0;k<140;k++) s+=`<circle cx="${rnd(k)*1080}" cy="${rnd(k+300)*1920}" r="${.8+rnd(k+9)*2}" fill="#fff" opacity=".6"/>`;
    // Didymos + Dimorphos + DART
    s+=`<circle cx="360" cy="1050" r="190" fill="url(#rockG)"/>`;
    const hit=17.8, p=clamp((t-S[5])/(hit-S[5])), after=Math.max(0,t-hit);
    const mx=lerp(700,760,clamp(after/1.4)), my=lerp(820,760,clamp(after/1.4));
    s+=`<circle cx="${mx}" cy="${my}" r="60" fill="url(#rockG)"/>`;
    if(t<hit){const dx=lerp(1150,mx+60,p),dy=lerp(300,my-50,p);s+=`<g transform="translate(${dx},${dy}) rotate(-135)"><rect x="-30" y="-20" width="60" height="40" fill="#c9ccd8"/><rect x="-120" y="-8" width="80" height="16" fill="#2a4a9a"/><rect x="40" y="-8" width="80" height="16" fill="#2a4a9a"/><circle cx="0" cy="-30" r="12" fill="#ffd45a"/></g>`;}
    else{s+=`<circle cx="${mx+40}" cy="${my-40}" r="${40+after*80}" fill="url(#fireG)" opacity="${Math.max(0,1-after)}"/>`;
      s+=`<path d="M${700},${820} Q730,740 ${mx+90},${my-90}" stroke="#5fd35f" stroke-width="10" fill="none" stroke-dasharray="20 14"/><text x="${mx+120}" y="${my-110}" font-family="IB" font-size="46" fill="#5fd35f">DÉVIÉ !</text>`;}
    s+=bigText([["BONNE NOUVELLE",90,'#5fd35f']],230,back((lt-0.05)/0.3));
    if(t>16.7) s+=`<g transform="translate(540,1340)"><rect x="-330" y="-60" width="660" height="110" rx="30" fill="#120a1c"/><text y="16" font-family="IB" font-size="56" fill="#fff" text-anchor="middle">NASA · DART · 2022</text></g>`;
  } else {
    s+=`<rect width="1080" height="1920" fill="#1a1440"/>`;
    s+=`<rect x="40" y="560" width="480" height="900" rx="40" fill="#5a4a3a"/><rect x="560" y="560" width="480" height="900" rx="40" fill="#2a6ad8"/>`;
    s+=`<g transform="translate(280,900)"><rect x="-130" y="-60" width="260" height="160" rx="20" fill="#3a2e24"/><path d="M-150,-60 L0,-160 L150,-60Z" fill="#6a5a4a"/><rect x="-40" y="10" width="80" height="90" rx="10" fill="#c9a030"/><circle cx="20" cy="55" r="8" fill="#3a2e24"/></g>`;
    s+=`<g transform="translate(800,920)">${hero(0,140,200,{t,mood:'scared',walk:t*16,look:[1,0],blink:false})}</g>`;
    s+=`<text x="280" y="1260" font-family="IB" font-size="64" text-anchor="middle" fill="#fff">SOUS</text><text x="280" y="1340" font-family="IB" font-size="64" text-anchor="middle" fill="#fff">TERRE</text><text x="800" y="1260" font-family="IB" font-size="58" text-anchor="middle" fill="#fff">LE PLUS</text><text x="800" y="1340" font-family="IB" font-size="58" text-anchor="middle" fill="#fff">LOIN</text>`;
    s+=`<g transform="translate(540,1010) scale(${1+0.06*Math.sin(t*6)})"><circle r="70" fill="#fe2c55"/><text y="22" font-family="IB" font-size="56" text-anchor="middle" fill="#fff">OU</text></g>`;
    s+=bigText([["TU FUIRAIS OÙ ?",100,'#ffffff']],250,back(lt/0.3));
    s+=button('Commente !',440,lt-1.3);
  }
  const dt=t-S[i]; if(i>0&&dt<0.1&&i!==2&&i!==3) s+=`<rect width="1080" height="1920" fill="#fff" opacity="${(1-dt/0.1)*0.55}"/>`;
  s+=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(t>T-0.35) s+=`<rect width="1080" height="1920" fill="#000" opacity="${(t-(T-0.35))/0.35}"/>`;
  const sx=Math.sin(t*61)*24*shake, sy=Math.cos(t*53)*18*shake, kick=1+0.05*Math.exp(-Math.max(0,dt)*6);
  SV.innerHTML=`<g transform="translate(${540+sx},${960+sy}) scale(${kick}) translate(-540,-960)">${s}</g>`;
}
render(0);
