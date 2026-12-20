import json,subprocess,sys,time,os
d=sys.argv[1];L=json.load(open(f'{d}/lines.json'))
for i,(t,r,p) in enumerate(L):
    f=f'{d}/vo/l{i:02d}'
    if os.path.exists(f+'.json'): continue
    for k in range(30):
        if subprocess.run(['timeout','40','python3','-I','tts_one.py',t,r,p,f],capture_output=True).returncode==0: print('ok',i,k,flush=True);break
        time.sleep(10)
print('TTSDONE')
