# python3 plan.py  -> plan.json, timing.json  (needs vo/NN.wav and imgmap.json)
import json, re, random, wave, os
random.seed(3)
S = json.load(open('script.json')); M = {}
GAP, START = .45, .8
def dur(f):
    w = wave.open(f); return w.getnframes() / w.getframerate()
def phrases(txt, maxc=26):
    words = txt.split(' '); out = []; cur = ''
    for w in words:
        if not w: continue
        cand = (cur + ' ' + w).strip()
        if len(cand.replace('*', '')) > maxc and cur: out.append(cur); cur = w
        else: cur = cand
    if cur: out.append(cur)
    # fix highlight spanning phrases
    res = []; open_ = False
    for p in out:
        q = ('*' + p) if open_ else p
        if q.count('*') % 2: q += '*'; open_ = True
        else: open_ = False
        res.append(q)
    return res
def html(p): return re.sub(r'\*([^*]*)\*', r'<b>\1</b>', p)
crops = [lambda: ({'s':1.05,'x':0,'y':0},{'s':1.16,'x':0,'y':-30}),
         lambda: ({'s':1.45,'x':random.choice([-120,120]),'y':random.choice([-200,150])},{'s':1.35,'x':random.choice([-60,60]),'y':0}),
         lambda: ({'s':1.25,'x':-110,'y':60},{'s':1.25,'x':110,'y':-40}),
         lambda: ({'s':1.3,'x':0,'y':200},{'s':1.18,'x':0,'y':-120})]
DRY=set(); INDOOR=set()
G = [('sIntro','dawn panel title'),('sSun','sun travel hour forms'),('sHist','becquerel einstein bell satellite'),('sQuestion','question'),('sParts','parts'),
 ('sAtom','silicon ntype ptype'),('sCell','junction photon push circuit'),('sVolt','voltage efficiency'),('sHome','home inverter grid battery angle'),
 ('sTypes','types farm floating thermal'),('sThai','thai sirindhorn world cost'),('sPros','pros clean anywhere life'),('sCons','cons space store dust recycle'),
 ('sRecap','recap'),('sQuiz','quiz'),('sEnd','end')]
ANIM = {k:(g,i) for g,ks in G for i,k in enumerate(ks.split())}
if os.environ.get('NOANIM'): ANIM = {}
a0 = {}
t = START; shots = []; subs = []; timing = []; used = {}
for k, (key, txt, _) in enumerate(S):
    img = None
    vo = dur(f'vo/{k:02d}.wav'); d = vo + GAP
    timing.append({'t': round(t, 3), 'vo': round(vo, 3)})
    if key in ANIM:
        nm, stg = ANIM[key]
        if stg == 0: a0[nm] = t
        shots.append({'anim': nm, 'stage': stg, 'a0': a0[nm], 's0': t, 't0': t, 't1': t + d, 'dissolve': stg == 0, 'dur': d})
    n = 0
    start_c = used.get(img, 0)
    for j in range(n):
        a, b = crops[(start_c + j) % 4]()
        ang = random.uniform(0, 6.283); mag = random.uniform(.028, .042)
        shots.append({'img': img, 't0': t + d * j / n, 't1': t + d * (j + 1) / n, 'from': a, 'to': b, 'dissolve': j == 0,
                      'par': [round(mag * __import__('math').cos(ang), 4), round(mag * .6 * __import__('math').sin(ang), 4)],
                      'water': 0 if img in DRY else 1, 'fog': .15 if img in INDOOR else .6, 'parts': 'dust' if img in DRY else 'spray'})
    used[img] = start_c + n
    ph = phrases(txt); L = sum(len(p.replace('*','')) for p in ph); tt = t
    for p in ph:
        dd = vo * len(p.replace('*','')) / L
        subs.append({'t0': tt, 't1': tt + dd + (.05 if p != ph[-1] else .25), 'html': html(p)}); tt += dd
    t += d
total = t + 1.6
shots[0]['t0'] = 0; shots[-1]['t1'] = total
NUM = {}
nums = [{'t0': timing[k]['t'] + .3, 't1': timing[k]['t'] + timing[k]['vo'], 'text': NUM[s[0]]} for k, s in enumerate(S) if s[0] in NUM and s[0] not in ANIM]
FL = {'becquerel', 'question', 'junction', 'home', 'types', 'thai', 'pros', 'cons', 'recap'}
flashes = [timing[k]['t'] for k, s in enumerate(S) if s[0] in FL]
CHS = [(0,'ที่มาของพลังงานแสงอาทิตย์'),(7,'ประวัติเซลล์แสงอาทิตย์'),(11,'หลักการทำงานของเซลล์'),(22,'จากแผงสู่บ้าน'),(27,'ประเภทของระบบ'),(31,'ไทยและทั่วโลก'),(35,'ข้อดีและข้อจำกัด'),(44,'ทบทวนบทเรียน')]
chapters = [{'title': tt, 't0': timing[k]['t'] if j else 0, 't1': (timing[CHS[j+1][0]]['t'] if j+1 < len(CHS) else total)} for j,(k,tt) in enumerate(CHS)]
json.dump({'chapters': chapters, 'shots': shots, 'subs': subs, 'nums': nums, 'flashes': flashes, 'total': total}, open('plan.json', 'w'), ensure_ascii=False)
json.dump({'timing': timing, 'total': total, 'flashes': flashes}, open('timing.json', 'w'))
print(len(shots), 'shots', len(subs), 'subs', 'total %.1fs' % total)
