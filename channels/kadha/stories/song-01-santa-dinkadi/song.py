# Original comedy song "സാന്റയുടെ ഡിങ്കടി" - lyrics, tune and arrangement made for Kadha Petti.
import numpy as np, soundfile as sf, pyworld as pw, json, say
from scipy.signal import butter,lfilter,fftconvolve
SR=44100; BPM=146; E=60/BPM/2; rng=np.random.default_rng(4); D3=146.83
N={ # (eighths, semitone above D)
'l1':[(1,0),(1,0),(1,2),(1,4),(2,7),(2,4),(1,4),(1,2),(2,4),(2,2)],
'l2':[(2,7),(1,7),(1,9),(2,7),(2,4),(1,2),(2,4),(3,0)],
'l3':[(2,0),(1,2),(2,4),(1,4),(1,7),(2,7),(2,9),(2,7)],
'l4':[(1,7),(1,7),(1,9),(1,7),(2,4),(1,4),(2,2),(1,4),(3,0)],
'c1':[(1,7),(1,7),(2,9),(1,7),(1,7),(2,9),(2,12),(1,9),(2,7),(3,12)],
'c2':[(2,12),(1,12),(1,9),(2,9),(1,7),(1,7),(2,4),(1,2),(2,4),(3,0)],
'l5':[(2,0),(1,2),(1,4),(1,4),(1,4),(2,7),(1,9),(1,7),(2,4),(2,2)],
'l6':[(1,7),(2,7),(1,9),(1,7),(2,4),(1,4),(1,2),(1,4),(1,2),(1,2),(3,0)]}
SEQ=['l1','l2','l3','l4','c1','c2','l5','l6','c1','c2']; INTRO=8
cache={}
def load(k):
    if k in cache: return cache[k]
    x,_=sf.read(k+'.wav'); S=[list(s) for s in say.syl(k)]; m=[]
    for s in S:
        if m and s[0] in('ട്','റ്'): m[-1][0]+=s[0]; m[-1][2]=s[2]
        else: m.append(s)
    assert len(m)==len(N[k]),(k,len(m),len(N[k]),[a[0] for a in m])
    f,t=pw.harvest(x,SR,f0_floor=70,f0_ceil=700,frame_period=5); sp=pw.cheaptrick(x,f,t,SR); ap=pw.d4c(x,f,t,SR)
    cache[k]=(m,f,sp,ap,np.median(f[f>0])); return cache[k]
def sing(k,octv=0,form=1.0,detune=0.0):
    m,f,sp,ap,med=load(k); mel=np.array([n for _,n in N[k]]); base=D3*2**octv
    F,I=[],[]; prev=None; words=[]; pos=0
    for (tx,s,e),(d,n) in zip(m,N[k]):
        a,b=s/.005,max(e,s+.07)/.005; L=int(round((pos+d)*E/.005))-int(round(pos*E/.005))
        long=d>=2; keep=min(8,int((b-a)*.4)); hold=L
        ix=np.concatenate([a+np.arange(keep),np.linspace(a+keep,b-1,max(1,hold-keep))])[:L]
        if tx[-1]=='്' and L>24: ix=np.concatenate([a+np.arange(keep),np.linspace(a+keep,a+(b-a)*.62,L-keep-9),np.linspace(a+(b-a)*.62,b-1,9)])[:L] # hold the vowel, short final stop
        note=base*2**((n+detune)/12); tt=np.arange(L)*.005; g=np.full(L,note)
        if prev: q=min(10,L); g[:q]=prev*(note/prev)**np.linspace(0,1,q)
        if long: g*=1+.012*np.sin(2*np.pi*5.6*tt)*np.clip((tt-.12)/.15,0,1)
        I.append(ix); F.append(g); prev=note; words.append((pos*E,(pos+d)*E)); pos+=d
    I=np.concatenate(I); F=np.concatenate(F); I=np.clip(I,0,len(f)-1); lo=np.floor(I).astype(int); hi=np.minimum(lo+1,len(f)-1); w=(I-lo)[:,None]
    S2=np.exp((1-w)*np.log(sp[lo]+1e-16)+w*np.log(sp[hi]+1e-16)); A2=(1-w)*ap[lo]+w*ap[hi]; v=f[np.round(I).astype(int)]>0
    # close tiny unvoiced holes inside notes so held vowels keep their pitch
    v2=v.copy()
    i=0
    while i<len(v):
        if not v[i]:
            j=i
            while j<len(v) and not v[j]: j+=1
            if j-i<5: v2[i:j]=True
            i=j
        else: i+=1
    if form!=1.0:
        b=np.arange(S2.shape[1]); S2=np.array([np.interp(b/form,b,r) for r in S2])
    y=pw.synthesize(np.where(v2,F,0.0).copy(order='C'),S2.copy(order='C'),A2.copy(order='C'),SR,5.0)
    n=int(.04*SR); y[-n:]*=np.linspace(1,0,n); return y/(np.abs(y).max()+1e-9),words,pos
total=(INTRO+16*len(SEQ))*E; endv,_=sf.read('end.wav'); T=total+.25+len(endv)/SR+1.0; n=int(T*SR)
vox=np.zeros(n); crowd=np.zeros(n); dr=np.zeros(n); mus=np.zeros(n); fx=np.zeros(n)
def put(b,y,t,g=1): i=int(t*SR); y=y[:max(0,n-i)]; b[i:i+len(y)]+=g*y
def env(d,a=.004,k=5): t=np.arange(int(d*SR))/SR; return t,np.minimum(1,t/a)*np.exp(-k*t/d)
def drum(f0,f1,d,nz,k=6): t,e=env(d,.001,k); f=f1+(f0-f1)*np.exp(-t*38); y=np.sin(2*np.pi*np.cumsum(f)/SR); z=rng.standard_normal(len(t))*np.exp(-t*90); return (y+nz*z)*e
KICK=drum(150,52,.28,.15); LO=drum(260,150,.22,.4); HI=drum(620,390,.12,.9,7)   # chenda-like low and rim strokes
def clap(): t,e=env(.13,.001,7); z=rng.standard_normal(len(t)); b,a=butter(2,[900/(SR/2),4500/(SR/2)],'band'); return lfilter(b,a,z)*e*1.6
def shk(): t,e=env(.05,.002,6); b,a=butter(2,6500/(SR/2),'high'); return lfilter(b,a,rng.standard_normal(len(t)))*e
def reed(f,d): # harmonium / nadaswaram-like
    t=np.arange(int(d*SR))/SR; v=f*(1+.007*np.sin(2*np.pi*5.5*t)); p=2*np.pi*np.cumsum(v)/SR
    y=sum(np.sin(p*h)*a for h,a in[(1,1),(2,.75),(3,.6),(4,.35),(5,.25),(6,.12)]); r=.012; return y*np.minimum(1,t/r)*np.minimum(1,(d-t)/.03).clip(0,1)
def tuba(f,d): t,e=env(d,.012,3); return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*e
def pluck(f,d=.3): t,e=env(d,.002,6); return (np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)+.3*np.sin(6.02*np.pi*f*t))*e
def bell(f,d=1.0): t,e=env(d,.001,5); return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12))*e
def whistle(a,b,d): t=np.arange(int(d*SR))/SR; f=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**.5
def cluck(): 
    out=np.zeros(int(.9*SR))
    for i,(a,b,d) in enumerate([(700,900,.07),(700,900,.07),(700,900,.07),(800,1500,.3)]):
        t=np.arange(int(d*SR))/SR; f=a+(b-a)*np.sin(np.pi*t/d); p=2*np.pi*np.cumsum(f)/SR; y=sum(np.sin(p*h)/h for h in range(1,6))*np.sin(np.pi*t/d); j=int(i*.13*SR); out[j:j+len(y)]+=y
    return out*.4
# drums over everything
CH={'l1':(0,7),'l2':(0,0),'l3':(0,7),'l4':(7,0),'c1':(0,5),'c2':(5,0),'l5':(0,7),'l6':(7,0),'in':(0,)}
def bar(t0,root,ch,fill=False):
    for i in range(8):
        t=t0+i*E; put(dr,shk(),t,.10 if i%2 else .16)
        if i in(0,3,4) : put(dr,KICK,t,.8)
        if i in(2,6): put(dr,clap(),t,.55 if ch else .35)
        g={0:.5,1:.18,2:.35,3:.5,4:.3,5:.35,6:.55,7:.3}[i]; put(dr,HI if i in(1,2,5,7) else LO,t,g*(1.15 if ch else .85))
        if ch or fill: put(dr,HI,t+E/2,.2)
        f=D3/2*2**(root/12); f=f/2 if root>=5 else f
        if i in(0,4): put(mus,tuba(f if i==0 else f*1.5 if f<70 else f*.75,E*1.8),t,.55)
        if i in(2,6,3,7): 
            for q in(0,4,7): put(mus,pluck(D3*2*2**((root+q)/12-(root>=5))),t,.07 if i in(2,6) else .035)
    if fill:
        for j in range(8): put(dr,HI if j%3 else LO,t0+(6+j/4)*E,.25+.04*j)
bar(0,0,True,True)
for i,(d,s) in enumerate([(1,7),(1,7),(1,9),(1,7),(1,12),(1,9),(2,7)]):
    put(mus,reed(D3*2*2**(s/12),d*E*.92),sum(x for x,_ in[(1,7),(1,7),(1,9),(1,7),(1,12),(1,9),(2,7)][:i])*E,.11)
beats,meta=[],[]; pos=INTRO
for li,k in enumerate(SEQ):
    t0=pos*E; ch=k[0]=='c'; bar(t0,CH[k][0],ch); bar(t0+8*E,CH[k][1],ch,fill=(li in(3,5,7,9)))
    y,w,_=sing(k); put(vox,y,t0,.95)
    if ch:
        for o,fo,dt,dl in((-1,.86,.08,.012),(0,.93,-.1,.022),(-1,.8,-.06,.03)): z,_,_=sing(k,o,fo,dt); put(crowd,z,t0+dl,.30)
        u=t0
        for d,s in N[k]: put(mus,reed(D3*2*2**(s/12),d*E*.9),u,.045); u+=d*E
    else:
        u=t0+14*E  # cheeky reply at the line end
        for s in((12,9) if li%2==0 else (7,12)): put(mus,reed(D3*2*2**(s/12),E*.85),u,.10); u+=E
    m=load(k)[0]; txt=say.L[k][1].split(); ws=[]; j=0
    for wd in txt:
        a=j; acc=''
        while acc!=wd: acc+=m[j][0]; j+=1
        ws.append((wd,t0+w[a][0],t0+w[j-1][1]))
    meta.append((f'b{li+1}',k,t0,t0+16*E,ws)); pos+=16
put(fx,cluck(),meta[5][2]+15*E,.16); put(fx,cluck(),meta[9][2]+14*E,.16)
put(fx,whistle(1500,500,.35),meta[3][2]+13.5*E,.10); put(fx,whistle(300,900,.4),meta[6][2]+13.6*E,.10)
for s in(0,1): # comic snore
    t=np.arange(int(.5*SR))/SR; z=np.sin(2*np.pi*(70+10*np.sin(6*t))*t)*(rng.standard_normal(len(t))*.5+1)*np.sin(np.pi*t/.5); put(fx,z,meta[7][2]+(13+s*0)*E+s*.0,.10)
te=total
for q in(0,4,7,12): put(mus,reed(D3*2*2**(q/12),.7),te,.06)
put(dr,KICK,te,1); put(dr,clap(),te,.8)
for q,o in((12,0),(16,.12),(19,.24),(24,.36)): put(mus,bell(D3*2*2**(q/12),1.4),te+.1+o,.10)
for i in range(int(total/(2*E))): put(mus,bell(3520,.12),i*2*E,.018) # sleigh bells
put(vox,endv/np.abs(endv).max(),te+.25,.9)
def rev(x,d,g): t=np.arange(int(d*SR))/SR; ir=rng.standard_normal(len(t))*np.exp(-6*t/d); ir/=np.sqrt((ir**2).sum()); return x+g*fftconvolve(x,ir)[:len(x)]
b,a=butter(2,110/(SR/2),'high'); v=np.tanh(1.5*lfilter(b,a,vox))/1.1
mixm=v*1.0+crowd*.5; mixm=rev(mixm,.5,.13); bed=rev(np.tanh(dr*.8)*.42+mus*.95+fx,.35,.08)
env_v=np.convolve(np.abs(v),np.ones(4000)/4000,'same'); bed*=1-.28*np.clip(env_v/.12,0,1)
out=mixm*.8+bed*.74; out/=np.abs(out).max()/.95; sf.write('voice.wav',out,SR)
sf.write('vox_only.wav',v/np.abs(v).max(),SR)
# timing.json
import re
al=json.load(open('end.al.json')); 
B=[]; Cn=[]
def add(id,s,e,ws):
    W=[{'w':w,'s':round(a,3),'e':round(max(z,a+.08),3)} for w,a,z in ws]; B.append({'id':id,'start':round(s,3),'end':round(e,3),'words':W})
    for i in range(0,len(W),4):
        c=[dict(x,hot=False) for x in W[i:i+4]]; Cn.append({'s':c[0]['s'],'e':c[-1]['e'],'words':c})
add('b0',0,INTRO*E,[])
for id,k,s,e,ws in meta: add(id,s,e,ws)
S=''.join(al['characters']); i0=S.index(']')+1; ws=[]; cur=None
for c,a0,z0 in zip(al['characters'][i0:],al['character_start_times_seconds'][i0:],al['character_end_times_seconds'][i0:]):
    if c.isspace(): cur=None; continue
    if cur is None: cur=[c,te+.25+a0,te+.25+z0]; ws.append(cur)
    else: cur[0]+=c; cur[2]=te+.25+z0
add('end',te,T,ws)
json.dump({'fps':30,'duration':round(T,3),'beats':B,'chunks':Cn,'language':'ml'},open('timing.json','w'),ensure_ascii=False)
print('E',E,'dur',round(T,2)); 
for k in N:
    m,f,_,_,med=load(k); mel=np.array([q for _,q in N[k]]); print(k,'natural',round(med),'Hz')
print([(b['id'],b['start'],b['words'][:1]) for b in B][-2:])
sf.write('bed.wav',bed*.74,SR); sf.write('vv.wav',mixm*.8,SR)
