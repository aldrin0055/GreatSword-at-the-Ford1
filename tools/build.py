"""Writes files.json: every file of the game with its fingerprint and size, the version, and what is new. Run after any change:  python3 tools/build.py [folder with the game's source]"""
import hashlib,json,os,shutil,subprocess,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R)
SITE={'index.html','load.js','sw.js','files.json','manifest.webmanifest','README.md'}
if len(sys.argv)>1:
    G=sys.argv[1]
    for d,_,F in os.walk(G):
        for f in F:
            p=os.path.relpath(os.path.join(d,f),G);t='game.html' if p=='index.html' else p
            assert t not in SITE,t
            os.makedirs(os.path.dirname(t) or '.',exist_ok=True);shutil.copyfile(os.path.join(G,p),t)
    for d,_,F in os.walk('.'):
        for f in F:
            p=os.path.relpath(os.path.join(d,f),'.')
            if p.split('/')[0] in('.git','tools','deck') or p in SITE or p=='game.html' or p.startswith(('icon-','.no')):continue
            if not os.path.exists(os.path.join(G,p)):os.remove(p);print('removed',p)
n=json.loads(subprocess.check_output(['node','-e',"const s=require('fs').readFileSync('news.js','utf8');console.log(JSON.stringify(eval(s.slice(s.indexOf('['),s.indexOf('];')+1))[0]))"]))
f={}
for d,D,F in os.walk('.'):
    D[:]=[x for x in D if x not in('.git','tools','deck')]
    for x in F:
        p=os.path.relpath(os.path.join(d,x),'.')
        if p in SITE or p.startswith(('.','icon-')):continue
        b=open(p,'rb').read();f[p]=[hashlib.sha256(b).hexdigest()[:16],len(b)]
json.dump({'v':n['v'],'n':{'t':n['t'],'l':n['l']},'f':dict(sorted(f.items()))},open('files.json','w'),separators=(',',':'))
print(n['v'],len(f),'files',round(sum(v[1] for v in f.values())/1e6,1),'MB')
