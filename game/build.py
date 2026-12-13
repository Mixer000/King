# Arma el juego: src/* -> dist/index.html  (uso: python3 build.py)
import os,shutil
D=os.path.dirname(os.path.abspath(__file__));S=os.path.join(D,'src')
r=lambda f:open(os.path.join(S,f),encoding='utf-8').read()
s=r('script.html').replace('/*@@UI@@*/',r('uiatlas.js')+'\n'+r('ui.js')+'\n'+r('meta.js')).replace('/*@@LOOP@@*/',r('loop.js'))
os.makedirs(os.path.join(D,'dist'),exist_ok=True)
head=r('head2.html')
# Página completa para la web/app (el artifact de Claude agregaba esto solo)
pre='<!doctype html>\n<html lang="es">\n<head>\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n'
theme=r('theme.css') if os.path.exists(os.path.join(S,'theme.css')) else ''
theme+=('\n'+r('layout.css')) if os.path.exists(os.path.join(S,'layout.css')) else ''  # rediseño v3, va al final
import hashlib
BUILD_ID=hashlib.sha1((head+s+theme).encode()).hexdigest()[:10]
open(os.path.join(D,'dist','version.json'),'w').write('{"build":"'+BUILD_ID+'"}')
html=pre+'<script>window.BUILD="'+BUILD_ID+'"</script>\n'+head+('<style>\n'+theme+'</style>\n' if theme else '')+s+'\n</html>\n'
open(os.path.join(D,'dist','index.html'),'w',encoding='utf-8').write(html)
print('ok dist/index.html')
