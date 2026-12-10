# Genera los fondos de batalla a partir del arte propio (tools/art/*.jpg) -> dist/bg/*.webp
# Suelo: escalado a 1600 de alto + espejo horizontal (tile sin costura) + decoraciones fuera del camino.
import os,random
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'art');O=os.path.join(D,'..','dist','bg');os.makedirs(O,exist_ok=True)
H=1600
def ground(name):
    im=Image.open(os.path.join(A,name)).convert('RGB');w=round(im.width*H/im.height);return im.resize((w,H),Image.LANCZOS)
def tile(im):
    c=Image.new('RGB',(im.width*2,H));c.paste(im,(0,0));c.paste(im.transpose(Image.FLIP_LEFT_RIGHT),(im.width,0));return c
def fixed(im):
    m=im.transpose(Image.FLIP_LEFT_RIGHT);c=Image.new('RGB',(im.width*3,H));c.paste(m,(0,0));c.paste(im,(im.width,0));c.paste(m,(im.width*2,0));return c
def sprites(name):
    im=np.asarray(Image.open(os.path.join(A,name)).convert('RGB')).astype(np.float32);r,g,b=im[...,0],im[...,1],im[...,2]
    mag=np.minimum(r,b)-g;mx=np.maximum(r,b)
    a=np.ones(r.shape,np.float32)
    bgm=mag>110                                  # fondo magenta o sombra magenta
    a[bgm]=np.clip((1-mx[bgm]/255)*1.3,0,.45)     # fondo puro -> 0 ; sombra oscura -> semitransparente negra
    fr=(mag>40)&~bgm;a[fr]=np.clip((110-mag[fr])/70,0,1)
    out=im.copy();sp=np.clip(mag,0,None);out[...,0]-=sp;out[...,2]-=sp   # quitar tinte magenta
    out[bgm]=0;out=np.clip(out,0,255)
    rgba=np.dstack([out,a*255]).astype(np.uint8);I=Image.fromarray(rgba,'RGBA')
    cw,ch=I.width//4,I.height//3;res=[]
    for j in range(3):
        for i in range(4):
            c=I.crop((i*cw,j*ch,(i+1)*cw,(j+1)*ch));al=np.asarray(c)[...,3];ys,xs=np.where(al>60)
            if len(xs)<50:continue
            c=c.crop((max(0,xs.min()-4),max(0,ys.min()-4),min(cw,xs.max()+5),min(ch,ys.max()+5)));res.append(c)
    return res
def bake(base,deco,seed,sc=.19,n=16):
    R=random.Random(seed);W=base.width;b=base.convert('RGBA');items=[]
    for k in range(n*2):
        top=k%2==0;y=R.uniform(170,520) if top else R.uniform(1090,1480)
        items.append((y,R.uniform(0,W),R.choice(deco),R.uniform(.85,1.15),R.random()<.5))
    items.sort(key=lambda t:t[0])
    for y,x,s,k,fl in items:
        f=sc*k;sp=s.resize((max(1,round(s.width*f)),max(1,round(s.height*f))),Image.LANCZOS)
        if fl:sp=sp.transpose(Image.FLIP_LEFT_RIGHT)
        for ox in (-W,0,W):b.alpha_composite(sp,(int(x-sp.width/2+ox),int(y-sp.height))) if -sp.width<x+ox-sp.width/2<W else None
    return b.convert('RGB')
for z in range(5):
    t=tile(ground('ground%d.jpg'%z));t=bake(t,sprites('deco%d.jpg'%z),z*77+5)
    t.save(os.path.join(O,'z%d.webp'%z),quality=80,method=6);print('z',z,t.size,os.path.getsize(os.path.join(O,'z%d.webp'%z))//1024,'KB')
tile(ground('tower.jpg')).save(os.path.join(O,'tower.webp'),quality=80,method=6)
for k in ('wb','arena'):fixed(ground(k+'.jpg')).save(os.path.join(O,k+'.webp'),quality=80,method=6)
t=Image.open(os.path.join(A,'title.jpg')).convert('RGB');t=t.resize((720,round(t.height*720/t.width)),Image.LANCZOS);t.save(os.path.join(O,'title.webp'),quality=82,method=6)
for f in sorted(os.listdir(O)):print(f,os.path.getsize(os.path.join(O,f))//1024,'KB')
