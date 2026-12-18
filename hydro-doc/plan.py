# python3 plan.py  -> plan.json, timing.json  (needs vo/NN.wav and imgmap.json)
import json, re, random, wave, os
random.seed(3)
S = json.load(open('script.json')); M = json.load(open(__import__('os').environ.get('IMGMAP','imgmap.json')))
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
DRY = {'faraday','generator','transformer','city','lines','switch','earth','turbine','construction','village'}
INDOOR = {'faraday','generator','transformer','turbine','switch'}
ANIM = {'earth':('intro',0),'switch':('intro',1),'title':('intro',2),
 'ocean':('cycle',0),'clouds':('cycle',1),'stream':('cycle',2),'sunwater':('cycle',3),
 'waterwheel':('history',0),'mill':('history',1),'1882':('history',2),'question':('question',0),
 'reservoir':('energy',0),'height':('energy',1),'fall':('energy',2),'waterfall':('energy',3),
 'damwide':('section',0),'intake':('section',1),'penstock':('section',2),'turbine':('section',3),'shaft':('section',4),
 'generator':('induction',0),'induction':('induction',1),'faraday':('induction',2),
 'hall':('grid',0),'transformer':('grid',1),'lines':('grid',2),'outflow':('grid',3),'chain':('chain',0),
 'types':('types',0),'damtype':('types',1),'runriver':('types',2),'pumped':('pumped',0),'night':('pumped',1),'peak':('pumped',2),
 'thai':('thai',0),'lamtakhong':('thai',1),'world':('world',0),'threegorges':('world',1),
 'pros':('pros',0),'noburn':('pros',1),'fast':('pros',2),'farm':('pros',3),
 'cons':('cons',0),'flood':('cons',1),'fish':('cons',2),'ladder':('cons',3),'village':('cons',4),
 'recap':('chain',0),'quiz':('quiz',0),'end':('end',0)}
if os.environ.get('NOANIM'): ANIM = {}
a0 = {}
t = START; shots = []; subs = []; timing = []; used = {}
for k, (key, txt, _) in enumerate(S):
    vo = dur(f'vo/{k:02d}.wav'); d = vo + GAP
    timing.append({'t': round(t, 3), 'vo': round(vo, 3)})
    if key in ANIM:
        nm, stg = ANIM[key]
        if stg == 0: a0[nm] = t
        shots.append({'anim': nm, 'stage': stg, 'a0': a0[nm], 's0': t, 't0': t, 't1': t + d, 'dissolve': stg == 0})
    img = M[key]; n = 0 if key in ANIM else max(1, round(d / 3.6))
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
NUM = {'1882': 'ค.ศ. 1882', 'faraday': 'ค.ศ. 1831', 'world': '15%', 'threegorges': '22,500 MW'}
nums = [{'t0': timing[k]['t'] + .3, 't1': timing[k]['t'] + timing[k]['vo'], 'text': NUM[s[0]]} for k, s in enumerate(S) if s[0] in NUM and s[0] not in ANIM]
FL = {'1882', 'question', 'damwide', 'types', 'thai', 'pros', 'cons', 'recap'}
flashes = [timing[k]['t'] for k, s in enumerate(S) if s[0] in FL]
CHS = [(0,'ที่มาของพลังงานน้ำ'),(10,'หลักการทำงาน'),(15,'ภายในโรงไฟฟ้าพลังน้ำ'),(28,'ประเภทของโรงไฟฟ้า'),(34,'ไทยและทั่วโลก'),(38,'ข้อดีและข้อเสีย'),(47,'ทบทวนบทเรียน')]
chapters = [{'title': tt, 't0': timing[k]['t'] if j else 0, 't1': (timing[CHS[j+1][0]]['t'] if j+1 < len(CHS) else total)} for j,(k,tt) in enumerate(CHS)]
json.dump({'chapters': chapters, 'shots': shots, 'subs': subs, 'nums': nums, 'flashes': flashes, 'total': total}, open('plan.json', 'w'), ensure_ascii=False)
json.dump({'timing': timing, 'total': total, 'flashes': flashes}, open('timing.json', 'w'))
print(len(shots), 'shots', len(subs), 'subs', 'total %.1fs' % total)
