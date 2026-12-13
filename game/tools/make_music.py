# Música propia (Lyria 3) -> dist/m_*.mp3 (bucles sin salto) y dist/j_*.mp3 (jingles)
# Uso: python3 game/tools/make_music.py      (originales en tools/art/music/)
import os,subprocess
import numpy as np
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'art','music');O=os.path.join(D,'..','dist');SR=44100
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(A,f),'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
def save(a,name,lufs):
    tmp=os.path.join(O,'_tmp.f32');a.astype(np.float32).tofile(tmp)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',tmp,'-af','loudnorm=I=%d:TP=-1.5:LRA=11'%lufs,'-ar',str(SR),'-c:a','libmp3lame','-b:a','112k',os.path.join(O,name)],check=True)
    os.remove(tmp);print(name,round(len(a)/SR,1),'s',os.path.getsize(os.path.join(O,name))//1024,'KB')
def loop(f,end,name,X=3.0):
    # el final se funde con el inicio: al repetir, la música sigue sin corte
    a=load(f)[:int(end*SR)];x=int(X*SR);t=np.linspace(0,np.pi/2,x)[:,None]
    head=a[:x]*np.sin(t)+a[-x:]*np.cos(t)
    save(np.concatenate([head,a[x:-x]]),name,-15)
def jingle(f,start,end,name,fin=.12):
    a=load(f)[int(start*SR):int(end*SR)];n=int(fin*SR);a[:n]*=np.linspace(0,1,n)[:,None];m=int(.4*SR);a[-m:]*=np.linspace(1,0,m)[:,None]
    save(a,name,-14)
loop('titulo_banner_of_the_high_keep.mp3',174,'m_titulo.mp3')
loop('marcha_banner_over_the_plains.mp3',154,'m_marcha.mp3')
loop('batalla_charge_of_the_iron_legion.mp3',163,'m_batalla.mp3')
loop('jefe_titans_heavy_tread.mp3',181,'m_jefe.mp3')
jingle('victoria_banner_of_gold.mp3',56.5,61.6,'j_victoria.mp3')
jingle('legend_the_gilded_relic.mp3',60.8,66.8,'j_legend.mp3')
