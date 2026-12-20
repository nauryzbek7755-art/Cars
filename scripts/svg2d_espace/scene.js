// ===== Sans combinaison dans l'espace : 15 secondes =====
const PAL=['#2f7bff','#ff3fa4','#16c6cf','#ffb020','#7b4dff','#1fd17a','#ff5b3a','#ff7ad9'];
const wf=(i,p)=>{const w=WD[i].find(x=>x[2].toLowerCase().startsWith(p));return w?w[0]:WD[i][0][0]};
const rel=(i,p)=>wf(i,p)-S[i];
let WFL=[];WD.forEach((l,i)=>l.forEach(w=>WFL.push([...w,i])));
const CC=['#3cff6b','#35b6ff','#ffd23a','#ff4fc3'];
function caption(t,y){let cur=null,idx=0;for(let k=0;k<WFL.length;k++){if(t>=WFL[k][0]-0.04&&t<(WFL[k+1]?Math.min(WFL[k+1][0]-0.04,WFL[k][1]+0.35):WFL[k][1]+0.4)){cur=WFL[k];idx=k;}}
  if(!cur) return '';let w=cur[2].replace(/[…,.:!?]+$/,'').toUpperCase();const p=back((t-cur[0]+0.04)/0.13),c=CC[idx%4];const sz=w.length>11?92:(w.length>7?112:140);
  return `<g transform="translate(540,${y}) scale(${p}) rotate(${(rnd(idx)-.5)*6})" font-family="IB" text-anchor="middle"><text y="10" font-size="${sz}" fill="#16083a" stroke="#16083a" stroke-width="34" stroke-linejoin="round">${w}</text><text font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="5" paint-order="stroke">${w}</text></g>`}
function badge(txt,x,y,p=1,col='#ffd23a',fs=70){if(p<=0.02)return '';const w=txt.length*fs*0.62+80;return `<g transform="translate(${x},${y}) scale(${p})" filter="url(#ds)"><rect x="${-w/2}" y="${-fs*0.9}" width="${w}" height="${fs*1.8}" rx="${fs*0.4}" fill="#1a1050" stroke="${col}" stroke-width="7"/><text y="${fs*0.35}" font-family="IB" font-size="${fs}" fill="${col}" text-anchor="middle">${txt}</text></g>`}
// space seconds shown on the HUD
function spaceSec(t){const K=[[0,0],[S[1],1],[S[2],5],[S[4],10],[S[5],15]];if(t>=S[6])return null;let v=0;for(let k=0;k<K.length;k++){if(t>=K[k][0]){const pv=k?K[k-1][1]:0;v=lerp(pv,K[k][1],clamp((t-K[k][0])/0.5));}}return v}
function hud(t,p,col){if(p<=0.02)return '';const v=spaceSec(t);if(v===null)return '';const rem=15-v,n=Math.ceil(rem-0.001),frac=n-rem;const left=rem;const a=clamp(left/15)*Math.PI*2;
  const red=rem<=5;const c=red?'#ff3355':(col||'#3cff6b');
  return `<g transform="translate(540,230) scale(${p})" filter="url(#ds)"><circle r="150" fill="#0a0a2a" stroke="#2a2a5a" stroke-width="20"/><path d="M0,-150 A150,150 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*150},${-Math.cos(a)*150}" stroke="${c}" stroke-width="20" fill="none" stroke-linecap="round"/><text y="40" font-family="IB" font-size="${120+(frac<0.15&&v>0?20:0)}" fill="${c}" text-anchor="middle">${n}</text><text y="105" font-family="IB" font-size="30" fill="#9aa3c4" text-anchor="middle">RESTE</text></g>`}
function floatHero(x,y,K,t,o={}){let h=hero(0,0,K,{t,...o});h=h.replace(/^<ellipse[^>]*\/>/,'');const r=o.rot!==undefined?o.rot:Math.sin(t*0.9)*14;
  return `<g transform="translate(${x},${y+Math.sin(t*1.3)*14}) rotate(${r}) translate(0,${K*0.85})">${h}</g>`}
function earthLimb(t,y=1700,r=1400){return `<circle cx="540" cy="${y+r}" r="${r+40}" fill="#7fd0ff" opacity=".25"/><circle cx="540" cy="${y+r}" r="${r}" fill="url(#ocean)"/>`+
  [0,1,2,3,4].map(k=>{const x=((k*330+t*12)%1650)-300;return `<ellipse cx="${x}" cy="${y+60+rnd(k)*80}" rx="${140+rnd(k+2)*90}" ry="${40+rnd(k+3)*20}" fill="#5fbf5a"/>`}).join('')+
  [0,1,2,3].map(k=>{const x=((k*420+t*20)%1700)-300;return `<ellipse cx="${x}" cy="${y+30+rnd(k+7)*60}" rx="${180}" ry="${22}" fill="#fff" opacity=".7"/>`}).join('')}
function space(t){let s=spaceBG(t);s+=`<circle cx="860" cy="420" r="260" fill="#7b4dff" opacity=".08"/><circle cx="200" cy="900" r="320" fill="#ff3fa4" opacity=".06"/>`;return s}
function puffs(x,y,lt,n=6){let s='';for(let k=0;k<n;k++){const u=clamp((lt-k*0.08)/1.2);if(u<=0)continue;s+=`<circle cx="${x+u*(160+rnd(k)*220)*(k%2?1:-1)*0.6}" cy="${y-u*(120+rnd(k+3)*200)}" r="${50+u*110}" fill="#dfefff" opacity="${0.7*(1-u)}"/>`;}return s}
function lungs(x,y,p,crack,t){if(p<=0.02)return '';let s=`<g transform="translate(${x},${y}) scale(${p*(1+crack*0.06*Math.sin(t*20))})" filter="url(#ds)"><circle r="150" fill="#1a1050" stroke="${crack?'#ff3355':'#35b6ff'}" stroke-width="8"/>`;
  s+=`<path d="M-12,-90 v40 M12,-90 v40 M-12,-50 Q-30,-40 -40,-20 M12,-50 Q30,-40 40,-20" stroke="#ffb0c0" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-20,-40 C-110,-60 -110,90 -30,90 C-10,90 -10,10 -20,-40Z" fill="#ff7a9a"/><path d="M20,-40 C110,-60 110,90 30,90 C10,90 10,10 20,-40Z" fill="#ff7a9a"/>`;
  if(crack) s+=`<path d="M-70,0 l20,20 l-15,15 l20,20 M70,-10 l-18,22 l14,14 l-20,24" stroke="#fff" stroke-width="7" fill="none"/><text x="0" y="-100" font-family="IB" font-size="60" fill="#ff3355" text-anchor="middle">!</text>`;
  return s+`</g>`}
function bubbles(cx,cy,lt,n=18){let s='';for(let k=0;k<n;k++){const ph=(lt*1.3+rnd(k))%1;s+=`<circle cx="${cx+(rnd(k+5)-0.5)*170+Math.sin(lt*6+k)*12}" cy="${cy-ph*260}" r="${8+rnd(k+2)*18}" fill="none" stroke="#bfe6ff" stroke-width="5" opacity="${1-ph}"/>`;}return s}
function capsule(x,y,s_,t,hatch){let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)"><path d="M-260,-120 L180,-170 Q300,-170 300,0 Q300,170 180,170 L-260,120Z" fill="#e8ecf4"/><path d="M-260,-120 L-260,120 L-330,90 L-330,-90Z" fill="#9aa3c4"/>`;
  s+=`<rect x="-230" y="-150" width="40" height="300" fill="#ff3355" opacity=".8"/>`;for(let k=0;k<3;k++) s+=`<circle cx="${-120+k*100}" cy="-40" r="26" fill="#35b6ff" stroke="#1a1050" stroke-width="6"/>`;
  s+=`<rect x="-150" y="20" width="170" height="${120}" rx="20" fill="#1a1050"/><rect x="-150" y="20" width="${170*(1-hatch)}" height="120" rx="20" fill="#c8cede" stroke="#9aa3c4" stroke-width="6"/>`;
  s+=`<rect x="-700" y="-30" width="440" height="60" fill="#c8cede"/>${[0,1,2,3,4,5].map(k=>`<rect x="${-690+k*72}" y="-60" width="60" height="120" fill="#2a4aa0" stroke="#9ab" stroke-width="3"/>`).join('')}`;
  return s+`</g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  let s=DEFS.replace('</defs>',TX+'</defs>'),ui='',shake=0,capY=1120,zoom=1,zx=540,zy=960,hudOn=1;
  const blink=(t%3.1)>2.98;
  if(i===0){s+=space(t)+earthLimb(t,1650);const k=easeOut(lt/0.5);zoom=1.35-0.3*k;
    s+=floatHero(540,1000,480,t,{mood:'scared',armL:120+Math.sin(t*8)*20,armR:-120+Math.sin(t*7)*20,flag:false,rot:Math.sin(t*2)*18});
    shake=lt<0.35?0.9:0.15;ui+=badge('PAS DE COMBINAISON',540,1600,back((lt-0.4)/0.3),'#ff4fc3',58);}
  else if(i===1){s+=space(t)+earthLimb(t,1750);const ex=rel(1,'expire');const puffing=lt<ex;
    s+=floatHero(400,1020,460,t,{mood:puffing?'wow':'scared',armL:35,armR:-40,flag:false});
    if(!puffing) s+=puffs(440,720,lt-ex,10);
    ui+=lungs(820,1020,back((lt-rel(1,'poumon')+0.2)/0.3),lt>rel(1,'dechir')-0.1||lt>rel(1,'déchir')-0.1,t);
    ui+=badge('EXPIRE !',400,1560,back((lt-ex+0.1)/0.3),'#3cff6b',90);shake=lt>rel(1,'déchir')-0.05&&lt<rel(1,'déchir')+0.4?0.7:0.1;}
  else if(i===2){s+=space(t);const z=1+ease(lt/0.6)*1.6;s+=`<g transform="translate(540,${lerp(840,900,ease(lt/0.6))}) scale(${z}) translate(-540,-840)">${floatHero(540,1250,520,t,{mood:'wow',rot:0,flag:false,armL:12,armR:-12})}</g>`;
    const b=rel(2,'bouill');if(lt>b-0.3) s+=bubbles(540,900+60*z,lt-b+0.3,22);
    ui+=badge('SALIVE QUI BOUT',540,1640,back((lt-b+0.1)/0.3),'#35b6ff',72);ui+=badge('À 37 °C !',540,1790,back((lt-b-0.3)/0.3),'#ffd23a',56);capY=1450;}
  else if(i===3){s+=space(t)+earthLimb(t,1500)+`<rect width="1080" height="1920" fill="#000" opacity=".35"/>`;s+=floatHero(540,1150,380,t,{mood:'happy',flag:false});
    ui+=button('+ Abonne-toi',760,lt);const cp=easeOut((lt-0.35)/0.4);ui+=cursor(lerp(900,640,cp),lerp(960,790,cp),lt>0.8&&lt<1.0);hudOn=0;capY=1000;}
  else if(i===4){s+=space(t)+earthLimb(t,1750);const g=rel(4,'gonfle'),ex=rel(4,"n'expl");const sw=1+0.28*ease((lt-g+0.2)/0.8)+(lt>g?0.03*Math.sin(t*9):0);
    s+=`<g transform="translate(540,1050) scale(${sw},${1+(sw-1)*0.55}) translate(-540,-1050)">${floatHero(540,1050,470,t,{mood:'scared',flag:false,armL:45,armR:-45,rot:Math.sin(t)*6})}</g>`;
    if(lt>ex-0.1) ui+=badge('PAS D’EXPLOSION ✓',540,1560,back((lt-ex+0.1)/0.3),'#3cff6b',66);else if(lt>g-0.1) ui+=badge('+ 30 % ?',540,1560,back((lt-g+0.1)/0.3),'#ff4fc3',80);
    shake=lt>g&&lt<ex?0.35:0.1;}
  else if(i===5){s+=space(t)+earthLimb(t,1750);s+=floatHero(540,1050,470,t,{mood:'sad',flag:false,blink:lt>0.9,armL:10,armR:-10,rot:Math.sin(t*0.6)*30});
    const k=ease((lt-rel(5,'noir')+0.2)/1.0);s+=`<rect width="1080" height="1920" fill="url(#tunnel)" opacity="${k}"/><rect width="1080" height="1920" fill="#000" opacity="${clamp((k-0.6)/0.4)*0.95}"/>`;shake=0.05;}
  else if(i===6){s+=space(t)+earthLimb(t,1800);const k=ease(lt/(D*0.8));s+=capsule(lerp(1500,820,ease(lt/0.8)),900,0.9,t,ease((lt-0.6)/0.4));
    s+=floatHero(lerp(320,640,k),lerp(1150,1000,k),lerp(420,260,k),t,{mood:lt>rel(6,'surviv')?'happy':'sad',blink:lt<rel(6,'récup'),flag:false,rot:lerp(30,0,k)});
    ui+=`<path d="M${lerp(1500,820,ease(lt/0.8))-250},${980} Q600,1100 ${lerp(320,640,k)+40},${lerp(1150,1000,k)-200}" stroke="#ffd23a" stroke-width="10" fill="none" stroke-dasharray="20 14"/>`;
    ui+=badge('< 90 SECONDES',540,330,back((lt-rel(6,'avant')+0.1)/0.3),'#ffd23a',80);if(lt>rel(6,'surviv')-0.1) ui+=badge('SURVIE ✓',540,1580,back((lt-rel(6,'surviv')+0.1)/0.3),'#3cff6b',100);hudOn=0;capY=1700;}
  else if(i===7){s+=space(t)+earthLimb(t,1650);s+=floatHero(540,1050,430,t,{mood:'happy',flag:false,armL:150+Math.sin(t*10)*15,armR:-15});
    ui+=badge('TOI : ? SECONDES',540,300,back(lt/0.3),'#ffd23a',80);const c=rel(7,'comment');ui+=button('Commente !',560,lt-c+0.2);hudOn=0;capY=1500;}
  s=zoom!==1?`<g transform="translate(${zx},${zy}) scale(${zoom}) translate(${-zx},${-zy})">${s}</g>`:s;
  if(hudOn) ui+=hud(t,back(t/0.3));
  s+=ui+caption(t,capY);
  const dt=t-S[i];
  if(i>0&&dt<0.12&&i!==3){const k=1-dt/0.12;s+=`<rect width="1080" height="1920" fill="#fff" opacity="${k*0.5}"/>`;for(let j=0;j<6;j++) s+=`<rect x="${(rnd(j+t)-0.5)*120}" y="${rnd(j+3)*1920}" width="1080" height="${30+rnd(j)*60}" fill="${PAL[j%PAL.length]}" opacity="${k*0.6}"/>`;shake=Math.max(shake,k*0.8);}
  s+=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(t>T-0.3) s+=`<rect width="1080" height="1920" fill="#000" opacity="${(t-(T-0.3))/0.3}"/>`;
  const sx=Math.sin(t*61)*24*shake, sy=Math.cos(t*53)*18*shake, kick=1+0.04*Math.exp(-Math.max(0,dt)*6);
  SV.innerHTML=`<g transform="translate(${540+sx},${960+sy}) scale(${kick}) translate(-540,-960)">${s}</g>`;
}
render(0);
