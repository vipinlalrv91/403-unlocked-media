import sys, os, time
sys.argv=[sys.argv[0], "/tmp/claude-0/-home-user-403-unlocked-media/cafab827-a156-53bf-b3bb-a86f25d15ce3/scratchpad/ink"]
from colachel import *
t0=time.time()
P={}
P["dl_body"]=Part("dl_body",dl_body,(-200,-620,220,650))
for e in ("neutral","blink","shock","fear","joy"): P["dl_"+e]=Part("dl_"+e,dl_head(e),(-200,-480,190,40))
for a in ("down","up","reach"): P["dl_arm_"+a]=Part("dl_arm_"+a,dl_arm(a),(-320,-360,80,400))
P["mv_body"]=Part("mv_body",mv_body,(-360,-660,360,670))
for e in ("neutral","blink","smug","anger","joy"): P["mv_"+e]=Part("mv_"+e,mv_head(e),(-280,-620,280,110))
P["mv_arm_rest"]=Part("mv_arm_rest",mv_arm("rest",1),(-110,-40,110,460))
P["mv_arm_offer"]=Part("mv_arm_offer",mv_arm("offer",1),(-830,-60,80,230))
P["sol"]=Part("sol",soldier("stand"),(-200,-280,200,450)); P["sol_cheer"]=Part("sol_cheer",soldier("cheer"),(-200,-400,200,450))
print("parts",round(time.time()-t0,1))
sheet=Image.new("RGBA",(2400,2600),"#efe6d4")
def at(p,x,y,s=1.0):
    place(sheet,p.img,T(x,y)@S(s)@p.M())
at(P["dl_arm_down"],330,700,0.8); at(P["dl_body"],300,1180,0.8); at(P["dl_neutral"],300,700,0.8)
for i,e in enumerate(("neutral","blink","shock","fear","joy")): at(P["dl_"+e],700+i*330,560,0.7)
at(P["mv_body"],1000,2100,0.75); at(P["mv_arm_rest"],1200,1660,0.75); at(P["mv_neutral"],1000,1640,0.75)
for i,e in enumerate(("neutral","blink","smug","anger","joy")): at(P["mv_"+e],1450+ (i%3)*330,1050+(i//3)*500,0.6)
at(P["sol"],250,2150,0.8); at(P["sol_cheer"],550,2150,0.8)
at(P["dl_arm_up"],700,1300,0.7); at(P["dl_arm_reach"],1000,1350,0.7); at(P["mv_arm_offer"],2000,2300,0.6)
sheet.convert("RGB").save(sys.argv[1]+"/design_sheet.png")
import pickle
pickle.dump({k:(v.img,v.pivot,v.k) for k,v in P.items()},open(sys.argv[1]+"/parts.pkl","wb"))
