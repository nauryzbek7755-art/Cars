// ===== Et si tu restais coincé dans un ascenseur pendant 3 jours ? =====
const KEY=['zero','reseau','eau','trois','jours','portes','s\'ouvrent','pas','coince','ascenseur','alarme','rien','encore','nouvelle','l\'air','manque','hermetique','soif','tenir','dors','terre','bruit','reveille','tapes','rythme','coups','pause','voix','quelqu\'un','reparateur','autre','probleme'];
const HUD=['H 0','H 0','MIN 1','MIN 30','H 10','H 20','JOUR 2','JOUR 3'];
function lift(t,dim=0,open=0){let s=`<rect width="1080" height="1920" fill="#9aa3b4"/><rect x="0" y="0" width="1080" height="160" fill="#6a7384"/><rect x="340" y="30" width="400" height="60" rx="30" fill="#fff4d0" opacity="${dim?0.3:0.95}"/>`;
  for(let k=0;k<6;k++)s+=`<rect x="${k*180}" y="160" width="6" height="1400" fill="#8a93a4"/>`;
  s+=`<rect x="180" y="300" width="720" height="1260" fill="#7a8394"/>`;const w=360*open;
  if(open>0)s+=`<rect x="${540-w}" y="300" width="${2*w}" height="1260" fill="#fff4d0"/>`;
  s+=`<rect x="${180-w}" y="300" width="360" height="1260" fill="#c0c8d8" stroke="#8a93a4" stroke-width="6"/><rect x="${540+w}" y="300" width="360" height="1260" fill="#c0c8d8" stroke="#8a93a4" stroke-width="6"/>`;
  s+=`<g transform="translate(980,900)" filter="url(#ds)"><rect x="-60" y="-220" width="120" height="440" rx="16" fill="#3a4050"/>${[0,1,2,3,4].map(k=>`<circle cy="${-160+k*70}" r="22" fill="${k===4?'#ffd23a':'#c0c8d8'}"/>`).join('')}</g>`;
  s+=`<rect y="1560" width="1080" height="360" fill="#5a6070"/>`;if(dim)s+=`<rect width="1080" height="1920" fill="#0a0820" opacity="${dim}"/>`;return s}
function bottle(x,y,lvl){return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="-50" y="-140" width="100" height="240" rx="30" fill="#dff4ff" opacity=".7" stroke="#fff" stroke-width="6"/><rect x="-44" y="${100-230*lvl}" width="88" height="${230*lvl}" rx="24" fill="#5ab0ff"/><rect x="-24" y="-180" width="48" height="44" rx="8" fill="#2f7bff"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  if(i===0){const q=rel(0,'et');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#2a2050"/>`;const items=[['reseau',`<g>${[0,1,2,3].map(k=>`<rect x="${-90+k*50}" y="${40-k*30}" width="36" height="${50+k*30}" rx="6" fill="#555"/>`).join('')}<path d="M-100,-80 L100,80 M100,-80 L-100,80" stroke="#ff3355" stroke-width="20" stroke-linecap="round"/></g>`,'0 RÉSEAU'],['eau',bottle(0,0,0),'0 EAU'],['trois',`<text y="50" font-family="IB" font-size="160" fill="#ffd23a" text-anchor="middle">72 H</text>`,'3 JOURS']];
      items.forEach(([w,g,lab],k)=>{const p=back((lt-rel(0,w))/0.3);if(p>0.02)c.s+=`<g transform="translate(540,${480+k*440}) scale(${p})">${g}<text y="190" font-family="IB" font-size="60" fill="#fff" text-anchor="middle">${lab}</text></g>`;});c.capY=1780;}
    else{c.cut=q;c.s+=lift(t)+H(540,1820,620,{t,mood:'scared',blink:false,armL:120,armR:-120});if(lt>rel(0,'s\'ouvrent'))c.shake=0.15;c.ui+=stamp('BLOQUÉ',540,600,clamp((lt-rel(0,'pas'))/0.3),'#ff3355',-8,110);c.capY=1150;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#5ab0ff"/><rect x="240" y="150" width="600" height="1770" fill="#e8ecf4"/><rect x="440" y="150" width="200" height="1770" fill="#3a4050"/>`;for(let k=0;k<6;k++)c.s+=`<rect x="240" y="${300+k*280}" width="600" height="16" fill="#9aa3b4"/><rect x="270" y="${200+k*280}" width="140" height="80" fill="#8fd0ff"/><rect x="670" y="${200+k*280}" width="140" height="80" fill="#8fd0ff"/>`;
    const y=Math.min(920,600+lt*400);c.s+=`<line x1="540" y1="150" x2="540" y2="${y}" stroke="#16083a" stroke-width="6"/><g transform="translate(540,${y+90}) rotate(${lt>0.8?Math.sin(lt*30)*1:0})" filter="url(#ds)"><rect x="-90" y="-90" width="180" height="180" rx="10" fill="#ffd23a"/><circle r="30" fill="#16083a"/><path d="M-12,-10 L12,-10 M-14,6 Q0,-4 14,6" stroke="#ffd23a" stroke-width="6" fill="none"/></g>`;
    c.ui+=badge('ENTRE 2 ÉTAGES',540,1600,back((lt-rel(1,'ascenseur'))/0.3),'#ff3355',72);c.capY=1780;}
  else if(i===2){const presses=[rel(2,'appuies'),rel(2,'appuies',1),rel(2,'appuies',1)+0.5];const pr=presses.some(p=>lt>p&&lt<p+0.25);c.s+=`<rect width="1080" height="1920" fill="#9aa3b4"/><g transform="translate(540,900)" filter="url(#ds)"><rect x="-300" y="-500" width="600" height="1000" rx="40" fill="#3a4050"/>${[0,1,2,3].map(k=>`<circle cx="${k%2?100:-100}" cy="${-300+Math.floor(k/2)*200}" r="70" fill="#c0c8d8"/><text x="${k%2?100:-100}" y="${-280+Math.floor(k/2)*200}" font-family="IB" font-size="60" fill="#3a4050" text-anchor="middle">${k}</text>`).join('')}<circle cy="250" r="${pr?110:120}" fill="#ffd23a" stroke="#c89a00" stroke-width="12"/><path d="M-40,270 Q-40,190 0,190 Q40,190 40,270 Z M-56,270 L56,270 M-12,292 L12,292" stroke="#16083a" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
    c.s+=`<g transform="translate(${pr?560:620},${pr?1150:1250})" filter="url(#ds)"><ellipse rx="80" ry="64" fill="#ffcf9a"/><rect x="-30" y="0" width="60" height="400" rx="26" fill="#2a3a9a"/></g>`;if(pr)c.shake=0.1;
    c.ui+=stamp('RIEN',540,380,clamp((lt-rel(2,'rien'))/0.3),'#ff3355',-8,120)+badge('ALARME',540,1550,back((lt-rel(2,'d\'alarme'))/0.3),'#ffd23a',80);c.capY=1780;}
  else if(i===3){c.s+=lift(t)+H(540,1820,560,{t,mood:'neutral',blink});for(let k=0;k<6;k++){const ph=(lt*0.8+k/6)%1;c.s+=`<path d="M${180+ph*720},${300+k*40} q40,-20 80,0 t80,0" stroke="#fff" stroke-width="8" fill="none" opacity="${0.6*(1-Math.abs(ph-0.5)*2)}"/>`;}
    for(let k=0;k<5;k++)c.s+=`<rect x="${380+k*70}" y="70" width="40" height="12" rx="6" fill="#3a4050"/>`;c.ui+=badge('BONNE NOUVELLE',540,420,back(lt/0.3),'#1fd17a',72)+badge('AIR : OK',540,620,back((lt-rel(3,'l\'air'))/0.3),'#1fd17a',90);c.capY=1100;}
  else if(i===4){c.s+=lift(t)+`<rect width="1080" height="1920" fill="#ff8a1f" opacity=".15"/>`+H(400,1820,560,{t,mood:'sad',blink,red:true});for(let k=0;k<3;k++){const ph=(lt*0.9+k/3)%1;c.s+=`<ellipse cx="${300+k*80}" cy="${880+ph*160}" rx="10" ry="16" fill="#5ab0ff" opacity="${1-ph}"/>`;}
    c.s+=bottle(780,1400,Math.max(0,0.05-lt*0.01));c.ui+=meter(540,420,0.6-clamp(lt/D)*0.45,'HYDRATATION','#5ab0ff',back((lt-rel(4,'soif'))/0.3))+badge('≈ 3 JOURS MAX',540,620,back((lt-rel(4,'trois'))/0.3),'#ff3355',70);c.capY=1100;}
  else if(i===5){const b=rel(5,'chaque');c.s+=lift(t,0.6)+`<g transform="translate(220,1640) rotate(90)">${H(0,0,380,{t,mood:lt>b+0.4?'scared':'neutral',blink:lt<b+0.4})}</g>`;
    if(lt>b){const ph=(lt-b)%1.4;if(ph<0.5){c.ui+=`<text x="540" y="${560}" font-family="IB" font-size="${130+ph*60}" fill="#ffd23a" text-anchor="middle" opacity="${1-ph*1.6}" paint-order="stroke" stroke="#16083a" stroke-width="10">CLONK</text>`;c.shake=0.1;}}else c.s+=`<text x="640" y="1400" font-family="IB" font-size="70" fill="#fff">Zz</text>`;c.capY=1100;}
  else if(i===6){const k3=[rel(6,'trois'),rel(6,'trois',1)];let hit=false;k3.forEach(st=>{for(let k=0;k<3;k++){const tt=st+k*0.22;if(lt>tt&&lt<tt+0.12)hit=true;}});
    c.s+=lift(t,0.4)+H(540,1820,600,{t,mood:'sad',blink,armL:hit?100:70,armR:hit?-100:-70,red:true});if(hit)c.shake=0.12;
    k3.forEach((st,j)=>{for(let k=0;k<3;k++){const p=clamp((lt-st-k*0.22)/0.12);if(p>0)c.ui+=`<text x="${300+k*240}" y="${520+j*200}" font-family="IB" font-size="100" fill="#ffd23a" text-anchor="middle" opacity="${Math.max(0.35,1-(lt-st-k*0.22)*0.5)}" paint-order="stroke" stroke="#16083a" stroke-width="10">TOC</text>`;}});
    if(lt>rel(6,'pause')&&lt<k3[1])c.ui+=`<text x="540" y="620" font-family="IB" font-size="90" fill="#fff" text-anchor="middle" opacity=".8">…</text>`;c.capY=1150;}
  else if(i===7){const v=rel(7,'il'),o=rel(7,'c\'est');const op=lt>o?ease(clamp((lt-o)/1)):0;c.s+=lift(t,0.4*(1-op),op);
    if(op>0)c.s+=person(720,1820,540,t,'#ffb020',{mood:'wow',blink});
    c.s+=`<g transform="translate(${op>0?280:540},1820)">${H(0,0,op>0?500:600,{t,mood:op>0?'happy':'wow',blink})}</g>`;
    if(lt>v&&lt<o)c.ui+=speech(540,560,'Il y a quelqu’un ?',back((lt-v)/0.3),1,'#fff',60);
    c.ui+=badge('RÉPARATEUR',540,420,back((lt-rel(7,'reparateur'))/0.3),'#ffb020',80)+stamp('PAS POUR TOI',540,640,clamp((lt-rel(7,'autre'))/0.3),'#ff3355',-8,80);c.capY=1150;}
  c.ui=clockHud(HUD[i],lt,i>0&&HUD[i]!==HUD[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
