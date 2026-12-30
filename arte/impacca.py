from PIL import Image
import glob,os
for f in glob.glob('render/out/board_*.png'):Image.open(f).convert('RGB').save('scacchi/www/img/'+os.path.basename(f)[:-4]+'.webp',quality=84,method=6)
for f in glob.glob('render/out/table_*.png'):Image.open(f).convert('RGB').save('scacchi/www/img/'+os.path.basename(f)[:-4]+'.webp',quality=76,method=6)
a=[Image.open(f).convert('RGB').resize((400,400)) for f in sorted(glob.glob('render/out/board_*.png'))]+[Image.open(f).convert('RGB').resize((185,400)) for f in sorted(glob.glob('render/out/table_*.png'))]
o=Image.new('RGB',(sum(x.width for x in a),400));x=0
for q in a:o.paste(q,(x,0));x+=q.width
o.save('render/out/v2.png')
