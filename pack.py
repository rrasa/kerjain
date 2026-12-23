from pathlib import Path
import base64,zipfile,re
p=Path('site')
def read(f):return (p/f).read_text(encoding='utf8')
css=read('app.css').replace('url(inter.woff2)','url(data:font/woff2;base64,'+base64.b64encode((p/'inter.woff2').read_bytes()).decode()+')')
html=read('index.html').replace('<link rel="stylesheet" href="app.css">','<style>'+css+'</style>')
for name in re.findall(r'<script src="([^"]+)"></script>',html):
 text=read(name).replace('</script','<\\/script')
 html=html.replace('<script src="'+name+'"></script>','<script>'+text+'</script>')
for f in ['font-license.md','pdf-license.md']:html+='\n<!--'+read(f)+'-->'
Path('KERJAIN.html').write_text(html,encoding='utf8')
with zipfile.ZipFile('KERJAIN.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in [*p.iterdir(),*map(Path,['prepare.py','pack.py','map.py','README.md','getdata.py','tests.cjs'])]:
  if f.exists() and f.name!='sans.woff2':z.write(f)
