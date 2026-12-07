# Banc « écran » (n°775, demande de Yann) : un robot ouvre chaque page de Padel+ et touche chaque bouton.
# Après chaque toucher, il vérifie : pas d'erreur JavaScript, la page répond encore, et aucun élément
# ne recouvre tout l'écran par erreur (panne de la liste des joueurs du 25/11 au 7/12).
# Usage : python3 banc-essai/ecran.py [url]   → doit finir par « ÉCRAN PROBLÈMES 0 »
import sys, time, os
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/index.html'
GJS = open(os.path.join(os.path.dirname(__file__), 'gestes.js'), encoding='utf8').read()
# boutons qu'on ne touche pas (quittent la page, impriment, partagent, ouvrent le mail, rechargent)
SKIP = ('reload', 'location', 'print(', 'share', 'mailto', 'window.open', 'tvOpen', 'sbLogin', 'sbRelogin', 'leaveT', 'navigator.', 'download', 'readFile', 'click()')
PAGES_T = ["Réglages", "Équipes|fiches", "Équipes|att", "Équipes|base", "Communication", "Tableau", "Planning", "Classement"]
PAGES_G = ["Accueil", "Tournois", "Paramètres", "Statistiques", "Indemnisation", "Plus"]
FORMULES = [{'n': 16, 'wv': 0, 't': 4}, {'n': 24, 'wv': 5, 't': 4}]

PROBS = []

def setup(pg, cfg):
    pg.goto(URL); pg.wait_for_timeout(1800)
    pg.add_script_tag(content=GJS)
    pg.evaluate("c=>__gestes(c)", cfg)
    # une liste de joueurs réaliste (comme celle de Yann)
    pg.evaluate("""()=>{const T={};for(let k=0;k<4;k++)T['t'+k]='P500 Messieurs – Carré Padel – '+k;for(let i=0;i<60;i++){const u='u'+i;DB[u]={uid:u,nom:'NOM'+i,prenom:'Prenom'+i,lic:''+(1e6+i),tel:'0612345678',email:'j'+i+'@x.fr',club:'Club',sx:i%2?'H':'F',last:'2026-11-30',tours:T,cl:{}}};
      window.open=()=>null;window.print=()=>{};window.confirm=()=>false;window.alert=()=>{};window.prompt=()=>null;save()}""")

def goto(pg, page, inT):
    pg.evaluate("""([p,inT])=>{try{document.body.classList.remove('tbfull')}catch(e){}
      ['closeBM','closeFC','closeFJ','closePM','closePick','closePv','closeTB'].forEach(f=>{try{window[f]&&window[f]()}catch(e){}});
      document.querySelectorAll('.pop,.mbg,.modal,.ov,[id$="ov"]').forEach(e=>{if(e.id!=='tvov')try{e.remove()}catch(x){}});
      const [t,s]=p.split('|');inT=!!inT;window.inT=inT;try{eval('inT='+(inT?'true':'false'))}catch(e){}
      try{eval("tab="+JSON.stringify(t))}catch(e){};if(s){try{eval("sub="+JSON.stringify(s))}catch(e){}}
      try{if(t=='Plus'){eval('MOREO=true')}}catch(e){};render();scrollTo(0,0)}""", [page, inT])
    pg.wait_for_timeout(250)

def alive(pg):
    try:
        return pg.evaluate("()=>1", ) == 1
    except Exception:
        return False

def covers(pg):
    # éléments fixes qui couvrent presque tout l'écran
    return pg.evaluate("""()=>{const W=innerWidth,H=innerHeight;return [...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false;const r=e.getBoundingClientRect();return r.width>W*.9&&r.height>H*.9}).length}""")

def run():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx = b.new_context(viewport={'width': 1366, 'height': 1024}, service_workers='block')
        pg = ctx.new_page(); pg.set_default_timeout(4000)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.on('dialog', lambda d: d.dismiss())
        total = 0
        for cfg in FORMULES:
            setup(pg, cfg)
            for inT, pages in ((True, PAGES_T), (False, PAGES_G)):
                for page in pages:
                    goto(pg, page, inT)
                    base_cov = covers(pg)
                    n = pg.evaluate("""(SK)=>{const L=[...document.querySelectorAll('main [onclick], #app [onclick], .card [onclick], button[onclick]')].filter(e=>{const o=e.getAttribute('onclick')||'';const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!SK.some(k=>o.includes(k))&&!e.closest('#tabs')&&!e.closest('#ppcloud')});L.forEach((e,i)=>e.setAttribute('data-bt',i));return L.length}""", list(SKIP))
                    n = min(n, 60)
                    for i in range(n):
                        el = pg.query_selector(f'[data-bt="{i}"]')
                        if not el:
                            continue
                        lab = (el.inner_text() or el.get_attribute('onclick') or '')[:40].replace('\n', ' ')
                        k = len(errs)
                        try:
                            el.evaluate("e=>e.click()")
                        except Exception as ex:
                            pass
                        pg.wait_for_timeout(120)
                        total += 1
                        if not alive(pg):
                            PROBS.append(f"{cfg} {page} « {lab} » : la page ne répond plus"); setup(pg, cfg); goto(pg, page, inT); continue
                        if len(errs) > k:
                            PROBS.append(f"{cfg} {page} « {lab} » : erreur {errs[-1]}")
                        c = covers(pg)
                        if c > max(base_cov, 0) + 3:
                            PROBS.append(f"{cfg} {page} « {lab} » : {c} éléments couvrent tout l'écran")
                        goto(pg, page, inT)
                        pg.evaluate("(SK)=>{const L=[...document.querySelectorAll('main [onclick], #app [onclick], .card [onclick], button[onclick]')].filter(e=>{const o=e.getAttribute('onclick')||'';const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!SK.some(k=>o.includes(k))&&!e.closest('#tabs')&&!e.closest('#ppcloud')});L.forEach((e,i)=>e.setAttribute('data-bt',i))}", list(SKIP))
        b.close()
        for x in PROBS[:40]:
            print('  ✗', x)
        print(f"ÉCRAN boutons {total} PROBLÈMES {len(PROBS)}")

if __name__ == '__main__':
    t = time.time(); run(); print(f"durée {round(time.time()-t)} s")
