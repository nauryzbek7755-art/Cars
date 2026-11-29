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
