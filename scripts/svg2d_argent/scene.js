// ===== Et si l'argent disparaissait demain matin ? =====
const KEY=['plus','disparu','monde','compte','payer','plein','echange','baskets','pates','eau','mille','riche','plombier','pain','star','salaire','mains'];
const CLK=['07:00','07:00','08:00','08:00','12:00','12:00','18:00','21:00','21:00'];
function terminal(x,y,s_,st,p=1){const col=st==='no'?'#ff3355':st==='ok'?'#3cff6b':'#9aa3c4';const txt=st==='no'?'REFUSÉ':st==='ok'?'OK':'...';
  return `<g transform="translate(${x},${y}) scale(${s_*p})" filter="url(#ds)"><rect x="-120" y="-200" width="240" height="400" rx="34" fill="#2a2a3a"/><rect x="-95" y="-170" width="190" height="120" rx="12" fill="${col}"/><text y="-95" font-family="IB" font-size="${txt.length>3?40:56}" fill="#16083a" text-anchor="middle">${txt}</text>`+
  [0,1,2].map(r=>[0,1,2].map(cc=>`<rect x="${-80+cc*58}" y="${-20+r*58}" width="44" height="44" rx="10" fill="#4a4a60"/>`).join('')).join('')+`</g>`}
function card(x,y,s_,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><rect x="-150" y="-95" width="300" height="190" rx="20" fill="#2f7bff"/><rect x="-150" y="-50" width="300" height="34" fill="#16083a"/><rect x="-110" y="10" width="60" height="44" rx="8" fill="#ffd23a"/><text x="60" y="70" font-family="IB" font-size="28" fill="#fff" text-anchor="middle">•••• 4242</text></g>`}
function bill(x,y,s_,r,o=1){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" opacity="${o}"><rect x="-110" y="-55" width="220" height="110" rx="10" fill="#7fd08a" stroke="#2a7a3a" stroke-width="6"/><circle r="32" fill="#bff0c4" stroke="#2a7a3a" stroke-width="5"/><text y="14" font-family="IB" font-size="40" fill="#2a7a3a" text-anchor="middle">€</text></g>`}
function coin(x,y,s_,o=1){return `<g transform="translate(${x},${y}) scale(${s_})" opacity="${o}"><circle r="48" fill="#ffd23a" stroke="#b8860b" stroke-width="7"/><text y="17" font-family="IB" font-size="50" fill="#b8860b" text-anchor="middle">€</text></g>`}
function earth(x,y,r,t){return `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="${r}" fill="#2f7bff"/><clipPath id="ec"><circle r="${r}"/></clipPath><g clip-path="url(#ec)">${[0,1,2,3].map(k=>{const xx=((k*0.5*r+t*60)%(2.4*r))-1.2*r;return `<path d="M${xx},${-r*0.5} q${r*0.3},${-r*0.2} ${r*0.5},0 q${r*0.1},${r*0.4} ${-r*0.1},${r*0.7} q${-r*0.4},${r*0.1} ${-r*0.4},${-r*0.7}Z" fill="#3cd070"/>`}).join('')}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/></g>`}
function market(t){let s=`<rect width="1080" height="1920" fill="#fff4e0"/><rect y="1420" width="1080" height="500" fill="#d8d0c0"/>`;
  for(let r=0;r<4;r++){s+=`<rect x="0" y="${330+r*260}" width="1080" height="18" fill="#9a8a70"/>`;for(let k=0;k<12;k++){const col=PAL[(k*3+r)%PAL.length];s+=`<rect x="${20+k*88}" y="${330+r*260-120-(k%3)*12}" width="70" height="${120+(k%3)*12}" rx="8" fill="${col}"/><rect x="${30+k*88}" y="${330+r*260-90}" width="50" height="22" rx="4" fill="#fff" opacity=".8"/>`;}}
  return s+`<rect x="0" y="0" width="1080" height="110" fill="#e8402a"/><text x="540" y="80" font-family="IB" font-size="64" fill="#fff" text-anchor="middle">SUPERMARCHÉ</text>`}
function cart(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-120,-100 h40 l30,140 h170 l30,-110 h-220" fill="#c8d0e0" stroke="#16083a" stroke-width="8" fill-opacity=".6"/><circle cx="-30" cy="70" r="18" fill="#16083a"/><circle cx="110" cy="70" r="18" fill="#16083a"/><rect x="-40" y="-110" width="60" height="70" fill="#ff3fa4"/><rect x="30" y="-90" width="70" height="50" fill="#ffd23a"/></g>`}
function pasta(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-55,-90 h110 l-10,180 h-90Z" fill="#ffd23a" stroke="#16083a" stroke-width="6"/><rect x="-35" y="-40" width="70" height="80" rx="10" fill="#fff"/><text y="12" font-family="IB" font-size="26" fill="#e8402a" text-anchor="middle">PÂTES</text></g>`}
function sneaker(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-120,30 q0,-70 40,-80 l40,30 q60,10 110,30 q50,10 50,50 v20 h-240Z" fill="#fff" stroke="#16083a" stroke-width="7"/><path d="M-60,-20 l60,20 M-40,-35 l55,20" stroke="#ff3fa4" stroke-width="8"/><rect x="-122" y="60" width="244" height="22" rx="10" fill="#ff3fa4"/></g>`}
function bottle(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><path d="M-22,-150 h44 v30 q38,30 38,70 v170 q0,20 -20,20 h-80 q-20,0 -20,-20 v-170 q0,-40 38,-70Z" fill="#8fd0ff" stroke="#16083a" stroke-width="7" fill-opacity=".85"/><rect x="-26" y="-172" width="52" height="26" rx="6" fill="#2f7bff"/><rect x="-60" y="10" width="120" height="60" fill="#fff"/><text y="50" font-family="IB" font-size="28" fill="#2f7bff" text-anchor="middle">EAU</text></g>`}
function scale_(x,y,ang,L,R){const a=ang*Math.PI/180,dx=Math.cos(a)*300,dy=Math.sin(a)*300;
  return `<g transform="translate(${x},${y})" filter="url(#ds)"><path d="M-80,420 h160 l-40,-40 h-80Z" fill="#8a5a3a"/><rect x="-14" y="0" width="28" height="400" fill="#8a5a3a"/><line x1="${-dx}" y1="${-dy}" x2="${dx}" y2="${dy}" stroke="#5a3a2a" stroke-width="20" stroke-linecap="round"/><circle r="26" fill="#ffd23a"/>
  <g transform="translate(${-dx},${-dy})"><path d="M-130,160 h260 q-20,50 -130,50 q-110,0 -130,-50Z" fill="#c8a070" stroke="#5a3a2a" stroke-width="6"/><line x1="0" y1="0" x2="-120" y2="160" stroke="#5a3a2a" stroke-width="4"/><line x1="0" y1="0" x2="120" y2="160" stroke="#5a3a2a" stroke-width="4"/>${L}</g>
  <g transform="translate(${dx},${dy})"><path d="M-130,160 h260 q-20,50 -130,50 q-110,0 -130,-50Z" fill="#c8a070" stroke="#5a3a2a" stroke-width="6"/><line x1="0" y1="0" x2="-120" y2="160" stroke="#5a3a2a" stroke-width="4"/><line x1="0" y1="0" x2="120" y2="160" stroke="#5a3a2a" stroke-width="4"/>${R}</g></g>`}
function crown(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-90,40 l-20,-100 l60,50 l50,-80 l50,80 l60,-50 l-20,100Z" fill="#ffd23a" stroke="#b8860b" stroke-width="7"/><circle cx="0" cy="10" r="14" fill="#ff3fa4"/></g>`}
function wrench(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})"><rect x="-14" y="-10" width="28" height="200" rx="12" fill="#9aa3c4" stroke="#16083a" stroke-width="5"/><path d="M-45,-30 a50,50 0 1,1 90,0 l-20,10 v-40 h-50 v40Z" fill="#9aa3c4" stroke="#16083a" stroke-width="5"/></g>`}
function bread(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><ellipse rx="150" ry="60" fill="#d8903a" stroke="#7a4a1a" stroke-width="7"/><path d="M-80,-30 q20,30 40,0 M-20,-38 q20,30 40,0 M40,-32 q20,30 40,0" stroke="#ffe2b0" stroke-width="10" fill="none" stroke-linecap="round"/></g>`}
function hammer(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})"><rect x="-12" y="-20" width="24" height="200" rx="10" fill="#a8744a" stroke="#16083a" stroke-width="5"/><rect x="-70" y="-60" width="140" height="56" rx="10" fill="#7a7f9a" stroke="#16083a" stroke-width="5"/></g>`}
function needle(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})"><circle r="60" fill="#ff7ad9" stroke="#16083a" stroke-width="6"/><path d="M-50,-20 q50,30 100,0 M-50,20 q50,-30 100,0" stroke="#fff" stroke-width="5" fill="none"/><line x1="30" y1="-90" x2="70" y2="40" stroke="#c8d0e0" stroke-width="8"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const POTE=(x,y,K,o={})=>person(x,y,K,t,'#1fd17a',{spiky:1,...o});
  const PLOMB=(x,y,K,o={})=>person(x,y,K,t,'#e8402a',{...o});
  const MAMIE=(x,y,K,o={})=>person(x,y,K,t,'#ff7ad9',{glasses:1,bun:1,hairCol:'#e8e8f0',...o});
  const crowd=(n,y,K,seed=0)=>{let s='';for(let k=0;k<n;k++) s+=person(80+((k*170+seed*60)%960),y+(k%2)*40,K,t,PAL[(k+seed)%PAL.length],{mood:k%2?'wow':'neutral',hair:k%3===0?'long':null,blink:false,walk:t*6+k});return s};
  if(i===0){const q=rel(0,'ni'),m=rel(0,"l'argent");
    if(lt<q){c.s+=market(t)+`<rect width="1080" height="1920" fill="#16083a" opacity=".55"/>`;const st=lt>rel(0,'marche')?'no':'wait';c.s+=terminal(620,900,1.6,st)+card(360,1250+Math.sin(t*3)*10,1.2,-20);if(st==='no')c.shake=lt-rel(0,'marche')<0.3?0.6:0;c.capY=1600;}
    else if(lt<m){c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;for(let k=0;k<9;k++){const p=back((lt-q-k*0.08)/0.25);c.s+=terminal(200+(k%3)*340,420+Math.floor(k/3)*460,0.85,'no',p);}c.capY=1700;c.shake=0.2;}
    else{c.cut=m;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;const k=ease((lt-m-0.2)/1.0);c.ui+=`<text x="540" y="1050" font-family="IB" font-size="${560-200*k}" fill="#ffd23a" text-anchor="middle" opacity="${1-k*0.7}">€</text>`+stamp('DISPARU',540,880,back((lt-rel(0,'disparu'))/0.25),'#ff3355',-8,110);c.shake=lt-m<0.4?0.6:0;c.capY=1450;}}
  else if(i===1){const q=rel(1,'partout');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;
      for(let k=0;k<10;k++){const o=1-ease((lt-rel(1,'billets')+0.2-k*0.05)/0.8);c.s+=bill(150+rnd(k)*780,300+rnd(k+5)*500-(1-o)*300,1,rnd(k+2)*60-30,Math.max(0,o));}
      for(let k=0;k<10;k++){const o=1-ease((lt-rel(1,'pieces')+0.2-k*0.05)/0.8);c.s+=coin(150+rnd(k+20)*780,700+rnd(k+25)*300-(1-o)*300,1,Math.max(0,o));}
      const ph=lt>rel(1,'rien')-0.1;c.s+=phone(540,1350,1.3);if(ph)c.ui+=`<text x="540" y="1370" font-family="IB" font-size="76" fill="#ff3355" text-anchor="middle">0,00 €</text>`;c.capY=480;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#0a0d3a"/>`;for(let k=0;k<40;k++)c.s+=`<circle cx="${rnd(k)*1080}" cy="${rnd(k+9)*1920}" r="3" fill="#fff" opacity=".7"/>`;c.s+=earth(540,900,330,t);
      for(let k=0;k<6;k++){const a=k/6*6.283+t*0.8;c.ui+=`<g transform="translate(${540+Math.cos(a)*420},${900+Math.sin(a)*420})"><circle r="44" fill="#ff3355"/><text y="18" font-family="IB" font-size="50" fill="#fff" text-anchor="middle">✕</text></g>`;}c.capY=1550;}}
  else if(i===2){const q=rel(2,'mais');c.s+=market(t);c.s+=cart(250,1650,1.2)+cart(820,1700,1.1);c.s+=crowd(7,1800,380,1);
    if(lt>q){c.s+=terminal(540,1050,1.2,'no');c.ui+=stamp('PERSONNE NE PAIE',540,560,back((lt-rel(2,'personne'))/0.25),'#ff3355',-6,72);c.shake=0.15;}
    c.zoom=1+0.06*ease(lt/D);c.capY=1250;}
  else if(i===3){const q=rel(3,'ton');
    if(lt<q){c.s+=market(t)+`<rect width="1080" height="1920" fill="#16083a" opacity=".3"/>`;c.ui+=`<g transform="translate(540,900) rotate(${t*90})"><text font-family="IB" font-size="300" fill="#ffd23a" text-anchor="middle" dominant-baseline="middle">⇄</text></g>`+badge('TROC',540,1250,back(lt/0.3),'#ffd23a',110);c.capY=1600;}
    else{c.cut=q;c.s+=market(t)+POTE(780,1820,520,{mood:'happy',armR:-90,blink})+H(300,1840,520,{t,mood:'wow',armL:60,blink});
      c.ui+=sneaker(760,640,1.2)+(lt>rel(3,'contre')-0.1?`<g transform="translate(300,${640})">${[0,1,2].map(k=>pasta(-110+k*110,0,0.9*back((lt-rel(3,'trois')-k*0.12)/0.25))).join('')}</g><text x="540" y="680" font-family="IB" font-size="130" fill="#16083a" text-anchor="middle">=</text>`:'');c.capY=1250;}}
  else if(i===4){const k=ease((lt-rel(4,'vaut'))/0.8);const ang=-18*k;
    c.s+=`<rect width="1080" height="1920" fill="#16083a"/><g transform="translate(540,900) scale(1.12) translate(-540,-900)">`+scale_(540,900,ang,`<g transform="translate(0,90)">${phone(0,0,0.6)}</g>`,`<g transform="translate(0,40)">${bottle(0,0,0.75)}</g>`)+'</g>';
    c.ui+=`<g transform="translate(${540-Math.cos(ang*Math.PI/180)*336},${560-Math.sin(ang*Math.PI/180)*336})"><text font-family="IB" font-size="76" fill="#fff" text-anchor="middle">1000 €</text>${lt>rel(4,'vaut')?`<line x1="-130" y1="-24" x2="130" y2="-24" stroke="#ff3355" stroke-width="14"/>`:''}</g>`;c.capY=1580;}
  else if(i===5){c.s+=street(t)+crowd(5,1880,330,3)+PLOMB(540,1760,560,{mood:'happy',armR:-120,blink})+crown(540,1760-1.64*560-0.33*560,0.9*back((lt-rel(5,'riche'))/0.3));
    c.s+=`<path d="M${540-0.22*560},${1760-1.64*560-0.12*560} h${0.44*560} v-30 q-${0.22*560},-90 -${0.44*560},0Z" fill="#e8402a"/>`;c.s+=wrench(760,820,1.2,-30+Math.sin(t*6)*10);
    c.ui+=badge('LE PLUS RICHE',540,520,back((lt-rel(5,'plus'))/0.3),'#ffd23a',72);c.capY=1150;}
  else if(i===6){const q=rel(6,'ta');
    if(lt<q){c.s+=street(t,true)+H(540,1820,560,{t,mood:'sad',blink});c.ui+=`<text x="540" y="620" font-family="IB" font-size="90" fill="#fff" text-anchor="middle">ESTOMAC VIDE</text>`;c.capY=1050;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#3a1a60"/>`;for(let k=0;k<3;k++)c.s+=`<path d="M${540+(k-1)*300},0 L${540+(k-1)*120-220},1920 L${540+(k-1)*120+220},1920Z" fill="#fff" opacity=".07"/>`;
      c.s+=crowd(6,1900,330,5)+MAMIE(540,1700,520,{mood:'happy',armR:-140,armL:20,blink})+bread(760,700,1.1+0.05*Math.sin(t*6));for(let k=0;k<8;k++)c.ui+=`<text x="${120+k*120}" y="${430+Math.sin(t*5+k)*40}" font-family="IB" font-size="70" fill="#ffd23a">★</text>`;
      c.ui+=badge('NOUVELLE STAR',540,560,back((lt-rel(6,'star'))/0.3),'#ff3fa4',76);c.capY=1150;}}
  else if(i===7){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;const it=[['LOYER',rel(7,'loyer'),'#3cff6b'],['DETTES',rel(7,'dettes'),'#3cff6b'],['SALAIRE',rel(7,'salaire'),'#ff3355']];
    it.forEach(([w,tt,col],k)=>{const p=back((lt-tt+0.1)/0.3);if(p>0.02)c.ui+=`<g transform="translate(540,${620+k*240}) scale(${p})" filter="url(#ds)"><rect x="-360" y="-90" width="720" height="180" rx="30" fill="#fff"/><text x="-60" y="30" font-family="IB" font-size="84" fill="#16083a" text-anchor="middle">${w}</text><circle cx="250" cy="0" r="62" fill="${col}"/><text x="250" y="28" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">✕</text></g>`;});
    c.s+=H(540,1960,380,{t,mood:lt>rel(7,'mais')?'scared':'happy',blink});c.capY=380;}
  else if(i===8){const q=rel(8,'ce');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;c.ui+=`<text x="540" y="1050" font-family="IB" font-size="520" fill="#ffd23a" text-anchor="middle" opacity="${0.6+0.4*Math.sin(t*6)}">?</text>`;c.capY=1450;}
    else{c.cut=q;c.s+=room(false,t)+H(540,1820,620,{t,mood:'wow',armR:-100,armL:100,blink});const tools=[bread(0,0,0.6),hammer(0,0,0.8,20),wrench(0,0,0.7,-20),needle(0,0,0.9)];
      tools.forEach((tl,k)=>{const a=-2.4+k*0.55,p=back((lt-q-0.3-k*0.15)/0.3);if(p>0.02)c.ui+=`<g transform="translate(${540+Math.cos(a)*400},${900+Math.sin(a)*400}) scale(${p*1.7})">${tl}</g>`;});
      c.ui+=badge('TES MAINS',540,1260,back((lt-rel(8,'mains'))/0.3),'#3cff6b',90);c.capY=1650;}}
  c.ui=clockHud(CLK[i],lt,i===0||CLK[i]!==CLK[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
