import sys
from PIL import Image
S=sys.argv[1].split(',');im=Image.new('RGB',(6*200,2*266*len(S)),(120,96,70))
for j,s in enumerate(S):
  for y,c in enumerate('wb'):
    for x,k in enumerate('pnbrqk'):
        try:p=Image.open(f'render/out/p/{s}-{c}{k}.png').resize((200,266));im.paste(p,(x*200,(y+2*j)*266),p)
        except Exception as e:print(e)
im.save('render/out/sheet.png')
