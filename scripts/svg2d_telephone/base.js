// ===== Et si la Terre arrêtait de tourner ? =====
var SNOW=0;
const TX=`<radialGradient id="ocean" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4cb0ff"/><stop offset="1" stop-color="#0a3f8a"/></radialGradient>
<radialGradient id="atmo"><stop offset=".8" stop-color="#7fd0ff" stop-opacity="0"/><stop offset=".92" stop-color="#7fd0ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="shade" cx=".3" cy=".3" r=".9"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<radialGradient id="tunnel" cx=".5" cy=".45" r=".7"><stop offset=".15" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".95"/></radialGradient><clipPath id="globeC"><circle cx="540" cy="980" r="380"/></clipPath>`;
const CONT=[[0,-120,150,90],[160,-40,120,160],[330,-180,170,80],[480,40,140,120],[650,-90,200,110],[820,120,110,70],[930,-200,140,60]];
function globe(t,rot,oceanToPoles=0){let s=`<circle cx="540" cy="980" r="470" fill="url(#atmo)"/><g clip-path="url(#globeC)"><rect x="160" y="600" width="760" height="760" fill="url(#ocean)"/>`;
  // land moving with rotation
  const W=1100;for(const [x0,y0,rx,ry] of CONT) for(const w of [0,-W]){const x=((x0+rot)%W+W)%W+w+160;s+=`<ellipse cx="${x}" cy="${980+y0*(1-oceanToPoles*0.2)}" rx="${rx}" ry="${ry}" fill="#5fbf5a"/><ellipse cx="${x-rx*0.3}" cy="${980+y0-ry*0.3}" rx="${rx*0.4}" ry="${ry*0.35}" fill="#7fd06a"/>`;}
  if(oceanToPoles>0){ // equator dries into a land belt, oceans pile at poles
    s+=`<rect x="160" y="${980-200*oceanToPoles}" width="760" height="${400*oceanToPoles}" fill="#c9a86a" opacity="${oceanToPoles}"/>`;
    s+=`<ellipse cx="540" cy="620" rx="380" ry="${90+150*oceanToPoles}" fill="#2a8ad8"/><ellipse cx="540" cy="1340" rx="380" ry="${90+150*oceanToPoles}" fill="#2a8ad8"/>`;}
  s+=`<ellipse cx="540" cy="620" rx="380" ry="70" fill="#fff" opacity=".85"/><ellipse cx="540" cy="1345" rx="380" ry="70" fill="#fff" opacity=".85"/>`;
  return s+`</g><circle cx="540" cy="980" r="380" fill="url(#shade)"/>`}
function spaceBG(t){let s=`<rect width="1080" height="1920" fill="#04061a"/>`;for(let k=0;k<160;k++) s+=`<circle cx="${rnd(k)*1080}" cy="${rnd(k+300)*1920}" r="${.8+rnd(k+9)*2}" fill="#fff" opacity="${.3+.6*(.5+.5*Math.sin(t*3+k))}"/>`;return s}
