// ===== Et si ton reflet ne suivait plus tes gestes ? =====
const KEY=['main','non','reflet','gestes','retard','demi','cligne','dents','immobile','sourit','miroirs','partout','vitres','telephone','flaques','lumiere','toujours','gauche','droite','arriere','bouge'];
// mirror with mirrored content; inner is drawn in world coords then flipped about cx
function mirror(cx,cy,w,h,inner,id,o={}){let s=`<defs><clipPath id="m${id}"><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${o.round?w/2:24}"/></clipPath></defs>`;
  s+=`<rect x="${cx-w/2-26}" y="${cy-h/2-26}" width="${w+52}" height="${h+52}" rx="${o.round?w/2+26:40}" fill="${o.frame||'#c8a050'}" filter="url(#ds)"/>`;
  s+=`<g clip-path="url(#m${id})"><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="${o.bg||'#bcd8e8'}"/><g transform="translate(${2*cx},0) scale(-1,1)">${inner}</g><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="#9ad0ff" opacity="${o.tint??0.15}"/><path d="M${cx-w/2},${cy-h/2+80} L${cx-w/2+120},${cy-h/2} L${cx-w/2+200},${cy-h/2} L${cx-w/2},${cy-h/2+200}Z" fill="#fff" opacity=".25"/></g>`;
  return s}
function bathroom(t){let s=`<rect width="1080" height="1920" fill="#dff0f4"/>`;for(let r=0;r<24;r++)for(let k=0;k<9;k++)s+=`<rect x="${k*124}" y="${r*84}" width="120" height="80" fill="#fff" opacity=".5"/>`;return s+`<rect y="1500" width="1080" height="420" fill="#9ab8c8"/><rect x="140" y="1380" width="800" height="140" rx="30" fill="#fff" stroke="#c0d0d8" stroke-width="8"/>`}
function brush(x,y,r){return `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-10" y="-120" width="20" height="160" rx="8" fill="#2f7bff"/><rect x="-14" y="-150" width="28" height="44" rx="6" fill="#fff"/></g>`}
function eyesGlow(x,y,t){const g=0.7+0.3*Math.sin(t*5);return `<circle cx="${x-34}" cy="${y}" r="16" fill="#fff" opacity="${g}"/><circle cx="${x+34}" cy="${y}" r="16" fill="#fff" opacity="${g}"/><circle cx="${x-34}" cy="${y}" r="40" fill="#9ad0ff" opacity="${g*0.2}"/><circle cx="${x+34}" cy="${y}" r="40" fill="#9ad0ff" opacity="${g*0.2}"/>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  if(i===0){const a=rel(0,'main'),q=rel(0,'ton');const up=ease((lt-a+0.3)/0.4);
    c.s+=room(false,t)+mirror(760,980,440,1100,H(760,1620,440,{t,mood:'neutral',blink}),'a')+H(270,1820,560,{t,mood:lt>q?'scared':'neutral',blink,armR:-150*up});
    if(lt>q){c.zoom=1+0.35*ease((lt-q)/0.6);c.zx=760;c.zy=900;}c.capY=1680;}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#120a24"/>`+mirror(540,880,600,1000,H(540,1500,560,{t,mood:'neutral',blink:false,look:[0.4,0]}),'b',{tint:0.3});c.s+=`<path d="M400,420 L520,700 L470,820 L600,1100 L560,1300" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>`;c.ui+=badge('TON REFLET',540,260,back((lt-rel(1,'reflet'))/0.3),'#9ad0ff',84);c.capY=1600;}
  else if(i===2){const q=rel(2,'une');const w1=Math.sin(t*4)*60-90,w2=Math.sin((t-0.5)*4)*60-90;
    c.s+=room(false,t)+mirror(760,980,440,1100,H(760,1620,440,{t:t-0.5,mood:'neutral',blink,armR:w2}),'c')+H(270,1820,560,{t,mood:'neutral',blink,armR:w1});
    if(lt>q)c.ui+=badge('0,5 s',540,320,back((lt-q)/0.3),'#ffd23a',110);c.capY=1680;}
  else if(i===3){const bl=lt>rel(3,'cligne')&&((lt-rel(3,'cligne'))%1.2)<0.18;
    c.s+=`<rect width="1080" height="1920" fill="#120a24"/>`+`<g transform="translate(0,-200)">`+H(270,2700,1100,{t,mood:'scared',blink:false})+`</g>`+`<rect x="540" y="0" width="540" height="1920" fill="#1a1030"/>`+mirror(810,780,500,1000,H(810,2500,1100,{t,mood:'neutral',blink:bl}),'d',{frame:'#8a7a5a'});c.ui+=badge('IL CLIGNE',810,1400,back((lt-rel(3,'cligne'))/0.3),'#9ad0ff',72)+badge('PAS TOI',270,1400,back((lt-rel(3,'toi'))/0.3),'#ff3355',72);c.capY=1650;}
  else if(i===4){const a=rel(4,'lui'),b=rel(4,'et');const sm=lt>b;c.s+=bathroom(t);
    c.s+=mirror(540,720,620,760,H(540,1420,460,{t:lt>a?0:t,mood:sm?'happy':'neutral',blink:false,look:[0,0.2]})+(lt<a?brush(540+0.08*460,1420-1.5*460,20+Math.sin(t*20)*10):''),'e',{tint:sm?0.1:0.15});
    c.s+=`<g transform="translate(540,0)">`+`</g>`+H(540,2350,700,{t,mood:lt>a?'scared':'neutral',blink:false})+brush(540+0.14*700,2350-1.5*700,-20+Math.sin(t*20)*12);
    if(sm){c.s+=`<rect width="1080" height="1920" fill="#000" opacity="${0.35*ease((lt-b)/0.5)}"/>`;c.shake=0.1;c.ui+=stamp('IL SOURIT',540,1260,back((lt-rel(4,'sourit'))/0.25),'#ff3355',-6,96);}
    else if(lt>a) c.ui+=badge('IMMOBILE',540,1260,back((lt-rel(4,'immobile'))/0.3),'#9ad0ff',90);c.capY=1700;}
  else if(i===5){const a=rel(5,'les',1),b=rel(5,'ton'),d=rel(5,'les',2);
    if(lt<a){c.s+=room(false,t)+`<g transform="translate(540,900)" filter="url(#ds)"><rect x="-260" y="-360" width="520" height="720" rx="30" fill="#c8a050"/><rect x="-230" y="-330" width="460" height="660" rx="20" fill="#3a3a4a"/></g>`+H(540,1820,600,{t,mood:'neutral',blink,walk:t*8});c.ui+=stamp('✗',540,900,1,'#ff3355',0,260);c.capY=1650;}
    else if(lt<b){c.cut=a;c.s+=street(t)+mirror(760,1180,520,1000,H(760,1840,520,{t:0,mood:'neutral',blink:false}),'f',{frame:'#3a3a4a',bg:'#5a6a7a',tint:0.35})+H(260,1820,560,{t,mood:'scared',blink:false,walk:t*12});c.ui+=badge('VITRES',540,420,back((lt-rel(5,'vitres'))/0.3),'#9ad0ff',84);c.capY=1100;}
    else if(lt<d){c.cut=b;c.s+=room(true,t)+`<g transform="translate(540,960)" filter="url(#ds)"><rect x="-300" y="-560" width="600" height="1120" rx="80" fill="#16161e"/></g>`+mirror(540,960,540,1040,H(540,1900,700,{t:0,mood:'happy',blink:false}),'g',{bg:'#05050a',tint:0.06,frame:'#16161e'});c.ui+=badge('TÉLÉPHONE',540,300,back((lt-rel(5,'telephone'))/0.3),'#9ad0ff',80);c.capY=1650;}
    else{c.cut=d;c.s+=street(t)+`<defs><clipPath id="pd"><ellipse cx="330" cy="1740" rx="280" ry="130"/></clipPath></defs><ellipse cx="330" cy="1740" rx="290" ry="140" fill="#3a4a6a"/><g clip-path="url(#pd)"><g transform="translate(0,3440) scale(1,-1)">${H(330,2192,300,{t:0,mood:'happy',blink:false})}</g><rect width="1080" height="1920" fill="#5a8ad0" opacity=".35"/></g>`+H(800,1700,480,{t,mood:'scared',blink:false,look:[-1,1]});c.ui+=badge('FLAQUES',540,420,back((lt-rel(5,'flaques'))/0.3),'#9ad0ff',84);c.capY=1050;}}
  else if(i===6){const q=rel(6,'dans');const off=lt>rel(6,'eteins');c.s+=room(!off||true,t)+`<g transform="translate(760,700)" filter="url(#ds)"><rect x="-230" y="-330" width="460" height="660" rx="12" fill="#0a0a20" stroke="#fff" stroke-width="16"/></g>`;
    if(lt>q)c.s+=`<g opacity="${clamp((lt-q)/0.8)}">`+`<path d="M${760-90},${1000} Q760,${520} ${760+90},${1000}Z" fill="#202040"/><circle cx="760" cy="560" r="90" fill="#202040"/>`+eyesGlow(760,560,t)+`</g>`;
    c.s+=H(250,1820,520,{t,mood:lt>q?'scared':'neutral',blink:false});if(off)c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".55"/>`;if(lt>q)c.s+=eyesGlow(760,560,t);c.capY=1500;}
  else if(i===7){const q=rel(7,'il');c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;
    if(lt<q){c.s+=H(300,1700,420,{t,mood:'neutral',blink,armR:-120})+mirror(780,1100,360,900,H(780,1700,420,{t,mood:'neutral',blink,armR:-120}),'h');c.ui+=`<text x="540" y="420" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">GAUCHE ↔ DROITE</text>`+stamp('FAUX',540,560,back((lt-rel(7,'droite'))/0.25),'#ff3355',-8,100);c.capY=1820;}
    else{c.cut=q;c.s+=`<g transform="translate(540,1000)"><rect x="-20" y="-500" width="40" height="1000" fill="#9ad0ff"/></g>`+H(300,1700,420,{t,mood:'wow',blink})+`<g opacity=".7">`+H(780,1700,420,{t,mood:'wow',blink})+`</g>`;c.ui+=`<path d="M380,520 L700,520 M700,520 l-40,-30 M700,520 l-40,30 M380,520 l40,-30 M380,520 l40,30" stroke="#ffd23a" stroke-width="14" fill="none" stroke-linecap="round"/>`+badge('AVANT ↔ ARRIÈRE',540,380,back((lt-q)/0.3),'#ffd23a',70);c.capY=1820;}}
  else if(i===8){const q=rel(8,'il');const late=lt>q?0.4:0;c.s+=bathroom(t)+mirror(540,820,700,1000,H(540,1900,820,{t:t-late,mood:'neutral',blink:false,look:[0,0.2]}),'i',{tint:0.12});
    if(lt>rel(8,'bouge')+0.6){c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".25"/>`;}
    c.capY=1600;if(lt>D-1.2){c.s+=`<rect width="1080" height="1920" fill="#000" opacity="${clamp((lt-D+1.2)/0.5)}"/>`+eyesGlow(540,1900-1.64*820+0.025*820,t);}}
  finish(t,i,lt,c);
}
render(0);
