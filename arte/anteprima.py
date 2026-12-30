import sys,glob
from PIL import Image
f=sorted(sum([glob.glob('render/out/'+a) for a in sys.argv[2:]],[]));n=int(sys.argv[1]);k=200
im=Image.new('RGB',(n*k,-(-len(f)//n)*k),(96,84,72))
for i,p in enumerate(f):
    q=Image.open(p).convert('RGBA');q.thumbnail((k,k));im.paste(q,(i%n*k+(k-q.width)//2,i//n*k+(k-q.height)//2),q)
im.save('render/out/sheet2.png');print([p.split('\\')[-1] for p in f])
