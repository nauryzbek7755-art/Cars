// ===== Et si tu restais 24 h dans le noir total ? =====
const KEY=['six','voir','choses','yeux','ouverts','vingt-quatre','noir','total','zero','complet','main','visage','rien','deux','ouie','coeur','ventre','goutte','cerveau','s\'ennuie','invente','points','formes','couleurs','douze','temps','vingt','quatre','matin','dix-huit','objets','toucher','seul','voix','lumiere','brule','yeux'];
const HUD=['H 6','H 0','H 0','H 2','H 6','H 12','H 18','H 24'];
function dark(a=0.9){return `<rect width="1080" height="1920" fill="#000" opacity="${a}"/>`}
function phos(t,n,lvl){let s='';for(let k=0;k<n;k++){const x=540+(rnd(k)-.5)*900+Math.sin(t*0.7+k)*40,y=900+(rnd(k+4)-.5)*1100+Math.cos(t*0.6+k)*40;const col=['#ff3fa4','#16c6cf','#ffd23a','#7b4dff','#1fd17a'][k%5];const o=0.4+0.4*Math.sin(t*2+k);
    if(lvl===0||k%3===0)s+=`<circle cx="${x}" cy="${y}" r="${6+rnd(k+1)*10}" fill="${col}" opacity="${o}"/>`;else if(k%3===1&&lvl>=1)s+=`<g transform="translate(${x},${y}) rotate(${t*20+k*40})"><rect x="-40" y="-40" width="80" height="80" fill="none" stroke="${col}" stroke-width="8" opacity="${o}"/></g>`;else if(lvl>=2)s+=`<circle cx="${x}" cy="${y}" r="${60+rnd(k)*80}" fill="${col}" opacity="${o*0.35}"/>`;}return s}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  if(i===0){c.s+=room(true,t)+H(540,1820,600,{t,mood:'wow',blink:false})+dark(0.86)+phos(t,24,lt>rel(0,'choses')?2:1);c.ui+=badge('YEUX OUVERTS',540,420,back((lt-rel(0,'ouverts'))/0.3),'#16c6cf',80);c.capY=1650;}
  else if(i===1){const off=lt>rel(1,'noir');c.s+=room(false,t)+H(380,1820,560,{t,mood:off?'scared':'neutral',blink,armR:-60})+`<g transform="translate(760,1050)" filter="url(#ds)"><rect x="-80" y="-120" width="160" height="240" rx="20" fill="#fff"/><rect x="-30" y="${off?0:-80}" width="60" height="80" rx="12" fill="#c0c8d8"/></g>`+dark(off?0.93*clamp((lt-rel(1,'noir'))/0.3):0);c.ui+=badge('24 H DANS LE NOIR',540,420,back((lt-rel(1,'total'))/0.3),'#ffd23a',70);c.capY=1650;}
  else if(i===2){c.s+=`<rect width="1080" height="1920" fill="#000"/>`;const m=lt>rel(2,'main');if(m){const p=ease(clamp((lt-rel(2,'main'))/0.8));c.s+=`<g transform="translate(540,${1500-p*500})" opacity=".18"><ellipse rx="150" ry="190" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/>${[-90,-45,0,45,90].map((a,k)=>`<rect x="${-20+(k-2)*55}" y="-360" width="40" height="190" rx="20" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/>`).join('')}</g>`;}
    c.ui+=stamp('RIEN',540,600,clamp((lt-rel(2,'rien'))/0.3),'#ff3355',-8,140)+badge('0 LUMIÈRE',540,420,back((lt-rel(2,'complet'))/0.3),'#fff',70);c.capY=1650;}
  else if(i===3){c.s+=`<rect width="1080" height="1920" fill="#000"/>`;const hb=rel(3,'coeur'),vb=rel(3,'ventre'),gb=rel(3,'goutte');
    c.s+=`<g transform="translate(540,900)" opacity="${clamp((lt-rel(3,'ouie'))/0.4)}">${[0,1,2].map(k=>`<path d="M${-60-k*60},-${60+k*50} Q${-110-k*80},0 ${-60-k*60},${60+k*50}" stroke="#16c6cf" stroke-width="10" fill="none" opacity="${0.5+0.4*Math.sin(t*4-k)}"/>`).join('')}<path d="M-30,-120 C60,-150 120,-60 60,10 C30,40 40,80 0,110 C-30,130 -50,100 -40,70" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
    if(lt>hb){const b=Math.max(0,1-((lt-hb)%0.8)*4);c.s+=`<g transform="translate(250,1350) scale(${1+0.2*b})"><path d="M0,60 C-100,-10 -80,-100 0,-55 C80,-100 100,-10 0,60Z" fill="#ff3355" opacity=".85"/></g>`;}
    if(lt>vb)c.s+=`<g transform="translate(540,1450)"><path d="M-80,0 q20,-${20+10*Math.sin(t*12)} 40,0 t40,0 t40,0 t40,0" stroke="#ffb020" stroke-width="10" fill="none"/></g>`;
    if(lt>gb){const ph=((lt-gb)*1.2)%1;c.s+=`<g transform="translate(830,1350)"><ellipse cy="${-150+ph*150}" rx="16" ry="22" fill="#5ab0ff" opacity="${1-ph}"/><ellipse rx="${ph*120}" ry="${ph*30}" fill="none" stroke="#5ab0ff" stroke-width="5" opacity="${1-ph}"/></g>`;}
    c.ui+=badge('SUPER OUÏE',540,420,back((lt-rel(3,'s\'affine'))/0.3),'#16c6cf',80);c.capY=1720;}
  else if(i===4){c.s+=`<rect width="1080" height="1920" fill="#000"/>`;const lvl=lt>rel(4,'couleurs')?2:lt>rel(4,'formes')?1:lt>rel(4,'points')?0:-1;if(lvl>=0)c.s+=phos(t,30,lvl);if(lvl<0)c.s+=`<g transform="translate(540,900)" opacity=".2">${brain(0,0,1.4,t,{})}</g>`;
    c.ui+=badge('HALLUCINATIONS',540,420,back((lt-rel(4,'invente'))/0.3),'#ff3fa4',76);c.capY=1700;}
  else if(i===5){const q=rel(5,'il',1);c.s+=`<rect width="1080" height="1920" fill="#050510"/>`+phos(t,8,0);const fake=lt<q;
    c.ui+=`<g transform="translate(540,900)" filter="url(#ds)"><rect x="-300" y="-140" width="600" height="280" rx="40" fill="#16083a" stroke="${fake?'#ffd23a':'#ff3355'}" stroke-width="10"/><text y="60" font-family="IB" font-size="170" fill="${fake?'#ffd23a':'#ff3355'}" text-anchor="middle">${fake?(lt>rel(5,'vingt')?'20:00 ?':'??:??'):'04:00'}</text></g>`+(fake?'':stamp('FAUX',540,1250,clamp((lt-q)/0.3),'#ff3355',-8,110));c.capY=1650;}
  else if(i===6){const q=rel(6,'et');c.s+=`<rect width="1080" height="1920" fill="#000"/>`;
    if(lt<q){const p=clamp((lt-rel(6,'objets'))/0.6);c.s+=`<g opacity="${0.25+0.5*p}" stroke="#16c6cf" stroke-width="8" fill="none" stroke-dasharray="16 12"><path d="M200,1100 L300,1100 L290,1260 L210,1260Z"/><path d="M300,1140 q40,0 30,50 q-10,20 -34,14"/><circle cx="560" cy="1200" r="60"/><rect x="540" y="1250" width="40" height="120" rx="12"/><rect x="740" y="1100" width="180" height="280" rx="30"/></g>`;
      c.s+=`<g transform="translate(${300+Math.sin(lt*2)*200},1120)" opacity=".5"><ellipse rx="70" ry="56" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="12 10"/></g>`;c.ui+=badge('AU TOUCHER',540,420,back((lt-rel(6,'toucher'))/0.3),'#16c6cf',80);c.capY=1700;}
    else{c.cut=q;c.s+=`<g opacity=".25">${H(540,1820,600,{t,mood:'happy',blink})}</g>`;c.ui+=speech(540,560,'Allô ?… Il y a|quelqu’un ?… Non.',back((lt-rel(6,'parles'))/0.3),0,'#fff',52);c.capY=1650;}}
  else if(i===7){const p=clamp((lt-rel(7,'lumiere'))/0.25);const fade=clamp((lt-rel(7,'secondes'))/1.5);c.s+=room(false,t)+H(540,1820,600,{t,mood:p>0?'scared':'neutral',blink:p>0,armL:p>0?-140:0,armR:p>0?140:0})+dark(0.95*(1-p));
    c.s+=`<rect width="1080" height="1920" fill="#fff" opacity="${p*(1-fade)*0.92}"/>`;for(let k=0;k<12;k++){const a=k*0.52;c.s+=`<line x1="540" y1="700" x2="${540+Math.cos(a)*900}" y2="${700+Math.sin(a)*900}" stroke="#ffd23a" stroke-width="20" opacity="${p*(1-fade)*0.5}"/>`;}
    c.ui+=badge('ÇA BRÛLE !',540,420,back((lt-rel(7,'brule'))/0.3),'#ff8a1f',90);if(p>0&&p<1)c.shake=0.2;c.capY=1650;}
  c.ui=clockHud(HUD[i],lt,i>0&&HUD[i]!==HUD[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
