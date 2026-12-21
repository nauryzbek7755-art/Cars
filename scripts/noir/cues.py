for i in range(1,8): place(whoosh(0.4,0.5),S[i]-0.15,0.6)
place(drone(5.0,45),0.1,0.4); [place(ding(1568+k*200),wfn(0,'choses')+k*0.3,0.25) for k in range(3)]
place(click(),wfn(1,'noir'),0.8); place(thud(45,0.7),wfn(1,'noir')+0.05,0.6)
place(drone(5.0,40),S[2],0.35); place(thud(60,0.5),wfn(2,'rien'),0.7)
[place(heart(),wfn(3,'coeur')+k*0.8,0.8) for k in range(3)]; place(bubbles(0.8),wfn(3,'ventre'),0.4); [place(ding(2093),wfn(3,'goutte')+k*0.83,0.3) for k in range(2)]
[place(ding(880+k*220),wfn(4,w),0.3) for k,w in enumerate(['points','formes','couleurs'])]; place(drone(5.5,70),S[4],0.25)
[place(tick(1200),S[5]+0.2+k*0.6,0.3) for k in range(8)]; place(glitch(),wfn(5,'il',1),0.6)
place(click(),wfn(6,'objets'),0.4); place(click(),wfn(6,'toucher'),0.4); place(pop(),wfn(6,'parles'),0.4)
place(rise(1.2),S[7],0.4); place(thud(40,0.8),wfn(7,'lumiere'),0.8); place(hiss(2.0),wfn(7,'lumiere'),0.4)
