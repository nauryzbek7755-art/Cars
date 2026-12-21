for i in range(1,8): place(whoosh(0.4,0.6),S[i]-0.15,0.7)
place(glitch(),wfn(0,'reseau'),0.5); place(thud(70,0.4),wfn(0,'eau'),0.6); place(thud(60,0.5),wfn(0,'trois'),0.6); [place(thud(80,0.25),wfn(0,'portes')+k*0.25,0.6) for k in range(3)]
place(drone(2.8,50),S[1],0.4); place(thud(40,0.8),wfn(1,'ascenseur')+0.3,0.8)
place(click(),wfn(2,'appuies'),0.7); place(ding(1046),wfn(2,'appuies')+0.05,0.3); place(thud(60,0.5),wfn(2,'rien'),0.6); place(click(),wfn(2,'appuies',1),0.7); place(click(),wfn(2,'appuies',1)+0.5,0.7)
place(hiss(4.0),S[3],0.3); place(ding(1318),wfn(3,"l'air"),0.5)
place(drone(6.0,45),S[4],0.3); [place(bubbles(0.4),S[4]+1+k*1.5,0.25) for k in range(3)]; place(thud(50,0.6),wfn(4,'trois'),0.6)
[place(thud(45,0.5),wfn(5,'chaque')+k*1.4,0.8) for k in range(3)]
[place(thud(85,0.15),wfn(6,'trois',j)+k*0.22,0.9) for j in range(2) for k in range(3)]
place(pop(),wfn(7,'il'),0.6); place(stretch(1.0),wfn(7,"c'est"),0.5); place(ding(1318),wfn(7,'reparateur'),0.5); place(thud(55,0.5),wfn(7,'autre'),0.6)
