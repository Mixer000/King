# Hojas de efectos de habilidad (arte propio) -> dist/fx_*.png con el formato del meteoro: 5x3 cuadros de 200x188.
# Uso: python3 make_fx.py [nombres...]   (tools/art/<nombre>.jpg, fondo magenta o verde plano)
import os,sys
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'art');O=os.path.join(D,'..','dist')
FW,FH,C,R=200,188,5,3
PURP={'fx_crown'}
def key(im):
    c=np.asarray(im.convert('RGB')).astype(np.float32);r,g,b=c[...,0],c[...,1],c[...,2]
    green=np.median(g[:8,:])>200 and np.median(r[:8,:])<80          # fondo verde o magenta
    M=np.array([0,255,0] if green else [255,0,255],np.float32)
    k=(np.minimum(r,b)-g) if not green else (g-np.maximum(r,b))      # cuánto se parece al fondo
    a=np.clip(1-np.clip(k,0,None)/235,0,1);a[a<.06]=0
    F=(c-(1-a[...,None])*M)/np.maximum(a[...,None],1e-3)              # quitar la mezcla con el fondo
    return Image.fromarray(np.dstack([np.clip(F,0,255),a*255]).astype(np.uint8),'RGBA')
def sheet(name):
    I=key(Image.open(os.path.join(A,name+'.jpg')));cw,ch=I.width/C,I.height/R;out=Image.new('RGBA',(FW*C,FH*R))
    for j in range(R):
        for i in range(C):
            c=I.crop((round(i*cw),round(j*ch),round((i+1)*cw),round((j+1)*ch)));s=min(FW/c.width,FH/c.height)
            c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS);out.alpha_composite(c,(i*FW+(FW-c.width)//2,j*FH+FH-c.height))
    if name in PURP:   # el morado se confunde con el fondo magenta: devolver el tono violeta
        rgb=out.convert('RGB').convert('HSV');h,sa,v=[np.asarray(x).astype(np.int16) for x in rgb.split()]
        m=(h>=135)&(h<=192);h[m]=np.clip(h[m]+22,0,255);sa[m]=np.clip(sa[m]*1.25,0,255)
        hsv=Image.merge('HSV',[Image.fromarray(x.astype(np.uint8)) for x in (h,sa,v)]).convert('RGB');hsv.putalpha(out.split()[3]);out=hsv
    out.save(os.path.join(O,name+'.webp'),quality=86,method=6);print(name,os.path.getsize(os.path.join(O,name+'.webp'))//1024,'KB')
for n in (sys.argv[1:] or ['fx_crown','fx_shield','fx_armor']):sheet(n)
