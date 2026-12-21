// ===== Et si tu revivais la même journée à l'infini ? =====
const KEY=['encore','douzieme','fois',"l'infini",'repete','reveil','pluie','bus','phrase','dise','piano','japonais','jongler','crush','oui','oublie','consequence','quoi','monsieur','tombe','une','lendemain'];
const LOOP=[412,1,1,10,50,100,300,412,412];
function alarm(x,y,s_,t,ring){const sh=ring?Math.sin(t*50)*6:0;return `<g transform="translate(${x+sh},${y}) scale(${s_})" filter="url(#ds)"><circle cx="-70" cy="-110" r="40" fill="#ffd23a" stroke="#16083a" stroke-width="7"/><circle cx="70" cy="-110" r="40" fill="#ffd23a" stroke="#16083a" stroke-width="7"/><circle r="120" fill="#ff3355" stroke="#16083a" stroke-width="8"/><circle r="95" fill="#fff"/><line x1="0" y1="0" x2="0" y2="-70" stroke="#16083a" stroke-width="10" stroke-linecap="round"/><line x1="0" y1="0" x2="50" y2="0" stroke="#16083a" stroke-width="12" stroke-linecap="round"/><path d="M-80,110 l-20,40 M80,110 l20,40" stroke="#16083a" stroke-width="12"/>${ring?`<path d="M-160,-60 q-30,60 0,120 M160,-60 q30,60 0,120" stroke="#fff" stroke-width="10" fill="none"/>`:''}</g>`}
function bus(x,y,s_){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-320" y="-200" width="640" height="300" rx="40" fill="#2f7bff" stroke="#16083a" stroke-width="8"/>${[0,1,2,3].map(k=>`<rect x="${-280+k*140}" y="-160" width="110" height="100" rx="14" fill="#bfe6ff"/>`).join('')}<circle cx="-190" cy="110" r="50" fill="#16083a"/><circle cx="190" cy="110" r="50" fill="#16083a"/><rect x="-320" y="0" width="640" height="30" fill="#ffd23a"/></g>`}
function rain(t){let s='';for(let k=0;k<50;k++){const ph=(t*1.8+rnd(k))%1;s+=`<line x1="${rnd(k+3)*1080}" y1="${ph*2000-80}" x2="${rnd(k+3)*1080-14}" y2="${ph*2000-20}" stroke="#bfe6ff" stroke-width="5" opacity=".7"/>`;}return s+`<rect width="1080" height="1920" fill="#2a3a5a" opacity=".35"/>`}
function piano(x,y,s_,t){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-350" y="-120" width="700" height="260" rx="16" fill="#16083a"/>`;for(let k=0;k<10;k++){const on=Math.floor(t*8)%10===k;s+=`<rect x="${-330+k*66}" y="-100" width="60" height="220" rx="6" fill="${on?'#ffd23a':'#fff'}"/>`;}for(let k=0;k<9;k++) if(k%7!==2&&k%7!==6) s+=`<rect x="${-288+k*66}" y="-100" width="36" height="130" rx="4" fill="#16083a"/>`;return s+`</g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const POTE=(x,y,K,o={})=>person(x,y,K,t,'#1fd17a',{spiky:1,...o});
  const CRUSH=(x,y,K,o={})=>person(x,y,K,t,'#b05cff',{hair:'long',hairCol:'#2a1a12',...o});
  const OLD=(x,y,K,o={})=>person(x,y,K,t,'#8a7a6a',{glasses:1,hairCol:'#e8e8f0',bun:0,...o});
  const loopHud=(n,p=1)=>`<g transform="translate(860,170) scale(${p})" filter="url(#ds)"><rect x="-190" y="-60" width="380" height="120" rx="30" fill="#16083a" stroke="#b05cff" stroke-width="6"/><text y="22" font-family="IB" font-size="54" fill="#b05cff" text-anchor="middle">↺ ${n}</text></g>`;
  let clk='07:00';
  if(i===0){const q=rel(0,'pour');
    if(lt<q){c.s+=room(false,t)+bed(false)+`<g transform="translate(170,1330) rotate(90)">${H(0,0,440,{t,mood:'sad',blink:false})}</g>`+alarm(800,700,1.1,t,true);c.shake=0.2;c.capY=1700;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;const n=Math.round(412*ease((lt-q)/1.2));c.ui+=`<text x="540" y="1050" font-family="IB" font-size="300" fill="#b05cff" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="10">${n}</text><text x="540" y="1200" font-family="IB" font-size="80" fill="#fff" text-anchor="middle">FOIS</text>`;c.capY=1500;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`;for(let k=0;k<4;k++)c.s+=`<g transform="translate(540,960) rotate(${-t*120*(k%2?1:-1)+k*40})"><path d="M0,${-260-k*90} A${260+k*90},${260+k*90} 0 1,1 ${-(260+k*90)*0.7},${-(260+k*90)*0.7}" stroke="${PAL[k]}" stroke-width="22" fill="none" opacity=".7"/></g>`;
    c.s+=H(540,1400,420,{t,mood:'wow',blink});c.ui+=badge('À L’INFINI',540,480,back((lt-rel(1,"l'infini"))/0.3),'#b05cff',100);c.capY=1650;}
  else if(i===2){const a=rel(2,'reveil'),b=rel(2,'pluie'),d=rel(2,'bus');
    if(lt<a){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;for(let k=0;k<6;k++)c.s+=`<g opacity="${0.2+k*0.15}">${alarm(540,960,0.5+k*0.18,t,true)}</g>`;c.capY=1600;}
    else if(lt<b){c.cut=a;c.s+=room(false,t)+alarm(540,800,1.6,t,true);c.shake=0.3;c.capY=1400;}
    else if(lt<d){c.cut=b;c.s+=street(t)+rain(t)+H(540,1820,600,{t,mood:'sad',blink});c.capY=1050;}
    else{c.cut=d;c.s+=street(t)+rain(t)+bus(1100-ease((lt-d)/0.8)*300+ (lt-d)*500,1600,1.2)+H(300,1820,520,{t,mood:'scared',walk:t*18,armR:-150,blink:false});c.capY=1050;}}
  else if(i===3){const q=rel(3,'tu');c.s+=street(t)+POTE(760,1820,560,{mood:'happy',blink})+H(300,1820,560,{t,mood:lt>q?'happy':'neutral',blink});
    c.ui+=speech(740,560,'T’AS VU|LE MATCH ?',back((lt-q)/0.3),20,'#fff',58)+speech(320,620,'T’AS VU|LE MATCH ?',back((lt-q-0.15)/0.3),-20,'#ffe6f4',58);
    if(lt>rel(3,'avant')) c.ui+=stamp('EN MÊME TEMPS',540,1050,back((lt-rel(3,'avant'))/0.25),'#ff3355',-6,72);c.capY=1250;}
  else if(i===4){const a=rel(4,'le'),b=rel(4,'et');c.s+=room(false,t);
    if(lt<a){c.s+=piano(540,1100,1.2,t)+H(540,1720,420,{t,mood:'happy',blink,armL:40,armR:-40});c.ui+=`<text x="${300+Math.sin(t*4)*40}" y="${700-((t*120)%200)}" font-family="IB" font-size="90" fill="#ffd23a">♪</text><text x="${760}" y="${760-((t*140+90)%200)}" font-family="IB" font-size="90" fill="#ff3fa4">♫</text>`;c.capY=1650;}
    else if(lt<b){c.cut=a;c.s+=H(540,1820,600,{t,mood:'happy',blink,armR:-120});c.ui+=speech(540,560,'KONNICHIWA !',back((lt-a)/0.3),0,'#fff',72);c.capY=1650;}
    else{c.cut=b;c.s+=H(540,1820,600,{t,mood:'wow',blink,armL:120+Math.sin(t*10)*20,armR:-120-Math.sin(t*10)*20});for(let k=0;k<3;k++){const a2=t*5+k*2.09;c.ui+=`<circle cx="${540+Math.cos(a2)*200}" cy="${700+Math.sin(a2)*120-Math.abs(Math.sin(a2))*80}" r="40" fill="${PAL[k]}" stroke="#16083a" stroke-width="6"/>`;}c.capY=1650;}}
  else if(i===5){const q=rel(5,'mais');c.s+=park(t)+CRUSH(760,1780,540,{mood:lt>q?'neutral':'happy',blink})+H(330,1800,540,{t,mood:lt>q?'sad':'happy',blink});
    if(lt<q){if(lt>rel(5,'elle'))c.ui+=speech(760,580,'OUI ♥',back((lt-rel(5,'elle'))/0.3),20,'#ffe6f4',80)+hearts(t,6);}
    else{c.cut=q;c.ui+=speech(760,580,'ON SE|CONNAÎT ?',back((lt-rel(5,'oublie'))/0.3),20,'#fff',64);c.s+=`<rect width="1080" height="1920" fill="#b05cff" opacity="${0.25*Math.max(0,1-(lt-q)/0.6)}"/>`;}c.capY=1150;}
  else if(i===6){const q=rel(6,'rien');c.s+=street(t);
    c.s+=`<g transform="translate(540,1500) rotate(${Math.sin(t*6)*8})">${H(0,320,560,{t,mood:'happy',blink,armL:150,armR:-150,walk:t*14})}</g>`;
    for(let k=0;k<7;k++){const ph=(t*0.7+k/7)%1;c.ui+=`<text x="${80+rnd(k)*920}" y="${1700-ph*1200}" font-family="IB" font-size="${60+rnd(k)*40}" fill="${PAL[k]}">${['★','✦','♪','!','?','✿','☂'][k]}</text>`;}
    if(lt>q) c.ui+=badge('0 CONSÉQUENCE',540,520,back((lt-q)/0.3),'#ffd23a',80);c.capY=1150;}
  else if(i===7){const q=rel(7,'tu',1);c.s+=street(t)+bus(1300-ease(lt/D)*100,1580,1.0);
    if(lt<q){c.s+=OLD(560,1820,520,{mood:'neutral',blink})+H(240,1820,520,{t,mood:'neutral',blink});c.capY=1050;}
    else{c.cut=q;const f=ease((lt-rel(7,'tombe'))/0.5);c.s+=`<g transform="rotate(${-40*f+ (lt>rel(7,'tombe')+0.8?40*ease((lt-rel(7,'tombe')-0.8)/0.4):0)} 560 1820)">${OLD(560,1820,520,{mood:'scared',blink:false})}</g>`+H(360,1820,520,{t,mood:'wow',blink,armR:-60});
      if(lt>rel(7,'bus')-0.2) c.ui+=speech(640,560,'MERCI,|PETIT.',back((lt-rel(7,'bus')+0.2)/0.3),-20,'#fff',64);c.s+=`<rect width="1080" height="1920" fill="#ffd23a" opacity="${0.12*f}"/>`;c.capY=1050;}}
  else if(i===8){const q=rel(8,'sept');c.s+=room(false,t)+`<rect width="1080" height="1920" fill="#fff6a0" opacity=".25"/>`+H(540,1820,600,{t,mood:lt>q?'wow':'neutral',blink});
    const flip=lt>rel(8,'une')-0.1;clk=flip?'07:01':'07:00';c.ui+=`<g transform="translate(540,620) scale(${flip?1+0.1*Math.exp(-(lt-rel(8,'une'))*5):1})" filter="url(#ds)"><rect x="-300" y="-130" width="600" height="240" rx="30" fill="#0a0a14"/><text y="60" font-family="IB" font-size="190" fill="${flip?'#3cff6b':'#ff3355'}" text-anchor="middle">${clk}</text></g>`;c.capY=1150;}
  c.ui=clockHud(i===8?clk:'07:00',lt,i===0)+loopHud(LOOP[i],i>0&&LOOP[i]!==LOOP[i-1]?back(lt/0.3):1)+c.ui;
  finish(t,i,lt,c);
}
render(0);
