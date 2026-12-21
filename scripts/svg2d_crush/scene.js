// ===== Et si ton crush entendait tes pensées pendant 10 secondes ? =====
const KEY=['tout','secondes','six','mille','rien','yeux','entendu','pates','date','pire','ail','deteste','cool','vite',"t'aime",'silence','aussi','bouche'];
const NUM=[10,null,10,9,8,7,6,5,4,2,1,0];
function timer(t,i,lt){let n=NUM[i];if(n===null)return '';if(i===8&&lt>rel(8,'trois')-0.05)n=3;
  const fresh=i===0?back((lt-rel(0,'dix'))/0.3):1;const frac=n/10;const col=n<=3?'#ff3355':'#3cf0ff';
  const pulse=1+0.08*Math.exp(-((lt-(i===8&&n===3?rel(8,'trois'):0))*8));
  const a=2*Math.PI*frac,r=95;const x2=Math.sin(a)*r,y2=-Math.cos(a)*r;
  return `<g transform="translate(900,200) scale(${fresh*pulse})" filter="url(#ds)"><circle r="118" fill="#16083a"/><circle r="${r}" fill="none" stroke="#2a2a55" stroke-width="20"/>`+
  (frac>=1?`<circle r="${r}" fill="none" stroke="${col}" stroke-width="20"/>`:frac>0?`<path d="M0,${-r} A${r},${r} 0 ${frac>0.5?1:0},1 ${x2},${y2}" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round"/>`:'')+
  `<text y="38" font-family="IB" font-size="${n>=10?100:120}" fill="${col}" text-anchor="middle">${n}</text></g>`}
function cloud(x,y,w,h,col='#fff'){let s='';const n=Math.max(5,Math.round(w/90));for(let k=0;k<n;k++){const a=k/n*2*Math.PI;s+=`<circle cx="${x+Math.cos(a)*w/2*0.85}" cy="${y+Math.sin(a)*h/2*0.8}" r="${h*0.36}" fill="${col}" stroke="#16083a" stroke-width="8"/>`;}
  for(let k=0;k<n;k++){const a=k/n*2*Math.PI;s+=`<circle cx="${x+Math.cos(a)*w/2*0.85}" cy="${y+Math.sin(a)*h/2*0.8}" r="${h*0.36-4}" fill="${col}"/>`;}
  return s+`<ellipse cx="${x}" cy="${y}" rx="${w/2*0.85}" ry="${h/2*0.8}" fill="${col}"/>`}
function thought(x,y,txt,p,hx,hy,o={}){if(p<=0.02)return '';const col=o.col||'#fff',fs=(o.fs||56)*1.25,lines=txt?txt.split('|'):[];const w=o.w||Math.max(440,Math.max(0,...lines.map(l=>l.length))*fs*0.6+160),h=o.h||Math.max(260,lines.length*fs*1.2+(o.icon?260:100));
  let s=`<g transform="translate(${x},${y}) scale(${p}) translate(${-x},${-y})" filter="url(#ds)">`;
  for(let k=1;k<=3;k++){const f=k/4;s+=`<circle cx="${lerp(hx,x,f*0.75)}" cy="${lerp(hy,y+h/2,f*0.85)}" r="${10+k*9}" fill="${col}" stroke="#16083a" stroke-width="6"/>`;}
  s+=cloud(x,y,w,h,col);const iy=o.icon?y-h*0.12:y;
  if(o.icon) s+=`<g transform="translate(${x},${lines.length?y-h*0.17:y}) scale(1.3)">${o.icon(0,0,1)}</g>`;
  s+=lines.map((l,k)=>`<text x="${x}" y="${(o.icon?y+h*0.2:y)+(k-(lines.length-1)/2)*fs*1.2+fs*0.36}" font-family="IB" font-size="${fs}" fill="${o.tc||'#16083a'}" text-anchor="middle">${l}</text>`).join('');
  return s+`</g>`}
function wave(x1,y1,x2,y2,t,p=1,col='#3cf0ff'){if(p<=0.02)return '';const n=40;let d='';const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
  for(let k=0;k<=n;k++){const f=k/n*p;const a=Math.sin(f*L/28-t*14)*18*Math.sin(Math.PI*k/n);d+=(k?'L':'M')+(x1+dx*f+nx*a).toFixed(1)+','+(y1+dy*f+ny*a).toFixed(1);}
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="16" opacity=".35" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`}
function blush(x,hc,K,a=1){return `<ellipse cx="${x-0.13*K}" cy="${hc+0.09*K}" rx="${0.05*K}" ry="${0.028*K}" fill="#ff4f8b" opacity="${0.6*a}"/><ellipse cx="${x+0.13*K}" cy="${hc+0.09*K}" rx="${0.05*K}" ry="${0.028*K}" fill="#ff4f8b" opacity="${0.6*a}"/>`}
function sweat(x,y,t,K){const ph=(t*1.5)%1;return `<path d="M${x},${y+ph*0.12*K} q${-0.03*K},${0.05*K} 0,${0.07*K} q${0.03*K},${-0.02*K} 0,${-0.07*K}Z" fill="#7fd8ff" stroke="#16083a" stroke-width="4" opacity="${1-ph*0.6}"/>`}
const IC={
 eyes:(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="-70" cy="0" rx="55" ry="40" fill="#fff" stroke="#16083a" stroke-width="7"/><ellipse cx="70" cy="0" rx="55" ry="40" fill="#fff" stroke="#16083a" stroke-width="7"/><circle cx="-70" cy="0" r="24" fill="#6a3a1e"/><circle cx="70" cy="0" r="24" fill="#6a3a1e"/><circle cx="-62" cy="-8" r="8" fill="#fff"/><circle cx="78" cy="-8" r="8" fill="#fff"/><text x="0" y="-50" font-family="IB" font-size="50" fill="#ffd23a" text-anchor="middle">✦ ✦</text></g>`,
 pasta:(x,y)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="30" rx="130" ry="40" fill="#fff" stroke="#16083a" stroke-width="7"/><path d="M-90,20 q20,-60 40,0 q20,-60 40,0 q20,-60 40,0 q20,-60 40,0 M-80,30 q25,-50 50,0 q25,-50 50,0 q25,-50 50,0" fill="none" stroke="#f2c14e" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="-5" r="26" fill="#e8402a"/><circle cx="-10" cy="-12" r="7" fill="#ff7a5a"/></g>`,
 date:(x,y)=>`<g transform="translate(${x},${y})">${IC.pasta(0,20)}<rect x="-150" y="-80" width="18" height="70" fill="#fff" stroke="#16083a" stroke-width="4"/><path d="M-141,-80 q-12,-20 0,-36 q12,16 0,36Z" fill="#ffb020"/><text x="140" y="-30" font-family="IB" font-size="80" fill="#ff3fa4" text-anchor="middle">♥</text></g>`,
 garlic:(x,y)=>`<g transform="translate(${x},${y})"><path d="M0,-80 q10,30 50,60 q50,40 20,80 q-30,25 -70,25 q-40,0 -70,-25 q-30,-40 20,-80 q40,-30 50,-60Z" fill="#fffbe8" stroke="#16083a" stroke-width="7"/><path d="M0,-30 v100 M-35,-5 q-15,40 0,80 M35,-5 q15,40 0,80" stroke="#c9b98a" stroke-width="5" fill="none"/><path d="M-20,-80 l20,-30 l20,30" stroke="#7a9a3a" stroke-width="8" fill="none"/></g>`,
 shades:(x,y)=>`<g transform="translate(${x},${y})"><path d="M-150,-20 h300 l-10,20 h-20 q-10,50 -60,50 q-45,0 -55,-50 h-10 q-10,50 -55,50 q-50,0 -60,-50 h-20Z" fill="#16083a"/><path d="M-110,-5 l30,0" stroke="#fff" stroke-width="6" opacity=".6"/><text x="0" y="-45" font-family="IB" font-size="46" fill="#ffd23a" text-anchor="middle">COOL ?</text></g>`,
 heart:(x,y)=>`<g transform="translate(${x},${y})"><path d="M0,60 C-120,-20 -90,-110 -30,-100 C-10,-96 0,-80 0,-70 C0,-80 10,-96 30,-100 C90,-110 120,-20 0,60Z" fill="#ff3fa4" stroke="#16083a" stroke-width="7"/></g>`,
 noise:(x,y,t)=>{let s=`<g transform="translate(${x},${y})">`;for(let k=0;k<26;k++) s+=`<rect x="${-150+rnd(k+Math.floor(TT*20))*280}" y="${-60+rnd(k*3+Math.floor(TT*20))*100}" width="${20+rnd(k)*50}" height="8" fill="#9aa3c4"/>`;return s+'</g>'}
};
let TT=0;
function render(t){TT=t;
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const CRUSH=(x,y,K,o={})=>person(x,y,K,t,'#b05cff',{hair:'long',hairCol:'#2a1a12',...o});
  // standard two-shot: hero left, crush right
  const HX=330,CX=760,Y=1780,K=520,hcH=Y-1.64*K,hcC=Y-1.64*K;
  const two=(hm,cm,o={})=>park(t)+H(HX,Y,K,{t,mood:hm,blink,...(o.h||{})})+CRUSH(CX,Y,K,{mood:cm,blink:o.cb??blink,...(o.c||{})})+(o.blushC?blush(CX,hcC,K,o.blushC):'')+(o.blushH?blush(HX,hcH,K,o.blushH):'')+(o.sweat?sweat(HX+0.22*K,hcH-0.05*K,t,K):'');
  const TH=(txt,p,o={})=>thought(o.x??420,o.y??540,txt,p,HX+40,hcH-0.25*K,o);
  const HEAR=(p)=>wave(HX+60,hcH-0.2*K,CX-0.2*K,hcC,t,p);
  if(i===0){const q=rel(0,'ton');
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="#16083a"/>`;const p=back(lt/0.3);c.ui+=`<g transform="translate(540,880) scale(${p})"><text font-family="IB" font-size="380" fill="#3cf0ff" text-anchor="middle" paint-order="stroke" stroke="#000" stroke-width="16">10</text></g>`;c.shake=lt<0.3?0.6:0;c.capY=1450;}
    else{c.cut=q;c.s+=two('wow','happy');c.s+=brain(HX+20,hcH-0.42*K,0.4,t)+HEAR(ease((lt-q)/0.6));c.ui+=badge('ELLE ENTEND TOUT',540,560,back((lt-rel(0,'tout'))/0.3),'#ff3fa4',64);c.capY=1500;c.zoom=1.1;}}
  else if(i===1){c.s+=`<rect width="1080" height="1920" fill="#2a1050"/>`+brain(540,900,1.25,t);
    const n=Math.round(6200*ease((lt-rel(1,'six')+0.3)/1.0));for(let k=0;k<16;k++){const a=k/16*6.283+t*0.6,r=330+Math.sin(t*3+k)*30;c.s+=cloud(540+Math.cos(a)*r,900+Math.sin(a)*r*1.2,70,46);}
    c.ui+=`<text x="540" y="1460" font-family="IB" font-size="170" fill="#ffd23a" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="18">${n>0?n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' '):''}</text><text x="540" y="1560" font-family="IB" font-size="70" fill="#fff" text-anchor="middle">${n>0?'PENSÉES / JOUR':''}</text>`;c.capY=420;}
  else if(i===2){const q=rel(2,'pense');c.s+=two('scared','neutral',{sweat:1,c:{look:[-1,0]}});
    if(lt>q-0.1) c.ui+=TH('PENSE À RIEN…|PENSE À RIEN…',back((lt-q+0.1)/0.3),{fs:50,icon:(x,y)=>IC.noise(x,y-30)});
    c.zoom=1+0.08*ease(lt/D);c.capY=1520;}
  else if(i===3){const q=rel(3,'elle',1);c.s+=two(lt<q?'happy':'scared',lt<q?'neutral':'wow',{blushH:lt<q?1:0,blushC:lt>q?ease((lt-q)/0.5):0,sweat:lt>q});
    c.ui+=TH('BEAUX YEUX…',back((lt-rel(3,'elle')+0.1)/0.3),{icon:IC.eyes,col:'#ffe6f4'});
    c.s+=HEAR(ease((lt-rel(3,'beaux'))/0.6));if(lt>q){c.ui+=stamp('ENTENDU',720,1180,back((lt-q-0.2)/0.25));c.shake=lt-q<0.5?0.5:0;}c.capY=1540;}
  else if(i===4){const q=rel(4,'des');c.s+=two('scared','wow',{sweat:1,blushC:0.6});
    if(lt<q){c.ui+=TH('NON NON NON|UN TRUC NORMAL',back((lt-rel(4,'non'))/0.25),{fs:48});c.shake=0.25;}
    else{c.cut=q;c.ui+=TH('DES PÂTES.',back((lt-q)/0.3),{icon:IC.pasta});c.s+=HEAR(ease((lt-q)/0.5));}
    c.capY=1540;}
  else if(i===5){const q=rel(5,'c');c.s+=two('scared',lt<q?'wow':'happy',{sweat:1,blushC:1});
    c.ui+=TH('PÂTES… AVEC ELLE…|EN DATE ?!',back((lt-rel(5,'des'))/0.3),{icon:IC.date,col:'#ffe6f4',fs:46});c.s+=HEAR(ease((lt-rel(5,'des'))/0.6));
    if(lt>q){c.ui+=stamp('C’EST PIRE',560,1200,back((lt-q)/0.25),'#ff3355',8,90);c.shake=lt-q<0.4?0.7:0.1;}c.capY=1560;}
  else if(i===6){const q=rel(6,"j'ai");c.cut=0;
    c.s+=`<g transform="translate(540,960) scale(1.5) translate(-${HX+80},-${hcH+80})">${two('scared','neutral',{sweat:1})}</g>`;
    c.ui+=TH('J’AI MANGÉ DE L’AIL ?!',back((lt-q)/0.3),{icon:IC.garlic,x:600,y:520,fs:48});c.capY=1500;c.shake=0.1;}
  else if(i===7){const q=rel(7,'pourquoi');const laugh=lt>rel(7,'elle')-0.05;
    c.s+=two('scared',laugh?'happy':'neutral',{sweat:1,c:{tilt:laugh?Math.sin(t*20)*5:0}});
    if(laugh&&lt<q) c.ui+=`<text x="${CX+120}" y="${hcC-0.25*K}" font-family="IB" font-size="70" fill="#fff" paint-order="stroke" stroke="#16083a" stroke-width="10" transform="rotate(10 ${CX} ${hcC})">HA HA</text>`;
    if(lt>q-0.1){const w=Math.sin(t*9)*6;c.ui+=`<g transform="rotate(${w} 380 560)">${TH('POURQUOI ELLE RIGOLE ?|ELLE ME DÉTESTE ?',back((lt-q+0.1)/0.3),{fs:44,w:860,x:540,y:560})}</g>`;c.shake=0.2;}
    c.capY=1540;}
  else if(i===8){const q=rel(8,'dis');const k3=lt>rel(8,'trois')-0.05;
    if(lt<q){c.s+=`<rect width="1080" height="1920" fill="${k3?'#3a0a1a':'#16083a'}"/>`;c.ui+=`<text x="540" y="1100" font-family="IB" font-size="420" fill="#ff3355" text-anchor="middle" transform="scale(1)">${k3?3:4}</text>`;c.shake=0.5;c.capY=1450;}
    else{c.cut=q;c.s+=`<g transform="translate(540,960) scale(1.35) translate(-540,-860)">${two('wow','neutral',{sweat:1})}</g>`;
      c.ui+=TH('DIS UN TRUC COOL.|VITE.',back((lt-q)/0.25),{icon:IC.shades,fs:46});c.shake=0.25;}
    c.capY=1560;}
  else if(i===9){const q=rel(9,'je');c.s+=park(t)+`<rect width="1080" height="1920" fill="#ff3fa4" opacity=".14"/>`;
    const z=1.5+0.3*ease(lt/D);c.s+=`<g transform="translate(540,1080) scale(${z}) translate(-${(HX+CX)/2},-${hcH+60})">${H(HX,Y,K,{t,mood:'scared',blink:false})}${CRUSH(CX,Y,K,{mood:'wow',blink:false})}${blush(HX,hcH,K,1)}</g>`;
    c.ui+=TH('JE CROIS QUE|JE T’AIME BIEN.',back((lt-q)/0.3),{icon:IC.heart,col:'#ffe6f4',x:540,y:500,fs:52})+wave(380,760,760,900,t,ease((lt-q-0.4)/0.6),'#ff7ad9');c.capY=1600;}
  else if(i===10){c.s+=`<rect width="1080" height="1920" fill="#0a0420"/>`;
    c.s+=`<g transform="translate(540,1000) scale(2.1) translate(-${CX},-${hcC+120})" opacity=".95">${park(t)}${CRUSH(CX,Y,K,{mood:'neutral',blink:false})}</g><rect width="1080" height="1920" fill="#000" opacity=".45"/>`;
    c.ui+=`<text x="540" y="560" font-family="IB" font-size="200" fill="#ff3355" text-anchor="middle" opacity="${1-ease((lt-0.8)/0.4)}">1</text>`;c.capY=1500;}
  else if(i===11){const q=rel(11,'moi');
    c.s+=two(lt<q?'wow':'happy',lt<q?'neutral':'happy',{blushC:1,blushH:lt>q?1:0,cb:false});
    if(lt<q){c.ui+=`<g transform="translate(${CX},${hcC+0.12*K})"><rect x="-40" y="-8" width="80" height="14" rx="7" fill="#16083a"/></g>`+stamp('BOUCHE FERMÉE',540,560,back((lt-rel(11,'sans'))/0.25),'#ffd23a',-6,64);}
    else{c.cut=q;c.ui+=thought(700,520,'MOI AUSSI.',back((lt-q)/0.3),CX-30,hcC-0.25*K,{icon:IC.heart,col:'#ffe6f4',fs:66})+wave(CX-60,hcC-0.2*K,HX+0.2*K,hcH,t,ease((lt-q)/0.5),'#ff7ad9')+hearts(t,10);c.shake=lt-q<0.3?0.4:0;}
    c.capY=1560;}
  c.ui=timer(t,i,lt)+c.ui;
  finish(t,i,lt,c);
}
render(0);
