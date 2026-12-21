function cat(x,y,s_,t,o={}){const m=o.m||0,bl=(t%2.7)>2.6,tail=Math.sin(t*2)*20;let s=`<g transform="translate(${x},${y}) scale(${s_})" filter="url(#ds)">`;
  s+=`<path d="M120,60 Q${260+tail},0 ${220+tail},-180" stroke="#ff9a3a" stroke-width="40" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="0" cy="40" rx="170" ry="150" fill="#ff9a3a"/><ellipse cx="0" cy="70" rx="90" ry="100" fill="#ffe0c0"/><ellipse cx="-80" cy="180" rx="50" ry="28" fill="#ff9a3a"/><ellipse cx="80" cy="180" rx="50" ry="28" fill="#ff9a3a"/>`;
  s+=`<g transform="translate(0,-170)"><path d="M-130,-40 L-120,-170 L-40,-100Z M130,-40 L120,-170 L40,-100Z" fill="#ff9a3a"/><path d="M-115,-70 L-110,-140 L-65,-100Z M115,-70 L110,-140 L65,-100Z" fill="#ffb0c0"/><ellipse rx="150" ry="125" fill="#ff9a3a"/>`;
  s+=`<path d="M-60,-110 l10,40 M0,-120 l0,40 M60,-110 l-10,40" stroke="#e07a1a" stroke-width="12" stroke-linecap="round"/>`;
  for(const sd of [-1,1]){if(bl||o.wink&&sd>0) s+=`<path d="M${sd*55-28},-10 q28,16 56,0" stroke="#16083a" stroke-width="10" fill="none" stroke-linecap="round"/>`;else s+=`<ellipse cx="${sd*55}" cy="-10" rx="30" ry="${o.squint?14:36}" fill="#c8f04a"/><ellipse cx="${sd*55}" cy="-10" rx="10" ry="${o.squint?12:30}" fill="#16083a"/><circle cx="${sd*55-10}" cy="-22" r="7" fill="#fff"/>`;}
  if(o.brows) s+=`<path d="M-90,-60 L-25,-40 M90,-60 L25,-40" stroke="#16083a" stroke-width="12" stroke-linecap="round"/>`;
  s+=`<path d="M-14,30 L14,30 L0,44Z" fill="#ff6a8a"/><path d="M0,44 q-24,${20} -44,6 M0,44 q24,${20} 44,6" stroke="#16083a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="${62+m*14}" rx="${22}" ry="${m*24}" fill="#5a1525"/>`;
  s+=`<path d="M-60,40 L-190,20 M-60,52 L-190,60 M60,40 L190,20 M60,52 L190,60" stroke="#fff" stroke-width="5"/>`;
  return s+`</g></g>`}
