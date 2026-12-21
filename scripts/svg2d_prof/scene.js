// ===== Et si tu te réveillais dans le corps de ton prof ? =====
const KEY=['quarante-sept','cravate','copies','corriger','prof','corps','craque','cafe','regardent',"n'ecoute",'dort','toi','pire',"l'annee",'deux','vingt','merite','douze','fatigue','devoirs','premiere'];
const CLK=['06:30','06:30','07:00','08:00','08:00','12:00','18:00','00:00','J+1'];
function copies(x,y,n,s_=1){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)">`;for(let k=0;k<n;k++) s+=`<rect x="${-110+rnd(k)*12}" y="${-k*9}" width="220" height="40" rx="4" fill="${k%2?'#fff':'#f2f4fa'}" stroke="#9aa3c4" stroke-width="2" transform="rotate(${rnd(k+5)*6-3})"/>`;return s+`</g>`}
function sheet(x,y,s_,grade,p){return `<g transform="translate(${x},${y}) scale(${s_}) rotate(-3)" filter="url(#ds)"><rect x="-260" y="-340" width="520" height="680" rx="10" fill="#fff" stroke="#16083a" stroke-width="6"/><text x="-220" y="-270" font-family="IB" font-size="44" fill="#16083a">NOM : TOI</text>${[...Array(9)].map((_,k)=>`<path d="M-220,${-180+k*55} q${40+rnd(k)*60},-14 ${100+rnd(k+1)*200},0" stroke="#2f7bff" stroke-width="5" fill="none"/>`).join('')}${p>0.02?`<g transform="translate(150,-230) scale(${p}) rotate(-12)"><circle r="95" fill="none" stroke="#ff3355" stroke-width="10"/><text y="30" font-family="IB" font-size="90" fill="#ff3355" text-anchor="middle">${grade}</text></g>`:''}</g>`}
function cup(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-55,-60 h110 l-12,120 h-86Z" fill="#fff" stroke="#16083a" stroke-width="6"/><path d="M55,-30 q45,0 40,35 q-5,25 -45,25" fill="none" stroke="#16083a" stroke-width="10"/><rect x="-48" y="-52" width="96" height="18" fill="#6a3a1e"/></g>`}
function lamp(x,y){return `<g transform="translate(${x},${y})"><path d="M-120,0 l60,-160 h120 l60,160Z" fill="#ffd23a" stroke="#16083a" stroke-width="7"/><path d="M-200,40 L-120,0 h240 L200,40" fill="#fff6a0" opacity=".3"/><rect x="-10" y="-300" width="20" height="150" fill="#16083a"/></g>`}
function desk(){return `<rect x="0" y="1380" width="1080" height="60" fill="#8a5a3a"/><rect x="0" y="1440" width="1080" height="480" fill="#6a4028"/>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const tie=(x,y,K)=>`<path d="M${x-0.03*K},${y-1.38*K} h${0.06*K} l${-0.008*K},${0.04*K} l${0.025*K},${0.25*K} l${-0.047*K},${0.05*K} l${-0.047*K},${-0.05*K} l${0.025*K},${-0.25*K}Z" fill="#e8402a" stroke="#16083a" stroke-width="${0.006*K}"/>`;
  const PROF=(x,y,K,o={})=>person(x,y,K,t,'#7a7f9a',{glasses:1,hair:null,hairCol:'#8a8a9a',...o})+tie(x,y,K)+`<path d="M${x-0.2*K},${y-1.64*K-0.16*K} q${0.2*K},-${0.12*K} ${0.4*K},0" stroke="#c8c8d0" stroke-width="${0.03*K}" fill="none"/>`;
  const PROF2=(x,y,K,col,o={})=>person(x,y,K,t,col,{glasses:o.g,hair:o.h,bun:o.b,...o})+tie(x,y,K);
  if(i===0){const q=rel(0,'et');
    if(lt<q){c.s+=room(false,t)+bed(false)+`<g transform="translate(170,1330) rotate(90)">${PROF(0,0,440,{mood:'wow',blink:false})}</g>`;
      c.ui+=badge('47 ANS',300,620,back((lt-rel(0,'quarante'))/0.3),'#ffd23a',80)+badge('CRAVATE',760,760,back((lt-rel(0,'cravate'))/0.3),'#e8402a',70);c.shake=lt<0.3?0.5:0;c.capY=1700;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+copies(540,1300,32,2.2);c.ui+=`<text x="540" y="620" font-family="IB" font-size="220" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="16">32</text>`+badge('COPIES',540,760,back((lt-rel(0,'copies'))/0.3),'#ff3355',80);c.capY=1650;}}
  else if(i===1){c.s+=room(false,t)+`<g filter="url(#ds)"><rect x="560" y="400" width="420" height="1000" rx="20" fill="#bfe6ff" stroke="#c8a070" stroke-width="20"/></g>`;
    c.s+=`<g transform="translate(770,1380) scale(.62) translate(-540,-1840)">${PROF(540,1840,600,{mood:'scared',blink:false})}</g>`+H(300,1840,560,{t,mood:'scared',blink:false});c.ui+=`<text x="560" y="1060" font-family="IB" font-size="120" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">⇄</text>`;c.capY=1650;}
  else if(i===2){const q=rel(2,'tu');c.s+=kitchen(t);
    if(lt<q){c.s+=PROF(540,1840,600,{mood:'scared',blink:true,tilt:14});c.ui+=`<text x="760" y="1150" font-family="IB" font-size="110" fill="#ff3355" text-anchor="middle" transform="rotate(12 760 1150)" paint-order="stroke" stroke="#fff" stroke-width="12">CRAC !</text>`;c.shake=lt>rel(2,'craque')&&lt<rel(2,'craque')+0.3?0.6:0;c.capY=1650;}
    else{c.cut=q;c.s+=PROF(400,1840,600,{mood:'neutral',blink:true,armR:-80});for(let k=0;k<3;k++){const p=back((lt-q-0.2-k*0.25)/0.25);if(p>0.02)c.ui+=cup(700+k*120,1340,1.1*p);}c.ui+=`<text x="820" y="1100" font-family="IB" font-size="110" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">×3</text>`;c.capY=1650;}}
  else if(i===3){const q=rel(3,'aucun');c.s+=classroom(t);
    let s='';for(let r=0;r<2;r++)for(let k=0;k<5;k++){const x=120+k*210+(r?100:0),y=1500+r*300;s+=person(x,y,r?300:260,t,PAL[(k+r*3)%8],{mood:lt>q?'neutral':'wow',blink:lt>q&&(k+r)%2,hair:k%2?'long':null});if(lt>q&&(k+r)%3===0) s+=phone(x+40,y-0.9*(r?300:260),0.22,{on:true});}
    c.s+=s;c.ui+=badge(lt>q?'0 ÉCOUTE':'30 ÉLÈVES',540,560,back((lt-(lt>q?q:rel(3,'trente')))/0.3),lt>q?'#ff3355':'#ffd23a',80);c.capY=1150;}
  else if(i===4){const q=rel(4,"c'est");c.s+=classroom(t);
    const z=lt<q?1:1.8;c.s+=`<g transform="translate(540,1100) scale(${z}) translate(-540,-1200)"><rect x="300" y="1300" width="480" height="40" fill="#8a5a3a"/>${H(540,1560,380,{t,mood:'happy',blink:true,tilt:20})}<rect x="300" y="1340" width="480" height="200" fill="#a8744a"/></g>`;
    for(let k=0;k<3;k++){const ph=(t*0.6+k/3)%1;c.ui+=`<text x="${620+ph*100}" y="${(lt<q?900:700)-ph*200}" font-family="IB" font-size="${60+ph*40}" fill="#fff" opacity="${1-ph}" paint-order="stroke" stroke="#16083a" stroke-width="8">Z</text>`;}
    if(lt>q) {c.cut=q;c.ui+=badge('TOI ?!',540,1180,back((lt-q)/0.3),'#ff3fa4',110);}c.capY=1700;}
  else if(i===5){c.s+=`<rect width="1080" height="1920" fill="#e8d8c8"/><rect y="1400" width="1080" height="520" fill="#a89880"/>`+PROF2(220,1840,480,'#2f7bff',{g:1,mood:'neutral',blink})+PROF2(540,1840,480,'#ff7ad9',{h:'long',mood:'neutral',blink})+PROF2(860,1840,480,'#1fd17a',{b:1,mood:'neutral',blink});
    c.s+=cup(330,1350,0.6)+cup(650,1350,0.6);c.ui+=speech(540,560,'LA PIRE|DE L’ANNÉE.',back((lt-rel(5,'cette'))/0.3),0,'#fff',70);c.capY=1150;}
  else if(i===6){const q=rel(6,'deux');c.s+=`<rect width="1080" height="1920" fill="#3a2a40"/>`+desk()+sheet(540,900,1.3,'2/20',back((lt-q)/0.3));
    if(lt>rel(6,'merite')) c.ui+=stamp('MÉRITÉ',540,1260,back((lt-rel(6,'merite'))/0.25),'#ff3355',-8,110);c.capY=1720;}
  else if(i===7){c.s+=`<rect width="1080" height="1920" fill="#0e0a20"/>`+lamp(800,1080)+desk()+copies(320,1360,12,1.6)+PROF(560,2100,560,{mood:'sad',blink:Math.sin(t*2)>0.3});
    c.ui+=`<g transform="translate(540,420)" filter="url(#ds)"><rect x="-200" y="-90" width="400" height="160" rx="24" fill="#0a0a14"/><text y="40" font-family="IB" font-size="110" fill="#ff3355" text-anchor="middle">00:00</text></g><text x="320" y="1180" font-family="IB" font-size="90" fill="#fff" text-anchor="middle">12</text>`;c.capY=1650;}
  else if(i===8){const q=rel(8,'et');
    if(lt<q){c.s+=room(false,t)+bed(false)+`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'wow',blink:false})}</g>`;c.capY=1700;}
    else{c.cut=q;c.s+=room(false,t)+desk()+H(540,1700,520,{t,mood:'happy',blink,armR:-40+Math.sin(t*14)*10})+`<rect x="320" y="1330" width="440" height="60" rx="8" fill="#fff" stroke="#16083a" stroke-width="5"/>`;c.ui+=badge('DEVOIRS ✓',540,520,back((lt-rel(8,'devoirs'))/0.3),'#3cff6b',100);c.capY=1650;}}
  c.ui=clockHud(CLK[i],lt,i===0||CLK[i]!==CLK[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
