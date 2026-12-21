// ===== Et si tu ne pouvais plus mentir pendant 24 h ? =====
const KEY=['dormi','tiktok','quatre','zero','deux','flemme','rate','crush','quoi','toi','mois','sourit','envie','silence'];
const CLK=['08:00','08:00','08:00','10:00','12:00','16:00','16:00','16:00','J+1'];
function liesHud(t,i,lt){const n=i<2?null:0;const p=i===2?back((lt-rel(2,'zero')+0.1)/0.3):1;if(i<2||i>7||p<=0.02)return '';
  return `<g transform="translate(860,170) scale(${p})" filter="url(#ds)"><rect x="-190" y="-60" width="380" height="120" rx="30" fill="#16083a" stroke="#3cff6b" stroke-width="6"/><text y="-10" font-family="IB" font-size="30" fill="#9aa3c4" text-anchor="middle">MENSONGES</text><text y="44" font-family="IB" font-size="56" fill="#3cff6b" text-anchor="middle">0</text></g>`}
function truthFlash(x,y,lt){const p=back(lt/0.25);if(p<=0.02)return '';return `<g transform="translate(${x},${y}) scale(${p}) rotate(-8)" filter="url(#ds)"><rect x="-170" y="-50" width="340" height="100" rx="20" fill="#3cff6b"/><text y="22" font-family="IB" font-size="58" fill="#16083a" text-anchor="middle">VÉRITÉ ✓</text></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1080,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const MOM=(x,y,K,o={})=>person(x,y,K,t,'#ff7ad9',{hair:'long',hairCol:'#6a3a1e',...o});
  const PROF=(x,y,K,o={})=>person(x,y,K,t,'#7a7f9a',{glasses:1,bun:1,...o});
  const POTE=(x,y,K,o={})=>person(x,y,K,t,'#1fd17a',{spiky:1,...o});
  const CRUSH=(x,y,K,o={})=>person(x,y,K,t,'#b05cff',{hair:'long',hairCol:'#2a1a12',...o});
  if(i===0){c.s+=kitchen(t);c.s+=MOM(780,1820,560,{mood:'happy',armR:-30,blink})+H(300,1840,540,{t,mood:'sad',blink:true,tilt:8});
    c.ui+=speech(700,520,'T’AS BIEN|DORMI ?',back((lt-rel(0,'ta')+0.1)/0.3),40);c.zoom=1.15-0.15*easeOut(lt/0.5);c.shake=lt<0.3?0.7:0;c.capY=1000;}
  else if(i===1){const q=rel(1,'non');c.cut=q;c.s+=kitchen(t);
    c.s+=`<g transform="translate(540,960) scale(1.5) translate(-540,-760)">${H(400,1840,560,{t,mood:'wow',blink})}</g>`;
    c.ui+=speech(560,380,'NON. TIKTOK|JUSQU’À 4 H.',back((lt-q)/0.3),-60,'#fff',56)+truthFlash(780,1600,lt-rel(1,'quatre'));c.shake=0.15;c.capY=1250;}
  else if(i===2){const z=rel(2,'zero');c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;
    for(let k=0;k<14;k++) {const col=k<2&&lt<z?'#ff3355':'#3a2a70';c.s+=`<g transform="translate(${120+(k%7)*140},${660+Math.floor(k/7)*200+Math.sin(t*3+k)*20})"><circle r="50" fill="${col}"/><circle cx="-16" cy="-10" r="7" fill="#16083a"/><circle cx="16" cy="-10" r="7" fill="#16083a"/><rect x="0" y="2" width="${k<2&&lt<z?70:20}" height="12" rx="6" fill="#ffb08a"/></g>`;}
    const n=lt<z?1.65:0;c.ui+=`<g transform="translate(540,1300)"><text font-family="IB" font-size="${lt<z?200:260}" fill="${lt<z?'#ff3355':'#3cff6b'}" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="20">${lt<z?'≈ 2 / JOUR':'0'}</text></g>`;
    if(lt>z) c.shake=lt<z+0.4?0.7:0;c.s+=H(540,1900,360,{t,mood:lt>z?'wow':'happy',blink});c.capY=480;}
  else if(i===3){const q=rel(3,'toi');c.s+=classroom(t);
    if(lt<q){c.s+=PROF(780,1820,560,{mood:'neutral',armR:-60,blink})+H(300,1840,520,{t,mood:'scared',blink});c.ui+=speech(720,600,'TON DEVOIR ?',back((lt-rel(3,'ton')+0.1)/0.3),40);}
    else{c.cut=q;c.s+=`<g transform="translate(540,960) scale(1.45) translate(-540,-780)">${H(420,1840,560,{t,mood:'happy',blink})}${PROF(860,1820,560,{mood:'scared',blink:false})}</g>`;
      c.ui+=speech(470,420,'J’AVAIS LA|FLEMME.',back((lt-q)/0.3),-40,'#fff',60)+truthFlash(760,1650,lt-q-0.4);c.shake=lt-q<0.4?0.4:0;}
    c.capY=1150;}
  else if(i===4){const q=rel(4,'toi');c.s+=cafeteria(t);
    if(lt<q){c.s+=POTE(700,1820,580,{mood:'happy',armR:-150+Math.sin(t*8)*10,blink})+H(280,1840,520,{t,mood:'wow',blink});
      for(let k=0;k<5;k++) c.ui+=`<text x="${600+k*50}" y="${600-Math.abs(Math.sin(t*4+k))*60}" font-family="IB" font-size="60" fill="#ffd23a">✦</text>`;}
    else{c.cut=q;c.s+=`<g transform="translate(540,960) scale(1.4) translate(-540,-800)">${POTE(820,1820,560,{mood:lt-q>0.8?'sad':'wow',blink:false})}${H(360,1840,540,{t,mood:'neutral',blink})}</g>`;
      c.ui+=speech(420,420,'FRANCHEMENT…|C’EST RATÉ.',back((lt-rel(4,'franch'))/0.3),-40,'#fff',56)+truthFlash(760,1650,lt-rel(4,'rate'));}
    c.capY=1150;}
  else if(i===5){const q=rel(5,'tu');c.s+=park(t);const k=ease((lt-rel(5,'assoit')+0.2)/0.8);
    c.s+=CRUSH(lerp(1250,700,k),1760,540,{t,mood:'happy',walk:k<1?t*8:null,blink})+H(360,1780,540,{t,mood:'wow',blink:false});
    if(lt>q-0.1) c.ui+=speech(700,520,'TU PENSES|À QUOI ?',back((lt-q+0.1)/0.3),40,'#ffe6f4');
    c.ui+=`<g transform="translate(360,${640+Math.sin(t*10)*6})"><text font-family="IB" font-size="90" fill="#ff3fa4" text-anchor="middle">${lt>q?'!!':''}</text></g>`;c.capY=1080;}
  else if(i===6){c.s+=park(t)+`<rect width="1080" height="1920" fill="#ff3fa4" opacity=".12"/>`;
    const z=1.3+0.4*ease(lt/2.5);c.s+=`<g transform="translate(540,1000) scale(${z}) translate(-540,-820)">${H(380,1780,540,{t,mood:'scared',blink:false})}${CRUSH(740,1760,540,{t,mood:'wow',blink:false})}</g>`;
    c.ui+=speech(540,360,'À TOI.|DEPUIS 3 MOIS.',back((lt-rel(6,'a'))/0.3),-140,'#fff',64);c.shake=0.06;c.capY=1500;}
  else if(i===7){const p=rel(7,'puis');c.s+=park(t);
    if(lt<p){c.s+=`<rect width="1080" height="1920" fill="#000" opacity=".25"/>`;c.s+=`<g transform="translate(540,960) scale(2.2) translate(-740,-900)">${CRUSH(740,1760,540,{t,mood:'neutral',blink:lt>1.2&&lt<1.35})}</g>`;
      const sec=Math.min(3,Math.floor((lt-rel(7,'trois')+0.3)/0.45)+1);if(lt>rel(7,'trois')-0.2) c.ui+=`<text x="540" y="1650" font-family="IB" font-size="220" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="20">${sec}…</text>`;}
    else{c.cut=p;c.s+=`<g transform="translate(540,960) scale(2.2) translate(-740,-900)">${CRUSH(740,1760,540,{t,mood:'happy',blink:false})}</g>`+hearts(t,12);c.shake=lt-p<0.3?0.4:0;}
    c.capY=420;}
  else if(i===8){c.s+=street(t);const m=rel(8,'mais');c.s+=H(540,1820,600,{t,mood:lt>m?'happy':'neutral',walk:t*7,blink});
    c.ui+=`<g transform="translate(540,560) rotate(-6)" filter="url(#ds)"><rect x="-260" y="-80" width="520" height="160" rx="30" fill="#16083a" stroke="#ffd23a" stroke-width="7"/><text y="28" font-family="IB" font-size="82" fill="#ffd23a" text-anchor="middle">${lt>m?'MENSONGE ✕':'MENSONGE ?'}</text></g>`;c.capY=1000;}
  c.ui=clockHud(CLK[i],lt,i===0||CLK[i]!==CLK[i-1])+liesHud(t,i,lt)+c.ui;
  finish(t,i,lt,c);
}
render(0);
