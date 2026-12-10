# Arma el juego: src/* -> dist/index.html  (uso: python3 build.py)
import os,shutil
D=os.path.dirname(os.path.abspath(__file__));S=os.path.join(D,'src')
r=lambda f:open(os.path.join(S,f),encoding='utf-8').read()
s=r('script.html').replace('/*@@UI@@*/',r('ui.js')+'\n'+r('meta.js')).replace('/*@@LOOP@@*/',r('loop.js'))
os.makedirs(os.path.join(D,'dist'),exist_ok=True)
open(os.path.join(D,'dist','index.html'),'w',encoding='utf-8').write(r('head2.html')+s)
print('ok dist/index.html')
