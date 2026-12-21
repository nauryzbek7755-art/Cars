// ===== Et si on pouvait acheter du temps ? =====
const KEY=['cinquante','euros','riches','trois','acheter','temps','solde','quarante','telephone','mois','jours','patron','heures','litteralement','milliardaires','siecles','loyer','scroller','jetes','perd','volee','prix','travail','ecran','trajets','defiler'];
const SOLDE=['40 ANS','40 ANS','40 ANS','39 ANS','39 ANS','38 ANS','38 ANS','37 ANS','37 ANS','⏳'];
function hourglass(x,y,s_,t,o={}){const f=o.fill??((t*0.15)%1),col=o.col||'#ffd23a',rot=o.rot||0;let s=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s_})" filter="url(#ds)"><rect x="-150" y="-260" width="300" height="40" rx="14" fill="#7a4a2a"/><rect x="-150" y="220" width="300" height="40" rx="14" fill="#7a4a2a"/>`;
  s+=`<path d="M-110,-220 L110,-220 Q110,-60 15,0 Q110,60 110,220 L-110,220 Q-110,60 -15,0 Q-110,-60 -110,-220Z" fill="#dff4ff" opacity=".85" stroke="#fff" stroke-width="8"/>`;
  const top=180*(1-f),bot=180*f;s+=`<path d="M${-90*(1-f)},${-20-top} L${90*(1-f)},${-20-top} L0,-10Z" fill="${col}"/><path d="M-100,210 L100,210 L${100-60*f},${210-bot*0.9} L${-100+60*f},${210-bot*0.9}Z" fill="${col}"/>`;
  if(o.flow!==false) s+=`<line x1="0" y1="-5" x2="0" y2="${210-bot*0.9}" stroke="${col}" stroke-width="8" stroke-dasharray="10 8" stroke-dashoffset="${-t*200}"/>`;return s+`</g>`}
function tag(x,y,txt,p,col='#ff3355',r=-8){if(p<=0.02)return '';const w=txt.length*44+90;return `<g transform="translate(${x},${y}) rotate(${r}) scale(${p})" filter="url(#ds)"><path d="M${-w/2},-60 L${w/2-40},-60 L${w/2},0 L${w/2-40},60 L${-w/2},60Z" fill="${col}"/><circle cx="${w/2-50}" cy="0" r="12" fill="#fff"/><text x="-30" y="26" font-family="IB" font-size="72" fill="#fff" text-anchor="middle">${txt}</text></g>`}
function bigPhone(x,y,s_,inner){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-260" y="-480" width="520" height="960" rx="70" fill="#16161e"/><rect x="-235" y="-450" width="470" height="900" rx="50" fill="#1a2050"/><rect x="-60" y="-440" width="120" height="30" rx="15" fill="#16161e"/>${inner}</g>`}
function office(t){let s=`<rect width="1080" height="1920" fill="#dfe6f0"/><rect y="1380" width="1080" height="540" fill="#9aa3b4"/>`;for(let k=0;k<3;k++)s+=`<rect x="${90+k*320}" y="260" width="260" height="380" rx="10" fill="#bfe6ff" stroke="#fff" stroke-width="14"/>`;return s+`<rect x="80" y="1300" width="920" height="40" rx="10" fill="#7a4a2a"/><rect x="380" y="1080" width="320" height="200" rx="14" fill="#16161e"/><rect x="396" y="1096" width="288" height="168" fill="#2f7bff"/><rect x="520" y="1280" width="40" height="30" fill="#16161e"/>`}
function crown(x,y,s_){return `<path transform="translate(${x},${y}) scale(${s_})" d="M-80,0 L-90,-80 L-45,-40 L0,-100 L45,-40 L90,-80 L80,0Z" fill="#ffd23a" stroke="#c88a00" stroke-width="6"/>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const RICH=(x,y,K,o={})=>person(x,y,K,t,'#2a2a3a',{glasses:1,hairCol:'#e8e8f0',bun:0,...o});
  const BOSS=(x,y,K,o={})=>person(x,y,K,t,'#4a4a5a',{glasses:1,...o});
  const LAND=(x,y,K,o={})=>person(x,y,K,t,'#8a3a2a',{spiky:1,hairCol:'#2a1a12',...o});
  if(i===0){const q=rel(0,'les');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+hourglass(540,880,1.4,t);c.ui+=tag(560,1350,'1 H = 50 €',back((lt-rel(0,'cinquante'))/0.3),'#1fd17a',-6);c.capY=1650;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1a40"/>`;for(let k=0;k<12;k++)c.s+=`<text x="${rnd(k)*1000}" y="${(rnd(k+3)*1920+t*300)%1920}" font-family="IB" font-size="90" fill="#ffd23a" opacity=".5">€</text>`;
      c.s+=RICH(540,1820,640,{mood:'happy',blink})+crown(540,1820-1.64*640-0.26*640,1.3);c.ui+=badge('300 ANS',540,420,back((lt-rel(0,'trois'))/0.3),'#ffd23a',110);c.capY=1150;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`;for(let k=0;k<5;k++){const a=t*0.8+k*1.256;c.s+=`<circle cx="${540+Math.cos(a)*380}" cy="${880+Math.sin(a)*380}" r="56" fill="#ffd23a" stroke="#c88a00" stroke-width="8"/><text x="${540+Math.cos(a)*380}" y="${905+Math.sin(a)*380}" font-family="IB" font-size="64" fill="#c88a00" text-anchor="middle">€</text>`;}
    c.s+=hourglass(540,880,1.2,t,{rot:Math.sin(t*3)*8});c.ui+=badge('À VENDRE',540,1340,back((lt-rel(1,'acheter'))/0.3),'#ff3355',90);c.capY=1650;}
  else if(i===2){const q=rel(2,'quarante');c.s+=room(false,t);
    if(lt<q){c.s+=H(540,1820,620,{t,mood:'neutral',blink})+phone(540+0.25*620,1820-1.1*620,0.8,{on:1});c.capY=1100;}
    else{c.cut=q;const p=n=>back((lt-n)/0.3);c.s+=bigPhone(540,960,1.15,`<text y="-300" font-family="IB" font-size="50" fill="#9ab" text-anchor="middle">TON SOLDE</text>`+[['40 ANS',rel(2,'quarante'),'#1fd17a'],['2 MOIS',rel(2,'deux'),'#5ad0ff'],['3 JOURS',rel(2,'trois'),'#ffd23a']].map(([tx,n,cl],k)=>`<text y="${-150+k*170}" font-family="IB" font-size="120" fill="${cl}" text-anchor="middle" opacity="${clamp((lt-n)/0.2)}">${tx}</text>`).join('')+`<text y="380" font-family="IB" font-size="60" fill="#fff" text-anchor="middle">${String(59-Math.floor(t*7)%60).padStart(2,'0')} s</text>`);c.capY=1720;}}
  else if(i===3){const q=rel(3,'un');c.s+=`<rect width="1080" height="1920" fill="#ffe2b0"/><rect y="1350" width="1080" height="570" fill="#d9a070"/>`;
    if(lt<q){c.s+=phone(540,900,1.6,{on:1});c.ui+=tag(560,1300,'−6 MOIS',back((lt-rel(3,'six'))/0.3),'#ff3355',-8);c.capY=1650;}
    else{c.cut=q;c.s+=kitchen(t)+`<g transform="translate(540,1120) scale(1.4)" filter="url(#ds)"><ellipse rx="300" ry="120" fill="#fff" stroke="#ccd" stroke-width="8"/><ellipse cx="-40" cy="-20" rx="120" ry="50" fill="#a0602a"/><circle cx="80" cy="-10" r="40" fill="#1fd17a"/></g>`;c.ui+=tag(560,1450,'−2 JOURS',back((lt-rel(3,'deux'))/0.3),'#ff3355',-8);c.capY=1700;}}
  else if(i===4){const q=rel(4,'les');c.s+=office(t);
    c.s+=BOSS(260,1820,560,{mood:'neutral',blink,armL:0,armR:0})+H(800,1820,560,{t,mood:lt>q?'wow':'neutral',blink});
    c.s+=hourglass(lt<q?260+0.3*560+ease(lt/1.2)*200:620,1820-1.1*560,0.4,t,{});
    if(lt>q)c.ui+=badge('+1 H DE VIE',540,520,back((lt-rel(4,'litteralement'))/0.3),'#1fd17a',84);c.capY=1150;}
  else if(i===5){const q=rel(5,"d'autres");
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#2a1a40"/>`;for(let k=0;k<9;k++)c.s+=hourglass(180+(k%3)*360,1500-Math.floor(k/3)*360,0.6,t+k,{fill:0.1});c.s+=RICH(540,1900,520,{mood:'happy',blink})+crown(540,1900-1.64*520-0.26*520,1.1);c.ui+=badge('DES SIÈCLES',540,300,back((lt-rel(5,'siecles'))/0.3),'#ffd23a',90);c.capY=1650;}
    else{c.cut=q;c.s+=street(t)+LAND(800,1820,560,{mood:'neutral',blink})+H(280,1820,560,{t,mood:'sad',blink});c.s+=hourglass(280+(520)*ease((lt-q-0.6)/1),1820-1.1*560,0.4,t);c.ui+=badge('LOYER',800,520,back((lt-rel(5,'loyer'))/0.3),'#ff3355',90);c.capY=1150;}}
  else if(i===6){const q=rel(6,'plus');
    if(lt<q){const off=(lt*600)%300;c.s+=bigPhone(540,960,1.15,[...Array(6)].map((_,k)=>`<rect x="-200" y="${-420+k*300-off}" width="400" height="260" rx="24" fill="${PAL[k%8]}" opacity=".8"/>`).join(''));const v=Math.round(50*ease((lt-0.3)/1.5));c.ui+=`<text x="540" y="330" font-family="IB" font-size="160" fill="#ff3355" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="10">−${v} €</text>`;c.capY=1500;}
    else{c.cut=q;c.s+=street(t)+person(180,1820,440,t,'#1fd17a',{spiky:1,walk:t*16,mood:'neutral'})+person(900,1820,440,t,'#ff7ad9',{hair:'long',walk:t*16+1,mood:'neutral'})+H(540,1820,600,{t,mood:'neutral',blink,walk:t*14});c.ui+=badge('0 MINUTE PERDUE',540,480,back((lt-rel(6,'perd'))/0.3),'#ffd23a',78);c.capY=1100;}}
  else if(i===7){const x=1100-ease(lt/D)*1300;c.s+=street(t,true)+H(300,1820,520,{t,mood:'scared',blink:false,armR:-120});
    c.s+=person(x,1820,520,t,'#16161e',{mood:'happy',walk:t*22})+`<rect x="${x-0.16*520}" y="${1820-1.64*520-0.02*520}" width="${0.32*520}" height="${0.07*520}" fill="#16161e"/>`+hourglass(x-0.3*520,1820-1.1*520,0.4,t);
    c.ui+=stamp('VOLÉ',540,560,back((lt-rel(7,'volee'))/0.25),'#ff3355',-8,140);c.capY=1150;}
  else if(i===8){const a=rel(8,'ton',1),b=rel(8,'ton',2),d=rel(8,'tes');
    if(lt<a){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+H(540,1820,620,{t,mood:'neutral',blink});c.ui+=badge('DÉJÀ UN PRIX',540,480,back((lt-rel(8,'prix'))/0.3),'#ffd23a',84);c.capY=1100;}
    else if(lt<b){c.cut=a;c.s+=office(t)+H(540,1900,480,{t,mood:'sad',blink});c.ui+=tag(540,600,'8 H / JOUR',back((lt-a)/0.3),'#ff3355',-6);c.capY=1650;}
    else if(lt<d){c.cut=b;c.s+=room(true,t)+H(540,1820,620,{t,mood:'neutral',blink,look:[0,1]})+phone(540+0.22*620,1820-1.05*620,0.8,{on:1});c.ui+=tag(540,600,'5 H / JOUR',back((lt-b)/0.3),'#ff3355',-6);c.capY=1100;}
    else{c.cut=d;c.s+=street(t)+`<g transform="translate(${900-(lt-d)*200},1560) scale(1.1)" filter="url(#ds)"><rect x="-320" y="-200" width="640" height="300" rx="40" fill="#2f7bff" stroke="#16083a" stroke-width="8"/>${[0,1,2,3].map(k=>`<rect x="${-280+k*140}" y="-160" width="110" height="100" rx="14" fill="#bfe6ff"/>`).join('')}<circle cx="-190" cy="110" r="50" fill="#16083a"/><circle cx="190" cy="110" r="50" fill="#16083a"/></g>`;c.ui+=tag(540,600,'1 H / JOUR',back((lt-d)/0.3),'#ff3355',-6);c.capY=1100;}}
  else if(i===9){const q=rel(9,'la');c.s+=`<rect width="1080" height="1920" fill="#0a0a1a"/>`;
    c.s+=hourglass(540,880,1.5,t,{fill:0.3+lt*0.05});if(lt>q){c.ui+=`<g opacity="${clamp((lt-q)/0.6)}"><rect x="0" y="0" width="1080" height="1920" fill="#0a0a1a" opacity=".0"/></g>`;}c.ui+=`<text x="540" y="1420" font-family="IB" font-size="130" fill="#fff" text-anchor="middle" opacity="${0.4+0.6*Math.abs(Math.sin(t*3))}">TIC… TAC…</text>`;c.capY=1650;}
  c.ui=clockHud(SOLDE[i],lt,i>0&&SOLDE[i]!==SOLDE[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
