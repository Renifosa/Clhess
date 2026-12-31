# Set da torneo fotorealistico: modelli Staunton e legni di Poly Haven (CC0), resa Cycles.
# blender -b -P arte/torneo.py -- <cartella dei modelli e delle texture> pezzi|tavole
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
import numpy as np
from mathutils import Matrix
AR=sys.argv[sys.argv.index('--')+1:];A=AR[0]+'/'
def pbr(tex,scale,col=(1,1,1),val=1,sat=1,rough=1,bump=.05,coat=.3,off=(0,0,0),rot=(0,0,0)):
    m=M(tex);v=m.n('ShaderNodeMapping');v.inputs['Scale'].default_value=(1/scale,)*3;v.inputs['Location'].default_value=off;v.inputs['Rotation'].default_value=rot;m.l(m.co,v.inputs[0])
    def im(k,cs):
        i=m.n('ShaderNodeTexImage');i.image=bpy.data.images.load(f'{A}t/{tex}/{k}.jpg',check_existing=True);i.image.colorspace_settings.name=cs;i.projection='BOX';i.projection_blend=.2;m.l(v.outputs[0],i.inputs[0]);return i.outputs[0]
    h=m.n('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=sat;h.inputs['Value'].default_value=val;m.l(im('Diffuse','sRGB'),h.inputs['Color'])
    c=m.mix(1.,h.outputs[0],col,'MULTIPLY');(m.bump(im('Displacement','Non-Color'),.6,bump) if os.path.exists(f'{A}t/{tex}/Displacement.jpg') else 0);return m.set(Base_Color=c,Roughness=m.math('MULTIPLY',im('Rough','Non-Color'),rough),Coat_Weight=coat,Coat_Roughness=.16)
NOMI=dict(zip('prnbqk',('pawn','rook','knight','bishop','queen','king')))
def pezzo(k,c):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=A+'m/chess_set/chess_set.gltf');o=[x for x in bpy.data.objects if x not in b];col='white' if c=='w' else 'black'
    def trova(n):return sorted([x for x in o if x.type=='MESH' and f'piece_{n}_{col}' in x.name],key=lambda x:x.name)[0]
    bpy.context.view_layer.update()
    def misura(x):v=np.array([(x.matrix_world@q.co)[:] for q in x.data.vertices]);return v.min(0),v.max(0)
    lo,hi=misura(trova('king'));s=1.66/(hi[2]-lo[2]);x=trova(NOMI[k]);lo,hi=misura(x);v=np.array([(x.matrix_world@q.co)[:] for q in x.data.vertices]);p=v[v[:,2]<lo[2]+.004];q=(p.min(0)+p.max(0))/2
    me=x.data.copy();me.transform(x.matrix_world);me.transform(Matrix.Scale(s,4)@Matrix.Translation((-q[0],-q[1],-lo[2])))
    if k=='n':me.transform(Matrix.Rotation(math.radians(-68 if c=='w' else 112),4,'Z'))
    for y in o:bpy.data.objects.remove(y)
    n=bpy.data.objects.new(k,me);bpy.context.collection.objects.link(n)
    m=me.materials[0];t=m.node_tree;B=next(z for z in t.nodes if z.type=='BSDF_PRINCIPLED');i=B.inputs['Base Color']
    if i.links:
        src=i.links[0].from_socket;h=t.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=1.02 if c=='w' else 1.15;h.inputs['Value'].default_value=1.12 if c=='w' else 1.9;x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;x.inputs[7].default_value=(1.,.76,.44,1) if c=='w' else (1.,.55,.36,1)
        t.links.new(src,h.inputs['Color']);t.links.new(h.outputs[0],x.inputs[6]);t.links.new(x.outputs[2],i)
    B.inputs['Coat Weight'].default_value=.55;B.inputs['Coat Roughness'].default_value=.14
    return n
def scena(w=480,h=640,smp=160):
    s=reset(w,h,smp);el=math.radians(41);cam((0,-math.sin(el)*8,math.cos(el)*8),(el,0,0),1.62);s.camera.data.shift_y=.215
    area((-2.6,1.6,5.4),1.8,430,(1,.90,.76));area((3.4,-2.4,4.2),3.2,130,(.80,.88,1));area((.6,3.8,2.4),1.4,190,(1,.86,.68));area((-3.6,-1.2,1.6),1.2,40,(1,.93,.85))
    pl=prim('plane',None,True,size=6);pl.is_shadow_catcher=True;return s
def tavola(nome,chiaro,scuro,cornice,filo):
    s=reset(1440,1440,200,False);cam((0,0,20),(0,0,0),9.0);area((-6,8,9),4,1900,(1,.90,.74));area((7,-6,8),6,900,(.80,.88,1));area((0,0,14),10,700,(1,.95,.88));s.view_settings.exposure=.15;s.view_settings.look='AgX - High Contrast';chiaro,scuro,cornice,filo=chiaro(),scuro(),cornice(),filo()
    random.seed(7)
    for x in range(8):
        for y in range(8):
            m=(scuro if (x+y)%2==0 else chiaro)[random.randrange(4)];o=box((.997,.997,.2),(x-3.5,y-3.5,random.uniform(-.0015,.0015)),m,.004);q=Vector((random.uniform(-40,40),random.uniform(-40,40),random.uniform(-9,9)));o.data.transform(Matrix.Translation(q));o.location-=q
    box((8.9,8.9,.1),(0,0,-.12),filo,.01)
    W,b=4.5,4.06
    for k in range(4):o=poly([(-W,-W),(W,-W),(b,-b),(-b,-b)],.20,cornice,.035,(0,0,.0),(0,0,k*math.pi/2))
    render('board_'+nome)
if __name__=='__main__':
    os.makedirs(OUT+'/p',exist_ok=True)
    if 'pezzi' in AR:
        for c in 'wb':
            for k in (AR[2] if len(AR)>2 else 'pnbrqk'):scena();pezzo(k,c);render(f'p/torneo-{c}{k}')
    if 'tavole' in AR:
        serie=lambda t,sc,col,val,**o:lambda:[pbr(t,sc,col,val*(.90+.07*i),off=(i*.37,i*.19,0),**o) for i in range(4)]
        tavola('torneo',serie('fine_grained_wood',7,(2.9,2.45,1.75),2.7,rough=.8,bump=.012,coat=.35),serie('rosewood_veneer1',7,(1.,.66,.44),.46,sat=.9,rough=.8,bump=.012,coat=.35),lambda:pbr('rosewood_veneer1',9,(1.,.62,.42),.26,sat=.8,rough=.75,bump=.012,coat=.5),lambda:pbr('fine_grained_wood',4,(2.5,1.6,.8),1.5))
    if 'tavolo' in AR:
        s=reset(1080,2340,96,False);cam((0,0,20),(0,0,0),26);area((-8,12,10),6,2600,(1,.86,.66));area((8,-10,12),10,700,(.75,.84,1));s.view_settings.look='AgX - High Contrast';s.view_settings.exposure=-.9
        box((30,40,1),(0,0,-.5),pbr('dark_wood',11,(1,.86,.72),.55,sat=.9,rough=.9,bump=.03,coat=.2),.01);render('table_torneo')
