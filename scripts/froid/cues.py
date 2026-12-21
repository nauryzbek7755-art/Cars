for i in range(1,10): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
place(hiss(3.3),0.1,0.25); place(thud(45,0.6),wfn(0,'vingt'),0.8); place(ding(1046),wfn(0,'souris'),0.5)
place(thud(38,1.2),wfn(1,'froid'),1.0); place(glitch(),wfn(1,'froid')+0.1,0.5)
place(whoosh(0.5,0.6),wfn(2,'manteau'),0.6); place(pop(),wfn(2,'gants'),0.7); place(bubbles(1.5),wfn(2,'baignes'),0.6)
[place(click(),wfn(3,'grelottent')+k*0.07,0.3) for k in range(14)]; place(pop(),wfn(3,'glace'),0.7)
place(drone(4.3,50),S[4],0.4); place(thud(40,0.8),wfn(4,'alarme'),0.9); [place(tick(900+(k%2)*300),wfn(4,'alarme')+k*0.25,0.5) for k in range(6)]
place(stretch(1.0),wfn(5,'blancs'),0.5); place(thud(35,1.0),wfn(5,'noirs'),0.9)
place(hiss(3.0),S[6],0.5); [place(tick(1500),wfn(6,'une')+k*0.3,0.4) for k in range(7)]
place(heart(),wfn(7,'trente'),0.6); place(heart(),wfn(7,'trente')+0.9,0.5); place(stretch(1.4),wfn(7,'ralentit'),0.6)
place(ding(660),wfn(8,'chaud'),0.5); place(thud(42,0.8),wfn(8,'enlevent'),0.8)
place(rise(1.0),S[9],0.3); place(ding(1318),wfn(9,'sauve'),0.6)
