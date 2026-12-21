for i in range(1,10): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
def buzz(t0,d,f=210,g=0.25): 
    tt=tn(d); x=np.sign(np.sin(2*np.pi*(f+8*np.sin(2*np.pi*6*tt))*tt))*g*np.minimum(1,tt*8)*np.minimum(1,(d-tt)*8); place(lp(x,6),t0,1)
[place(thud(70,0.25),0.3+k*0.5,0.7) for k in range(3)]; buzz(wfn(0,'il',1),2.6,160,0.18); place(thud(38,1.2),wfn(0,'soif'),1.0)
buzz(S[1],2.0,150,0.15); place(thud(40,0.9),wfn(1,'humain'),0.8)
[place(pop(),wfn(2,'trois')+k*0.2,0.7) for k in range(3)]
[place(pop()*0.5,wfn(3,'quarante')-0.3+k*0.03,0.3) for k in range(40)]; place(thud(40,1.0),wfn(3,'repas'),0.9)
buzz(wfn(4,'petit'),1.4,600,0.08); buzz(wfn(4,'ce'),1.9,90,0.35); place(thud(35,1.2),wfn(4,'ce'),0.8)
place(hiss(2.0),S[5]+0.2,0.4); place(ding(660),wfn(5,'impossible'),0.5)
place(ding(1318),wfn(6,'bonne'),0.6); place(thud(45,0.6),wfn(6,'jamais'),0.7)
place(click(),wfn(7,'se'),1.0); place(thud(70,0.3),wfn(7,'se'),1.0); place(click(),wfn(7,'casseraient'),1.0); place(thud(60,0.3),wfn(7,'casseraient')+0.15,1.0)
place(stretch(1.2),wfn(8,'etoufferait'),0.7); place(hiss(2.5),wfn(8,'les'),0.3)
place(drone(1.5,50),S[9],0.4); buzz(wfn(9,'enfin'),2.5,620,0.07); place(ding(784),wfn(9,'histoire'),0.5)
