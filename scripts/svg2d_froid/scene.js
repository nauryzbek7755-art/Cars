// ===== Et si tu ne pouvais plus jamais avoir froid ? =====
const KEY=['sweat','vingt','souris','froid','manteau','gants','mer','hiver','grelottent','glace','neige','alarme','blancs','noirs','vent','demi','trente','hypothermie','ralentit','chaud','vetements','vie'];
const TEMP=['-20 °C','-20 °C','-5 °C','-10 °C','-20 °C','-20 °C','-20 °C','35 °C','33 °C','37 °C'];
function snow(t,n=70,sp=0.25){let s='';for(let k=0;k<n;k++){const ph=(t*sp*(0.6+rnd(k)*0.8)+rnd(k+1))%1;s+=`<circle cx="${(rnd(k+2)*1080+Math.sin(t*1.5+k)*30)}" cy="${ph*2000-40}" r="${5+rnd(k+3)*9}" fill="#fff" opacity=".9"/>`;}return s}
function snowStreet(t){return street(t)+`<rect width="1080" height="1920" fill="#cfe6ff" opacity=".35"/><rect y="1600" width="1080" height="320" fill="#f4f8ff"/><path d="M0,1600 Q270,1570 540,1600 T1080,1600 L1080,1630 L0,1630Z" fill="#fff"/>`}
function sea(t){let s=`<rect width="1080" height="1920" fill="#9ab8d8"/><rect y="0" width="1080" height="900" fill="#c8d8ec"/>`;for(let k=0;k<4;k++)s+=`<path d="M0,${1000+k*220+Math.sin(t*2+k)*14} Q270,${960+k*220} 540,${1000+k*220} T1080,${1000+k*220} L1080,1920 L0,1920Z" fill="${['#3a7ac0','#2f6ab0','#245a9a','#1a4a88'][k]}"/>`;return s}
function cone(x,y,s_,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><path d="M-50,0 L0,150 L50,0Z" fill="#e0a050" stroke="#a06a2a" stroke-width="5"/><circle cx="0" cy="-20" r="56" fill="#ff9ad8"/><circle cx="-20" cy="-70" r="44" fill="#fff6e0"/></g>`}
function hand(x,y,s_,stage){const col=stage<0.5?mixC('#f7c4a0','#f4f4ff',stage*2):mixC('#f4f4ff','#2a2030',(stage-0.5)*2);let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-150" y="0" width="300" height="320" rx="80" fill="#f7c4a0"/>`;
  [[-120,-200,-14],[-50,-260,-4],[25,-270,4],[100,-220,12]].forEach(([fx,fy,r])=>{s+=`<rect x="${fx-28}" y="${fy}" width="64" height="${-fy+60}" rx="32" fill="#f7c4a0" transform="rotate(${r} ${fx} 40)"/><rect x="${fx-28}" y="${fy}" width="64" height="${Math.min(-fy+60,110)}" rx="32" fill="${col}" transform="rotate(${r} ${fx} 40)"/>`;});
  s+=`<rect x="-230" y="60" width="140" height="64" rx="32" fill="#f7c4a0" transform="rotate(-30 -150 90)"/><rect x="-230" y="60" width="80" height="64" rx="32" fill="${col}" transform="rotate(-30 -150 90)"/>`;return s+`</g>`}
function mixC(a,b,u){u=clamp(u);const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')}
function siren(x,y,s_,t){const a=t*8;return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-160,120 L-120,-100 Q0,-200 120,-100 L160,120Z" fill="#ff3355"/><rect x="-200" y="110" width="400" height="70" rx="20" fill="#16083a"/><ellipse cx="${Math.cos(a)*90}" cy="-30" rx="${40+30*Math.abs(Math.sin(a))}" ry="70" fill="#fff" opacity=".7"/></g>`+`<g opacity="${0.35+0.25*Math.sin(t*16)}"><path d="M${x},${y-30} L${x+Math.cos(a)*1400},${y-30+Math.sin(a)*500} L${x+Math.cos(a+0.3)*1400},${y-30+Math.sin(a+0.3)*500}Z" fill="#ff3355"/></g>`}
function thermo(x,y,s_,v,col='#ff3355'){return `<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><rect x="-50" y="-420" width="100" height="480" rx="50" fill="#fff" stroke="#16083a" stroke-width="10"/><circle cy="100" r="90" fill="${col}" stroke="#16083a" stroke-width="10"/><rect x="-26" y="${60-460*v}" width="52" height="${460*v}" rx="26" fill="${col}"/>${[0,1,2,3,4].map(k=>`<line x1="50" y1="${-360+k*90}" x2="90" y2="${-360+k*90}" stroke="#16083a" stroke-width="8"/>`).join('')}</g>`}
function wind(t){let s='';for(let k=0;k<12;k++){const ph=(t*1.2+rnd(k))%1;const y=200+rnd(k+4)*1500;s+=`<path d="M${-300+ph*1700},${y} q80,-30 160,0 t160,0" stroke="#fff" stroke-width="10" fill="none" opacity=".75" stroke-linecap="round"/>`;}return s}
function coat(x,y,s_,r){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s_})" filter="url(#ds)"><path d="M-120,-160 L120,-160 L170,160 L-170,160Z" fill="#8a4a2a"/><path d="M-120,-160 L-220,60 L-180,90 L-110,-40Z M120,-160 L220,60 L180,90 L110,-40Z" fill="#7a3a1a"/><line x1="0" y1="-160" x2="0" y2="160" stroke="#5a2a10" stroke-width="8"/></g>`}
function scarf(x,y,K){const ny=y-1.43*K;return `<path d="M${x-0.17*K},${ny} Q${x},${ny+0.08*K} ${x+0.17*K},${ny} L${x+0.17*K},${ny+0.07*K} Q${x},${ny+0.15*K} ${x-0.17*K},${ny+0.07*K}Z" fill="#ff3355"/><rect x="${x+0.06*K}" y="${ny+0.05*K}" width="${0.08*K}" height="${0.28*K}" rx="${0.02*K}" fill="#e02040" transform="rotate(-8 ${x+0.1*K} ${ny})"/>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const sh=(k)=>Math.sin(t*60+k)*8;
  const POTE=(x,y,K,o={})=>person(x+sh(1),y,K,t,'#1fd17a',{spiky:1,...o});
  const POTE2=(x,y,K,o={})=>person(x+sh(2),y,K,t,'#ff7ad9',{hair:'long',...o});
  if(i===0){const q=rel(0,'et');c.s+=snowStreet(t);
    if(lt<q){c.s+=H(540,1820,620,{t,mood:'neutral',blink,walk:t*9})+snow(t);c.capY=1050;}
    else{c.cut=q;c.s+=H(540,2700,1200,{t,mood:'happy',blink})+snow(t,90);c.capY=1450;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`+snow(t,60,0.4)+thermo(540,1000,1.3,0.1,'#5ad0ff');
    const p=back((lt-rel(1,'froid'))/0.3);if(p>0.02)c.ui+=`<g transform="translate(540,900) scale(${p})"><circle r="420" fill="none" stroke="#ff3355" stroke-width="40"/><line x1="-300" y1="-300" x2="300" y2="300" stroke="#ff3355" stroke-width="40"/></g>`;
    c.ui+=badge('PLUS JAMAIS FROID',540,340,back((lt-rel(1,'plus'))/0.3),'#5ad0ff',72);c.capY=1650;}
  else if(i===2){const q=rel(2,'tu');
    if(lt<q){c.s+=snowStreet(t)+coat(300+ease(lt/0.8)*-600,1100-lt*200,1.2,lt*200)+H(620,1820,600,{t,mood:'happy',blink,armR:-60})+snow(t);c.ui+=stamp('NON MERCI',540,520,back((lt-rel(2,'gants'))/0.25),'#ff3355',-8,90);c.capY=1100;}
    else{c.cut=q;c.s+=sea(t)+snow(t,40)+`<g clip-path="none">${H(540,1700,620,{t,mood:'happy',blink,armL:140+Math.sin(t*6)*20,armR:-140-Math.sin(t*6)*20})}</g><path d="M0,${1250+Math.sin(t*2)*14} Q270,1210 540,1250 T1080,1250 L1080,1920 L0,1920Z" fill="#2f6ab0" opacity=".92"/>`;c.ui+=badge('EN HIVER',540,420,back((lt-rel(2,'hiver'))/0.3),'#5ad0ff',84);c.capY=1550;}}
  else if(i===3){const q=rel(3,'toi');c.s+=snowStreet(t);
    if(lt<q){c.s+=POTE(300,1820,560,{mood:'scared',blink:false})+POTE2(780,1820,560,{mood:'scared',blink:false})+`<rect width="1080" height="1920" fill="#5ad0ff" opacity=".12"/>`;c.ui+=speech(300,560,'BRRR…',1,10,'#dff4ff',64)+speech(780,600,'J’AI FROID',1,-10,'#dff4ff',56);c.shake=0.1;}
    else{c.cut=q;c.s+=POTE(200,1820,460,{mood:'scared',blink:false})+POTE2(880,1820,460,{mood:'scared',blink:false})+H(540,1820,600,{t,mood:'happy',blink,armR:-100})+cone(540+0.3*600,1820-1.25*600,1.3,-10);}
    c.s+=snow(t);c.capY=1100;}
  else if(i===4){const q=rel(4,"c'est",1);
    if(lt<q){c.s+=snowStreet(t)+H(540,1820,620,{t,mood:'neutral',blink})+snow(t);c.capY=1100;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#2a0a14"/>`+siren(540,880,1.6,t);c.ui+=badge('ALARME',540,1300,back((lt-rel(4,'alarme'))/0.3),'#ff3355',110);c.shake=0.25;c.capY=1600;}}
  else if(i===5){const a=rel(5,'blancs'),b=rel(5,'puis');const st=lt<a?0:lt<b?ease((lt-a)/0.5)*0.5:0.5+ease((lt-b)/0.6)*0.5;c.s+=`<rect width="1080" height="1920" fill="#16304a"/>`+snow(t,40)+hand(540,1000,1.5,st);
    if(lt>a)c.ui+=badge(lt<b?'BLANCS':'NOIRS',540,360,back((lt-(lt<b?a:b))/0.3),lt<b?'#ffffff':'#ff3355',100);c.capY=1650;}
  else if(i===6){const q=rel(6,'une');
    if(lt<q){c.s+=snowStreet(t)+`<g transform="rotate(-6 540 1820)">${H(540,1820,620,{t,mood:'happy',blink})}</g>`+wind(t)+snow(t,90,0.6);c.ui+=badge('-20 °C + VENT',540,420,back(lt/0.3),'#5ad0ff',80);c.shake=0.1;c.capY=1100;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`+snow(t,40);const a2=ease((lt-q)/2)*Math.PI;c.ui+=`<g transform="translate(540,880)" filter="url(#ds)"><circle r="300" fill="#fff" stroke="#16083a" stroke-width="14"/><path d="M0,0 L0,-280 A280,280 0 ${a2>Math.PI?1:0},1 ${Math.sin(a2)*280},${-Math.cos(a2)*280}Z" fill="#ff3355" opacity=".8"/><circle r="20" fill="#16083a"/></g>`+badge('< 30 MIN',540,1340,back((lt-rel(6,'demi'))/0.3),'#ffd23a',100);c.capY=1650;}}
  else if(i===7){const q=rel(7,'ton');
    if(lt<q){const v=0.8-ease(lt/2)*0.25;c.s+=`<rect width="1080" height="1920" fill="#16304a"/>`+snow(t,40)+thermo(540,1050,1.4,v,'#5ad0ff');c.ui+=`<text x="540" y="1500" font-family="IB" font-size="170" fill="#5ad0ff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">${(37-ease(lt/2)*2).toFixed(1)} °C</text>`+badge('HYPOTHERMIE',540,340,back((lt-rel(7,"c'est"))/0.3),'#ff3355',80);c.capY=1700;}
    else{c.cut=q;c.s+=`<rect width="1080" height="1920" fill="#0c2a4a"/>`+brain(540,860,1.6,t*0.2,{eyes:1,sad:1})+`<rect width="1080" height="1920" fill="#5ad0ff" opacity=".15"/>`;c.ui+=meter(540,1280,0.15+0.05*Math.sin(t),'VITESSE','#5ad0ff',1);c.capY=1600;}}
  else if(i===8){const a=rel(8,'certaines'),b=rel(8,'et');
    if(lt<a){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;c.ui+=`<text x="540" y="1000" font-family="IB" font-size="300" fill="#ffd23a" text-anchor="middle">?!</text>`;c.capY=1300;}
    else if(lt<b){c.cut=a;c.s+=snowStreet(t)+person(540,1820,620,t,'#8a7a6a',{mood:'happy',blink:false})+`<rect width="1080" height="1920" fill="#ff8a1f" opacity=".15"/>`+snow(t);c.ui+=speech(540,560,'J’AI CHAUD…',back((lt-rel(8,'chaud'))/0.3),0,'#ffe2b0',72);c.capY=1100;}
    else{c.cut=b;c.s+=snowStreet(t)+person(540,1820,620,t,'#8a7a6a',{mood:'happy',blink:false,armL:120,armR:-120})+coat(200-(lt-b)*200,1500+(lt-b)*80,1,-(lt-b)*90)+snow(t);c.ui+=stamp('DANGER',540,560,back((lt-rel(8,'vetements'))/0.25),'#ff3355',-8,110);c.capY=1100;}}
  else if(i===9){const q=rel(9,"c'est");c.s+=snowStreet(t)+snow(t);
    if(lt<q){c.s+=H(540,1820,620,{t,mood:'scared',blink:false})+`<rect width="1080" height="1920" fill="#5ad0ff" opacity=".1"/>`;c.ui+=speech(540,560,'BRRR !',back(lt/0.3),0,'#dff4ff',80);c.shake=0.08;c.capY=1100;}
    else{c.cut=q;c.s+=H(540,1820,620,{t,mood:'happy',blink})+scarf(540,1820,620);for(let k=0;k<5;k++){const ph=(t*0.5+k/5)%1;c.ui+=`<text x="${200+k*170}" y="${1200-ph*700}" font-family="IB" font-size="90" fill="#ff3fa4" opacity="${1-ph}">♥</text>`;}c.ui+=badge('ALARME DE SURVIE',540,420,back((lt-rel(9,'sauve'))/0.3),'#1fd17a',72);c.capY=1100;}}
  c.ui=clockHud(TEMP[i],lt,i>0&&TEMP[i]!==TEMP[i-1])+c.ui;
  finish(t,i,lt,c);
}
render(0);
