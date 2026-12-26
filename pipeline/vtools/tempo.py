"""Speed up a voiced project a little when it runs over 35 s: tempo.py <dir> [1.07]. Run once, after voice_timed.py (scales voice.wav and timing.json)."""
import json, subprocess, sys
d, r = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 1.07
K = ('start', 'end', 's', 'e', 'duration')
def sc(o):
    if isinstance(o, dict): return {k: round(v / r, 3) if k in K and isinstance(v, (int, float)) else sc(v) for k, v in o.items()}
    return [sc(x) for x in o] if isinstance(o, list) else o
t = json.load(open(d + '/timing.json'))
if t.get('tempo'): sys.exit('already sped up')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', d + '/voice.wav', '-af', f'atempo={r}', d + '/voice_fast.wav'], check=True)
subprocess.run(['mv', d + '/voice_fast.wav', d + '/voice.wav'], check=True)
t = sc(t); t['tempo'] = r; json.dump(t, open(d + '/timing.json', 'w'), ensure_ascii=False); print(d, t['duration'])
