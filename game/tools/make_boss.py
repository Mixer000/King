# Hoja de jefe (4x3: caminar, atacar, especial; de lado mirando a la izquierda; fondo magenta o verde)
# -> dist/w_<id>.png con el formato de las criaturas: filas 0-3 caminar (arriba, izq, abajo, der; 9 cuadros),
#    4-7 atacar (4 cuadros), 8 morir (6 cuadros), 9 especial (4 cuadros). Imprime los valores para SPRM.
# Uso: python3 game/tools/make_boss.py scorpion 120
import os,sys
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(D,'make_strip.py')).read();exec(src[src.index('def key2'):src.index("I=key2(")])
bid,H=sys.argv[1],int(sys.argv[2])
I=key2(os.path.join(D,'art','boss_'+bid+'.jpg'));h,w=I.shape[:2];cw,ch=w/4,h/3;al=I[...,3]>60
cells=[[I[round(r*ch):round((r+1)*ch),round(c*cw):round((c+1)*cw)] for c in range(4)] for r in range(3)]
x0=y0=10**9;x1=y1=0
for r in range(3):
    for c in range(4):
        ys,xs=np.nonzero(cells[r][c][...,3]>60)
        if len(xs):x0=min(x0,xs.min());x1=max(x1,xs.max()+1);y0=min(y0,ys.min());y1=max(y1,ys.max()+1)
ys,xs=np.nonzero(cells[0][0][...,3]>60);bh=ys.max()-ys.min();s=H/bh       # escala: el cuerpo al caminar mide H px
fw,fh=round((x1-x0)*s)+4,round((y1-y0)*s)+4
ax=round(((xs.min()+xs.max())/2-x0)*s)+2;ay=round((ys.max()-y0)*s)+2
def fr(r,c):return Image.fromarray(np.ascontiguousarray(cells[r][c][y0:y1,x0:x1]),'RGBA').resize((fw-4,fh-4),Image.LANCZOS)
S=Image.new('RGBA',(fw*9,fh*10))
def put(im,col,row,flip=False):
    if flip:im=im.transpose(Image.FLIP_LEFT_RIGHT)
    S.alpha_composite(im,(col*fw+2,row*fh+2))
walk=[fr(0,c) for c in range(4)];atk=[fr(1,c) for c in range(4)];spc=[fr(2,c) for c in range(4)]
wseq=[walk[0]]+[walk[i%4] for i in range(8)]
for d in range(4):
    fl=(d==3)
    for i,im in enumerate(wseq):put(im,i,d,fl)
    for i,im in enumerate(atk):put(im,i,4+d,fl)
for i in range(6):   # morir: se hunde y se desvanece
    im=walk[0].copy();a=np.asarray(im).astype(np.float32);a[...,3]*=max(0,1-i/5.5);a[...,:3]*=1-.35*i/5
    im=Image.fromarray(a.astype(np.uint8),'RGBA');sq=max(1,round((fh-4)*(1-.12*i)));im2=Image.new('RGBA',im.size);im2.alpha_composite(im.resize((fw-4,sq),Image.LANCZOS),(0,fh-4-sq));put(im2,i,8)
for i,im in enumerate(spc):put(im,i,9)
S.quantize(256,method=Image.Quantize.FASTOCTREE).save(os.path.join(D,'..','dist','w_'+bid+'.png'),optimize=True)
print("w_%s:{fw:%d,fh:%d,ax:%d,ay:%d}"%(bid,fw,fh,ax,ay),os.path.getsize(os.path.join(D,'..','dist','w_'+bid+'.png'))//1024,'KB')
