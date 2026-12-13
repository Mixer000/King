# Tira de efecto horizontal (N cuadros en una fila, fondo verde o magenta) -> dist/<salida>.png con cuadros alineados
# Uso: python3 game/tools/make_strip.py fx_tinta2 8 fx_tinta 300
import os,sys
import numpy as np
from PIL import Image
__file__=os.path.abspath(__file__);exec(open(os.path.join(os.path.dirname(__file__),'make_ui.py')).read().split('\ndef bands')[0])
name,n,out,fw=sys.argv[1],int(sys.argv[2]),sys.argv[3],int(sys.argv[4])
def key2(path):   # verde/magenta: transparencia según cuánto domina el color de fondo + quitar el tinte en los bordes
    c=np.asarray(Image.open(path).convert('RGB')).astype(np.float32);r,g,b=c[...,0],c[...,1],c[...,2]
    green=np.median(g[:6])>200 and np.median(r[:6])<90;M=np.array([0,255,0] if green else [255,0,255],np.float32)
    k=(g-np.maximum(r,b)) if green else (np.minimum(r,b)-g);a=np.clip(1-np.clip(k,0,None)/200,0,1);a[a<.08]=0
    F=np.clip((c-(1-a[...,None])*M)/np.maximum(a[...,None],1e-3),0,255)
    if green:F[...,1]=np.minimum(F[...,1],np.maximum(F[...,0],F[...,2])*1.05)
    else:F[...,0]=np.minimum(F[...,0],F[...,1]*1.6+40);F[...,2]=np.minimum(F[...,2],F[...,1]*1.6+40)
    return np.dstack([F,a*255]).astype(np.uint8)
I=key2(os.path.join(A,'..',name+'.jpg'));H,W=I.shape[:2];cw=W/n;al=I[...,3]>40
x0=y0=10**9;x1=y1=0
for i in range(n):            # caja común a todos los cuadros (relativa a cada celda) para que no salten
    c=al[:,round(i*cw):round((i+1)*cw)];ys,xs=np.nonzero(c)
    if len(xs):x0=min(x0,xs.min());x1=max(x1,xs.max()+1);y0=min(y0,ys.min());y1=max(y1,ys.max()+1)
x0=max(0,x0-2);y0=max(0,y0-2);x1+=2;y1+=2;s=fw/(x1-x0);fh=round((y1-y0)*s)
out_im=Image.new('RGBA',(fw*n,fh))
for i in range(n):
    c=Image.fromarray(I[y0:y1,round(i*cw)+x0:round(i*cw)+x1],'RGBA').resize((fw,fh),Image.LANCZOS);out_im.alpha_composite(c,(i*fw,0))
out_im.save(os.path.join(D,'..','dist',out+'.png'),optimize=True);print(out,'cuadro',fw,'x',fh,'·',n,'cuadros',os.path.getsize(os.path.join(D,'..','dist',out+'.png'))//1024,'KB')
