from PIL import Image,ImageDraw
import numpy as np, math, random, os
from pathlib import Path
D=Path(__file__).resolve().parents[1]/'assets'; D.mkdir(parents=True,exist_ok=True)
W,H=960,540
Y,X=np.mgrid[0:H,0:W]; X=X/W; Y=Y/H
schemes={
'opening':((5,13,49),(39,81,240),(244,52,138),(255,210,75)),
'agenda':((17,11,45),(94,45,210),(255,83,153),(255,219,65)),
'context':((37,9,47),(179,30,116),(89,47,218),(255,218,87)),
'geo':((4,26,57),(0,106,210),(0,214,178),(255,216,62)),
'question':((8,13,46),(37,68,192),(137,46,213),(255,205,64)),
'ad':((50,8,66),(186,35,194),(255,75,124),(255,220,73)),
'final':((7,13,50),(41,86,236),(16,178,134),(255,215,70)),
}
for name,(base,c1,c2,c3) in schemes.items():
 rng=random.Random(741+len(name)); stars=[(rng.random(),rng.random(),rng.uniform(1,2.4),rng.random()*2*math.pi) for _ in range(75)]
 frames=[]; N=24
 for i in range(N):
  t=2*math.pi*i/N
  ar=np.zeros((H,W,3),float)+np.array(base)
  for cx,cy,sx,sy,c,k in [(.05+.055*math.sin(t),.28,.30,.55,c1,.57),(.95+.04*math.cos(t),.72,.28,.44,c2,.48),(.70,.0,.48,.20,c1,.22)]:
   g=np.exp(-(((X-cx)/sx)**2+((Y-cy)/sy)**2)*2)*k
   ar+=g[...,None]*np.array(c)
  # stage spotlight sweep at the far edges
  for x0,d,c in [(-.09,.34,c1),(1.08,-.32,c2)]:
   center=x0+d*Y+.025*math.sin(t+(0 if d>0 else 2)); width=.015+.085*Y
   beam=np.exp(-((X-center)/width)**2)*(.19*(1-Y)+.025)
   ar+=beam[...,None]*np.array(c)
  ar=np.clip(ar,0,255).astype('uint8'); im=Image.fromarray(ar,'RGB'); dr=ImageDraw.Draw(im)
  for x,y,r,ph in stars:
   # leave central content areas visually quiet
   if .22<x<.78 and .18<y<.83: continue
   a=.30+.30*(math.sin(t+ph)+1)/2; col=tuple(int(base[k]*(1-a)+c3[k]*a) for k in range(3)); yy=(y+.008*math.sin(t+ph))*H; xx=x*W
   dr.ellipse((xx-r,yy-r,xx+r,yy+r),fill=col)
  # fine LED floor bands
  for q in range(3):
   yy=H-7-q*10
   dr.line((0,yy,W,yy),fill=tuple(int(v*(.37-q*.07)) for v in c1),width=1)
  frames.append(im.quantize(colors=80,method=Image.Quantize.FASTOCTREE))
 frames[0].save(f'{D}/{name}.gif',save_all=True,append_images=frames[1:],duration=145,loop=0,disposal=1,optimize=True)
 print(name,os.path.getsize(f'{D}/{name}.gif'))
