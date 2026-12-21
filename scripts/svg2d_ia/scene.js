// ===== Et si une IA devenait plus intelligente que tous les humains ? =====
const KEY=['quatre','secondes','internet','ia','intelligente','reunis','champions','temps','traitement','cinquante','film','album','maths','posees','pense','quoi','seconde','mille','questions','meilleures'];
const CLK=['00:04','00:04','MIN 1','HEURE 1','JOUR 1','JOUR 2','JOUR 3','JOUR 3','JOUR 3','JOUR 3'];
function orb(x,y,r,t,o={}){const glow=o.col||'#3cf0ff';let s=`<g transform="translate(${x},${y})">`;
  for(let k=4;k>0;k--) s+=`<circle r="${r*(1+k*0.18+0.04*Math.sin(t*3+k))}" fill="${glow}" opacity="${0.05*k}"/>`;
  s+=`<circle r="${r}" fill="#0a0d3a" stroke="${glow}" stroke-width="${r*0.06}"/>`;
  s+=`<g transform="rotate(${t*40})"><circle r="${r*0.78}" fill="none" stroke="${glow}" stroke-width="${r*0.05}" stroke-dasharray="${r*0.3} ${r*0.15}" opacity=".8"/></g>`;
  s+=`<g transform="rotate(${-t*70})"><circle r="${r*0.58}" fill="none" stroke="#b05cff" stroke-width="${r*0.04}" stroke-dasharray="${r*0.12} ${r*0.1}"/></g>`;
  const p=o.pupil??1;s+=`<circle r="${r*0.3*p}" fill="${glow}"/><circle r="${r*0.14*p}" fill="#fff"/>`;
  return s+`</g>`}
function webIcon(x,y,s_,k){const col=PAL[k%PAL.length];return `<g transform="translate(${x},${y}) scale(${s_})"><rect x="-60" y="-45" width="120" height="90" rx="10" fill="#fff"/><rect x="-60" y="-45" width="120" height="20" rx="8" fill="${col}"/><rect x="-45" y="-10" width="90" height="8" fill="#ccd"/><rect x="-45" y="6" width="60" height="8" fill="#ccd"/><rect x="-45" y="22" width="75" height="8" fill="#ccd"/></g>`}
function board(x,y,s_,won){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-84" y="-84" width="168" height="168" fill="#5a3a2a"/>`;for(let r=0;r<4;r++)for(let c=0;c<4;c++) s+=`<rect x="${-80+c*40}" y="${-80+r*40}" width="40" height="40" fill="${(r+c)%2?'#8a5a3a':'#f0d9b5'}"/>`;
  s+=`<g transform="translate(${won?20:0},${won?10:0}) rotate(${won?70:0})"><path d="M-18,30 h36 l-6,-30 l10,-20 h-12 v-12 h-6 v-8 h-4 v8 h-6 v12 h-12 l10,20Z" fill="#16083a" stroke="#fff" stroke-width="3"/></g>`;
  if(won) s+=`<circle cx="60" cy="-60" r="30" fill="#3cff6b"/><path d="M45,-60 l10,12 l20,-24" stroke="#fff" stroke-width="8" fill="none"/>`;return s+`</g>`}
function pill(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><rect x="-120" y="-50" width="240" height="100" rx="50" fill="#fff" stroke="#16083a" stroke-width="7"/><path d="M0,-50 h70 a50,50 0 0,1 0,100 h-70Z" fill="#ff3fa4" stroke="#16083a" stroke-width="7"/></g>`}
function cardIc(x,y,p,kind,t){if(p<=0.02)return '';let ic='';
  if(kind==='film') ic=`<rect x="-80" y="-30" width="160" height="100" rx="8" fill="#16083a"/><path d="M-80,-30 l20,-50 h160 l-20,50Z" fill="#fff" stroke="#16083a" stroke-width="6"/><path d="M-50,-80 l-10,50 M0,-80 l-10,50 M50,-80 l-10,50" stroke="#16083a" stroke-width="12"/>`;
  if(kind==='album') ic=`<g transform="rotate(${t*120})"><circle r="85" fill="#16083a"/><circle r="70" fill="none" stroke="#333" stroke-width="4"/><circle r="28" fill="#ff3fa4"/><circle r="6" fill="#fff"/></g>`;
  if(kind==='maths') ic=`<rect x="-75" y="-90" width="150" height="190" rx="8" fill="#fff" stroke="#16083a" stroke-width="6"/><text y="-30" font-family="IB" font-size="30" fill="#16083a" text-anchor="middle">x²+3x=0</text><text y="60" font-family="IB" font-size="54" fill="#ff3355" text-anchor="middle">20/20</text>`;
  return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="-140" y="-150" width="280" height="300" rx="30" fill="#ffd23a" stroke="#16083a" stroke-width="7"/>${ic}</g>`}
function msg(x,y,txt,p,col='#3cf0ff'){if(p<=0.02)return '';const lines=txt.split('|');const w=Math.max(...lines.map(l=>l.length))*30+80,h=lines.length*58+40;
  return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="${col}"/>${lines.map((l,k)=>`<text y="${(k-(lines.length-1)/2)*58+17}" font-family="IB" font-size="46" fill="#0a0d3a" text-anchor="middle">${l}</text>`).join('')}</g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1550,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const SCI=(x,y,K,o={})=>person(x,y,K,t,'#f4f4ff',{glasses:1,...o});
  const dark=`<rect width="1080" height="1920" fill="#060818"/>`+[...Array(30)].map((_,k)=>`<rect x="${rnd(k)*1080}" y="${(rnd(k+7)*1920+t*200*(0.5+rnd(k)))%1920}" width="4" height="${40+rnd(k+2)*80}" fill="#3cf0ff" opacity=".25"/>`).join('');
  if(i===0){c.s+=dark;const p=Math.min(1,lt/1.9);for(let k=0;k<22;k++){const ph=((lt*1.4+rnd(k))%1);const a=rnd(k+3)*6.283;const r=(1-ph)*800;c.s+=webIcon(540+Math.cos(a)*r,880+Math.sin(a)*r*1.3,0.9*(1-ph*0.6),k);}
    c.s+=orb(540,880,170+40*p,t);c.ui+=`<g transform="translate(540,1300)"><rect x="-360" y="-40" width="720" height="80" rx="40" fill="#16163a" stroke="#3cf0ff" stroke-width="5"/><rect x="-350" y="-30" width="${700*p}" height="60" rx="30" fill="#3cf0ff"/><text y="-70" font-family="IB" font-size="56" fill="#fff" text-anchor="middle">INTERNET : ${Math.round(p*100)}%</text></g>`;
    c.ui+=`<text x="540" y="470" font-family="IB" font-size="150" fill="#3cf0ff" text-anchor="middle">${(p*4).toFixed(1)} s</text>`;c.shake=0.05;c.capY=1580;}
  else if(i===1){c.s+=dark;const k=ease(lt/D);
    c.s+=crowdSmall(t);const top=1380-200-760*k;
    c.ui+=`<rect x="200" y="1180" width="200" height="200" rx="16" fill="#ffb020"/><text x="300" y="1300" font-family="IB" font-size="34" fill="#16083a" text-anchor="middle">HUMAINS</text>
      <rect x="680" y="${top}" width="200" height="${200+760*k}" rx="16" fill="#3cf0ff" opacity=".9"/><text x="780" y="1300" font-family="IB" font-size="60" fill="#0a0d3a" text-anchor="middle">IA</text>`+orb(780,top-120,110,t);c.capY=420;}
  else if(i===2){const q=rel(2,'elle');c.s+=`<rect width="1080" height="1920" fill="#1a1040"/>`;
    for(let k=0;k<12;k++){const won=lt>rel(2,'en')-0.3+k*0.05;c.s+=board(200+(k%3)*340,420+Math.floor(k/3)*300,0.95,won);}
    c.s+=orb(540,1640,110,t);c.ui+=badge('12 / 12 ÉCHEC ET MAT',540,1380,back((lt-rel(2,'temps'))/0.3),'#3cff6b',58);c.capY=1250;c.shake=lt>rel(2,'en')?0.1:0;}
  else if(i===3){const q=rel(3,'elle');c.s+=`<rect width="1080" height="1920" fill="#e8f4ff"/><rect y="1400" width="1080" height="520" fill="#b8c8d8"/>`;
    c.s+=SCI(260,1800,480,{mood:lt>rel(3,'traitement')?'wow':'neutral',armR:-120,blink})+SCI(820,1800,480,{mood:lt>rel(3,'traitement')?'happy':'neutral',hair:'long',armL:120,blink});
    if(lt>q) c.ui+=pill(540,820,1.3*back((lt-q-0.3)/0.3),Math.sin(t*2)*10);
    c.ui+=`<g transform="translate(540,520)" filter="url(#ds)"><text x="-140" font-family="IB" font-size="100" fill="#16083a" text-anchor="middle">50 ANS</text>${lt>rel(3,'cinquante')?`<line x1="-300" y1="-30" x2="20" y2="-30" stroke="#ff3355" stroke-width="16"/><text x="200" font-family="IB" font-size="110" fill="#3cff6b" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="10">1 H</text>`:''}</g>`;c.capY=1500;}
  else if(i===4){c.s+=room(false,t)+H(540,1880,520,{t,mood:lt>rel(4,'maths')?'wow':'happy',blink});
    c.ui+=cardIc(220,700,back((lt-rel(4,'film'))/0.3),'film',t)+cardIc(540,620,back((lt-rel(4,'album'))/0.3),'album',t)+cardIc(860,700,back((lt-rel(4,'maths'))/0.3),'maths',t);
    c.s+=orb(900,300,70,t);c.capY=1150;}
  else if(i===5){const q=rel(5,'elle');c.s+=room(true,t)+H(540,1880,560,{t,mood:'scared',blink});
    const M=[['TES CLÉS ?|SOUS LE CANAPÉ.',q+0.2],['TON CRUSH ?|ELLE T’AIME BIEN.',q+1.0],['LE SENS DE LA VIE ?|42. NON, JE RIGOLE.',q+1.8]];
    M.forEach(([m,tt],k)=>c.ui+=msg(540,420+k*200,m,back((lt-tt)/0.3)));c.ui+=orb(920,1240,60,t);c.capY=1150;}
  else if(i===6){const q=rel(6,'les');c.s+=`<rect width="1080" height="1920" fill="#1a1040"/>`;
    c.s+=`<g filter="url(#ds)"><rect x="90" y="300" width="900" height="600" rx="20" fill="#0a0d3a" stroke="#3cf0ff" stroke-width="8"/></g>`;
    for(let k=0;k<40;k++) c.s+=`<text x="${130+rnd(k+Math.floor(t*8))*820}" y="${360+rnd(k*2+Math.floor(t*8))*520}" font-family="IB" font-size="${30+rnd(k)*30}" fill="${PAL[k%PAL.length]}" opacity=".85">${'∑∫Ψλ∞≠∂Ω√π'.charAt(k%10)}</text>`;
    c.s+=SCI(260,1880,480,{mood:'scared',blink})+SCI(540,1900,480,{mood:'wow',hair:'long',blink:false})+SCI(820,1880,480,{mood:'scared',blink});
    if(lt>q) c.ui+=`<text x="540" y="1100" font-family="IB" font-size="170" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14">???</text>`;c.shake=Math.sin(t*30)>0.8?0.3:0;c.capY=1500;}
  else if(i===7){const q=rel(7,'et');c.s+=dark+orb(540,560,200,t)+SCI(280,2000,560,{mood:'neutral',blink});
    c.ui+=speech(620,1000,'ET TOI…|TU VEUX QUOI ?',back((lt-q)/0.3),-60,'#fff',70);c.capY=1650;c.zoom=1+0.05*ease(lt/D);}
  else if(i===8){const q=rel(8,'pour');c.s+=dark+orb(540,800,230,t*0.3,{pupil:0.7+0.3*Math.sin(t*2)});
    if(lt<q){c.ui+=`<text x="540" y="1350" font-family="IB" font-size="200" fill="#fff" text-anchor="middle">1 s</text>`;}
    else{c.cut=q;const y=2026+Math.floor(1000*ease((lt-q)/1.2));c.ui+=`<text x="540" y="1300" font-family="IB" font-size="180" fill="#ffd23a" text-anchor="middle">${y}</text><text x="540" y="1420" font-family="IB" font-size="70" fill="#fff" text-anchor="middle">= 1000 ANS</text>`;}
    c.capY=1620;}
  else if(i===9){const q=rel(9,'que');c.s+=dark+orb(540,560,160,t,{col:'#ffd23a'});
    const txt='QUE VOUS ME POSIEZ|DE MEILLEURES|QUESTIONS.';const n=Math.floor(Math.max(0,lt-q+0.1)*22);let left=n;
    c.ui+=txt.split('|').map((l,k)=>{const sh=l.slice(0,Math.max(0,left));left-=l.length;return `<text x="540" y="${960+k*110}" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">${sh}</text>`}).join('');
    c.capY=1650;}
  c.ui=clockHud(CLK[i],lt,i===0||CLK[i]!==CLK[i-1])+c.ui;
  finish(t,i,lt,c);
}
function crowdSmall(t){let s='';for(let k=0;k<9;k++) s+=person(80+k*115,1900,260,t,PAL[k%PAL.length],{mood:'wow',blink:false,hair:k%2?'long':null});return s}
render(0);
