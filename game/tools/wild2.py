import sys; sys.argv=['x']
exec(open('build/wild.py').read().split("slime=small(")[0])
from PIL import Image
def build(src,fs,walk,atk,lift=0,big=False):
    im=Image.open(M+src).convert('RGBA')
    cols=im.width//fs
    ys=[]
    for r in range(4):
        for c in range(cols):
            b=frm(im,c,r,fs).getbbox()
            if b: ys.append(b[3])
    bot=max(ys)
    if big:
        W=H=fs;place=lambda t:t
    else:
        W,H=FW,FH;dy=60-bot-lift
        def place(t):
            f=Image.new('RGBA',(W,H));ox=49+(64-fs)//2;f.alpha_composite(t,(ox,max(0,4+dy+(64-fs)))) ;return f
    rows=[[place(frm(im,c,r,fs)) for c in walk(r)] for r in range(4)]+[[place(frm(im,c,r,fs)) for c in atk(r)] for r in range(4)]
    rows.append(hurtrow(rows[2][0],W=W,H=H))
    sheet=Image.new('RGBA',(W*9,H*9))
    for i,row in enumerate(rows):
        for j,f in enumerate(row): sheet.alpha_composite(f,(j*W,i*H))
    return sheet,bot
cyc=lambda a:(lambda r:[a[i%len(a)] for i in range(9)])
for name,src,fs,w,a,lift,big in [
  ('ghost','ghost.png',64,[0,1,2,3],[3,4,5,4],10,False),
  ('eyeball','eyeball.png',64,[0,1],[1,2,2,0],12,False),
  ('snake','snake.png',64,[0,1,2,3],[4,5,6,5],0,False),
  ('bee','bee.png',32,[0,1,2],[3,4,5,4],12,False),
  ('bigworm','big_worm.png',64,[0,1,2,3],[3,4,5,4],0,False),
  ('flower','man_eater_flower.png',128,[0,1,2,3],[3,4,5,4],0,True),
  ('pumpking','pumpking.png',64,[0,1,2,3],[3,4,5,4],0,False)]:
    sh,bot=build(src,fs,cyc(w),lambda r,a=a:a,lift,big)
    sh.save(OUT+'w_'+name+'.png',optimize=True);print(name,bot,sh.size)
