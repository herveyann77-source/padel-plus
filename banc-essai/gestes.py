import json,sys,time
from playwright.sync_api import sync_playwright
ROOT='/home/claude/padel-plus/'
URL=sys.argv[1] if len(sys.argv)>1 and sys.argv[1] else 'file://'+ROOT+'index.html'
REP=int(sys.argv[2]) if len(sys.argv)>2 else 3
js=open(ROOT+'banc-essai/gestes.js',encoding='utf8').read()
res=[];t0=time.time()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    c=b.new_context(viewport={'width':1366,'height':1024},service_workers='block');pg=c.new_page()
    pg.on('dialog',lambda d:d.dismiss())
    perr=[];pg.on('pageerror',lambda e:perr.append(str(e)[:200]))
    pg.goto(URL);pg.wait_for_timeout(2500);pg.add_script_tag(content=js)
    cfgs=[{'n':n,'wv':w,'t':0} for n in range(12,33) for w in (3,4,5)]+[{'n':n,'wv':0,'t':min(8,n//4)} for n in range(8,33)]
    for cf in cfgs:
        for k in range(REP):
            perr.clear()
            r=pg.evaluate('c=>__gestes(c)',cf); r['err']+=['erreur JS : '+e for e in perr]; res.append(r)
    b.close()
bad=[r for r in res if r['err']]
print('TOURNOIS',len(res),'OK',len(res)-len(bad),'PROBLÈMES',len(bad),'gestes',sum(r['gestes'] for r in res),'durée',round(time.time()-t0),'s')
from collections import Counter
print(Counter(e.split(' : ')[0][:70] for r in bad for e in r['err']).most_common(12))
for r in bad[:10]: print(r['cfg'],r['err'][:2])
sys.exit(1 if bad else 0)
