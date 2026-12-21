// ===== Et si tu ne touchais plus ton téléphone pendant 30 jours ? =====
const PAL=['#2f7bff','#ff3fa4','#16c6cf','#ffb020','#7b4dff','#1fd17a','#ff5b3a','#ff7ad9'];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const wf=(i,p,n=0)=>{const ws=WD[i].filter(x=>norm(x[2]).startsWith(p));const w=ws[Math.min(n,ws.length-1)];return w?w[0]:WD[i][0][0]};
const rel=(i,p,n=0)=>wf(i,p,n)-S[i];
let WFL=[];WD.forEach((l,i)=>l.forEach(w=>WFL.push([...w,i])));
var KEY0=['poche','fantomes','cerveau','enfer','rater','dopamine','bonbon','vite','minuit','entier','pause','mieux','gens','choses','trente','notifications','importante','quatre-vingt-seize','quarante-sept'];
function caption(t,y){let cur=null,idx=0;for(let k=0;k<WFL.length;k++){if(t>=WFL[k][0]-0.04&&t<(WFL[k+1]?Math.min(WFL[k+1][0]-0.04,WFL[k][1]+0.35):WFL[k][1]+0.4)){cur=WFL[k];idx=k;}}
  if(!cur) return '';let w=cur[2].replace(/[…,.:!?]+$/,'').toUpperCase();const key=(typeof KEY!=='undefined'?KEY:KEY0).some(k=>norm(cur[2]).startsWith(k));const p=back((t-cur[0]+0.04)/0.13),c=key?'#ffd23a':'#ffffff';const sz=(w.length>12?84:(w.length>8?104:132))*(key?1.15:1);
  return `<g transform="translate(540,${y}) scale(${p}) rotate(${(rnd(idx)-.5)*6})" font-family="IB" text-anchor="middle"><text y="10" font-size="${sz}" fill="#16083a" stroke="#16083a" stroke-width="34" stroke-linejoin="round">${w}</text><text font-size="${sz}" fill="${c}" stroke="${key?'#ff3fa4':'#16083a'}" stroke-width="5" paint-order="stroke">${w}</text></g>`}
function badge(txt,x,y,p=1,col='#ffd23a',fs=70){if(p<=0.02)return '';const w=txt.length*fs*0.62+80;return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="${-w/2}" y="${-fs*0.9}" width="${w}" height="${fs*1.8}" rx="${fs*0.4}" fill="#1a1050" stroke="${col}" stroke-width="7"/><text y="${fs*0.35}" font-family="IB" font-size="${fs}" fill="${col}" text-anchor="middle">${txt}</text></g>`}
// day counter (calendar page)
const DAYS=[[0,1],[2,3],[4,7],[5,14],[7,30]];
function dayOf(i){let d=1;for(const [li,v] of DAYS) if(i>=li) d=v;return d}
function calendar(t,i,lt){const d=dayOf(i);const flip=DAYS.some(([li])=>li===i)?easeOut(lt/0.35):1;
  return `<g transform="translate(150,190) rotate(-6) scale(${0.7+0.3*back(flip)})" filter="url(#ds)"><rect x="-110" y="-110" width="220" height="230" rx="22" fill="#fff"/><rect x="-110" y="-110" width="220" height="70" rx="22" fill="#e6283c"/><rect x="-110" y="-60" width="220" height="20" fill="#e6283c"/><text y="-60" font-family="IB" font-size="40" fill="#fff" text-anchor="middle">JOUR</text><text y="80" font-family="IB" font-size="${d>9?110:130}" fill="#16083a" text-anchor="middle">${d}</text><circle cx="-60" cy="-110" r="10" fill="#16083a"/><circle cx="60" cy="-110" r="10" fill="#16083a"/></g>`}
function phone(x,y,s_,o={}){const r=o.rot||0;let s=`<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><rect x="-110" y="-220" width="220" height="440" rx="36" fill="#16161e"/><rect x="-98" y="-206" width="196" height="412" rx="28" fill="${o.on?'#2a3a8a':'#05050a'}"/><rect x="-30" y="-200" width="60" height="16" rx="8" fill="#16161e"/>`;
  if(o.ghost) s=`<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" opacity="${o.ghost}"><rect x="-110" y="-220" width="220" height="440" rx="36" fill="none" stroke="#bfe6ff" stroke-width="8" stroke-dasharray="22 16"/>`;
  if(o.on&&o.n!==undefined){s+=`<text y="-120" font-family="IB" font-size="34" fill="#fff" text-anchor="middle">12:00</text>`;
    for(let k=0;k<Math.min(5,o.n);k++) s+=`<rect x="-86" y="${-80+k*58}" width="172" height="48" rx="12" fill="#fff" opacity=".9"/><circle cx="-60" cy="${-56+k*58}" r="14" fill="${PAL[k%8]}"/><rect x="-36" y="${-66+k*58}" width="${80+rnd(k)*30}" height="8" rx="4" fill="#9aa"/><rect x="-36" y="${-50+k*58}" width="${60+rnd(k+3)*40}" height="8" rx="4" fill="#ccd"/>`;}
  if(o.x) s+=`<path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3355" stroke-width="26" stroke-linecap="round"/>`;
  return s+`</g>`}
function vib(x,y,t,a=1){let s='';for(let k=1;k<4;k++){const o=0.6-k*0.15+0.2*Math.sin(t*30);s+=`<path d="M${x-130-k*26},${y-60} q-20,60 0,120 M${x+130+k*26},${y-60} q20,60 0,120" stroke="#bfe6ff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${o*a}"/>`;}return s}
function room(night,t){const wall=night?'#2a2050':'#ffcfa0',fl=night?'#3a2a40':'#c88a5a';let s=`<rect width="1080" height="1920" fill="${wall}"/><rect y="1380" width="1080" height="540" fill="${fl}"/>`;
  s+=`<rect x="640" y="260" width="340" height="420" rx="14" fill="${night?'#0a0d3a':'#8fd0ff'}" stroke="#fff" stroke-width="18"/><line x1="810" y1="260" x2="810" y2="680" stroke="#fff" stroke-width="12"/>`;
  if(night) s+=`<circle cx="900" cy="360" r="40" fill="#f4f1ff"/>`+[...Array(12)].map((_,k)=>`<circle cx="${660+rnd(k)*300}" cy="${280+rnd(k+4)*380}" r="3" fill="#fff" opacity="${0.5+0.5*Math.sin(t*3+k)}"/>`).join('');
  else s+=`<circle cx="720" cy="340" r="40" fill="#ffe066"/>`;
  s+=`<rect x="80" y="300" width="220" height="300" rx="10" fill="${night?'#4a3a7a':'#ff7ad9'}" opacity=".8"/><text x="190" y="470" font-family="IB" font-size="60" fill="#fff" text-anchor="middle">★</text>`;
  return s}
function bed(night){return `<rect x="60" y="1300" width="960" height="260" rx="40" fill="${night?'#4a5aa0':'#2f7bff'}"/><rect x="760" y="1240" width="260" height="120" rx="40" fill="#fff"/><rect x="40" y="1200" width="40" height="420" rx="14" fill="#7a4a2a"/><rect x="1000" y="1260" width="40" height="360" rx="14" fill="#7a4a2a"/>`}
function brain(x,y,s_,t,o={}){let s=`<g transform="translate(${x},${y}) scale(${s_*(1+0.03*Math.sin(t*6))})" filter="url(#ds)"><path d="M-160,20 C-200,-60 -140,-160 -60,-150 C-20,-200 60,-200 90,-150 C170,-150 210,-60 170,10 C200,80 130,150 60,130 C20,170 -60,170 -90,130 C-170,140 -200,80 -160,20Z" fill="#ff9ab8" stroke="#c8507a" stroke-width="10"/>`;
  s+=`<path d="M-100,-80 q40,30 0,60 q-40,30 0,60 M0,-150 q-30,60 10,110 q30,40 0,90 M90,-90 q-40,40 10,70 q40,30 0,70" stroke="#c8507a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if(o.eyes) s+=`<circle cx="-50" cy="-10" r="26" fill="#fff"/><circle cx="50" cy="-10" r="26" fill="#fff"/><circle cx="-46" cy="-6" r="13" fill="#16083a"/><circle cx="54" cy="-6" r="13" fill="#16083a"/><path d="M-30,60 q30,${o.sad?-20:20} 60,0" stroke="#16083a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  return s+`</g>`}
function meter(x,y,v,label,col,p=1){if(p<=0.02)return '';return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="-300" y="-50" width="600" height="100" rx="50" fill="#1a1050" stroke="#fff" stroke-width="6"/><rect x="-290" y="-40" width="${580*clamp(v)}" height="80" rx="40" fill="${col}"/><text y="-80" font-family="IB" font-size="54" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">${label}</text></g>`}
function candy(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})"><circle r="50" fill="#ff3fa4"/><path d="M-30,-30 Q0,0 -30,30 M0,-48 Q20,0 0,48 M30,-30 Q0,0 30,30" stroke="#fff" stroke-width="8" fill="none"/><path d="M-50,0 L-100,-40 L-100,40Z M50,0 L100,-40 L100,40Z" fill="#ff7ad9"/></g>`}
function bubbleFomo(x,y,s_,k,t){const icons=['♥','🔥','💬','📸','★'];return `<g transform="translate(${x},${y+Math.sin(t*3+k)*20}) scale(${s_})" filter="url(#ds)"><circle r="70" fill="${PAL[k%8]}"/><text y="26" font-family="IB" font-size="70" fill="#fff" text-anchor="middle">${['♥','!','…','★','+'][k%5]}</text></g>`}
function tv(x,y,prog,t){return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="-380" y="-240" width="760" height="460" rx="20" fill="#16161e"/><rect x="-360" y="-220" width="720" height="400" fill="#1a2a6a"/><circle cx="${-200+Math.sin(t)*40}" cy="-60" r="70" fill="#ffd23a"/><path d="M-360,180 L-120,-20 L60,120 L200,0 L360,160 L360,180Z" fill="#1fd17a"/><rect x="-340" y="190" width="680" height="12" rx="6" fill="#444"/><rect x="-340" y="190" width="${680*prog}" height="12" rx="6" fill="#ff3355"/><rect x="-60" y="220" width="120" height="40" fill="#16161e"/></g>`}
function couch(){return `<rect x="40" y="1380" width="1000" height="300" rx="60" fill="#e06a10"/><rect x="40" y="1250" width="1000" height="200" rx="60" fill="#ff8a1f"/><rect x="20" y="1300" width="120" height="380" rx="50" fill="#c85a00"/><rect x="940" y="1300" width="120" height="380" rx="50" fill="#c85a00"/>`}
function friend(x,y,K,t,col,o={}){let h=hero(x,y,K,{flag:false,t,...o});return h.replace(/url\(#hood\)/g,col)}
function notifRain(t,lt,n){let s='';for(let k=0;k<n;k++){const ph=(lt*0.9+rnd(k))%1;const x=rnd(k+11)*1080,y=-100+ph*2100;s+=`<g transform="translate(${x},${y}) rotate(${(rnd(k+2)-.5)*30})"><rect x="-120" y="-36" width="240" height="72" rx="18" fill="#fff" opacity=".95"/><circle cx="-84" cy="0" r="22" fill="${PAL[k%8]}"/><rect x="-50" y="-14" width="140" height="10" rx="5" fill="#9aa"/><rect x="-50" y="6" width="100" height="10" rx="5" fill="#ccd"/></g>`;}return s}
function street(t,night=false){return sky(night?'skyNight':'skyDay',t)+streetBG(night?'night':'day',0,0,t,0)}
const H=(x,y,K,o={})=>hero(x,y,K,{flag:false,...o});

// generic render shell: shots(t,i,lt,D,ctx) fills ctx.s / ctx.ui etc.
function finish(t,i,lt,ctx){let {s,ui,shake,capY,zoom,zx,zy,cut}=ctx;
  s=zoom!==1?`<g transform="translate(${zx},${zy}) scale(${zoom}) translate(${-zx},${-zy})">${s}</g>`:s;
  s+=ui+caption(t,capY);
  const dt=Math.min(t-S[i],cut?lt-cut:9);
  if((i>0||cut)&&dt<0.12){const k=1-dt/0.12;s+=`<rect width="1080" height="1920" fill="#fff" opacity="${k*0.45}"/>`;for(let j=0;j<6;j++) s+=`<rect x="${(rnd(j+t)-0.5)*120}" y="${rnd(j+3)*1920}" width="1080" height="${30+rnd(j)*60}" fill="${PAL[j%PAL.length]}" opacity="${k*0.55}"/>`;shake=Math.max(shake,k*0.8);}
  s+=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(t>T-0.3) s+=`<rect width="1080" height="1920" fill="#000" opacity="${(t-(T-0.3))/0.3}"/>`;
  const sx=Math.sin(t*61)*24*shake, sy=Math.cos(t*53)*18*shake, kick=1+0.04*Math.exp(-Math.max(0,dt)*6);
  SV.innerHTML=`<g transform="translate(${540+sx},${960+sy}) scale(${kick}) translate(-540,-960)">${s}</g>`;}
function speech(x,y,txt,p,tail=0,col='#fff',fs=50){if(p<=0.02)return '';const lines=txt.split('|');const w=Math.max(...lines.map(l=>l.length))*fs*0.58+70,h=lines.length*fs*1.2+50;
  return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="36" fill="${col}" stroke="#16083a" stroke-width="7"/><path d="M${tail-30},${h/2-4} L${tail*2.2},${h/2+60} L${tail+30},${h/2-4}Z" fill="${col}" stroke="#16083a" stroke-width="7" stroke-linejoin="round"/><rect x="${tail-34}" y="${h/2-12}" width="68" height="14" fill="${col}"/>`+lines.map((l,k)=>`<text y="${(k-(lines.length-1)/2)*fs*1.2+fs*0.36}" font-family="IB" font-size="${fs}" fill="#16083a" text-anchor="middle">${l}</text>`).join('')+`</g>`}
function person(x,y,K,t,col,o={}){const hc=y-1.64*K;let pre='',post='';
  if(o.hair==='long') pre+=`<path d="M${x-0.24*K},${hc-0.05*K} Q${x-0.3*K},${hc+0.45*K} ${x-0.18*K},${hc+0.5*K} L${x+0.18*K},${hc+0.5*K} Q${x+0.3*K},${hc+0.45*K} ${x+0.24*K},${hc-0.05*K} Q${x},${hc-0.35*K} ${x-0.24*K},${hc-0.05*K}Z" fill="${o.hairCol||'#5a3018'}"/>`;
  let h=hero(x,y,K,{flag:false,t,...o}).replace(/url\(#hood\)/g,col);
  if(o.glasses) post+=`<g stroke="#16083a" stroke-width="${0.012*K}" fill="#fff" fill-opacity=".25"><circle cx="${x-0.06*K}" cy="${hc+0.025*K}" r="${0.05*K}"/><circle cx="${x+0.06*K}" cy="${hc+0.025*K}" r="${0.05*K}"/><line x1="${x-0.01*K}" y1="${hc+0.025*K}" x2="${x+0.01*K}" y2="${hc+0.025*K}"/></g>`;
  if(o.spiky) post+=`<path d="M${x-0.17*K},${hc-0.1*K} l${0.04*K},${-0.22*K} l${0.06*K},${0.12*K} l${0.05*K},${-0.24*K} l${0.05*K},${0.14*K} l${0.06*K},${-0.22*K} l${0.04*K},${0.2*K} l${0.06*K},${-0.1*K} l${-0.01*K},${0.16*K}Z" fill="${o.hairCol||'#ff3fa4'}"/>`;
  if(o.bun) post+=`<circle cx="${x}" cy="${hc-0.27*K}" r="${0.08*K}" fill="${o.hairCol||'#8a8a9a'}"/>`;
  return pre+h+post}
function clockHud(txt,lt,fresh){const p=fresh?back(lt/0.3):1;return `<g transform="translate(170,170) scale(${p})" filter="url(#ds)"><rect x="-140" y="-60" width="280" height="120" rx="30" fill="#16083a" stroke="#ffd23a" stroke-width="6"/><text y="26" font-family="IB" font-size="${txt.length>6?44:72}" fill="#ffd23a" text-anchor="middle">${txt}</text></g>`}
function kitchen(t){let s=`<rect width="1080" height="1920" fill="#ffe2b0"/><rect y="1350" width="1080" height="570" fill="#d9a070"/>`;
  for(let k=0;k<6;k++) s+=`<rect x="${k*180}" y="1350" width="176" height="570" fill="#000" opacity="${0.03+rnd(k)*0.04}"/>`;
  s+=`<rect x="0" y="980" width="1080" height="60" fill="#fff"/><rect x="0" y="1040" width="1080" height="310" fill="#e06a10"/>${[0,1,2,3].map(k=>`<rect x="${30+k*265}" y="1070" width="235" height="250" rx="14" fill="#ff8a1f"/><circle cx="${230+k*265}" cy="1190" r="10" fill="#fff"/>`).join('')}`;
  s+=`<rect x="80" y="300" width="380" height="300" rx="14" fill="#8fd0ff" stroke="#fff" stroke-width="16"/><circle cx="380" cy="380" r="36" fill="#ffe066"/>`;
  s+=`<rect x="640" y="320" width="340" height="140" rx="10" fill="#c85a00"/><rect x="640" y="500" width="340" height="140" rx="10" fill="#c85a00"/><circle cx="560" cy="930" r="40" fill="#fff"/><rect x="520" y="900" width="80" height="60" fill="#fff"/>`;
  return s}
function classroom(t){let s=`<rect width="1080" height="1920" fill="#cfe9d0"/><rect y="1400" width="1080" height="520" fill="#a8744a"/><rect x="90" y="240" width="900" height="520" rx="20" fill="#1f4a3a" stroke="#8a5a3a" stroke-width="24"/>`;
  s+=`<text x="540" y="420" font-family="IB" font-size="70" fill="#fff" opacity=".85" text-anchor="middle">DEVOIR : p. 42</text><text x="540" y="560" font-family="IB" font-size="60" fill="#fff" opacity=".7" text-anchor="middle">x² + 3x = 0</text>`;
  s+=`<rect x="60" y="1380" width="960" height="40" fill="#7a4a2a"/>`;return s}
function cafeteria(t){let s=`<rect width="1080" height="1920" fill="#bfe6ff"/><rect y="1350" width="1080" height="570" fill="#9aa3c4"/>`;for(let r=0;r<6;r++) for(let k=0;k<9;k++) s+=`<rect x="${k*124}" y="${1355+r*95}" width="120" height="90" fill="${(r+k)%2?'#fff':'#e8ecf4'}" opacity=".6"/>`;
  s+=`<rect x="0" y="200" width="1080" height="80" fill="#ff3fa4"/><text x="540" y="258" font-family="IB" font-size="56" fill="#fff" text-anchor="middle">CANTINE</text>`;return s}
function park(t){let s=sky('skyGold',t)+`<rect y="1300" width="1080" height="620" fill="#4cae38"/>`;for(let k=0;k<5;k++) s+=`<g transform="translate(${k*260-40},1320)">${tree(0,1.6,k)}</g>`;
  s+=`<rect x="140" y="1440" width="800" height="40" rx="14" fill="#8a5a3a"/><rect x="140" y="1360" width="800" height="30" rx="12" fill="#8a5a3a"/><rect x="180" y="1480" width="20" height="120" fill="#5a3a2a"/><rect x="880" y="1480" width="20" height="120" fill="#5a3a2a"/>`;return s}
function hearts(t,n=10){let s='';for(let k=0;k<n;k++){const ph=(t*0.5+rnd(k))%1;s+=`<text x="${100+rnd(k+3)*880}" y="${1500-ph*1100}" font-family="IB" font-size="${60+rnd(k)*60}" fill="#ff3fa4" opacity="${1-ph}">♥</text>`;}return s}
function stamp(txt,x,y,p,col='#ff3355',r=-10,fs=80){if(p<=0.02)return '';return `<g transform="translate(${x},${y}) rotate(${r}) scale(${1+1.5*(1-Math.min(1,p))})" opacity="${Math.min(1,p*1.5)}"><rect x="${-txt.length*fs*0.33-30}" y="${-fs*0.75}" width="${txt.length*fs*0.66+60}" height="${fs*1.4}" rx="16" fill="none" stroke="${col}" stroke-width="12"/><text y="${fs*0.33}" font-family="IB" font-size="${fs}" fill="${col}" text-anchor="middle">${txt}</text></g>`}
