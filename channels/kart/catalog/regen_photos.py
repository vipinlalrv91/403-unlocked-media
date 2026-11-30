import json,base64,urllib.request,time,os,sys
from PIL import Image
CF="d93a3d51bd1c05e669119b7955ac7aba"
STYLE=" Studio e-commerce product photograph, completely plain surfaces with no text, no letters, no numbers, no logo, on a light cream surface, soft pastel mint green background, soft natural light, sharp focus."
FIX={
"B0FKMM61N2":"A small matte black cube wall charger seen from the front at an angle; its front face has exactly two ports: one small oval USB-C port on top and one wider rectangular USB-A port below; two flat metal pins at the back.",
"B0CV42PXQN":"A neatly coiled black nylon braided charging cable with woven fabric texture; both ends are small slim oval USB-C plugs with silver aluminium housings, both plugs clearly visible side by side.",
"B00HVXS7WC":"A plain white mixer grinder motor base with a single black speed knob, beside three stainless steel jars of different sizes with transparent lids, no writing anywhere.",
"B008YW8M0G":"A compact dry clothes iron with white and blue plastic body, a plain golden metal soleplate, a round temperature dial on top, a power cord at the back, no writing anywhere.",
"B00ABMASXG":"A silver metal immersion water heater rod: a long narrow U-shaped looped heating element with a black plastic handle and a hanging hook at the top, a black power cord coiled beside it, the plug end hidden.",
"B002RL8X9U":"A classic Indian aluminium pressure cooker pot: round wide silver body, black long handle on the side, a flat lid with a black lid handle on top and a small round whistle weight in the centre.",
"B07C5Y29D5":"A round shiny stainless steel spice box (masala dabba) seen from above with its lid removed, showing seven small round steel cups filled with colourful Indian spices: turmeric, chilli, cumin, mustard seeds, coriander, pepper, fenugreek, and a tiny steel spoon.",
"B01F0WCN20":"A row of five white dome LED light bulbs lying on their side; each has a smooth silver cylindrical base with two small side pins (bayonet B22 base), no screw threads.",
"B095SWYF6M":"A single white dome LED smart bulb glowing softly with purple and blue colours, standing upright; its base is a smooth silver cylinder with two small side pins (bayonet B22), no screw threads.",
"B0CHJ4BK2C":"A square black tempered glass bathroom weighing scale seen from above at an angle, with a small blank digital display panel near the top edge, no writing.",
"B07JKXSJMX":"A white electric toothbrush with a small round brush head and a single round power button on the handle, standing upright on a small round white charging base, no writing.",
"B0FJ8VXQ55":None}
os.makedirs("/tmp/kart50/img",exist_ok=True)
for a,look in FIX.items():
    if not look: continue
    for k in range(4):
        try:
            req=urllib.request.Request(f"https://api.cloudflare.com/client/v4/accounts/{CF}/ai/run/@cf/black-forest-labs/flux-1-schnell",data=json.dumps({"prompt":look+STYLE,"steps":8}).encode(),headers={"Content-Type":"application/json","Authorization":"Bearer proxy-injected"})
            with urllib.request.urlopen(req,timeout=180) as r: raw=base64.b64decode(json.load(r)["result"]["image"])
            open("/tmp/kart50/tmp.jpg","wb").write(raw)
            Image.open("/tmp/kart50/tmp.jpg").convert("RGB").resize((800,800),Image.LANCZOS).save(f"/tmp/kart50/img/{a}.jpg",quality=86); print("ok",a,flush=True); break
        except Exception as e: print("fail",a,e,flush=True); time.sleep(5)
