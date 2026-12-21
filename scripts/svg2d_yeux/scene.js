// ===== Et si tu ne pouvais plus jamais cligner des yeux ? =====
const KEY=['dix','brule','jamais','cligner','quinze','penser','larmes','seche','flou','pleures','rien','heure','poussiere','sable','rates','image','pour','fermes','cornee','vue','vrai'];
const CHRONO=['00:10','00:10','00:12','00:20','00:30','1 H','2 H','3 H','JOUR 3','00:00'];
const FX=`<defs><filter id="bl"><feGaussianBlur stdDeviation="16"/></filter><radialGradient id="vg"><stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient><radialGradient id="iris"><stop offset="0" stop-color="#1a3a6a"/><stop offset="0.6" stop-color="#3a8ae0"/><stop offset="1" stop-color="#1a4a9a"/></radialGradient></defs>`;
// big close-up eye. open 0..1, o:{red,film,dry,look:[x,y],id}
function bigEye(x,y,s_,open,o={}){const id=o.id||'e';const lx=(o.look||[0,0])[0]*60,ly=(o.look||[0,0])[1]*40;
  const yl=-150*open, yb=150*open;
  let s=`<g transform="translate(${x},${y}) scale(${s_})"><defs><clipPath id="c${id}"><path d="M-330,0 Q0,-290 330,0 Q0,290 -330,0Z"/></clipPath><clipPath id="f${id}"><ellipse rx="430" ry="290"/></clipPath></defs>`;
  s+=`<ellipse rx="470" ry="330" fill="#f2b48c"/><ellipse rx="430" ry="290" fill="#f7c4a0"/>`;
  s+=`<g clip-path="url(#c${id})"><rect x="-340" y="-300" width="680" height="600" fill="${o.red?'#ffd0d0':'#fff'}"/>`;
  if(o.red){for(let k=0;k<10;k++){const a=rnd(k)*6.28,r0=330;s+=`<path d="M${Math.cos(a)*r0},${Math.sin(a)*r0*0.7} q${-Math.cos(a)*60+30},${-Math.sin(a)*40} ${-Math.cos(a)*150},${-Math.sin(a)*90} t${-Math.cos(a)*40},${-Math.sin(a)*40}" stroke="#e02030" stroke-width="${4+rnd(k+5)*5}" fill="none" opacity="${0.4+o.red*0.6}"/>`;}}
  s+=`<circle cx="${lx}" cy="${ly}" r="125" fill="url(#iris)"/><circle cx="${lx}" cy="${ly}" r="${o.pupil||55}" fill="#0a0a14"/><circle cx="${lx-40}" cy="${ly-45}" r="26" fill="#fff"/><circle cx="${lx+35}" cy="${ly+30}" r="10" fill="#fff" opacity=".8"/>`;
  if(o.dry){for(let k=0;k<9;k++){const a=rnd(k+20)*6.28;s+=`<path d="M${lx+Math.cos(a)*30},${ly+Math.sin(a)*30} l${Math.cos(a)*70+20},${Math.sin(a)*70-10} l${Math.cos(a)*60-15},${Math.sin(a)*60+15}" stroke="#fff" stroke-width="5" fill="none" opacity="${o.dry}"/>`;}
    s+=`<rect x="-340" y="-300" width="680" height="600" fill="#d8b070" opacity="${0.25*o.dry}"/>`;}
  if(o.film) s+=`<rect x="-340" y="-300" width="680" height="600" fill="#5ad0ff" opacity="${0.35*o.film}"/><path d="M-330,${-40} Q0,-80 330,-40" stroke="#bff0ff" stroke-width="14" opacity="${0.8*o.film}" fill="none"/>`;
  s+=`</g>`;
  // lids
  s+=`<g clip-path="url(#f${id})">`;
  s+=`<path d="M-345,-320 L345,-320 L345,0 L330,0 Q0,${yl*2} -330,0 L-345,0Z" fill="#f7c4a0"/>`;
  s+=`<path d="M-345,320 L345,320 L345,0 L330,0 Q0,${yb*2} -330,0 L-345,0Z" fill="#f7c4a0"/></g>`;
  s+=`<path d="M-330,0 Q0,${yl*2} 330,0" stroke="#2a1a12" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  for(let k=0;k<7;k++){const u=(k+1)/8,px=-330+660*u,py=2*u*(1-u)*yl*2;s+=`<line x1="${px}" y1="${py}" x2="${px+(u-0.5)*60}" y2="${py-50-open*10}" stroke="#2a1a12" stroke-width="10" stroke-linecap="round"/>`;}
  s+=`<path d="M-330,0 Q0,${yb*2} 330,0" stroke="#c88a6a" stroke-width="8" fill="none"/>`;
  if(o.tear) s+=`<path d="M-320,30 q-20,${60+o.tear*200} 10,${80+o.tear*260}" stroke="#5ad0ff" stroke-width="26" fill="none" stroke-linecap="round" opacity=".85"/>`;
  return s+`</g>`}
function tears(x,y,K,t){const hc=y-1.64*K;let s='';for(const sd of [-1,1]){const ex=x+sd*0.07*K,ey=hc+0.06*K;s+=`<path d="M${ex},${ey} q${sd*0.02*K},${0.06*K} ${sd*0.01*K},${0.14*K}" stroke="#5ad0ff" stroke-width="${0.018*K}" fill="none" stroke-linecap="round" opacity=".9"/>`;
  for(let k=0;k<3;k++){const ph=(t*1.6+k/3)%1;s+=`<ellipse cx="${ex+sd*0.012*K}" cy="${ey+0.14*K+ph*0.5*K}" rx="${0.012*K}" ry="${0.018*K}" fill="#5ad0ff" opacity="${1-ph}"/>`;}}return s}
function blinkHud(n,p=1){return `<g transform="translate(870,170) scale(${p})" filter="url(#ds)"><rect x="-180" y="-60" width="360" height="120" rx="30" fill="#16083a" stroke="#16c6cf" stroke-width="6"/><path d="M-130,0 Q-90,-40 -50,0 Q-90,40 -130,0Z" fill="#fff" stroke="#16c6cf" stroke-width="5"/><circle cx="-90" cy="0" r="14" fill="#16c6cf"/><text x="40" y="22" font-family="IB" font-size="64" fill="#16c6cf" text-anchor="middle">${n}</text></g>`}
function film(t,lt){let s=`<rect x="0" y="760" width="1080" height="360" fill="#16161e"/>`;const off=(lt*400)%300;
  for(let k=-1;k<5;k++){const x=k*300-off;s+=`<rect x="${x+20}" y="800" width="260" height="280" rx="10" fill="${PAL[(k+20)%8]}"/><circle cx="${x+150}" cy="900" r="40" fill="#ffd23a"/><path d="M${x+20},1080 L${x+110},990 L${x+180},1040 L${x+280},960 L${x+280},1080Z" fill="#1fd17a"/>`;
    for(let j=0;j<5;j++) s+=`<rect x="${x+20+j*55}" y="772" width="28" height="18" rx="4" fill="#fff"/><rect x="${x+20+j*55}" y="1092" width="28" height="18" rx="4" fill="#fff"/>`;
    s+=`<g transform="translate(${x+150},700)"><circle r="40" fill="#1fd17a"/><path d="M-18,0 l12,14 l24,-28" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;}
  return s}
function pie(x,y,r,p){const a=p*0.1*2*Math.PI;return `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="${r}" fill="#ffd23a" stroke="#16083a" stroke-width="10"/><path d="M0,0 L0,${-r} A${r},${r} 0 0,1 ${Math.sin(a)*r},${-Math.cos(a)*r}Z" fill="#16083a"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>')+FX,ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  let nb=0;
  if(i===0){const q=rel(0,'tes');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#1a0a30"/>`+bigEye(540,900,1.2+lt*0.08,1,{id:'a',red:0.3*lt});c.capY=1550;}
    else{c.cut=q;c.s+=room(false,t)+H(540,3050,1500,{t,mood:'scared',red:1,blink:false})+`<rect width="1080" height="1920" fill="#ff3355" opacity="${0.12+0.08*Math.sin(t*12)}"/>`;c.shake=0.35;c.capY=1450;
      c.ui+=badge('ÇA BRÛLE',540,1180,back((lt-rel(0,'brule'))/0.3),'#ff3355',90);}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+bigEye(540,880,1.15,1,{id:'b',look:[Math.sin(t*3),0]});
    const p=back((lt-rel(1,'cligner'))/0.3);if(p>0.02) c.ui+=`<g transform="translate(540,880) scale(${p})"><line x1="-480" y1="-300" x2="480" y2="300" stroke="#ff3355" stroke-width="40" stroke-linecap="round"/></g>`;
    c.ui+=badge('PLUS JAMAIS',540,380,back((lt-rel(1,'plus'))/0.3),'#ffd23a',96);c.capY=1550;}
  else if(i===2){const q=rel(2,'sans');
    if(lt<q){const n=Math.min(15,Math.floor(ease((lt-rel(2,'quinze')+0.5)/1.2)*15));const bl=(lt*4)%1>0.8;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+bigEye(540,700,0.9,bl?0.05:1,{id:'c'});
      c.ui+=`<text x="540" y="1290" font-family="IB" font-size="260" fill="#16c6cf" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="8">${Math.max(0,n)}</text><text x="540" y="1390" font-family="IB" font-size="70" fill="#fff" text-anchor="middle">PAR MINUTE</text>`;c.capY=1620;}
    else{c.cut=q;c.s+=street(t)+H(540,1820,620,{t,mood:'happy',blink:(lt%1.2)>1.05,walk:t*10});c.ui+=badge('AUTOMATIQUE',540,520,back((lt-q)/0.3),'#16c6cf',80);c.capY=1050;}}
  else if(i===3){const q=rel(3,'sans');
    if(lt<q){const sw=(lt*1.2)%1;const op=sw<0.25?1-sw*4:sw<0.5?(sw-0.25)*4:1;c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`+bigEye(540,860,1.1,op,{id:'d',film:1});
      c.ui+=badge('FILM DE LARMES',540,380,back((lt-rel(3,'film'))/0.3),'#5ad0ff',80);c.capY=1550;}
    else{c.cut=q;const dr=ease((lt-q)/1.5);c.s+=`<rect width="1080" height="1920" fill="#e0b070"/>`;for(let k=0;k<14;k++)c.s+=`<path d="M${rnd(k)*1080},${rnd(k+1)*1920} l${60+rnd(k+2)*80},${40} l${-30},${70} l${70},${30}" stroke="#a87038" stroke-width="8" fill="none"/>`;
      c.s+=bigEye(540,880,1.1,1,{id:'d2',film:1-dr,dry:dr,red:dr*0.6});c.ui+=stamp('SEC',540,1260,back((lt-rel(3,'seche'))/0.25),'#ff3355',-8,120);c.capY=1550;}}
  else if(i===4){const a=rel(4,'tout'),b=rel(4,'tu'),m=rel(4,'mais');
    if(lt<a){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;c.ui+=`<text x="540" y="1000" font-family="IB" font-size="300" fill="#ff3355" text-anchor="middle">00:30</text>`;c.capY=1300;c.shake=0.15;}
    else if(lt<b){c.cut=a;c.s+=`<g filter="url(#bl)">${street(t)}${H(540,1820,620,{t,mood:'neutral',blink:false})}</g>`;c.ui+=badge('TOUT EST FLOU',540,520,back((lt-rel(4,'flou'))/0.3),'#ffd23a',100);c.capY=1050;}
    else{c.cut=b;c.s+=`<g filter="url(#bl)" opacity=".9">${street(t)}</g>`+H(540,1820,620,{t,mood:'sad',red:1,blink:false})+tears(540,1820,620,t);
      if(lt>m) c.ui+=stamp('INUTILE',540,560,back((lt-m)/0.25),'#ff3355',-8,110);c.capY=1050;}}
  else if(i===5){const a=rel(5,'la'),b=rel(5,'ca');
    if(lt<a){c.s+=room(false,t);c.ui+=`<g transform="translate(540,900)" filter="url(#ds)"><circle r="260" fill="#fff" stroke="#16083a" stroke-width="14"/><line x1="0" y1="0" x2="0" y2="-180" stroke="#16083a" stroke-width="16" stroke-linecap="round" transform="rotate(${lt*720})"/><line x1="0" y1="0" x2="120" y2="0" stroke="#ff3355" stroke-width="18" stroke-linecap="round" transform="rotate(${lt*60})"/></g>`;c.capY=1450;}
    else if(lt<b){c.cut=a;c.s+=`<rect width="1080" height="1920" fill="#5a4a3a"/>`+bigEye(540,900,1.1,1,{id:'f',red:0.8,dry:0.5});
      for(let k=0;k<26;k++){const ph=clamp((lt-a)*0.8+rnd(k)*0.6);const sx=rnd(k+3)*1080,sy=rnd(k+9)*1920;c.ui+=`<circle cx="${sx+(540+(rnd(k+4)-.5)*400-sx)*ph}" cy="${sy+(900+(rnd(k+5)-.5)*200-sy)*ph}" r="${8+rnd(k)*14}" fill="#8a7a6a" opacity=".9"/>`;}
      c.capY=1550;}
    else{c.cut=b;c.s+=room(false,t)+H(540,2600,1100,{t,mood:'scared',red:1,blink:false,armR:-160+Math.sin(t*20)*12})+tears(540,2600,1100,t);c.shake=0.3;
      for(let k=0;k<30;k++) c.ui+=`<circle cx="${rnd(k)*1080}" cy="${(rnd(k+2)*1920+t*200)%1920}" r="${5+rnd(k+1)*7}" fill="#e0b060"/>`;c.ui+=badge('DU SABLE',540,1230,back((lt-rel(5,'sable'))/0.3),'#e0b060',90);c.capY=1450;}}
  else if(i===6){const q=rel(6,'pas',1);
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#200a30"/>`+tv(540,800,(lt/D),t)+H(540,1900,520,{t,mood:'happy',red:1,blink:false});c.capY=1600;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+film(t,lt);c.ui+=badge('0 IMAGE RATÉE',540,420,back((lt-q)/0.3),'#1fd17a',80);c.capY=1450;}}
  else if(i===7){const q=rel(7,'les',0);const qq=rel(7,'fermes');
    if(lt<qq-0.3){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+pie(540,900,330,ease((lt-0.2)/1.2));c.ui+=`<text x="540" y="1420" font-family="IB" font-size="200" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">≈10 %</text>`;c.capY=1650;}
    else{c.cut=qq-0.3;const fl=Math.floor((lt-qq)*5)%2===0;c.s+=room(false,t)+H(540,1820,620,{t,mood:'neutral',blink:true});if(fl)c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".92"/>`;c.capY=1100;}}
  else if(i===8){const q=rel(8,'et');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#3a0a1a"/>`+bigEye(540,880,1.1,0.9,{id:'h',red:1,dry:1,pupil:40});c.ui+=badge('CORNÉE',540,380,back((lt-rel(8,'cornee'))/0.3),'#ff3355',90);c.shake=0.1;c.capY=1550;}
    else{c.cut=q;const dk=ease((lt-q)/2.2);c.s+=street(t)+H(540,1820,620,{t,mood:'scared',red:1,blink:false,armL:40,armR:-40})+`<rect width="1080" height="1920" fill="url(#vg)" opacity="${0.4+dk*0.6}"/><rect width="1080" height="1920" fill="#000" opacity="${dk*0.55}"/>`;c.capY=1100;}}
  else if(i===9){const a=rel(9,'tu'),b=rel(9,'pas');
    if(lt<b){const cl=lt>rel(9,'cligner')?Math.max(0,1-Math.abs(lt-rel(9,'cligner')-0.15)/0.15):0;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+bigEye(540,880,1.15,1-cl,{id:'i',look:[0,0.2]});if(lt>a)c.ui+=badge('TU VIENS DE CLIGNER',540,380,back((lt-a)/0.3),'#16c6cf',66);nb=lt>rel(9,'cligner')?1:0;c.capY=1550;}
    else{c.cut=b;nb=1;c.s+=room(false,t)+H(540,2900,1400,{t,mood:'happy',blink:false,look:[0,0.3]});c.ui+=speech(540,1250,'PAS VRAI ?',back((lt-b)/0.3),0,'#fff',90);c.capY=1600;}}
  c.ui=clockHud(CHRONO[i],lt,i>0&&CHRONO[i]!==CHRONO[i-1])+blinkHud(nb,i===9&&nb?1+0.2*Math.exp(-(lt-rel(9,'cligner'))*6):1)+c.ui;
  finish(t,i,lt,c);
}
render(0);
