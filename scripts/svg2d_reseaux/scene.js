// ===== Et si les réseaux sociaux disparaissaient pour toujours ? =====
const KEY=['noir','toujours','reseaux','disparaissaient','cinq','minutes','reflexe','appeler','voix','photo','faire','influenceurs','travail','livre','entier','possible','heures','demie','leger','bizarre'];
const LBL=['00:00','00:00','JOUR 1','JOUR 2','JOUR 4','SEM 2','MOIS 1','MOIS 1','MOIS 1'];
function app(x,y,s_,k,dead=0){const cols=[['#7b4dff','#b05cff'],['#16c6cf','#2f7bff'],['#ff7a2a','#ffb020']];const [a,b]=cols[k%3];
  const g=k===0?`<path d="M0,-60 l18,38 l42,6 l-30,30 l7,42 l-37,-20 l-37,20 l7,-42 l-30,-30 l42,-6Z" fill="#fff"/>`:k===1?`<path d="M0,50 C-80,0 -60,-60 -25,-60 C-10,-60 0,-48 0,-40 C0,-48 10,-60 25,-60 C60,-60 80,0 0,50Z" fill="#fff"/>`:`<path d="M-55,-30 q0,-40 55,-40 q55,0 55,40 v20 q0,40 -55,40 h-30 l-30,25 v-35 q-0,-10 0,-50Z" fill="#fff"/>`;
  return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)" opacity="${1-dead*0.6}"><defs><linearGradient id="ag${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-90" y="-90" width="180" height="180" rx="44" fill="${dead?'#333':`url(#ag${k})`}"/>${g}${dead?`<path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke="#ff3355" stroke-width="20" stroke-linecap="round"/>`:''}</g>`}
function book(x,y,s_,t,flip){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M0,-100 Q-90,-130 -180,-100 V110 Q-90,80 0,110Z" fill="#fff" stroke="#16083a" stroke-width="6"/><path d="M0,-100 Q90,-130 180,-100 V110 Q90,80 0,110Z" fill="#fff" stroke="#16083a" stroke-width="6"/>${[...Array(5)].map((_,k)=>`<line x1="-150" y1="${-60+k*30}" x2="-30" y2="${-64+k*30}" stroke="#9aa3c4" stroke-width="5"/><line x1="30" y1="${-64+k*30}" x2="150" y2="${-60+k*30}" stroke="#9aa3c4" stroke-width="5"/>`).join('')}<g transform="scale(${Math.cos(flip*Math.PI)},1)"><path d="M0,-100 Q90,-130 180,-100 V110 Q90,80 0,110Z" fill="#f2f4fa" stroke="#16083a" stroke-width="5" opacity="${flip>0.02&&flip<0.98?1:0}"/></g></g>`}
function pie(x,y,r,frac,t){const a=frac*2*Math.PI;return `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="${r}" fill="#fff" stroke="#16083a" stroke-width="10"/><path d="M0,0 L0,${-r} A${r},${r} 0 ${frac>0.5?1:0},1 ${Math.sin(a)*r},${-Math.cos(a)*r}Z" fill="#3cff6b"/>${[...Array(24)].map((_,k)=>`<line x1="0" y1="${-r+10}" x2="0" y2="${-r+(k%6?28:50)}" stroke="#16083a" stroke-width="${k%6?4:8}" transform="rotate(${k*15})"/>`).join('')}<circle r="14" fill="#16083a"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const POTE=(x,y,K,o={})=>person(x,y,K,t,'#1fd17a',{spiky:1,...o});
  if(i===0){const q=rel(0,'ecran');c.s+=`<rect width="1080" height="1920" fill="#0a0a14"/>`;
    const dark=lt>q;c.s+=`<g filter="url(#ds)"><rect x="200" y="260" width="680" height="1300" rx="80" fill="#16161e"/><rect x="230" y="290" width="620" height="1240" rx="60" fill="${dark?'#000':'#2a3a8a'}"/></g>`;
    if(!dark){['tiktok','insta','snap'].forEach((w,k)=>{const p=back((lt-rel(0,w)+0.1)/0.3);if(p>0.02)c.s+=app(540,520+k*320,1.2*p,k);});}
    else c.ui+=badge('POUR TOUJOURS',540,1700,back((lt-rel(0,'pour'))/0.3),'#ff3355',80);c.shake=dark&&lt-q<0.3?0.6:0;c.capY=dark?1250:1750;}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;for(let k=0;k<9;k++){const ph=Math.max(0,lt-k*0.15)*0.9;c.s+=app(200+(k%3)*340,420+Math.floor(k/3)*330+ph*ph*400,0.95,k,1);}c.capY=1600;}
  else if(i===2){const q=rel(2,'par');const n=Math.min(12,Math.floor(lt*3.4));c.s+=room(false,t)+H(400,1840,560,{t,mood:'neutral',blink,armR:-70});
    c.ui+=`<g transform="translate(760,1000)">${phone(0,0,1,{on:true})}<text y="-20" font-family="IB" font-size="30" fill="#fff" text-anchor="middle">APPLICATION</text><text y="20" font-family="IB" font-size="30" fill="#fff" text-anchor="middle">INTROUVABLE</text><circle cx="${Math.sin(t*12)*10}" cy="${120}" r="${30+10*Math.abs(Math.sin(t*10))}" fill="#fff" opacity=".35"/></g><text x="760" y="640" font-family="IB" font-size="120" fill="#ff3355" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="12">×${n}</text>`;
    if(lt>q) c.ui+=badge('RÉFLEXE',540,460,back((lt-q)/0.3),'#ffd23a',90);c.capY=1650;}
  else if(i===3){const q=rel(3,'tu');
    if(lt<q){c.s+=street(t)+H(540,1820,600,{t,mood:'wow',blink});c.ui+=`<text x="540" y="620" font-family="IB" font-size="150" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14">???</text>`;c.capY=1050;}
    else{c.cut=q;c.s+=`<rect width="1080" height="960" fill="#ffcfa0"/><rect y="960" width="1080" height="960" fill="#bfe6ff"/><line x1="0" y1="960" x2="1080" y2="960" stroke="#16083a" stroke-width="12"/>`;
      c.s+=`<svg x="0" y="0" width="1080" height="960"><g transform="translate(0,-560)">${H(540,1840,560,{t,mood:'scared',blink,armR:-160})}</g></svg><svg x="0" y="960" width="1080" height="960"><g transform="translate(0,-560)">${POTE(540,1840,560,{mood:'wow',blink,armL:160})}</g></svg>`;
      c.ui+=speech(820,300,'ALLÔ ?',back((lt-rel(3,'appeler'))/0.3),-40,'#fff',70)+speech(260,1260,'…T’ES QUI ?',back((lt-rel(3,'avec'))/0.3),40,'#fff',60);c.capY=960;}}
  else if(i===4){const q=rel(4,'et');c.s+=kitchen(t)+`<ellipse cx="540" cy="1250" rx="300" ry="70" fill="#fff" stroke="#16083a" stroke-width="7"/>`+`<g transform="translate(540,1200) scale(2)">${food(0,0,0)}</g>`;
    if(lt>rel(4,'photo')&&lt<rel(4,'photo')+0.15) c.s+=`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`;
    c.ui+=phone(540,700,0.9,{on:true})+(lt>q?`<g transform="translate(540,700)"><text y="20" font-family="IB" font-size="130" fill="#ffd23a" text-anchor="middle">?</text></g>`:'');
    if(lt>q) c.ui+=badge('PARTAGER… OÙ ?',540,1500,back((lt-q)/0.3),'#ff3fa4',70);c.capY=1700;}
  else if(i===5){c.s+=street(t);const cols=['#ff3fa4','#b05cff','#ffb020'];for(let k=0;k<3;k++){const x=220+k*320;c.s+=person(x,1820,460,t,cols[k],{hair:k===1?null:'long',mood:'sad',blink:false})+`<g transform="translate(${x},${1820-0.95*460})" filter="url(#ds)"><rect x="-120" y="-60" width="240" height="120" rx="10" fill="#fff" stroke="#16083a" stroke-width="6"/><text y="-8" font-family="IB" font-size="34" fill="#16083a" text-anchor="middle">CHERCHE</text><text y="34" font-family="IB" font-size="34" fill="#16083a" text-anchor="middle">TRAVAIL</text></g>`;
      c.s+=`<circle cx="${x}" cy="${1820-1.64*460}" r="${0.36*460}" fill="none" stroke="#fff6a0" stroke-width="16" opacity=".6"/>`;}
    c.ui+=badge('INFLUENCEURS',540,560,back((lt-rel(5,'influenceurs'))/0.3),'#ffd23a',80);c.capY=1050;}
  else if(i===6){const q=rel(6,'en');c.s+=`<rect width="1080" height="1920" fill="#3a1a60"/>`+couch()+H(540,1830,520,{t,mood:lt>q?'wow':'happy',blink,sit:1})+`<rect x="40" y="1440" width="1000" height="240" rx="60" fill="#e06a10"/><rect x="20" y="1300" width="120" height="380" rx="50" fill="#c85a00"/><rect x="940" y="1300" width="120" height="380" rx="50" fill="#c85a00"/>`;
    c.ui+=book(540,1120,1.1,t,(t*1.6)%1);const pages=Math.min(320,Math.floor(320*ease((lt-rel(6,'livre'))/2.0)));c.ui+=`<g transform="translate(540,560)" filter="url(#ds)"><rect x="-230" y="-80" width="460" height="150" rx="30" fill="#16083a"/><text y="25" font-family="IB" font-size="76" fill="#3cff6b" text-anchor="middle">${pages} / 320</text></g>`;c.capY=1700;}
  else if(i===7){const q=rel(7,"c'est");c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`+pie(540,860,330,(2.5/24)*ease((lt-rel(7,'deux')+0.2)/0.8),t);
    c.ui+=`<text x="540" y="1380" font-family="IB" font-size="140" fill="#3cff6b" text-anchor="middle">+2 H 30</text><text x="540" y="1480" font-family="IB" font-size="60" fill="#fff" text-anchor="middle">PAR JOUR</text>`;c.capY=380;}
  else if(i===8){const q=rel(8,'tu');const lift=lt>q?ease((lt-q)/1.2)*120:0;c.s+=park(t)+`<ellipse cx="540" cy="1830" rx="${150-lift*0.5}" ry="20" fill="#000" opacity=".2"/>`+H(540,1820-lift-(lt>q?Math.sin(t*2)*10:0),600,{t,mood:lt>q?'happy':'neutral',armL:lt>q?120:10,armR:lt>q?-120:-10,blink:lt>q});
    if(lt>q) c.ui+=badge('PLUS LÉGER',540,520,back((lt-rel(8,'leger'))/0.3),'#3cf0ff',90);c.capY=1650;}
  c.ui=clockHud(LBL[i],lt,i===0||LBL[i]!==LBL[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
