// ===== Et si tout le monde voyait ton historique de recherche ? =====
const KEY=['geant','historique',"s'affiche",'internet','malade','semblant','prof','chat','rigole','crush','compatible','la','riche','dormant','supprimer','minutes','change','vacances','survivre'];
const Q=['comment faire semblant d’être malade','est-ce normal de parler à son chat','Léa signe astrologique compatible','comment devenir riche en dormant','comment supprimer son historique'];
const QT=[[2,'comment'],[3,'est-ce'],[4,'le'],[5,'comment'],[6,'comment']];
function yard(t){let s=sky('skyDay',t)+`<rect y="1250" width="1080" height="670" fill="#c8b89a"/>`;
  s+=`<rect x="-20" y="820" width="1120" height="440" fill="#e8d0a8"/><rect x="-20" y="800" width="1120" height="40" fill="#a8744a"/>`;for(let k=0;k<7;k++) s+=`<rect x="${20+k*150}" y="900" width="100" height="120" rx="8" fill="#8fd0ff" stroke="#fff" stroke-width="8"/><rect x="${20+k*150}" y="1080" width="100" height="120" rx="8" fill="#8fd0ff" stroke="#fff" stroke-width="8"/>`;return s}
function screen(t,title,items,o={}){const x=540,y=o.y||640,w=1000,h=o.h||700;let s=`<g filter="url(#ds)"><rect x="${x-w/2-20}" y="${y-h/2-20}" width="${w+40}" height="${h+40}" rx="26" fill="#16161e"/><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="14" fill="#fff"/>`;
  s+=`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="80" rx="14" fill="${o.col||'#2f7bff'}"/><text x="${x}" y="${y-h/2+56}" font-family="IB" font-size="46" fill="#fff" text-anchor="middle">${title}</text>`;
  items.forEach((it,k)=>{const yy=y-h/2+150+k*112;const shown=it.txt.slice(0,Math.floor(it.txt.length*clamp(it.p)));const cur=it.p>0&&it.p<1&&Math.sin(t*20)>0?'|':'';
    s+=`<rect x="${x-w/2+20}" y="${yy-50}" width="${w-40}" height="96" rx="14" fill="${it.hi?'#fff3b0':'#f2f4fa'}"/><circle cx="${x-w/2+70}" cy="${yy-8}" r="20" fill="none" stroke="#9aa3c4" stroke-width="6"/><line x1="${x-w/2+84}" y1="${yy+6}" x2="${x-w/2+98}" y2="${yy+20}" stroke="#9aa3c4" stroke-width="6"/>
      <text x="${x-w/2+120}" y="${yy+8}" font-family="IB" font-size="${it.fs||44}" fill="#16083a">${shown}${cur}</text>${it.time?`<text x="${x+w/2-40}" y="${yy+8}" font-family="IB" font-size="28" fill="#ff3355" text-anchor="end">${it.time}</text>`:''}`;});
  if(o.glitch) for(let k=0;k<8;k++) s+=`<rect x="${x-w/2}" y="${y-h/2+rnd(k+Math.floor(t*15))*h}" width="${w}" height="${10+rnd(k)*40}" fill="${PAL[k%8]}" opacity=".6"/>`;
  return s+`</g>`}
function render(t){
  let i=0;for(let k=0;k<S.length-1;k++) if(t>=S[k]-0.1) i=k; const lt=t-S[i],D=S[i+1]-S[i];
  const c={s:DEFS.replace('</defs>',TX+'</defs>'),ui:'',shake:0,capY:1500,zoom:1,zx:540,zy:960,cut:0};
  const blink=(t%3.1)>2.98;
  const PROF=(x,y,K,o={})=>person(x,y,K,t,'#7a7f9a',{glasses:1,bun:1,...o});
  const CRUSH=(x,y,K,o={})=>person(x,y,K,t,'#b05cff',{hair:'long',hairCol:'#2a1a12',...o});
  const crowd=(mood,shake=0)=>{let s='';for(let k=0;k<7;k++){const x=90+k*150,y=1900+(k%2)*40;s+=person(x,y+(shake?Math.abs(Math.sin(t*16+k))*-14:0),300,t,PAL[(k+2)%PAL.length],{mood,hair:k%3===1?'long':null,blink:false});}return s};
  // items up to current
  const items=[];for(let k=0;k<Q.length;k++){const [li,w]=QT[k];if(i<li)break;const st=wf(li,w)-0.1;const p=i>li?1:(t-st)/(Q[k].length*0.045);items.push({txt:Q[k],p,hi:i===li,});}
  const SCR=(o={})=>screen(t,'HISTORIQUE — TOI',items.slice(-5),o);
  if(i===0){const q=rel(0,'ton');
    if(lt<q){c.s+=yard(t)+screen(t,'',[],{col:'#16161e'})+crowd('neutral');c.capY=1180;}
    else{c.cut=q;c.s+=yard(t)+screen(t,'HISTORIQUE — TOI',[{txt:'chargement…',p:ease((lt-q)/0.6)}])+`<g transform="translate(540,1000) scale(1.5) translate(-540,-900)">${H(540,1900,520,{t,mood:'scared',blink:false})}</g>`;c.shake=lt-q<0.4?0.5:0.05;c.capY=1650;}}
  else if(i===1){c.s+=yard(t)+screen(t,'HISTORIQUE — TOI',[{txt:'…',p:1}])+crowd('wow');for(let k=0;k<7;k++)c.ui+=`<text x="${90+k*150}" y="${1340+Math.sin(t*6+k)*10}" font-family="IB" font-size="44" fill="#ffd23a" text-anchor="middle">!</text>`;c.zoom=1.05+0.05*ease(lt/D);c.capY=1150;}
  else if(i===2){const q=rel(2,'le');
    if(lt<q){c.s+=yard(t)+SCR()+crowd('wow');c.capY=1150;}
    else{c.cut=q;c.s+=yard(t)+PROF(540,1840,620,{mood:'neutral',blink:false,armL:-20,armR:20});c.ui+=`<g transform="translate(540,${1840-1.64*620-0.05*620})"><path d="M-90,-40 l60,20 M90,-40 l-60,20" stroke="#16083a" stroke-width="14" stroke-linecap="round"/></g>`;c.zoom=1.1+0.1*ease((lt-q)/0.8);c.zy=800;c.capY=1500;}}
  else if(i===3){const q=rel(3,'toute');c.s+=yard(t)+SCR()+crowd(lt>q?'happy':'wow',lt>q);
    if(lt>q){for(let k=0;k<5;k++)c.ui+=`<text x="${100+k*220}" y="${1300+Math.sin(t*9+k)*20}" font-family="IB" font-size="60" fill="#fff" paint-order="stroke" stroke="#16083a" stroke-width="10" transform="rotate(${(k%2?8:-8)} ${100+k*220} 1300)">HA HA</text>`;c.shake=0.15;}c.capY=1150;}
  else if(i===4){const q=rel(4,'elle');
    if(lt<q){c.s+=yard(t)+SCR()+crowd('wow');c.capY=1150;}
    else{c.cut=q;c.s+=yard(t)+`<g transform="translate(540,1000) scale(1.35) translate(-540,-900)">${H(340,1900,520,{t,mood:'scared',blink:false})}${CRUSH(760,1880,520,{mood:'wow',blink:false})}${''}</g>`;
      c.ui+=`<g transform="translate(540,1000) scale(1.35) translate(-540,-900)"><ellipse cx="${760-0.13*520}" cy="${1880-1.64*520+0.09*520}" rx="26" ry="14" fill="#ff4f8b" opacity=".6"/><ellipse cx="${760+0.13*520}" cy="${1880-1.64*520+0.09*520}" rx="26" ry="14" fill="#ff4f8b" opacity=".6"/></g>`+badge('ELLE EST LÀ',540,420,back((lt-q-0.2)/0.3),'#ff3fa4',80);c.shake=0.1;c.capY=1650;}}
  else if(i===5){c.s+=yard(t)+SCR()+crowd('happy',true)+H(540,1960,380,{t,mood:'scared',blink});c.capY=1150;}
  else if(i===6){const q=rel(6,'comment');
    if(lt<q){c.s+=yard(t)+SCR()+crowd('wow');c.ui+=`<g transform="translate(540,${1060})" filter="url(#ds)"><rect x="-260" y="-60" width="520" height="120" rx="30" fill="#ff3355"/><text y="22" font-family="IB" font-size="62" fill="#fff" text-anchor="middle">IL Y A 2 MIN</text></g>`;c.capY=1150;}
    else{c.s+=yard(t)+SCR()+crowd('wow');c.ui+=stamp('TROP TARD',540,1000,back((lt-rel(6,'historique'))/0.25),'#ff3355',-8,100);c.capY=1250;}}
  else if(i===7){const q=rel(7,'puis');
    if(lt<q){c.s+=yard(t)+SCR()+crowd('happy',true);c.shake=0.15;c.capY=1150;}
    else{const g=lt-q<rel(7,"c'est")-q;c.s+=yard(t)+screen(t,g?'█▓▒░ ERREUR':'HISTORIQUE — LE PROF',[],{glitch:g,col:g?'#16161e':'#ff3355'})+crowd('wow');
      if(!g){c.s+=PROF(860,1950,420,{mood:'scared',blink:false});c.ui+=badge('LE PROF',540,1060,back((lt-rel(7,"c'est"))/0.3),'#ffd23a',80);}c.shake=g?0.4:0.1;c.capY=1240;}}
  else if(i===8){const st=rel(8,'comment')-0.1;const it=[{txt:'comment survivre jusqu’aux vacances',p:(lt-st)/1.3,hi:1}];
    c.s+=yard(t)+screen(t,'HISTORIQUE — LE PROF',it,{col:'#ff3355'})+crowd('happy',true)+PROF(860,1950,420,{mood:'sad',blink:false})+`<ellipse cx="${860-0.13*420}" cy="${1950-1.64*420+0.09*420}" rx="22" ry="12" fill="#ff4f8b" opacity=".7"/><ellipse cx="${860+0.13*420}" cy="${1950-1.64*420+0.09*420}" rx="22" ry="12" fill="#ff4f8b" opacity=".7"/>`+H(200,1980,400,{t,mood:'happy',blink});
    if(lt>rel(8,'vacances')) c.ui+=`<text x="540" y="1060" font-family="IB" font-size="90" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#16083a" stroke-width="12">HA HA HA</text>`;c.shake=0.1;c.capY=1250;}
  c.ui=clockHud('09:00',lt,i===0)+c.ui;
  finish(t,i,lt,c);
}
render(0);
