import json,base64,urllib.request,re,unicodedata as U,concurrent.futures as cf
M,G,N='Mz4GsCKSPU4BZl2sMASU','AA6iXlJYcLQWoTQnJw8E','n4fEDQwxuAjplyp0aJy4'
L={'l1':(M,'ചുവന്ന കുപ്പായം വെള്ള താടി'),'l2':(M,'സാന്റ വന്നേ ആടിയാടി'),'l3':(M,'കേക്കും വേണ്ട കുക്കീം വേണ്ട'),'l4':(M,'പുട്ടും കടലേം കൊണ്ടാ കൊണ്ടാ'),
'c1':(G,'ഡിങ്കടി ഡിങ്കടി ആട് സാന്റേ ആട്'),'c2':(G,'കോഴി കൊത്താൻ വന്നേ ഓട് സാന്റേ ഓട്'),
'l5':(M,'പായസം കുടിച്ചു വയറ് വീർത്തേ'),'l6':(M,'സമ്മാനച്ചാക്കിൽ കിടന്നുറങ്ങിയേ'),'end':(N,'ഹാപ്പി ക്രിസ്മസ്! കഥപ്പെട്ടി subscribe ചെയ്യൂ!')}
def go(kv):
    k,(v,t)=kv
    b=json.dumps({"text":"[cheerful] "+t,"model_id":"eleven_v3","language_code":"ml","voice_settings":{"stability":0.5,"similarity_boost":0.8}}).encode()
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128",data=b,headers={"Content-Type":"application/json","xi-api-key":"x"})
    d=json.load(urllib.request.urlopen(r,timeout=100)); open(k+'.mp3','wb').write(base64.b64decode(d['audio_base64']))
    json.dump(d.get('alignment'),open(k+'.al.json','w'),ensure_ascii=False)
with cf.ThreadPoolExecutor(3) as e: list(e.map(go,L.items()))
VIR='്'
def syl(k):
    a=json.load(open(k+'.al.json')); c,s,e=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
    i=c.index(']')+1; out=[]
    for ch,x,y in zip(c[i:],s[i:],e[i:]):
        if ch.isspace() or ch in '!,.': out.append(None); continue
        mark=U.category(ch).startswith('M') or ch in 'ൽൻർൾൺം'
        if out and out[-1] and (mark or out[-1][0][-1]==VIR): out[-1][0]+=ch; out[-1][2]=y
        else: out.append([ch,x,y])
    return [o for o in out if o]
if __name__=='__main__':
    import subprocess
    for k in L:
        if k=='end': continue
        S=syl(k); subprocess.run(['ffmpeg','-y','-v','error','-i',k+'.mp3','-ac','1','-ar','44100',k+'.wav'])
        print(k,len(S),' '.join(f'{x[0]}:{x[1]:.2f}-{x[2]:.2f}' for x in S), subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',k+'.wav'],capture_output=True,text=True).stdout.strip())
    print(sum(len(t)+11 for _,t in L.values()))
