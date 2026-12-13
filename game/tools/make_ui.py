# Interfaz (arte propio, Nano Banana) -> dist/ui.webp (atlas de íconos), dist/ui_*.png (marcos y botones) y src/uiatlas.js
# Uso: python3 game/tools/make_ui.py      (originales en tools/art/ui/*.jpg, fondo magenta o verde plano)
import os,json
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'art','ui');O=os.path.join(D,'..','dist');S=os.path.join(D,'..','src')
CELL,PAD=96,4          # celda del atlas (96 px: nítido en pantallas x2 con íconos de hasta 48 px)

def key(path):
    c=np.asarray(Image.open(path).convert('RGB')).astype(np.float32)
    edge=np.concatenate([c[:6].reshape(-1,3),c[-6:].reshape(-1,3)]);bg=np.median(edge,0)
    d=np.sqrt(((c-bg)**2).sum(-1))
    a=np.clip((d-70)/80,0,1)                       # cerca del fondo = transparente; borde suave corto
    F=(c-(1-a[...,None])*bg)/np.maximum(a[...,None],1e-3)
    F=np.where(a[...,None]>0,np.clip(F,0,255),0)
    return np.dstack([F,a*255]).astype(np.uint8)

def bands(m,axis,gap):
    p=m.any(axis=axis);out=[];i=0;n=len(p)
    while i<n:
        if not p[i]:i+=1;continue
        j=i
        while j<n:
            if p[j]:j+=1;continue
            k=j
            while k<n and not p[k]:k+=1
            if k-j>=gap or k==n:break
            j=k
        out.append((i,j));i=j
    return out

def xycut(m,x0,y0,gap,depth=0):
    rows=bands(m,1,gap)
    if len(rows)>1:
        r=[]
        for a,b in rows:r+=xycut(m[a:b],x0,y0+a,gap,depth+1)
        return r
    cols=bands(m,0,gap)
    if len(cols)>1:
        r=[]
        for a,b in cols:r+=xycut(m[:,a:b],x0+a,y0,gap,depth+1)
        return r
    ys,xs=np.nonzero(m)
    return [(x0+xs.min(),y0+ys.min(),x0+xs.max()+1,y0+ys.max()+1)]

def pieces(name,gap=40,minarea=3000):
    I=key(os.path.join(A,name+'.jpg'));m=I[...,3]>128
    bx=[b for b in xycut(m,0,0,gap) if (b[2]-b[0])*(b[3]-b[1])>=minarea]
    bx.sort(key=lambda b:(round((b[1]+b[3])/2/150),b[0]))   # por filas, luego izquierda a derecha
    return [Image.fromarray(I[b[1]:b[3],b[0]:b[2]],'RGBA') for b in bx]

ICONS={  # hoja -> nombres en orden (filas de izquierda a derecha)
 '1_nav':['army','helm','portal','map','shop','menu','gear','offer','plus','bell'],
 '2_monedas':['coin','gem','ess','hfrag','mfrag','energy','ticket','medal'],
 '6_arbol':['a_filo','a_coraza','a_m_melee','a_m_ranged','a_m_fast','a_m_magic','a_m_tank','a_vet','a_jefes','a_botin','a_teso','a_recl','a_cofre','a_marcha','a_x3'],
 '7_torre':['t_escudo','t_solo','t_enjambre','t_sinheroe','t_gigantes','t_furia','t_regen','tower'],
 '8_cofres':['chest','chestopen','chestroyal','cal','pass','boss','trophy','crown'],
}
EXTRA={'a_instr':'a_m_melee','a_energ':'energy','a_mando':'crown','a_estandarte':'flagx'}
def fit(im,box):
    s=min(box/im.width,box/im.height);return im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)

def seamless(im,m=.14):
    # funde las orillas con la textura desplazada media vuelta: se repite sin línea visible
    a=np.asarray(im).astype(np.float32);h,w=a.shape[:2];r=np.roll(a,(h//2,w//2),(0,1))
    y=np.minimum(np.arange(h),h-1-np.arange(h))/(h*m);x=np.minimum(np.arange(w),w-1-np.arange(w))/(w*m)
    k=np.clip(np.minimum(y[:,None],x[None,:]),0,1)[...,None]
    return Image.fromarray((a*k+r*(1-k)).astype(np.uint8),im.mode)
def extras():
    tx=pieces('9_texturas',gap=25);assert len(tx)==6,len(tx)
    for n,p in zip(['piedra','cuero','cielo','terciopelo','madera','remolino'],tx):
        p=p.crop((8,8,p.width-8,p.height-8)).convert('RGB').resize((160,160),Image.LANCZOS)
        seamless(p).save(os.path.join(O,'tx_'+n+'.webp'),quality=88,method=6)
    cd=pieces('10_tarjetas',gap=25);assert len(cd)==6,len(cd)
    for n,p,w in zip(['lista','elegida','bloqueada','premio','oferta','cinta'],cd,[200,200,200,200,200,300]):
        p.resize((w,round(p.height*w/p.width)),Image.LANCZOS).save(os.path.join(O,'ui_c_'+n+'.png'),optimize=True)
    I=key(os.path.join(A,'11_barra.jpg'));a=I[...,3]>128;xs=np.nonzero(a[250])[0];x0,x1=xs.min(),xs.max()+1
    bar=I.copy();bar[43:387,1080:1500]=I[43:387,501:921]          # tapar el adorno central con un tramo igual de la barra
    k=1200/(x1-x0)
    Image.fromarray(bar[128:387,x0:x1],'RGBA').resize((1200,round(259*k)),Image.LANCZOS).save(os.path.join(O,'ui_nav2.png'),optimize=True)
    cr=Image.fromarray(I[40:200,1070:1510],'RGBA');cr.resize((round(cr.width*k),round(cr.height*k)),Image.LANCZOS).save(os.path.join(O,'ui_crest.png'),optimize=True)
    print('texturas, tarjetas y barra listas')

def main():
    icons={}
    for sh,names in ICONS.items():
        ps=pieces(sh)
        assert len(ps)==len(names),(sh,len(ps),len(names))
        for n,p in zip(names,ps):icons[n]=p
    names=list(icons);cols=8;rows=(len(names)+cols-1)//cols
    at=Image.new('RGBA',(cols*CELL,rows*CELL));pos={}
    for i,n in enumerate(names):
        c=fit(icons[n],CELL-2*PAD);x,y=(i%cols)*CELL,(i//cols)*CELL
        at.alpha_composite(c,(x+(CELL-c.width)//2,y+(CELL-c.height)//2));pos[n]=[x,y]
    at.save(os.path.join(O,'ui.webp'),quality=90,method=6)
    # marcos de rareza (5) -> ui_rar.webp, 5 celdas de 128
    I=key(os.path.join(A,'5_rareza.jpg'));k=I.shape[1]/2000;half=round(170*k)   # los 5 cuadrados miden igual: recorte fijo, el cuadro ocupa ~78%
    R=Image.new('RGBA',(5*128,128))
    for i,cx in enumerate([200,600,1000,1400,1797]):
        cx=round(cx*k);cy=round(200*k);c=Image.fromarray(I[max(0,cy-half):cy+half,cx-half:cx+half],'RGBA').resize((128,128),Image.LANCZOS)
        R.alpha_composite(c,(i*128,0))
    R.save(os.path.join(O,'ui_rar.webp'),quality=90,method=6)
    # botones (9-slice): oro, oro pulsado, verde, verde p., rojo, rojo p., gris, gris p., redondo, redondo p.
    bt=pieces('4_botones');assert len(bt)==10,len(bt)
    for n,p in zip(['gold','gold_p','green','green_p','red','red_p','gray','gray_p','round','round_p'],bt):
        fit(p,150).save(os.path.join(O,'ui_b_'+n+'.png'),optimize=True)
    # paneles: grande, pestaña activa, pestaña inactiva, tarjeta, barra superior, barra inferior
    pn=pieces('3_paneles',gap=25);assert len(pn)==6,len(pn)
    for n,p,w in zip(['panel','tab_on','tab_off','bar','card','nav'],pn,[400,200,200,600,180,600]):
        s=w/p.width;p.resize((w,max(1,round(p.height*s))),Image.LANCZOS).save(os.path.join(O,'ui_p_'+n+'.png'),optimize=True)
    js='/* generado por tools/make_ui.py */\nconst UIAT={w:%d,h:%d,c:%d,p:%s};\n'%(at.width,at.height,CELL,json.dumps(pos,separators=(',',':')))
    open(os.path.join(S,'uiatlas.js'),'w').write(js)
    print('ui.webp',at.size,os.path.getsize(os.path.join(O,'ui.webp'))//1024,'KB;',len(names),'íconos')
main()
extras()
