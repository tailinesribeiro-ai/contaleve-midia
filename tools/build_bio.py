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
import hashlib as _h
UV=_h.sha1(open(os.path.join(SRC,'uau','uau.css'),'rb').read()+open(os.path.join(SRC,'uau','uau.js'),'rb').read()).hexdigest()[:8]
s=s.replace('{{UV}}',UV)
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
# versão interativa de teste (bio-src/uau -> bio/uau)
if not any(a in sys.argv for a in ('--single','--lancheira')):
    shutil.rmtree(os.path.join(OUT,'uau'),ignore_errors=True); shutil.copytree(os.path.join(SRC,'uau'),os.path.join(OUT,'uau'))
# guias em PDF (liberados depois do cadastro)
if not any(a in sys.argv for a in ('--single','--lancheira')):
    shutil.rmtree(os.path.join(OUT,'guias'),ignore_errors=True); shutil.copytree(os.path.join(SRC,'guias'),os.path.join(OUT,'guias'))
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
# páginas de compartilhamento: cada notícia tem seu próprio preview no WhatsApp
import html as H
def og_texts(c):
    e=(c.get('enviar') or '').strip()
    m=re.match(r'(.+?[?.!])\s+(.*)',e)
    t,d=(m.group(1),m.group(2)) if m else (e or c['rotulo'],c.get('pergunta',''))
    o=c.get('og') or {}
    return o.get('t',t),(o.get('d',d) or c.get('pergunta','')).rstrip(':').strip()
shutil.rmtree(os.path.join(OUT,'n'),ignore_errors=True)
def strip(h): return re.sub(r'<[^>]+>','',h or '')
pages=[]
for c in g['conexoes']:
    t,d=og_texts(c); pages.append((c['id'],t,d,((c['a'].get('foto') or c.get('foto') or {}).get('src',''))))
    for k in ('a','b'):
        hh=c[k]; dd=strip(hh.get('p','')); dd=dd if len(dd)<=160 else dd[:157].rsplit(' ',1)[0]+'…'
        pages.append((c['id']+'-'+k, hh.get('enviar') or strip(hh.get('h','')), dd, (hh.get('foto') or {}).get('src','')))
for pid,t,d,f in pages:
    cid=pid.rsplit('-',1)[0] if pid.endswith(('-a','-b')) else pid
    c={'id':cid}
    img=re.sub(r'\?.*$','',f)+'?w=1200&h=630&q=75&auto=format&fit=crop' if f else 'https://contalevewt.vercel.app/img/og.jpg'
    url=f"https://contalevewt.vercel.app/n/{pid}/"
    page=f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H.escape(t)}</title><meta name="description" content="{H.escape(d)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Conta Leve · News"><meta property="og:url" content="{url}">
<meta property="og:title" content="{H.escape(t)}"><meta property="og:description" content="{H.escape(d)}">
<meta property="og:image" content="{H.escape(img)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/img/favicon.png">
<meta http-equiv="refresh" content="0;url=/#{c['id']}"><script>location.replace('/#{c['id']}')</script>
</head><body style="font-family:sans-serif;padding:24px"><a href="/#{c['id']}">{H.escape(t)}</a></body></html>"""
    os.makedirs(os.path.join(OUT,'n',pid),exist_ok=True)
    open(os.path.join(OUT,'n',pid,'index.html'),'w',encoding='utf-8').write(page)
print('bio/ pronta')

# pauta do dia para o Guilt (Muse) agendar: /pauta.json
def pauta():
    hoje=max((c.get('data','') for c in g['conexoes']),default='')
    rot=os.path.join(ROOT,'tools','roteiros',hoje+'.md')
    itens=[]
    for c in sorted(g['conexoes'],key=lambda c:-(c.get('num') or 0)):
        if c.get('data')!=hoje: continue
        fontes=[strip(c[k].get('fonte','')).replace('Fonte: ','').replace('Fonte oficial: ','') for k in 'ab' if c[k].get('fonte')]
        foto=(c['a'].get('foto') or {}).get('src','')
        itens.append({'id':c['id'],'num':c.get('num'),'quem':'Tai' if c.get('quem')!='wesley' else 'Wesley','titulo':strip(c['rotulo']),
          'gancho':strip(c.get('enviar','')),'link':'https://contalevewt.vercel.app/n/'+c['id']+'/',
          'imagem':re.sub(r'w=\d+&h=\d+','w=1080&h=1350',foto) if foto else '',
          'fontes':fontes,'legenda':strip(c.get('enviar',''))+'\n\n'+strip(c.get('dia',''))+'\n\nTudo explicado no link da bio.\n\nFontes: '+'; '.join(fontes)+'\n\n#FeiradeSantana #ContaLeve #EducacaoFinanceira'})
    out={'data':hoje,'para':'Guilt (Muse): posts prontos para agendar','status':'aprovado pela Tai: este arquivo só muda quando a Tai aprova a publicação do site','itens':itens,
         'roteiros':open(rot,encoding='utf-8').read() if os.path.exists(rot) else ''}
    open(os.path.join(OUT,'pauta.json'),'w',encoding='utf-8').write(json.dumps(out,ensure_ascii=False,indent=1)+'\n')
if not any(a in sys.argv for a in ('--single','--lancheira')): pauta()
