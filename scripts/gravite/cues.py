for i in range(1,8): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
place(stretch(1.5),0.2,0.4); place(thud(40,1.0),wfn(0,'retombe')+0.35,1.0); place(click(),wfn(0,'retombe')+0.4,0.8); place(glitch(),wfn(0,'retombe')+0.4,0.4)
place(drone(2.4,40),S[1],0.5); place(glitch(),wfn(1,'gravite'),0.5)
place(rise(2.0),S[2],0.4); place(ding(784),wfn(2,'pourquoi'),0.5); place(whoosh(0.8,0.6),wfn(2,'droit'),0.6)
place(bubbles(2.0),wfn(3,'eau'),0.7); place(pop(),wfn(3,'chat'),0.5)
[place(tick(1500),S[4]+k*0.4,0.3) for k in range(10)]; place(ding(1046),wfn(4,'vingtaine'),0.5)
place(thud(35,1.2),S[5]+0.4,1.0); [place(click(),wfn(5,'tout')+0.4+k*0.05,0.6) for k in range(12)]; [place(glitch(),wfn(5,'telephones')+k*0.1,0.3) for k in range(3)]
place(hiss(5.0),S[6],0.25); place(ding(1318),wfn(6,'ailes'),0.5)
place(pop(),wfn(7,'cherche'),0.6); place(ding(880),wfn(7,'canape'),0.5)
