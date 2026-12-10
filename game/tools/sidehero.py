# Convierte una hoja de perfil (fondo verde) en hoja de héroe del juego.
# uso: python3 sidehero.py imagen salida.png rows=idle,walk,atk,cast,hit labelx=330 [th=58]
import sys,numpy as np
from PIL import Image,ImageOps
src,out=sys.argv[1],sys.argv[2];opt=dict(a.split('=') for a in sys.argv[3:])
names=opt['rows'].split(',');LX=int(opt.get('labelx',0));TH=float(opt.get('th',58))
im=Image.open(src).convert('RGB');a=np.asarray(im).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
bd=np.concatenate([a[:8].reshape(-1,3),a[-8:].reshape(-1,3),a[:,:8].reshape(-1,3),a[:,-8:].reshape(-1,3)]);bg=np.median(bd,0)
dist=np.sqrt(((a-bg)**2).sum(-1));T0,T1=float(opt.get('t0',45)),float(opt.get('t1',95))
al=np.clip((dist-T0)/(T1-T0),0,1)
# quitar el reflejo verde solo en los bordes semitransparentes
edge=al<1;SP=int(opt.get('spill',2));g2=np.where(edge,np.minimum(g,np.maximum(r,b)+SP),g)
if opt.get('nogreen'):g2=np.minimum(g,np.maximum(r,b)+SP)
r2,b2=r,b
if bg[1]<min(bg[0],bg[2]):
    ex=np.maximum(0,np.minimum(r,b)-g-SP);ex=np.where(edge|bool(opt.get('nomag')),ex,0);r2=r-ex;b2=b-ex;g2=g
K=Image.fromarray(np.dstack([r2,g2,b2,al*255]).astype(np.uint8),'RGBA');M=dist>T1;M[:,:LX]=False
if opt.get('key')=='warm':
    gx=g-np.maximum(r,b);al2=np.clip(255-(gx-20)*255/50,0,255);g3=np.where(gx>-10,np.minimum(g,np.maximum(r,b)),g)
    K=Image.fromarray(np.dstack([r,g3,b,al2]).astype(np.uint8),'RGBA');M=gx<40;M[:,:LX]=False
def runs(v,minlen,gap):
    R=[];c=None;last=None
    for i,x in enumerate(v):
        if x:
            if c is None:c=i
            last=i
        elif c is not None and i-last>gap:
            if last-c>=minlen:R.append((c,last+1))
            c=None
    if c is not None and last-c>=minlen:R.append((c,last+1))
    return R
bands=runs(M.sum(1)>2,40,10)
assert len(bands)==len(names),(bands,names)
FW,FH,AX,AY=162,89,81,64
H={n:bd for n,bd in zip(names,bands)}
hwalk=H['walk'][1]-H['walk'][0];sc=TH/hwalk
GRID=None
def frames(name):
    global GRID
    y0,y1=H[name];segs=runs(M[y0:y1].sum(0)>0,25,6)
    if len(segs)==6 and GRID is None:
        cen=[(p+q)/2 for p,q in segs];GRID=np.polyfit(np.arange(6),cen,1)
    if len(segs)<6 and GRID is not None:
        bb_,aa_=GRID;segs=[]
        for k in range(6):
            c=aa_+bb_*k;lo=int(c-bb_/2);hi=int(c+bb_/2);col=M[y0:y1,max(0,lo):hi].any(0);xs=np.where(col)[0]
            segs.append((max(0,lo)+xs.min(),max(0,lo)+xs.max()+1) if len(xs) else (lo,hi))
    while len(segs)>6:
        i=min(range(len(segs)-1),key=lambda k:segs[k+1][0]-segs[k][1]);segs[i:i+2]=[(segs[i][0],segs[i+1][1])]
    cen=np.array([(s+e)/2 for s,e in segs]);idx=np.arange(len(segs));bb,aa=np.polyfit(idx,cen,1)
    feet=[]
    for k,(s,e) in enumerate(segs):
        m=M[y0:y1,s:e];hh=m.shape[0];xs=np.where(m[int(hh*.85):].any(0))[0];feet.append((xs.mean()+s if len(xs) else (s+e)/2)-(aa+bb*k))
    off=float(np.median(feet));res=[]
    for k,(s,e) in enumerate(segs):
        c=K.crop((s-2,y0-2,e+2,y1+2));w,h=c.size;z=c.resize((max(1,round(w*sc)),max(1,round(h*sc))),Image.LANCZOS)
        A=np.asarray(z).copy();A[...,3]=np.where(A[...,3]>100,255,0);z=Image.fromarray(A,'RGBA')
        anchor=aa+bb*k+off;f=Image.new('RGBA',(FW,FH));f.alpha_composite(z,(round(AX-(anchor-(s-2))*sc),round(AY-(y1+2-y0)*sc)));res.append(f)
    return res
F={n:frames(n) for n in names}
walk=F['walk'];idle=F.get('idle',walk);atk=F['atk'];hit=F.get('hit',[walk[0]]*6)
fl=lambda L:[ImageOps.mirror(x) for x in L]
W8=[0,1,2,2,3,4,5,5];A8=[int(x) for x in opt['amap'].split(',')] if 'amap' in opt else list(range(6))
rowW=[idle[0]]+[walk[i] for i in W8];rowA=[atk[i] for i in A8]
rows=[rowW,[fl([x])[0] for x in rowW],rowW,rowW,rowA,fl(rowA),rowA,rowA,hit]
S=Image.new('RGBA',(FW*13,FH*9))
for i,L in enumerate(rows):
    for j,f in enumerate(L):S.alpha_composite(f,(j*FW,i*FH))
S.save(out,optimize=True)
if 'cast' in F:
    CM=[int(x) for x in opt['cmap'].split(',')] if 'cmap' in opt else list(range(6));C=Image.new('RGBA',(FW*6,FH));[C.alpha_composite(F['cast'][j],(i*FW,0)) for i,j in enumerate(CM)];C.save(out.replace('.png','_cast.png'),optimize=True)
print('ok',out,{n:len(F[n]) for n in names},'scale',round(sc,3))
