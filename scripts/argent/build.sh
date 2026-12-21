set -e
D=argent
python3 -I solo.py $D music >/dev/null
python3 - <<'PY'
import numpy as np,wave,json
D='argent';SR=48000; TL=json.load(open(f'{D}/tl.json')); T=TL['total']; N=int(T*SR); L=TL['lines']; S=[l['start'] for l in L]
rng=np.random.default_rng(5); fx=np.zeros(N)
def wf(i,p):
    for x in L[i]['words']:
        if x['w'].lower().startswith(p): return x['s']
    return L[i]['start']
def place(x,t0,g=1):
    i=max(0,int(t0*SR)); j=min(N,i+len(x)); fx[i:j]+=x[:j-i]*g
def tn(d): return np.arange(int(d*SR))/SR
def lp(x,k=30): return np.convolve(x,np.ones(k)/k,'same')
def hp(x,k=4): return x-lp(x,k)
def whoosh(d=0.5,g=0.8): t=tn(d); return lp(rng.normal(0,1,len(t)),20)*np.sin(np.pi*t/d)**2*g
def rise(d): t=tn(d); r=t/d; return hp(rng.normal(0,1,len(t)),3)*r*r*0.3+0.3*np.sin(2*np.pi*np.cumsum(220*2**(2.5*r))/SR)*r
def thud(f=50,d=0.8): t=tn(d); return np.tanh(2*np.sin(2*np.pi*np.cumsum(f+140*np.exp(-t*22))/SR)*np.exp(-t*5))
def pop(): t=tn(0.25); return np.sin(2*np.pi*np.cumsum(500+900*t)/SR)*np.exp(-t*18)*0.7
def click(): t=tn(0.04); return rng.normal(0,1,len(t))*np.exp(-t*140)*0.5
def ding(f0=1047): t=tn(1.4); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*3) for f in (f0,f0*1.5,f0*2))*0.22
def tick(f=1800): t=tn(0.05); return np.sin(2*np.pi*f*t)*np.exp(-t*80)*0.6
def glitch(): t=tn(0.12); return np.sign(np.sin(2*np.pi*(200+rng.random()*800)*t))*rng.normal(0,1,len(t))*0.25
def heart(): t=tn(0.5); return (np.sin(2*np.pi*55*t)*np.exp(-t*18)+0.7*np.sin(2*np.pi*50*np.maximum(0,t-0.18))*np.exp(-np.maximum(0,t-0.18)*18)*(t>0.18))
def hiss(d): t=tn(d); return hp(rng.normal(0,1,len(t)),2)*0.25*np.minimum(1,t*6)*np.exp(-t*1.2)
def bubbles(d):
    out=np.zeros(int(d*SR))
    for k in range(int(d*14)):
        t=tn(0.08); x=np.sin(2*np.pi*np.cumsum(600+rng.random()*900+3000*t)/SR)*np.exp(-t*50)*0.3; i=int(rng.random()*(len(out)-len(x))); out[i:i+len(x)]+=x
    return out
def drone(d,f=55): t=tn(d); return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*0.12*np.minimum(1,t*2)*np.minimum(1,(d-t)*2)
def stretch(d): t=tn(d); return np.sin(2*np.pi*np.cumsum(120-60*t/d)/SR)*0.25*np.sin(np.pi*t/d)
def wfn(i,p,n=0):
    ws=[x['s'] for x in L[i]['words'] if x['w'].lower().startswith(p)]
    return ws[min(n,len(ws)-1)] if ws else L[i]['start']
for i in range(1,9): place(whoosh(0.4,0.7),S[i]-0.15,0.8)
place(click(),wfn(0,'carte'),0.8); place(glitch(),wfn(0,'marche'),0.9); place(thud(45,0.7),wfn(0,'marche'),0.7)
for k in range(9): place(glitch()*0.6,wfn(0,'ni')+k*0.08,0.5)
place(thud(35,1.6),wfn(0,"l'argent"),1.1); place(drone(1.2,45),wfn(0,'disparu'),0.8)
place(hiss(1.0),wfn(1,'billets'),0.5); place(hiss(1.0),wfn(1,'pieces'),0.5); place(glitch(),wfn(1,'rien'),0.7); place(drone(1.4,55),wfn(1,'partout'),0.8)
place(rise(1.4),S[2]+0.6,0.4); place(glitch(),wfn(2,'personne'),0.8); place(thud(45,0.8),wfn(2,'payer'),0.8)
place(whoosh(0.6),wfn(3,'alors'),0.6); place(pop(),wfn(3,'baskets'),0.8); [place(pop(),wfn(3,'trois')+k*0.12,0.6) for k in range(3)]
place(stretch(1.0),wfn(4,'vaut'),0.8); place(thud(40,0.8),wfn(4,"d'eau"),0.8)
place(ding(1318),wfn(5,'riche'),0.7); place(bubbles(1.0),wfn(5,'riche'),0.4)
place(drone(1.4,50),S[6],0.5); place(ding(1047),wfn(6,'ta'),0.6); place(ding(1568),wfn(6,'star'),0.7); place(bubbles(1.2),wfn(6,'star'),0.4)
place(pop(),wfn(7,'loyer'),0.7); place(pop(),wfn(7,'dettes'),0.7); place(glitch(),wfn(7,'salaire'),0.8); place(thud(40,0.8),wfn(7,'salaire'),0.7)
place(drone(1.6,48),S[8],0.8); place(rise(1.0),wfn(8,'ce')-0.9,0.4); [place(pop(),wfn(8,'ce')+0.3+k*0.15,0.6) for k in range(4)]; place(ding(784),wfn(8,'mains'),0.8)
fx=fx/np.max(np.abs(fx))*0.85; st=np.stack([fx,fx],1)
with wave.open(f'{D}/fx2.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st*32767).astype(np.int16).tobytes())
print('fx ok',T)
PY
ffmpeg -y -v error -i $D/voice.wav -i $D/fx2.wav -filter_complex "[0:a]asplit=2[vo][sc];[1:a]volume=0.55[f];[f][sc]sidechaincompress=threshold=0.04:ratio=3:attack=8:release=250[fd];[vo][fd]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,alimiter=limit=0.95" -ar 48000 $D/final.wav
ffmpeg -y -v error -i $D/video.mp4 -i $D/final.wav -vf "eq=saturation=1.08" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -shortest /home/user/Cars/argent_disparait.mp4
echo BUILD_DONE
