import asyncio,json,os,sys,edge_tts
t,r,p,out=sys.argv[1:5]
async def one():
    c=edge_tts.Communicate(t,os.environ.get("TTS_VOICE","fr-FR-RemyMultilingualNeural"),rate=r,pitch=p,proxy=os.environ['HTTPS_PROXY'],boundary="WordBoundary")
    words=[];audio=bytearray()
    async for ch in c.stream():
        if ch["type"]=="audio": audio+=ch["data"]
        elif ch["type"]=="WordBoundary": words.append(dict(t=ch["offset"]/1e7,d=ch["duration"]/1e7,w=ch["text"]))
    if len(audio)<1000 or not words: sys.exit(1)
    open(out+".mp3","wb").write(audio); json.dump(words,open(out+".json","w"),ensure_ascii=False)
asyncio.run(one())
