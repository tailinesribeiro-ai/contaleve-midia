"""Monta a página do link da bio.
Uso: python3 tools/build_bio.py            -> gera bio/ (Vercel) a partir de bio-src/
     python3 tools/build_bio.py --single X -> gera um HTML único (fotos embutidas) em X
O conteúdo das notícias fica em bio-src/giro.json. Para atualizar o News, edite só esse arquivo e rode o script."""
import re,json,os,sys,shutil,base64
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'bio-src'); OUT=os.path.join(ROOT,'bio')
IMGS={'CASAL':'casal.jpg','TAI':'tailine.jpg','WES':'wesley.jpg','TAIP':'tailine-p.jpg','WESP':'wesley-p.jpg','FAV':'favicon.png','ATI':'apple-touch-icon.png'}
s=open(os.path.join(SRC,'src.html'),encoding='utf-8').read()
g=json.load(open(os.path.join(SRC,'giro.json'),encoding='utf-8'))
for c in g['conexoes']:
    for k in ('a','b','rotulo','cruza','dia'): assert k in c, f'conexão sem {k}'
s=s.replace('{{GIRO}}',json.dumps(g,ensure_ascii=False,separators=(',',':')))
# Lancheira Leve (bio-src/lancheira -> bio/lancheira)
L=open(os.path.join(SRC,'lancheira','index.html'),encoding='utf-8').read()
if '--lancheira' in sys.argv:
    out=sys.argv[sys.argv.index('--lancheira')+1]
    for k,f in IMGS.items():
        mime='image/png' if f.endswith('.png') else 'image/jpeg'
        L=L.replace('{{'+k+'}}',f'data:{mime};base64,'+base64.b64encode(open(os.path.join(SRC,'img',f),'rb').read()).decode())
    open(out,'w',encoding='utf-8').write(L); print('lancheira ->',out); sys.exit()
for k,f in IMGS.items(): L=L.replace('{{'+k+'}}','../img/'+f)
os.makedirs(os.path.join(OUT,'lancheira'),exist_ok=True)
open(os.path.join(OUT,'lancheira','index.html'),'w',encoding='utf-8').write(L)
if '--single' in sys.argv:
    out=sys.argv[sys.argv.index('--single')+1]
    for k,f in IMGS.items():
        mime='image/png' if f.endswith('.png') else 'image/jpeg'
        s=s.replace('{{'+k+'}}',f'data:{mime};base64,'+base64.b64encode(open(os.path.join(SRC,'img',f),'rb').read()).decode())
    open(out,'w',encoding='utf-8').write(s); print('single ->',out); sys.exit()
for k,f in IMGS.items(): s=s.replace('{{'+k+'}}','img/'+f)
styles=re.findall(r'<style>(.*?)</style>',s,re.S)
s=re.sub(r'<style>.*?</style>\n?','',s,flags=re.S)
import hashlib
v=hashlib.sha1(('\n'.join(styles)).encode()+json.dumps(g).encode()).hexdigest()[:8]
s=s.replace('</head>',f'<link rel="stylesheet" href="style.css?v={v}">\n</head>',1)
m=re.search(r'<script>\n(\(async\(\)=>\{.*?\}\)\(\);)\n</script>',s,re.S)
js=m.group(1); v2=hashlib.sha1(js.encode()).hexdigest()[:8]
s=s[:m.start()]+f'<script src="app.js?v={v2}"></script>'+s[m.end():]
s=re.sub(r'<script type="module">.*?</script>\n?','',s,flags=re.S)
s=re.sub(r'\n[ \t]+','\n',s)
os.makedirs(os.path.join(OUT,'img'),exist_ok=True)
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(s)
open(os.path.join(OUT,'style.css'),'w',encoding='utf-8').write('\n'.join(styles))
open(os.path.join(OUT,'app.js'),'w',encoding='utf-8').write(js)
open(os.path.join(OUT,'giro.json'),'w',encoding='utf-8').write(json.dumps(g,ensure_ascii=False,indent=1)+'\n')
for f in set(IMGS.values())|{'og.jpg'}: shutil.copy(os.path.join(SRC,'img',f),os.path.join(OUT,'img',f))
print('bio/ pronta')
