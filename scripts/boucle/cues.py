for i in range(1,9): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
def ring(t0,d=1.2,g=0.35):
    tt=tn(d); x=np.sign(np.sin(2*np.pi*1800*tt))*(np.sin(2*np.pi*14*tt)>0)*g*np.minimum(1,(d-tt)*6); place(lp(x,4),t0,1)
ring(0.15,1.3); place(thud(45,0.8),wfn(0,'encore'),0.9); [place(tick(1500),wfn(0,'quatre')+k*0.09,0.4) for k in range(10)]
place(rise(1.5),S[1],0.5); place(thud(38,1.2),wfn(1,"l'inf"),1.0)
ring(S[2]+0.1,0.9,0.25); place(hiss(2.0),wfn(2,'pluie'),0.4); place(thud(55,0.5),wfn(2,'rat'),0.8)
place(ding(880),wfn(3,'chaque'),0.5); place(pop(),wfn(3,'avant'),0.6)
[place(ding(f),wfn(4,'piano')+k*0.15,0.4) for k,f in enumerate([523,659,784])]; place(pop(),wfn(4,'japonais'),0.6); [place(pop(),wfn(4,'jongler')+k*0.2,0.5) for k in range(3)]
place(heart(),wfn(5,'oui'),0.7); place(glitch(),wfn(5,'oubli'),0.6)
[place(pop(),wfn(6,"n'imp")+k*0.25,0.5) for k in range(4)]; place(thud(40,0.8),wfn(6,'rien'),0.8)
place(drone(3.0,55),wfn(7,'seule'),0.4); place(thud(42,1.0),wfn(7,'aides'),0.8)
place(glitch(),wfn(8,'lendemain'),0.6); place(ding(1046),wfn(8,'une'),0.8); place(rise(1.0),wfn(8,'sept')-0.8,0.4)
