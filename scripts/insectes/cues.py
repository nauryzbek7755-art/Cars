def buzz(t0,d,f=210,g=0.25):
    tt=tn(d); x=np.sign(np.sin(2*np.pi*(f+8*np.sin(2*np.pi*6*tt))*tt))*g*np.minimum(1,tt*8)*np.minimum(1,(d-tt)*8); place(lp(x,6),t0,1)
for i in range(1,9): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
buzz(0.1,max(0.3,wfn(0,'genial')-0.5),600,0.06); place(pop(),wfn(0,'genial')-0.4,0.8); place(thud(40,0.8),wfn(0,'attends'),0.8)
buzz(S[1],1.2,300,0.07); [place(pop(),S[1]+1.0+k*0.08,0.4) for k in range(10)]
for w in ['piqures','guepes','cafards']: place(thud(60,0.3),wfn(2,w)+0.25,0.8)
place(ding(1046),wfn(2,"c'est"),0.5); [place(pop(),wfn(2,"c'est")+k*0.15,0.4) for k in range(6)]
place(drone(6.0,48),S[3],0.35); place(thud(45,0.6),wfn(3,'faim'),0.7); place(thud(45,0.6),wfn(3,'puis'),0.7); place(bubbles(1.5),wfn(3,'puis',1),0.6)
place(stretch(1.4),wfn(4,'pollinisation'),0.5); [place(pop(),wfn(4,w)+0.3,0.6) for w in ['pommes','fraises','tomates']]
place(ding(784),wfn(5,'chocolat'),0.5); buzz(wfn(5,'moucherons'),1.0,700,0.05); place(thud(38,1.0),wfn(5,'fini'),0.9)
place(hiss(1.0),S[6],0.25); place(thud(50,0.5),wfn(6,'explosent'),0.8); place(drone(2.5,40),wfn(6,'nature'),0.4)
place(rise(2.0),S[7],0.35); place(thud(40,1.0),wfn(7,'quelques'),0.8)
buzz(S[8],2.5,240,0.04); place(ding(1318),wfn(8,'dis-lui'),0.6)
