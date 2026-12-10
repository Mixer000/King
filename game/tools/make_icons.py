# Genera íconos provisorios de la app desde el sprite de Aria (arte propio del juego).
import os
from PIL import Image, ImageDraw
D=os.path.dirname(os.path.abspath(__file__));DIST=os.path.join(D,'..','dist')
s=Image.open(os.path.join(DIST,'h_aria.png')).convert('RGBA')
FW,FH=162,89
fr=s.crop((0,3*FH,FW,4*FH))            # fila 3 = mirando a la derecha, cuadro 0 (quieta)
bb=fr.getbbox();fr=fr.crop(bb)
def icon(size,maskable):
    im=Image.new('RGBA',(size,size));d=ImageDraw.Draw(im)
    for y in range(size):                # degradado vertical violeta→dorado
        t=y/size;c=(int(58+(200-58)*t*t),int(26+(120-26)*t*t),int(90-(90-40)*t),255);d.line([(0,y),(size,y)],fill=c)
    r=size*.36;cx=cy=size/2;d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=(255,210,74,60))
    area=size*(0.62 if maskable else 0.78);k=int(area/max(fr.size))
    sp=fr.resize((fr.width*k,fr.height*k),Image.NEAREST)
    im.alpha_composite(sp,(int(cx-sp.width/2),int(cy-sp.height/2+size*.02)))
    if not maskable:                     # bordes redondeados para el ícono normal
        m=Image.new('L',(size,size),0);ImageDraw.Draw(m).rounded_rectangle([0,0,size-1,size-1],radius=size//5,fill=255);im.putalpha(m)
    return im
for n,sz,mk in [('icon-192.png',192,False),('icon-512.png',512,False),('icon-maskable-512.png',512,True),('apple-touch-icon.png',180,True)]:
    icon(sz,mk).save(os.path.join(DIST,n),optimize=True)
print('iconos ok', fr.size)
