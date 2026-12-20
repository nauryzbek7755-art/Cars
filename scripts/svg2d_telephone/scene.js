// ===== Et si tu ne touchais plus ton téléphone pendant 30 jours ? =====
const PAL=['#2f7bff','#ff3fa4','#16c6cf','#ffb020','#7b4dff','#1fd17a','#ff5b3a','#ff7ad9'];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const wf=(i,p,n=0)=>{const ws=WD[i].filter(x=>norm(x[2]).startsWith(p));const w=ws[Math.min(n,ws.length-1)];return w?w[0]:WD[i][0][0]};
const rel=(i,p,n=0)=>wf(i,p,n)-S[i];
let WFL=[];WD.forEach((l,i)=>l.forEach(w=>WFL.push([...w,i])));
const KEY=['poche','fantomes','cerveau','enfer','rater','dopamine','bonbon','vite','minuit','entier','pause','mieux','gens','choses','trente','notifications','importante','quatre-vingt-seize','quarante-sept'];
function caption(t,y){let cur=null,idx=0;for(let k=0;k<WFL.length;k++){if(t>=WFL[k][0]-0.04&&t<(WFL[k+1]?Math.min(WFL[k+1][0]-0.04,WFL[k][1]+0.35):WFL[k][1]+0.4)){cur=WFL[k];idx=k;}}
  if(!cur) return '';let w=cur[2].replace(/[…,.:!?]+$/,'').toUpperCase();const key=KEY.some(k=>norm(cur[2]).startsWith(k));const p=back((t-cur[0]+0.04)/0.13),c=key?'#ffd23a':'#ffffff';const sz=(w.length>12?84:(w.length>8?104:132))*(key?1.15:1);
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
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  let s=DEFS.replace('</defs>',TX+'</defs>'),ui='',shake=0,capY=1080,zoom=1,zx=540,zy=960,cal=1;
  const blink=(t%3.1)>2.98;let cut=0;
  if(i===0){const a=rel(0,'ta');const b=rel(0,'quatre');
    if(lt<a){ // phone being dropped into a drawer -> X
      s+=room(false,t);s+=phone(540,900,1.6,{rot:-8,x:lt>0.3});zoom=1.25-0.25*easeOut(lt/0.6);shake=lt<0.3?0.8:0;}
    else if(lt<b){cut=a; // close-up pocket + hand
      s+=`<rect width="1080" height="1920" fill="#2a4aa0"/><rect width="1080" height="1920" fill="url(#jeans)"/><path d="M180,700 Q540,820 900,700 L900,1500 Q540,1600 180,1500Z" fill="#1c2f70" stroke="#ffd23a" stroke-width="10" stroke-dasharray="26 16"/>`;
      const hy=lerp(400,820,ease((lt-a)/0.4));s+=`<g transform="translate(560,${hy})"><rect x="-90" y="-500" width="180" height="500" rx="80" fill="url(#hood)"/><ellipse cx="0" cy="20" rx="110" ry="90" fill="url(#skin)"/></g>`;
      ui+=`<text x="540" y="1700" font-family="IB" font-size="90" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="16">VIDE.</text>`;capY=560;}
    else{cut=b;s+=street(t);const n=Math.round(lerp(1,96,easeOut((lt-b)/1.0)));s+=H(540,1800,620,{t,mood:'scared',armR:-30+Math.sin(t*12)*20,blink});
      ui+=`<g transform="translate(540,520) scale(${1+0.05*Math.sin(t*20)})"><text font-family="IB" font-size="260" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="22">${n}×</text></g>`;capY=900;shake=0.2;}}
  else if(i===1){const g=rel(1,'ton');
    if(lt<g){s+=room(false,t);s+=H(540,1800,640,{t,mood:'wow',armR:-20,blink:false});s+=phone(640,1350,0.6,{ghost:0.5+0.5*Math.sin(t*20)})+vib(640,1350,t,1);
      ui+=badge('BZZZ ?',540,420,back((lt-0.3)/0.3),'#35b6ff',100);shake=0.25;}
    else{cut=g;s+=`<rect width="1080" height="1920" fill="#16083a"/>`+[...Array(30)].map((_,k)=>`<circle cx="${rnd(k)*1080}" cy="${rnd(k+5)*1920}" r="${4+rnd(k+2)*6}" fill="#7b4dff" opacity=".5"/>`).join('');
      s+=brain(540,900,1.9,t,{eyes:1});s+=phone(540,900,0.55,{ghost:0.7})+vib(540,900,t,0.8);ui+=badge('VIBRATION FANTÔME',540,1450,back((lt-g-0.3)/0.3),'#ff4fc3',62);capY=1650;}}
  else if(i===2){const e=rel(2,'ennui');
    if(lt<e){s+=room(false,t)+bed(false);s+=`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'sad',blink:false})}</g>`;
      ui+=`<text x="540" y="560" font-family="IB" font-size="170" fill="#ff3355" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="18">L'ENFER</text>`;shake=0.3;}
    else{cut=e;s+=street(t);for(let k=0;k<6;k++) s+=bubbleFomo(160+k*150,520+(k%2)*140,0.9,k,t);s+=H(540,1800,600,{t,mood:'sad',blink});
      ui+=badge('FOMO',540,300,back((lt-rel(2,'rater')+0.2)/0.3),'#ff4fc3',110);capY=1000;}}
  else if(i===3){const d=rel(3,'dopa');const c=rel(3,'comme');s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;
    s+=brain(540,820,1.5,t,{eyes:1,sad:lt<c});const v=lt<c?lerp(0.8,0.12,ease((lt-d+0.2)/0.6)):lerp(0.12,0.9,ease((lt-c)/0.4));ui+=meter(540,1360,v,'DOPAMINE',v<0.3?'#ff3355':'#3cff6b',back((lt-d+0.3)/0.3));
    if(lt>c-0.1) for(let k=0;k<5;k++) s+=candy(200+k*170,1600+Math.sin(t*4+k)*30,0.8,t*80+k*40);capY=380;}
  else if(i===4){const m=rel(4,'plus',1);
    s+=room(true,t)+bed(true);s+=`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'happy',blink:true})}</g>`;
    for(let k=0;k<3;k++){const ph=(t*0.6+k/3)%1;s+=`<text x="${700+ph*120}" y="${1100-ph*300}" font-family="IB" font-size="${60+ph*40}" fill="#fff" opacity="${1-ph}">Z</text>`;}
    ui+=badge(lt<m?'23 H : DODO':'0 ÉCRAN',540,420,back(lt<m?(lt-0.2)/0.3:(lt-m)/0.3),'#35b6ff',84);if(lt>m) ui+=phone(880,1000,0.5,{x:1,rot:12});capY=760;}
  else if(i===5){const p2=rel(5,'pause');s+=`<rect width="1080" height="1920" fill="#3a1a60"/>`+tv(540,640,clamp(lt/(D-0.2)),t)+couch();s+=H(540,1830,520,{t,mood:'happy',blink,sit:1})+`<rect x="40" y="1440" width="1000" height="240" rx="60" fill="#e06a10"/><rect x="20" y="1300" width="120" height="380" rx="50" fill="#c85a00"/><rect x="940" y="1300" width="120" height="380" rx="50" fill="#c85a00"/>`;
    ui+=`<g transform="translate(800,1150) scale(${back((lt-p2+0.1)/0.3)})"><circle r="90" fill="#1a1050" stroke="#ff3355" stroke-width="10"/><rect x="-36" y="-40" width="24" height="80" fill="#fff"/><rect x="12" y="-40" width="24" height="80" fill="#fff"/><path d="M-70,-70 L70,70" stroke="#ff3355" stroke-width="16"/></g>`;capY=1760;}
  else if(i===6){const a=rel(6,'tu',1),b=rel(6,'tu',2);
    if(lt<a){s+=`<rect width="1080" height="1920" fill="#16c6cf"/>`;s+=H(540,1800,620,{t,mood:'happy',blink});ui+=meter(540,520,ease(lt/0.8)*0.92,'CONCENTRATION','#3cff6b',back(lt/0.3));capY=900;}
    else if(lt<b){cut=a;s+=street(t);s+=friend(270,1780,520,t,'#e6283c',{mood:'happy'})+H(540,1800,560,{t,mood:'happy',blink})+friend(820,1780,520,t,'#1fd17a',{mood:'happy',armR:-40});
      for(let k=0;k<3;k++) ui+=`<g transform="translate(${270+k*275},${700+Math.sin(t*5+k)*20})"><rect x="-80" y="-50" width="160" height="90" rx="30" fill="#fff"/><text y="14" font-family="IB" font-size="46" fill="#16083a" text-anchor="middle">${['HAHA','OUI !','MDR'][k]}</text></g>`;capY=1000;}
    else{cut=b;s+=street(t);for(let k=0;k<5;k++){const x=((t*200+k*260)%1400)-200;s+=`<path d="M${x},${450+k*60} q20,-20 40,0 q20,-20 40,0" stroke="#16083a" stroke-width="8" fill="none"/>`;}
      s+=H(540,1800,600,{t,mood:'wow',look:[0,-1],blink});ui+=badge('TU VOIS ENFIN',540,320,back((lt-b)/0.3),'#ffd23a',80);capY=1000;}}
  else if(i===7){const r=rel(7,'trois');s+=`<rect width="1080" height="1920" fill="#0a0d3a"/>`;
    const n=Math.round(lerp(0,347,easeIn(clamp((lt-r+0.2)/1.4))));const on=lt>rel(7,'rallum')-0.1;
    if(lt>r) s+=notifRain(t,lt,Math.min(40,Math.floor(n/8)));
    s+=phone(540,950,2.0,{on,n:Math.min(5,Math.floor(n/20)),rot:Math.sin(t*30)*(lt>r?3:0)});
    if(lt>r) ui+=`<g transform="translate(780,520) scale(${1+0.1*Math.sin(t*25)})" filter="url(#ds)"><circle r="130" fill="#ff3355"/><text y="40" font-family="IB" font-size="${n>99?100:120}" fill="#fff" text-anchor="middle">${n}</text></g>`;
    shake=lt>r?0.6:0;capY=1600;}
  else if(i===8){const p=rel(8,'presque');s+=`<rect width="1080" height="1920" fill="#16083a"/>`;
    const L=['PROMO -10 %','PUB','“Tu es là ?”','NEWSLETTER','PUB','JEU : +5 vies','RAPPEL','PUB'];
    L.forEach((txt,k)=>{const x=540+(k%2?1:-1)*(140+rnd(k)*80),y=300+k*100;const g=lt>p?clamp((lt-p-k*0.08)/0.3):0;s+=`<g transform="translate(${x},${y+g*600}) rotate(${g*(k%2?40:-40)})" opacity="${1-g*0.9}"><rect x="-220" y="-50" width="440" height="100" rx="24" fill="#fff"/><circle cx="-170" cy="0" r="28" fill="${PAL[k%8]}"/><text x="20" y="14" font-family="IB" font-size="40" fill="#16083a" text-anchor="middle">${txt}</text></g>`;});
    s+=H(540,1880,420,{t,mood:lt>p+0.6?'happy':'wow',armL:lt>p+0.6?60:0,armR:lt>p+0.6?-60:0,blink});capY=1100;cal=0;}
  s=zoom!==1?`<g transform="translate(${zx},${zy}) scale(${zoom}) translate(${-zx},${-zy})">${s}</g>`:s;
  if(cal) ui+=calendar(t,i,lt);
  s+=ui+caption(t,capY);
  const dt=Math.min(t-S[i],cut?lt-cut:9);
  if((i>0||cut)&&dt<0.12){const k=1-dt/0.12;s+=`<rect width="1080" height="1920" fill="#fff" opacity="${k*0.45}"/>`;for(let j=0;j<6;j++) s+=`<rect x="${(rnd(j+t)-0.5)*120}" y="${rnd(j+3)*1920}" width="1080" height="${30+rnd(j)*60}" fill="${PAL[j%PAL.length]}" opacity="${k*0.55}"/>`;shake=Math.max(shake,k*0.8);}
  s+=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(t>T-0.3) s+=`<rect width="1080" height="1920" fill="#000" opacity="${(t-(T-0.3))/0.3}"/>`;
  const sx=Math.sin(t*61)*24*shake, sy=Math.cos(t*53)*18*shake, kick=1+0.04*Math.exp(-Math.max(0,dt)*6);
  SV.innerHTML=`<g transform="translate(${540+sx},${960+sy}) scale(${kick}) translate(-540,-960)">${s}</g>`;
}
render(0);
