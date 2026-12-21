// ===== Et si tu tombais dans un trou sans fond ? =====
const KEY=['trois','minutes','commencer','trou','fond','estomac','gorge','douze','deux','cents','kilometres-heure','vent','chaud','trente','kilometres',"l'humain",'cinq','degres','fou','peses','flotterais','poids','tout'];
const TIME=['03:00','00:00','00:01','00:12','02:00','10:00','10:00','10:00','+32 H'];
const DEP=[9.6,0,0.005,0.4,6.4,33,33,33,6371];
function shaft(t,speed,heat){const hue=heat;let s=`<rect width="1080" height="1920" fill="${heat>0.6?'#3a0a00':'#1a1020'}"/>`;
  const wall=(x,w,side)=>{let r=`<rect x="${x}" y="0" width="${w}" height="1920" fill="${heat>0.6?'#7a2a0a':heat>0.3?'#6a4a3a':'#4a3a40'}"/>`;
    for(let k=0;k<16;k++){const y=((k*160-t*speed)%2240+2240)%2240-160;r+=`<rect x="${x}" y="${y}" width="${w}" height="${20+rnd(k)*40}" fill="${heat>0.6?'#ff5b1a':PAL[k%8]}" opacity="${heat>0.6?0.5+0.3*Math.sin(t*5+k):0.18}"/>`;
      r+=`<circle cx="${x+w*(0.2+rnd(k+3)*0.6)}" cy="${y+60}" r="${10+rnd(k+1)*20}" fill="#000" opacity=".25"/>`;}return r};
  s+=wall(0,170,0)+wall(910,170,1);
  for(let k=0;k<26;k++){const y=((rnd(k)*1920-t*speed*2.2)%1920+1920)%1920;s+=`<rect x="${200+rnd(k+9)*680}" y="${y}" width="5" height="${speed*0.25}" fill="#fff" opacity=".35"/>`;}
  if(heat>0.3) s+=`<rect width="1080" height="1920" fill="#ff5b1a" opacity="${(heat-0.3)*0.35}"/>`;return s}
function faller(x,y,K,t,mood,o={}){const r=Math.sin(t*1.7)*12+(o.rot||0);return `<g transform="rotate(${r} ${x} ${y-0.9*K})">${H(x,y,K,{t,mood,armL:160+Math.sin(t*9)*12,armR:-160-Math.sin(t*9)*12,blink:false})}</g>`+[0,1,2].map(k=>`<path d="M${x-0.3*K+k*0.3*K},${y-2.0*K} q${Math.sin(t*20+k)*20},-60 0,-140" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>`).join('')}
function gauge(x,y,v,max,label){const a=-120+240*clamp(v/max);return `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="230" fill="#16163a" stroke="#fff" stroke-width="10"/><path d="M${-Math.sin(2.094)*190},${Math.cos(2.094)*190} A190,190 0 1,1 ${Math.sin(2.094)*190},${Math.cos(2.094)*190}" fill="none" stroke="#2a2a55" stroke-width="30"/>
  <line x1="0" y1="0" x2="${Math.sin(a*Math.PI/180)*170}" y2="${-Math.cos(a*Math.PI/180)*170}" stroke="#ff3355" stroke-width="14" stroke-linecap="round"/><circle r="22" fill="#fff"/><text y="110" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">${Math.round(v)}</text><text y="160" font-family="IB" font-size="34" fill="#9aa3c4" text-anchor="middle">${label}</text></g>`}
function thermo(x,y,v,txt){return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="-40" y="-300" width="80" height="420" rx="40" fill="#fff" stroke="#16083a" stroke-width="8"/><circle cy="160" r="75" fill="#ff3355" stroke="#16083a" stroke-width="8"/><rect x="-22" y="${120-380*clamp(v)}" width="44" height="${380*clamp(v)+40}" rx="22" fill="#ff3355"/><text x="110" y="${130-380*clamp(v)}" font-family="IB" font-size="64" fill="#fff" paint-order="stroke" stroke="#16083a" stroke-width="10">${txt}</text></g>`}
function earthCut(x,y,r,t,p){return `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="${r}" fill="#2f7bff"/><circle r="${r*0.96}" fill="#8a5a3a"/><circle r="${r*0.8}" fill="#e8602a"/><circle r="${r*0.55}" fill="#ffb020"/><circle r="${r*0.25}" fill="#fff6a0"/><path d="M0,0 L${r*1.1},${-r*0.7} L${r*1.1},${r*0.7}Z" fill="#16083a" opacity=".0"/>
  <line x1="0" y1="${-r}" x2="0" y2="${-r+r*p}" stroke="#16083a" stroke-width="16" stroke-dasharray="20 12"/><circle cx="0" cy="${-r+r*p}" r="22" fill="#fff" stroke="#16083a" stroke-width="6"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const depthHud=(d)=>`<g transform="translate(880,170)" filter="url(#ds)"><rect x="-170" y="-60" width="340" height="120" rx="30" fill="#16083a" stroke="#ff7a2a" stroke-width="6"/><text y="22" font-family="IB" font-size="${d>=1000?52:60}" fill="#ff7a2a" text-anchor="middle">−${d<1?Math.round(d*1000)+' m':(d>=100?Math.round(d):d.toFixed(1))+' km'}</text></g>`;
  let dep=DEP[i];
  if(i===0){c.s+=shaft(t,1400,0.15)+faller(540,1300,520,t,'scared');c.shake=0.25;c.capY=1650;}
  else if(i===1){c.s+=park(t)+`<ellipse cx="540" cy="1650" rx="${380*ease(lt/0.6)}" ry="${110*ease(lt/0.6)}" fill="#000"/><ellipse cx="540" cy="1640" rx="${380*ease(lt/0.6)}" ry="${100*ease(lt/0.6)}" fill="none" stroke="#5a3a2a" stroke-width="14"/>`+H(540,1600,440,{t,mood:'wow',blink,look:[0,1]});c.ui+=badge('SANS FOND',540,520,back((lt-rel(1,'sans'))/0.3),'#ff3355',96);c.capY=1150;}
  else if(i===2){c.s+=shaft(t,600*ease(lt/2)+100,0.1)+`<g transform="translate(540,960) scale(1.5) translate(-540,-1000)">${faller(540,1500,520,t,'scared')}</g>`;
    const q=rel(2,'ton');if(lt>q) c.ui+=`<g transform="translate(540,${760-ease((lt-q)/0.8)*200})" filter="url(#ds)"><path d="M-90,-30 q0,-70 70,-60 q60,10 90,60 q30,70 -40,100 q-90,30 -120,-40Z" fill="#ff7ad9" stroke="#16083a" stroke-width="7"/><text x="140" y="0" font-family="IB" font-size="100" fill="#ffd23a">▲</text></g>`;c.shake=0.3;c.capY=1650;dep=0.005*lt;}
  else if(i===3){c.s+=shaft(t,1500,0.12)+faller(540,1650,380,t,'scared');const v=200*ease((lt-rel(3,'vitesse'))/1.4);c.ui+=gauge(540,820,v,250,'KM/H');
    if(lt>rel(3,"l'air")) for(let k=0;k<5;k++){const ph=(t*2+k/5)%1;c.ui+=`<text x="${260+k*140}" y="${1900-ph*500}" font-family="IB" font-size="80" fill="#3cf0ff" opacity="${1-ph}" text-anchor="middle">↑</text>`;}c.shake=0.2;c.capY=1450;dep=0.05+0.35*lt/D;}
  else if(i===4){const heat=0.3+0.2*lt/D;c.s+=shaft(t,1500,heat)+faller(540,1650,420,t,'scared');for(let k=0;k<8;k++){const y=((k*240+t*1800)%2100)-100;c.s+=`<path d="M200,${y} q${300},-40 680,0" stroke="#fff" stroke-width="8" fill="none" opacity=".35"/>`;}
    c.ui+=thermo(820,720,0.2+0.4*ease((lt-rel(4,'il'))/1.0),'');c.shake=0.35;c.capY=1350;dep=6.4;}
  else if(i===5){const q=rel(5,'plus');
    if(lt<q){c.s+=shaft(t,1500,0.5)+faller(540,1650,420,t,'scared');c.ui+=`<text x="540" y="900" font-family="IB" font-size="200" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="16">−30 KM</text>`;c.capY=1350;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#16083a"/><rect y="0" width="1080" height="260" fill="#4cae38"/>`;const k=ease((lt-q)/1.0);
      c.ui+=`<g filter="url(#ds)"><rect x="200" y="260" width="200" height="${400*k}" fill="#9aa3c4"/><text x="300" y="${300+400*k+70}" font-family="IB" font-size="44" fill="#fff" text-anchor="middle">TROU RECORD</text><text x="300" y="${300+400*k+120}" font-family="IB" font-size="56" fill="#9aa3c4" text-anchor="middle">12 KM</text>
        <rect x="660" y="260" width="200" height="${1000*k}" fill="#ff7a2a"/><text x="760" y="${300+1000*k+70}" font-family="IB" font-size="44" fill="#fff" text-anchor="middle">TOI</text><text x="760" y="${300+1000*k+130}" font-family="IB" font-size="64" fill="#ff7a2a" text-anchor="middle">30 KM</text></g>`;c.capY=1800;}}
  else if(i===6){c.s+=shaft(t,1400,0.9)+faller(540,1650,420,t,'scared');c.ui+=thermo(820,720,0.95,'500 °C');c.shake=0.3;c.capY=1350;}
  else if(i===7){const p=ease((lt-rel(7,'descends'))/1.5);c.s+=`<rect width="1080" height="1920" fill="#0a0d3a"/>`+[...Array(40)].map((_,k)=>`<circle cx="${rnd(k)*1080}" cy="${rnd(k+5)*1920}" r="3" fill="#fff" opacity=".6"/>`).join('')+earthCut(540,860,400,t,p);
    const kg=Math.round(60*(1-p));c.ui+=`<g transform="translate(540,1480)" filter="url(#ds)"><rect x="-260" y="-80" width="520" height="160" rx="30" fill="#fff" stroke="#16083a" stroke-width="7"/><text y="30" font-family="IB" font-size="90" fill="#16083a" text-anchor="middle">${kg} KG</text></g>`;c.capY=380;}
  else if(i===8){c.s+=`<rect width="1080" height="1920" fill="#ffb020"/><circle cx="540" cy="900" r="900" fill="#ffd23a"/><circle cx="540" cy="900" r="520" fill="#fff6a0"/>`;
    for(let k=0;k<16;k++){const a=k/16*6.283+t*0.3;c.s+=`<circle cx="${540+Math.cos(a)*700}" cy="${900+Math.sin(a)*700}" r="${20+rnd(k)*20}" fill="#fff" opacity=".4"/>`;}
    c.s+=`<g transform="rotate(${t*12} 540 900)">${H(540,1300,480,{t,mood:'happy',armL:110,armR:-110,blink})}</g>`;c.ui+=badge('0 KG',540,1550,back((lt-rel(8,'poids'))/0.3),'#ff3355',100);dep=6371;c.capY=1720;}
  c.ui=clockHud(TIME[i],lt,i===0||TIME[i]!==TIME[i-1])+(i===1?'':depthHud(dep))+c.ui;
  finish(t,i,lt,c);
}
render(0);
