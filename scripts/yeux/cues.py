for i in range(1,10): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
[place(tick(1700),0.15+k*0.25,0.5) for k in range(10)]; place(hiss(1.5),wfn(0,'brul'),0.5); place(thud(45,0.7),wfn(0,'brul'),0.8)
place(thud(38,1.2),wfn(1,'cligner'),1.0); place(glitch(),wfn(1,'cligner')+0.1,0.5)
[place(click(),wfn(2,'quinze')+k*0.1,0.4) for k in range(15)]; place(pop(),wfn(2,'sans'),0.6)
place(bubbles(1.2) if 'bubbles' in dir() else hiss(1.0),wfn(3,'film'),0.4); place(hiss(2.0),wfn(3,'sans'),0.5); place(thud(55,0.5),wfn(3,'seche'),0.8)
[place(tick(1500),S[4]+k*0.3,0.5) for k in range(5)]; place(stretch(1.2),wfn(4,'flou'),0.5); place(thud(42,0.6),wfn(4,'mais'),0.8)
place(ding(523),wfn(5,'une'),0.5); place(hiss(2.5),wfn(5,'poussiere'),0.5); place(hiss(1.5),wfn(5,'sable'),0.6)
place(ding(1046),wfn(6,'bon'),0.5); [place(click(),wfn(6,'pas',1)+k*0.15,0.5) for k in range(6)]
place(rise(1.0),S[7],0.4); place(thud(40,0.6),wfn(7,'dix'),0.8); [place(click(),wfn(7,'fermes')+k*0.2,0.6) for k in range(4)]
place(drone(3.5,48),S[8],0.5); place(glitch(),wfn(8,'cornee'),0.5); place(thud(35,1.2),wfn(8,'vue'),0.9)
place(pop(),wfn(9,'cligner')+0.1,0.9); place(ding(1318),wfn(9,'pas'),0.6)
