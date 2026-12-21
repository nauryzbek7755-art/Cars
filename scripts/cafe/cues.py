for i in range(1,10): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
place(bubbles(1.2),0.2,0.5); place(ding(880),wfn(0,'quatre'),0.5); [place(thud(60,0.15),wfn(0,'ton')+k*0.125,0.7) for k in range(22)]
[place(click(),S[1]+k*0.1,0.5) for k in range(10)]; place(thud(40,0.8),wfn(1,'dix'),0.9)
place(bubbles(1.0),S[2],0.5); place(rise(1.0),wfn(2,'tu')-0.6,0.5); place(ding(1318),wfn(2,'invincible'),0.6)
place(ding(1046),wfn(3,'devoirs')+0.3,0.5); place(ding(1175),wfn(3,'chambre')+0.3,0.5); [place(pop(),wfn(3,'tous')+k*0.1,0.5) for k in range(5)]
[place(heart(),wfn(4,'tu')+k*0.35,0.8) for k in range(6)]; place(hiss(1.0),wfn(4,'tremblent'),0.3)
[place(tick(1500),S[5]+0.3+k*0.22,0.3) for k in range(10)]; place(thud(45,0.7),wfn(5,'quatre',1),0.8)
place(drone(1.5,45),S[6],0.4); place(thud(50,0.4),wfn(6,'mal'),0.6); place(pop(),wfn(6,'toilettes'),0.6)
place(drone(6.0,40),S[7],0.4); [place(tick(1200),S[7]+k*1.0,0.4) for k in range(4)]; place(heart(),wfn(7,'sang'),0.6)
place(stretch(1.2),wfn(8,'normal'),0.5)
place(bubbles(0.8),S[9]+0.3,0.4); place(ding(1046),wfn(9,'gout'),0.6)
