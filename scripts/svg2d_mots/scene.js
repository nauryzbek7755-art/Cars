// ===== Et si tu ne pouvais dire que 100 mots par jour ? =====
const KEY=['douze','cent','mots','seize','mille','question','pouce','prof','quatre','sais','blague','silence','crush','plais','trois','gardes','beaucoup','rien'];
function counter(n,p=1,warn=false,t=0){const col=warn?'#ff3355':'#1fd17a';return `<g transform="translate(870,175) scale(${p*(warn?1+0.05*Math.sin(t*12):1)})" filter="url(#ds)"><rect x="-180" y="-70" width="360" height="140" rx="34" fill="#16083a" stroke="${col}" stroke-width="7"/><text x="-20" y="30" font-family="IB" font-size="84" fill="${col}" text-anchor="middle">${n}</text><text x="110" y="22" font-family="IB" font-size="34" fill="${col}" text-anchor="middle">MOTS</text></g>`}
function lockMouth(x,y,s_,t){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-260,0 Q0,-120 260,0 Q0,160 -260,0Z" fill="#ff6a8a" stroke="#c8406a" stroke-width="12"/><line x1="-230" y1="10" x2="230" y2="10" stroke="#16083a" stroke-width="10"/>${[...Array(11)].map((_,k)=>`<rect x="${-200+k*40-6}" y="-4" width="12" height="28" fill="#c0c8d8"/>`).join('')}<g transform="translate(0,${40+Math.sin(t*4)*6})"><path d="M-50,0 v-50 a50,50 0 0,1 100,0 v50" stroke="#c0c8d8" stroke-width="20" fill="none"/><rect x="-80" y="0" width="160" height="130" rx="20" fill="#ffd23a" stroke="#c88a00" stroke-width="8"/><circle cy="55" r="16" fill="#16083a"/></g></g>`}
function muteIcon(x,y,p){if(p<=0.02)return '';return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><circle r="90" fill="#16083a"/><path d="M-50,-25 L-20,-25 L15,-55 L15,55 L-20,25 L-50,25Z" fill="#fff"/><path d="M35,-30 L75,30 M75,-30 L35,30" stroke="#ff3355" stroke-width="12" stroke-linecap="round"/></g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const MOM=(x,y,K,o={})=>person(x,y,K,t,'#ff8a1f',{hair:'long',hairCol:'#5a3018',...o});
  const PROF=(x,y,K,o={})=>person(x,y,K,t,'#4a4a5a',{glasses:1,...o});
  const POTE=(x,y,K,o={})=>person(x,y,K,t,'#1fd17a',{spiky:1,...o});
  const CRUSH=(x,y,K,o={})=>person(x,y,K,t,'#b05cff',{hair:'long',hairCol:'#2a1a12',...o});
  let n=88,warn=false,pop=1;
  if(i===0){const q=rel(0,'tu');
    if(lt<q){n=100-Math.min(12,Math.floor(lt*6));c.s+=room(false,t)+bed(false)+`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'neutral',blink})}</g>`;['OUAIS…','QUOI ?','NON.','JE ME LÈVE.'].forEach((w,k)=>{c.ui+=speech(300+k*170,500+k*170,w,back((lt-k*0.45)/0.3),0,'#fff',48);});c.capY=1720;}
    else{c.cut=q;n=88;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;c.ui+=`<text x="540" y="900" font-family="IB" font-size="140" fill="#fff" text-anchor="middle">100 − 12</text><text x="540" y="1180" font-family="IB" font-size="280" fill="#1fd17a" text-anchor="middle" opacity="${clamp((lt-q-0.3)/0.3)}">= 88</text>`;c.capY=1500;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+lockMouth(540,880,1.6,t);c.ui+=badge('100 MOTS / JOUR',540,400,back((lt-rel(1,'cent'))/0.3),'#ffd23a',84);c.capY=1600;}
  else if(i===2){const v=Math.round(16000*ease((lt-rel(2,'seize')+0.4)/1.0));c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`;for(let k=0;k<30;k++){const ph=(t*0.5+rnd(k))%1;c.s+=`<text x="${rnd(k+1)*1000}" y="${1900-ph*2000}" font-family="IB" font-size="${40+rnd(k)*30}" fill="#5ad0ff" opacity=".35">bla</text>`;}
    c.ui+=`<text x="540" y="950" font-family="IB" font-size="230" fill="#5ad0ff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="14">${Math.max(0,v).toLocaleString('fr-FR').replace(/\s/g,' ')}</text><text x="540" y="1080" font-family="IB" font-size="64" fill="#fff" text-anchor="middle">MOTS / JOUR</text><text x="540" y="1300" font-family="IB" font-size="90" fill="#ffd23a" text-anchor="middle" opacity="${clamp((lt-1.8)/0.3)}">TOI : 100</text>`;c.capY=1600;}
  else if(i===3){const q=rel(3,'tu');c.s+=kitchen(t)+MOM(300,1820,580,{mood:'happy',blink})+H(780,1820,580,{t,mood:lt>q?'happy':'neutral',blink,armR:lt>q?-150:0});
    c.ui+=speech(300,560,'BIEN DORMI ?|TU VEUX|DES CÉRÉALES ?',back((lt-rel(3,'question'))/0.3),-20,'#fff',50);
    if(lt>q){const p=back((lt-rel(3,'pouce'))/0.3);c.ui+=`<g transform="translate(780,600) scale(${p})" filter="url(#ds)"><circle r="110" fill="#1fd17a"/><rect x="-46" y="-10" width="70" height="80" rx="16" fill="#f7c4a0"/><rect x="-10" y="-80" width="36" height="90" rx="18" fill="#f7c4a0"/></g>`;}c.capY=1250;}
  else if(i===4){const q=rel(4,'je');n=lt<q?61:61-Math.min(4,Math.floor((lt-q)/0.2)+1);c.s+=classroom(t)+PROF(260,1820,560,{mood:'neutral',blink,armR:-90})+H(780,1820,540,{t,mood:lt>q?'sad':'scared',blink});
    c.ui+=speech(300,600,'ALORS ?',back((lt-rel(4,"t'interroge"))/0.3),-20,'#fff',64);if(lt>q)c.ui+=speech(760,620,'JE NE SAIS PAS.',back((lt-q)/0.3),20,'#fff',58)+`<text x="860" y="${340+(lt-q)*-80}" font-family="IB" font-size="80" fill="#ff3355" opacity="${1-clamp((lt-q-0.6)/0.6)}">−4</text>`;
    else c.ui+=badge('−4 ?',780,1180,back((lt-rel(4,'quatre'))/0.3),'#ff3355',80);c.capY=1250;}
  else if(i===5){n=40;const q=rel(5,'tu');c.s+=park(t)+POTE(300,1820,560,{mood:'happy',blink,armL:40})+H(780,1820,560,{t,mood:lt>q?'happy':'neutral',blink:lt>q,armR:lt>q?-150:0});
    c.ui+=speech(300,560,'…ET LÀ, LE PINGOUIN|GLISSE !',back(lt/0.3),-20,'#fff',46);if(lt>q){c.ui+=muteIcon(780,620,back((lt-rel(5,'silence'))/0.3));c.shake=0.05;}c.capY=1250;}
  else if(i===6){const q=rel(6,'il');n=3;warn=lt>q;c.s+=room(true,t);
    c.s+=`<rect x="0" y="0" width="540" height="1920" fill="#2a1050"/>`+CRUSH(270,1820,460,{mood:'happy',blink})+H(810,1820,460,{t,mood:'wow',blink})+`<rect x="532" y="0" width="16" height="1920" fill="#fff"/>`;
    c.ui+=speech(270,640,'TU ME PLAIS.',back((lt-rel(6,'tu'))/0.3),0,'#ffe6f4',56);if(lt>q)c.ui+=badge('3 MOTS',810,640,back((lt-q)/0.3),'#ff3355',80);c.capY=1250;}
  else if(i===7){const a=rel(7,'toi');const used=lt<a?0:Math.min(3,1+Math.floor((lt-a)/0.45));n=3-used;warn=true;c.s+=room(true,t)+CRUSH(780,1820,540,{mood:'happy',blink})+H(300,1820,540,{t,mood:'happy',blink});
    if(lt>a)c.ui+=speech(320,600,'TOI AUSSI.|BEAUCOUP.',back((lt-a)/0.3),-20,'#fff',66)+hearts(t,8);c.capY=1250;}
  else if(i===8){n=0;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;for(let k=0;k<10;k++){const a=t*0.6+k*0.628;c.ui+=speech(540+Math.cos(a)*330,900+Math.sin(a)*500,['BLA','EUH…','GENRE','EN MODE','WESH','BREF','TU VOIS','OUAIS','BAH','DU COUP'][k],1,0,'#fff',40);}
    c.s+=H(540,1500,380,{t,mood:'neutral',blink});c.ui+=badge('POUR RIEN ?',540,1650,back((lt-rel(8,'rien'))/0.3),'#ffd23a',90);c.capY=1820;}
  const ch=i>0&&[88,88,88,88,61,40,3,3,0][i]!==[88,88,88,88,61,40,3,3,0][i-1];
  c.ui=clockHud(['07:01','07:01','07:01','07:30','10:00','12:30','21:00','21:00','—'][i],lt,i===3||i===4||i===5||i===6)+counter(n,ch?back(lt/0.3):1,warn,t)+c.ui;
  finish(t,i,lt,c);
}
render(0);
