import bpy,math,random,sys,os
from mathutils import Vector,noise
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
def reset(w,h,samples=96,transp=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences;p.compute_device_type='OPTIX';p.get_devices()
    for d in p.devices:d.use=d.type=='OPTIX'
    s.cycles.device='GPU';s.cycles.samples=samples;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE'
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=transp
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.42,.36,.30,1);W.node_tree.nodes['Background'].inputs[1].default_value=.35
    return s
def render(n):
    bpy.context.scene.render.filepath=os.path.join(OUT,n+'.png');bpy.ops.render.render(write_still=True);print('RENDER',n,flush=True)
def cam(loc,rot,scale=None,lens=None):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot
    if scale:c.type='ORTHO';c.ortho_scale=scale
    if lens:c.lens=lens
    bpy.context.scene.camera=o;return o
def area(loc,size,power,col,target=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=col;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
class M:
    """piccolo aiuto per i materiali a nodi"""
    def __init__(s,name):
        s.m=bpy.data.materials.new(name);s.m.use_nodes=True;s.t=s.m.node_tree;s.b=s.t.nodes['Principled BSDF'];s.co=s.n('ShaderNodeTexCoord').outputs['Object']
    def n(s,t,**k):
        x=s.t.nodes.new(t)
        for a,b in k.items():
            if a.startswith('i_'):x.inputs[a[2:].replace('_',' ')].default_value=b
            else:setattr(x,a,b)
        return x
    def l(s,a,b):s.t.links.new(a,b)
    def map(s,scale,rot=(0,0,0),src=None):
        x=s.n('ShaderNodeMapping');x.inputs['Scale'].default_value=scale;x.inputs['Rotation'].default_value=rot;s.l(src or s.co,x.inputs[0]);return x.outputs[0]
    def noise(s,scale,detail=6,rough=.6,dist=0,vec=None):
        x=s.n('ShaderNodeTexNoise');x.inputs['Scale'].default_value=scale;x.inputs['Detail'].default_value=detail;x.inputs['Roughness'].default_value=rough;x.inputs['Distortion'].default_value=dist;s.l(vec or s.co,x.inputs['Vector']);return x.outputs[0]
    def ramp(s,f,stops):
        x=s.n('ShaderNodeValToRGB');e=x.color_ramp.elements
        while len(e)<len(stops):e.new(.5)
        for q,(p,c) in zip(e,stops):q.position=p;q.color=(*c,1) if len(c)==3 else c
        s.l(f,x.inputs[0]);return x.outputs[0]
    def mix(s,f,a,b,mode='MIX'):
        x=s.n('ShaderNodeMix',data_type='RGBA',blend_type=mode)
        for i,v in ((0,f),(6,a),(7,b)):
            if hasattr(v,'links') or isinstance(v,bpy.types.NodeSocket):s.l(v,x.inputs[i])
            else:x.inputs[i].default_value=v if i==0 else (*v,1)
        return x.outputs[2]
    def math(s,op,a,b=0.):
        x=s.n('ShaderNodeMath',operation=op)
        for i,v in ((0,a),(1,b)):
            if isinstance(v,bpy.types.NodeSocket):s.l(v,x.inputs[i])
            else:x.inputs[i].default_value=v
        return x.outputs[0]
    def edge(s,r=.03):  # spigoli consumati
        bv=s.n('ShaderNodeBevel',samples=6);bv.inputs[0].default_value=r;g=s.n('ShaderNodeNewGeometry');d=s.n('ShaderNodeVectorMath',operation='DOT_PRODUCT');s.l(bv.outputs[0],d.inputs[0]);s.l(g.outputs['Normal'],d.inputs[1])
        return s.ramp(d.outputs['Value'],[(.80,(1,1,1)),(.985,(0,0,0))])
    def ao(s,dist=.25):
        x=s.n('ShaderNodeAmbientOcclusion',samples=8);x.inputs['Distance'].default_value=dist;return x.outputs['AO']
    def bump(s,h,strength=.3,dist=.02):
        x=s.n('ShaderNodeBump');x.inputs['Strength'].default_value=strength;x.inputs['Distance'].default_value=dist;s.l(h,x.inputs['Height'])
        p=s.b.inputs['Normal']
        if p.links:s.l(p.links[0].from_socket,x.inputs['Normal'])
        s.l(x.outputs[0],p)
    def set(s,**k):
        for a,v in k.items():
            i=s.b.inputs[a.replace('_',' ')]
            if isinstance(v,bpy.types.NodeSocket):s.l(v,i)
            else:i.default_value=v if not(isinstance(v,tuple) and len(v)==3 and i.type=='RGBA') else (*v,1)
        return s.m
def wood(name,dark,mid,light,grain=(1.2,14,14),rot=(0,0,0),rough=.42,coat=.25,wear=True):
    m=M(name);v=m.map(grain,rot);a=m.noise(1.6,9,.62,1.6,v);b=m.noise(9,5,.7,.4,m.map((grain[0]*2,grain[1]*4,grain[2]*4),rot))
    c=m.ramp(a,[(.28,dark),(.5,mid),(.72,light)]);c=m.mix(m.math('MULTIPLY',b,.55),c,dark,'MIX')
    ao=m.ao(.35);c=m.mix(m.ramp(ao,[(.25,(1,1,1)),(.85,(0,0,0))]),c,tuple(x*.18 for x in dark))
    if wear:c=m.mix(m.math('MULTIPLY',m.edge(.035),.6),c,tuple(min(1,x*1.8) for x in light))
    m.bump(a,.25,.02);m.bump(b,.18,.008)
    return m.set(Base_Color=c,Roughness=m.ramp(b,[(0,(rough*.7,)*3),(1,(min(1,rough*1.5),)*3)]),Coat_Weight=coat,Coat_Roughness=.25)
def metal(name,col,rough=.28,patina=(.05,.035,.02),bumpy=.12):
    m=M(name);a=m.noise(6,8,.65);b=m.noise(38,4,.6);ao=m.ao(.22)
    c=m.mix(m.ramp(ao,[(.35,(1,1,1)),(.9,(0,0,0))]),col,patina);c=m.mix(m.ramp(a,[(.5,(0,0,0)),(.75,(.55,.55,.55))]),c,tuple(x*.45 for x in col));c=m.mix(m.math('MULTIPLY',m.edge(.03),.7),c,tuple(min(1,x*1.35+.05) for x in col))
    m.bump(a,bumpy,.03);m.bump(b,bumpy*.6,.006)
    return m.set(Base_Color=c,Metallic=1.,Roughness=m.ramp(a,[(.3,(rough*.75,)*3),(.8,(rough*1.7,)*3)]))
def stone(name,a1,a2,vein,rough=.25,scale=1.6,sss=.0,coat=.3,sharp=.03):
    m=M(name);w=m.noise(scale,10,.62,1.8);v=m.math('ABSOLUTE',m.math('SUBTRACT',m.noise(scale*.8,8,.6,2.6),.5))
    c=m.mix(w,a1,a2);c=m.mix(m.ramp(v,[(0,(1,1,1)),(sharp,(0,0,0))]),c,vein);ao=m.ao(.25);c=m.mix(m.ramp(ao,[(.3,(1,1,1)),(.9,(0,0,0))]),c,tuple(x*.2 for x in a1))
    m.bump(m.noise(18,6,.7),.10,.01);m.set(Base_Color=c,Roughness=rough,Coat_Weight=coat,Coat_Roughness=.12)
    if sss:m.set(Subsurface_Weight=sss,Subsurface_Radius=(.09,.05,.03),Subsurface_Scale=.6)
    return m.m
def ivory(name,base=(.80,.66,.43),dirt=(.16,.075,.025),rough=.33):
    m=M(name);a=m.noise(2.2,8,.6,.8);g=m.noise(5,5,.6,.3,m.map((7,7,1)));ao=m.ao(.22)
    c=m.mix(m.ramp(a,[(.35,(0,0,0)),(.75,(1,1,1))]),base,tuple(x*.68 for x in base));c=m.mix(m.ramp(g,[(.55,(0,0,0)),(.70,(.35,.35,.35))]),c,dirt);c=m.mix(m.ramp(ao,[(.25,(.95,.95,.95)),(.82,(0,0,0))]),c,dirt);c=m.mix(m.math('MULTIPLY',m.edge(.03),.6),c,(.96,.88,.70))
    m.bump(a,.12,.02);m.bump(m.noise(30,5,.7),.10,.006)
    return m.set(Base_Color=c,Roughness=m.ramp(a,[(.2,(rough*.8,)*3),(.8,(rough*1.5,)*3)]),Subsurface_Weight=.25,Subsurface_Radius=(.10,.05,.02),Subsurface_Scale=.5,Coat_Weight=.2,Coat_Roughness=.2)
def add(me,name='o',mat=None,smooth=True,loc=(0,0,0)):
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);o.location=loc
    if mat:me.materials.append(mat)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def lathe(prof,mat=None,n=96,smooth_iter=3,loc=(0,0,0),name='lathe'):
    """profilo [(r,z)]; i punti con terzo valore 1 restano a spigolo"""
    P=[]
    for i,p in enumerate(prof):P.append(p)
    # suddivide e arrotonda
    def sub(P):
        Q=[P[0]]
        for i in range(len(P)-1):
            a,b=P[i],P[i+1];ha=len(a)>2;hb=len(b)>2
            if i>0 and not ha:Q.append((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25))
            elif i>0:Q.append(a)
            if i<len(P)-2 and not hb:Q.append((a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))
        Q.append(P[-1]);return Q
    for _ in range(smooth_iter):P=sub(P)
    V=[];F=[]
    for r,z,*_ in P:
        for k in range(n):t=2*math.pi*k/n;V.append((max(r,1e-4)*math.cos(t),max(r,1e-4)*math.sin(t),z))
    for i in range(len(P)-1):
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    F.append(tuple(range(n))[::-1]);F.append(tuple((len(P)-1)*n+k for k in range(n)))
    me=bpy.data.meshes.new(name);me.from_pydata(V,[],F);me.update();return add(me,name,mat,True,loc)
def mod(o,t,**k):
    x=o.modifiers.new(t,t)
    for a,b in k.items():setattr(x,a,b)
    return x
def prim(kind,mat=None,smooth=True,**k):
    getattr(bpy.ops.mesh,'primitive_'+kind+'_add')(**k);o=bpy.context.object
    if mat:o.data.materials.append(mat)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def box(size,loc,mat,bev=.03,rot=(0,0,0),seg=3):
    o=prim('cube',mat,True,size=1,location=loc,rotation=rot);o.scale=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    mod(o,'BEVEL',width=bev,segments=seg);mod(o,'WEIGHTED_NORMAL');return o
def poly(pts,depth,mat,bev=.03,loc=(0,0,0),rot=(0,0,0),holes=(),seg=3):
    """contorno 2D estruso con smusso"""
    c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=depth/2;c.bevel_depth=bev;c.bevel_resolution=seg
    for q in (pts,*holes):
        s=c.splines.new('POLY');s.points.add(len(q)-1);s.use_cyclic_u=True
        for i,(x,y) in enumerate(q):s.points[i].co=(x,y,0,1)
    o=bpy.data.objects.new('p',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(mat);return o
