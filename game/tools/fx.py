from PIL import Image
import numpy as np, json, glob
F='oga/fxdl/'; MP=F+'extended-lpc-magic-pack/magic_pack_x/magic_pack/sheets/'
effects={}
def grid(path,fs,n=None,cols=None):
    im=Image.open(path).convert('RGBA');cols=cols or im.width//fs;rows=im.height//fs
    fr=[im.crop(((k%cols)*fs,(k//cols)*fs,(k%cols)*fs+fs,(k//cols)*fs+fs)) for k in range(cols*rows)]
    fr=[f for f in fr if f.getbbox()]
    return fr[:n] if n else fr
for name,src in [('lightning','lightningclaw'),('snakebite','snakebite_down'),('tornado','tornado'),('iceshield','iceshield'),('icetacle','icetacle'),('turtle','turtleshell_front'),('firel','firelion_left'),('firer','firelion_right'),('torrent','torrentacle')]:
    effects[name]=grid(MP+src+'.png',128)
effects['spikes']=grid(MP+'spikes.png',128)
for name,i in [('spark',4),('burst',6),('firering',7),('healring',8),('shock',10),('impact',1)]:
    im=Image.open(F+'pixel-fx-pack/pixel_effects_x/%d.png'%i);g=im.width//100
    fr=grid(F+'pixel-fx-pack/pixel_effects_x/%d.png'%i,100)
    step=max(1,len(fr)//16);effects[name]=fr[::step][:16]
# Jetrel explosion: key out background
im=np.array(Image.open(F+'explosion-animations/explosion3.png').convert('RGBA'))
bg=(im[...,0]==111)&(im[...,1]==109)&(im[...,2]==81);im[bg,3]=0
im=Image.fromarray(im)
effects['boom']=[im.crop((1+92*k,1+92*r,90+92*k,90+92*r)) for r in range(2) for k in range(5)]
# slash classic variant 1
effects['slash']=[Image.open(f).convert('RGBA') for f in sorted(glob.glob(F+'weapon-slash-effect/Classic_x/Classic/1/*.png'))]
# pack atlas: each effect in a row; frames cropped to union bbox (keep center offset)
meta={};rows=[]
for name,fr in effects.items():
    W,H=fr[0].size
    bb=[f.getbbox() for f in fr if f.getbbox()]
    x0=min(b[0] for b in bb);y0=min(b[1] for b in bb);x1=max(b[2] for b in bb);y1=max(b[3] for b in bb)
    cf=[f.crop((x0,y0,x1,y1)) for f in fr]
    meta[name]={'fw':x1-x0,'fh':y1-y0,'n':len(cf),'cx':W/2-x0,'cy':H/2-y0,'by':(H*0.85)-y0}
    rows.append((name,cf))
AW=2048;y=0;x=0;rowh=0;place=[]
for name,cf in rows:
    fw,fh=cf[0].size
    per=max(1,AW//fw)
    meta[name].update({'x':0,'y':y,'per':per})
    for k,f in enumerate(cf):place.append((f,(k%per)*fw,y+(k//per)*fh))
    y+=fh*((len(cf)+per-1)//per)
atlas=Image.new('RGBA',(AW,y))
for f,px,py in place: atlas.alpha_composite(f,(px,py))
atlas.save('army3/fx.png',optimize=True)
json.dump(meta,open('army3/fxmeta.json','w'))
import os;print(atlas.size,os.path.getsize('army3/fx.png')//1024,'KB');print({k:(v['fw'],v['fh'],v['n']) for k,v in meta.items()})
