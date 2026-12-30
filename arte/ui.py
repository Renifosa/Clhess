import sys,os,re,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
from pezzi import knight
import addon_utils
ORO=lambda:metal('oro',(.90,.60,.19),.24,(.09,.04,.01));BR=lambda:metal('br',(.60,.33,.14),.32,(.05,.025,.012));AG=lambda:metal('ag',(.74,.75,.78),.24,(.06,.06,.07));FE=lambda:metal('fe',(.17,.175,.18),.42,(.03,.014,.008));VERDE=lambda:metal('ve',(.18,.34,.28),.5,(.03,.05,.04))
def enamel(c):
    m=M('sm');a=m.noise(3,4,.5);m.bump(a,.12,.02);return m.set(Base_Color=m.mix(a,c,tuple(x*.5 for x in c)),Roughness=.22,Coat_Weight=1.,Coat_Roughness=.05)
def flat(col):m=M('f');return m.set(Base_Color=col,Roughness=.5)
def top(w,h,scale,smp=64,k=.42):
    s=reset(w,h,smp);s.view_settings.look='AgX - High Contrast';cam((0,0,20),(0,0,0),scale);area((-5,6,8),3,1100*k,(1,.86,.66));area((6,-5,7),5,330*k,(.66,.78,1));area((0,0,12),8,220*k,(1,.94,.86));return s
def icon(n,mat,size,z,depth=.09,bev=.022):
    J=json.load(open(os.path.join(os.path.dirname(OUT),'icone.json')));p=os.path.join(OUT,'_i.svg');open(p,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{J[n].replace("currentColor","#000")}</svg>')
    addon_utils.enable('io_curve_svg');b=set(bpy.data.objects);bpy.ops.import_curve.svg(filepath=p);N=[o for o in bpy.data.objects if o not in b]
    f=512/90*.0254;k=size/f
    for o in N:
        c=o.data;c.dimensions='2D';c.fill_mode='BOTH';c.extrude=depth/2/k;c.bevel_depth=bev/k;c.bevel_resolution=2;c.offset=-bev*.6/k;c.materials.clear();c.materials.append(mat);o.scale=(k,k,k);o.location=(-size/2,-size/2,z)
def disc(rim,face,r=1.):
    lathe([(0,0),(r,0,1),(r,.10),(r*.985,.17,1),(r*.93,.20),(r*.875,.17,1),(r*.855,.10,1),(0,.10)],rim,128,2);prim('cylinder',face,False,vertices=128,radius=r*.86,depth=.02,location=(0,0,.112))
    for i in range(48):t=i*math.pi/24;prim('uv_sphere',rim,location=(math.cos(t)*r*.82,math.sin(t)*r*.82,.125),radius=.024*r,segments=12,ring_count=6)
def medal(n,ic,rim,face,ink,r=1.):
    top(288,288,2.12);disc(rim(),face(),r)
    if ic:icon(ic,ink(),1.22,.17)
    render('ui/'+n)
def ring(prof,mat,R):  # anello: profilo spostato di R
    P=[(R+a,b,*c) for a,b,*c in prof];return lathe(P,mat,160,2)
def torus(R,r,mat,z=.1,flat_=1.):
    o=prim('torus',mat,major_radius=R,minor_radius=r,major_segments=160,minor_segments=24,location=(0,0,z));o.scale=(1,1,flat_);return o
def frame(n):
    top(400,400,2.5)
    def base(m,w=.16):
        for a,b in((1.0,.035),(1.0+w,.045)):torus(a,b,m,.12)
        o=prim('torus',m,major_radius=1+w/2,minor_radius=w/2,major_segments=160,minor_segments=20,location=(0,0,.06));o.scale=(1,1,.5)
    if n=='legno':
        w=wood('w',(.05,.02,.01),(.17,.075,.03),(.30,.15,.065),(5,5,5));o=prim('torus',w,major_radius=1.08,minor_radius=.10,major_segments=160,minor_segments=24);o.scale=(1,1,.7)
        g=FE()
        for i in range(4):t=i*math.pi/2+math.pi/4;box((.30,.12,.10),(math.cos(t)*1.08,math.sin(t)*1.08,.06),g,.02,(0,0,t))
    if n=='ferro':
        g=FE();base(g,.18)
        for i in range(12):t=i*math.pi/6;prim('uv_sphere',BR() if i==0 else bpy.data.materials['br'],location=(math.cos(t)*1.09,math.sin(t)*1.09,.14),radius=.05)
    if n=='bronzo':
        g=BR();base(g)
        for i in range(36):t=i*math.pi/18;prim('uv_sphere',g,location=(math.cos(t)*1.08,math.sin(t)*1.08,.13),radius=.042)
    if n=='argento':
        g=AG();base(g)
        for i in range(24):t=i*math.pi/12;o=poly([(-.05,-.07),(.05,-.07),(0,.09)],.03,g,.012,(math.cos(t)*1.08,math.sin(t)*1.08,.14),(0,0,t-math.pi/2))
    if n=='alloro':
        g=metal('foglia',(.62,.55,.18),.35,(.05,.06,.01));torus(1.06,.035,g,.08)
        for s in(1,-1):
            for i in range(13):
                t=-math.pi/2+s*(.18+i*.215)
                for q in(-1,1):
                    a=t+s*math.pi/2+q*s*.55;L=.24
                    o=poly([(0,0),(L*.35,.055),(L*.7,.045),(L,0),(L*.7,-.045),(L*.35,-.055)],.012,g,.012,(math.cos(t)*(1.06+q*.02),math.sin(t)*(1.06+q*.02),.12+.02*q),(0,0,a))
        prim('uv_sphere',g,location=(0,-1.06,.14),radius=.09)
    if n=='oro':
        g=ORO();base(g,.17);r=enamel((.45,.02,.02))
        for i in range(8):
            t=i*math.pi/4;o=prim('uv_sphere',r,location=(math.cos(t)*1.085,math.sin(t)*1.085,.13),radius=.075);torus(.085,.02,g,.13).location=(math.cos(t)*1.085,math.sin(t)*1.085,.13)
            for d in(-.18,0.18):prim('uv_sphere',g,location=(math.cos(t+d)*1.085,math.sin(t+d)*1.085,.13),radius=.035)
    if n=='torre':
        g=stone('p',(.20,.19,.18),(.34,.33,.31),(.1,.1,.1),.8,1.2,coat=0)
        for i in range(16):
            t=(i+.5)*math.pi/8;box((.20,.385,.16),(math.cos(t)*1.05,math.sin(t)*1.05,.06),g,.025,(0,0,t))
            if i%2==0:box((.14,.25,.18),(math.cos(t)*1.17,math.sin(t)*1.17,.07),g,.025,(0,0,t))
    if n=='drago':
        g=metal('dr',(.10,.36,.27),.3,(.01,.04,.03));o=ORO()
        base(g,.10)
        for i in range(44):
            t=i*2*math.pi/44;poly([(-.085,-.05),(.085,-.05),(.05,.07),(0,.12),(-.05,.07)],.025,g if i%11 else o,.015,(math.cos(t)*1.05,math.sin(t)*1.05,.12+.02*(i%2)),(0,.0,t-math.pi/2+.35))
        for i in range(4):t=i*math.pi/2+math.pi/4;poly([(-.09,0),(.09,0),(.03,.22),(-.03,.12)],.05,o,.02,(math.cos(t)*1.08,math.sin(t)*1.08,.16),(0,0,t-math.pi/2))
    if n=='orbite': # zibaldone
        g=ORO()
        for a,b in((1.02,.03),(1.14,.018)):torus(a,b,g,.1)
        for t,r,c in((.7,.10,(.75,.18,.05)),(2.4,.07,(.05,.25,.6)),(3.9,.085,(.6,.4,.1)),(5.3,.05,(.3,.5,.3))):prim('uv_sphere',enamel(c),location=(math.cos(t)*1.12,math.sin(t)*1.12,.14),radius=r)
    if n=='mosaico':
        cs=[enamel(c) for c in((.60,.05,.03),(.80,.42,.04),(.03,.20,.42),(.05,.32,.22),(.80,.70,.52))]
        for j,R in enumerate((1.02,1.115,1.21)):
            N=54+j*6
            for i in range(N):t=(i+.5*(j%2))*2*math.pi/N;o=box((.082,.10,.06),(math.cos(t)*R,math.sin(t)*R,.05),cs[(i//3+j*2)%5 if j!=1 else 4],.012,(0,0,t),1)
    render('ui/frame_'+n)
def persp(w,h,scale,el=68,smp=80,z=.5):
    s=reset(w,h,smp);e=math.radians(el);cam((0,-math.sin(e)*12,z+math.cos(e)*12),(e,0,0),scale);area((-4,-4,6),2.4,620,(1,.86,.66));area((5,-3,3),3,200,(.66,.78,1));area((0,5,4),2.5,320,(1,.72,.42));return s
def chest(op):
    persp(480,480,2.75 if not op else 3.1,62,96,.70 if not op else 1.05);w=wood('w',(.045,.016,.007),(.15,.06,.022),(.27,.125,.05),(1.1,9,9),coat=.3);g=BR();o=ORO()
    for i in range(4):box((2.1,1.25,.24),(0,0,.14+i*.25),w,.03)
    for x in(-.85,.85):box((.16,1.31,1.04),(x,0,.52),g,.03)
    def lid():
        L=[]
        n=7
        for i in range(n):
            t=math.pi*(i+.5)/n;q=box((2.1,.30,.10),(0,math.cos(t)*.60,1.03+math.sin(t)*.42),w,.025,(t-math.pi/2,0,0));L.append(q)
        for x in(-.85,.85):
            for i in range(n):
                t=math.pi*(i+.5)/n;L.append(box((.17,.30,.12),(x,math.cos(t)*.625,1.04+math.sin(t)*.44),g,.02,(t-math.pi/2,0,0)))
        for x in(-1.0,1.0):L.append(prim('cylinder',w,vertices=64,radius=.52,depth=.06,location=(x,0,1.0),rotation=(0,math.pi/2,0)))
        return L
    L=lid();k=[box((.36,.08,.42),(0,-.66,.98),o,.03),prim('cylinder',flat((.01,.01,.01)),radius=.05,depth=.1,location=(0,-.70,.96),rotation=(math.pi/2,0,0))]
    if op:
        e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,.62,1.02);bpy.context.view_layer.update()
        for q in L+k:q.parent=e;q.matrix_parent_inverse=e.matrix_world.inverted()
        e.rotation_euler=(-1.75,0,0)
        random.seed(2)
        for i in range(120):
            a,b=random.uniform(-.88,.88),random.uniform(-.48,.48);c=prim('cylinder',o,vertices=32,radius=.14,depth=.035,location=(a,b,.95+.26*(1-(a/.95)**2)*(1-(b/.6)**2)+random.uniform(-.04,.04)),rotation=(random.uniform(-.6,.6),random.uniform(-.6,.6),0));mod(c,'BEVEL',width=.01)
        for i,c in enumerate(((.5,.01,.02),(.01,.12,.45),(.01,.32,.14))):prim('ico_sphere',enamel(c),False,subdivisions=1,radius=.13,location=(-.45+i*.42,-.18,1.24))
        l=bpy.data.lights.new('g','POINT');l.energy=60;l.color=(1,.7,.25);l.shadow_soft_size=.4;q=bpy.data.objects.new('g',l);bpy.context.collection.objects.link(q);q.location=(0,-.1,1.8)
    render('ui/chest_'+('open' if op else 'closed'))
def rocco(mood):
    persp(400,480,2.05,80,96,.92);m=wood('r',(.10,.008,.006),(.32,.024,.014),(.50,.055,.03),(3,3,1.2),rough=.3,coat=.6)
    o=lathe([(0,0),(.56,0,1),(.60,.05),(.60,.16),(.54,.21),(.48,.23,1),(.50,.28),(.46,.36),(.42,.60),(.41,1.0),(.44,1.20),(.55,1.26,1),(.58,1.30),(.58,1.62,1),(.44,1.62,1),(.42,1.42,1),(0,1.42)],m)
    for i in range(6):
        t=(i+.5)*math.pi/3;c=prim('cube',None,False,size=1,location=(math.cos(t)*.51,math.sin(t)*.51,1.60),rotation=(0,0,t));c.scale=(.4,.17,.27);c.hide_render=True;mod(o,'BOOLEAN',operation='DIFFERENCE',object=c)
    mod(o,'BEVEL',width=.012,segments=2,limit_method='ANGLE');g=ORO();torus(.50,.03,g,.255);torus(.56,.028,g,1.29)
    w=M('e');w.set(Base_Color=(.93,.88,.76),Roughness=.12,Coat_Weight=1.);k=flat((.008,.006,.005));k.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.08
    for s in(-1,1):
        e=prim('uv_sphere',w.m,location=(s*.155,-.40,.93),radius=.125,segments=48,ring_count=24);e.scale=(1,.55,1.12 if mood!='good' else 1.05)
        q=prim('uv_sphere',k,location=(s*.145,-.468,.925+(-.02 if mood=='bad' else 0)),radius=.058,segments=32,ring_count=16);q.scale=(1,.4,1)
        prim('uv_sphere',w.m,location=(s*.145+.022,-.492,.95),radius=.014)
        a={'good':.18,'bad':-.42,'':.02}[mood]*-s*-1
        box((.24,.09,.055),(s*.16,-.455,1.115+(.03 if mood=='good' else 0)),m,.022,(0,a if True else 0,0))
    c=bpy.data.curves.new('b','CURVE');c.dimensions='3D';c.bevel_depth=.02 if mood!='good' else .024;c.bevel_resolution=4;sp=c.splines.new('NURBS');Y={'good':(.70,.60,.60,.70),'bad':(.60,.665,.665,.60),'':(.645,.63,.63,.645)}[mood];sp.points.add(3);sp.use_endpoint_u=True
    for p,(x,z) in zip(sp.points,zip((-.15,-.06,.06,.15),Y)):p.co=(x,-.445+.06*abs(x),z,1)
    b=bpy.data.objects.new('b',c);bpy.context.collection.objects.link(b);c.materials.append(k)
    render('ui/rocco'+('_'+mood if mood else ''))
def hat(n):
    # inquadratura comune: il viso e' un cerchio di raggio 1 centrato in (0,0); si guarda di fronte
    s=reset(480,480,90);cam((0,-14,.55),(math.pi/2,0,0),3.6);area((-4,-6,5),2.4,900,(1,.88,.72));area((5,-5,2),3,300,(.68,.8,1));area((0,5,5),3,380,(1,.75,.48))
    if n in('basco','tocco','giullare','mago','esploratore'):s.view_settings.look='AgX - High Contrast';s.view_settings.exposure=-1.15
    def tilt(o,a):o.rotation_euler=(a,0,0)
    if n in('corona','corona_ferro'):
        g=ORO() if n=='corona' else FE();N=8;H=.62;V=[];F=[];S=160;hh=lambda t:.30+(H-.30)*abs(math.cos(t*N/2))**2.2
        for ro in(1.0,.94):
            for i in range(S):t=2*math.pi*i/S;q=hh(t);V+= [(math.cos(t)*ro*.86,math.sin(t)*ro*.86,0),(math.cos(t)*ro*(.86+.12*q),math.sin(t)*ro*(.86+.12*q),q)]
        o_=S*2
        for i in range(S):
            j=(i+1)%S;a,b,c,d=2*i,2*j,2*j+1,2*i+1;F+=[(a,b,c,d),(o_+b,o_+a,o_+d,o_+c),(d,c,o_+c,o_+d),(b,a,o_+a,o_+b)]
        me=bpy.data.meshes.new('c');me.from_pydata(V,[],F);o=add(me,'c',g);o.location=(0,0,.62);o.rotation_euler=(.20,0,0);mod(o,'BEVEL',width=.012,segments=2,limit_method='ANGLE')
        e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,0,.62);e.rotation_euler=(.20,0,0);bpy.context.view_layer.update()
        L=[torus(.87,.045,g,.03),torus(.885,.04,g,.26)]
        cs=[enamel(c) for c in((.5,.01,.02),(.01,.10,.45),(.01,.30,.14))] if n=='corona' else [BR()]*3
        for i in range(N):
            t=2*math.pi*i/N;L.append(prim('uv_sphere',g,location=(math.cos(t)*.95,math.sin(t)*.95,H+.04),radius=.062));t2=t
            L.append(prim('uv_sphere',cs[i%3],location=(math.cos(t2)*.885,math.sin(t2)*.885,.145),radius=.075))
        for q in L:q.parent=e
    if n=='elmo':
        g=AG();o=ORO();V=[];F=[];S=72;T=30
        for j in range(T+1):
            v=-.62+j/T*(math.pi/2+.62)
            for i in range(S):
                t=2*math.pi*i/S;r=1.10*math.cos(max(v,-.35))*(1 if v>-.35 else 1-.05*(v+.35)*-1);V.append((r*math.cos(t),r*.98*math.sin(t),.10+1.12*math.sin(v)+.12*math.cos(t*1)**0*(max(0,v)**3)*.25))
        for j in range(T):
            for i in range(S):
                k=(i+1)%S;c=[j*S+i,j*S+k,(j+1)*S+k,(j+1)*S+i];x=sum(V[q][0] for q in c)/4;y=sum(V[q][1] for q in c)/4;z=sum(V[q][2] for q in c)/4
                if y<-.05 and abs(x)<.80 and z<.52:continue
                F.append(c)
        me=bpy.data.meshes.new('e');me.from_pydata(V,[],F);q=add(me,'e',g);mod(q,'SOLIDIFY',thickness=.06,offset=1);mod(q,'BEVEL',width=.015,segments=2,limit_method='ANGLE')
        box((.17,.12,.95),(0,-1.08,.42),o,.04);box((1.75,.10,.13),(0,-.93,.60),o,.035)
        for x in(-.7,-.35,.35,.7):prim('uv_sphere',o,location=(x,-1.0,.60),radius=.05)
        r=enamel((.42,.02,.02))
        for i in range(26):
            t=-.30+i*.085;z=prim('uv_sphere',r,location=(0,-math.cos(t+.35)*1.05*.9+.0,.20+1.25*math.sin(min(1.9,t+1.0))),radius=.15);z.scale=(.55,1,1.5)
    if n=='alloro':
        g=metal('fo',(.80,.62,.20),.3,(.08,.05,.01))
        for s in(1,-1):
            for i in range(11):
                t=math.pi/2+s*(1.75-i*.135)
                for q in(-1,1):
                    a=t-s*math.pi/2+q*s*.5;L=.34;poly([(0,0),(L*.3,.075),(L*.65,.065),(L,0),(L*.65,-.065),(L*.3,-.075)],.02,g,.015,(math.cos(t)*1.06,-.5+.03*q,math.sin(t)*1.0+.05),(math.pi/2,0,a) if False else (math.pi/2,-a,0) )
    if n=='giullare':
        A=enamel((.45,.02,.03));B=enamel((.04,.16,.30));g=ORO()
        for m in(A,B):m.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=0;m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.8;m.node_tree.nodes['Principled BSDF'].inputs['Sheen Weight'].default_value=.6
        for k,(m,P) in enumerate(((A,[(-.45,.75),(-.75,1.35),(-1.25,1.45),(-1.62,.95)]),(B,[(.45,.75),(.75,1.35),(1.25,1.45),(1.62,.95)]),(B if False else A,[(0,.85),(.02,1.5),(.25,1.95),(.55,1.80)]))):
            c=bpy.data.curves.new('g','CURVE');c.dimensions='3D';c.bevel_depth=1.;c.bevel_resolution=10;c.resolution_u=24;s_=c.splines.new('NURBS');s_.points.add(3);s_.use_endpoint_u=True;s_.order_u=4
            for p,(x,z),r in zip(s_.points,P,(.60,.46,.26,.05)):p.co=(x,-.1*k,z,1);p.radius=r
            q=bpy.data.objects.new('g',c);bpy.context.collection.objects.link(q);c.materials.append(m);prim('uv_sphere',g,location=(P[-1][0],-.1*k-.05,P[-1][1]-.08),radius=.14)
        for i in range(13):
            t=math.pi*(i+.5)/13;q=box((.24,.30,.30),(math.cos(t)*1.02,-.62,.52+.22*math.sin(t)),A if i%2 else B,.08,(0,-(t-math.pi/2)*.4,0))
    if n=='mago':
        m=M('st');a=m.noise(2,5,.6);m.bump(a,.6,.12);m.set(Base_Color=m.mix(a,(.03,.03,.15),(.07,.06,.28)),Roughness=.85,Sheen_Weight=.7,Sheen_Tint=(.5,.5,1));g=ORO()
        o=lathe([(1.55,.02),(1.50,.09),(1.05,.12),(.92,.20,1),(.80,.50),(.60,.88),(.38,1.22),(.20,1.48),(.02,1.68)],m.m,96,2,(0,0,.55));d=mod(o,'SIMPLE_DEFORM',deform_method='BEND',angle=.38,deform_axis='Y');o.rotation_euler=(.17,0,0)
        q=lathe([(.93,.18,1),(.96,.20),(.905,.36),(.87,.36,1)],g,96,1,(0,0,.55));q.rotation_euler=(.17,0,0)
        for x,z,r,s_ in((-.32,1.35,.3,.15),(.25,1.55,.1,.10),(.30,1.12,-.3,.13)):
            P=[]
            for i in range(10):t=math.pi/2+i*math.pi/5+r;k=s_*(1 if i%2==0 else .42);P.append((k*math.cos(t),k*math.sin(t)))
            poly(P,.02,g,.01,(x,-.86+.40*(z-.9),z),(math.pi/2-.45,0,0))
    if n in('occhiali','monocolo'):
        g=ORO();gl=M('v');gl.set(Base_Color=(.85,.95,1),Roughness=.02,Alpha=.13,Coat_Weight=1.)
        for x in((-.42,.42) if n=='occhiali' else (.42,)):
            q=prim('torus',g,major_radius=.33,minor_radius=.035,major_segments=96,minor_segments=16,location=(x,-1.1,.12),rotation=(math.pi/2,0,0));prim('cylinder',gl.m,vertices=64,radius=.32,depth=.01,location=(x,-1.1,.12),rotation=(math.pi/2,0,0))
        if n=='occhiali':
            q=prim('torus',g,major_radius=.10,minor_radius=.028,location=(0,-1.1,.13),rotation=(math.pi/2,0,0));q.scale=(1,.8,1)
            for x in(-1,1):box((.24,.05,.05),(x*.86,-1.05,.17),g,.02)
        else:
            for i in range(26):
                t=i/25;prim('uv_sphere',g,location=(.74+.32*t,-1.1,.05-1.05*t+.35*math.sin(math.pi*t)*-1),radius=.026,segments=12,ring_count=8)
    if n=='astronauta':
        w=M('w');w.set(Base_Color=(.85,.86,.88),Roughness=.25,Coat_Weight=.6);g=ORO();gl=M('v');gl.set(Base_Color=(1,.75,.35),Roughness=.03,Alpha=.10,Coat_Weight=1.,Coat_Roughness=.02)
        o=prim('torus',w.m,major_radius=1.20,minor_radius=.24,major_segments=128,minor_segments=32,location=(0,-.3,.05),rotation=(math.pi/2,0,0));prim('torus',g,major_radius=1.02,minor_radius=.05,major_segments=128,minor_segments=16,location=(0,-.52,.05),rotation=(math.pi/2,0,0))
        q=prim('uv_sphere',gl.m,location=(0,-.45,.05),radius=1.0,segments=64,ring_count=32);q.scale=(1,.25,1)
        for x in(-1,1):prim('cylinder',w.m,vertices=64,radius=.30,depth=.30,location=(x*1.42,-.3,.05),rotation=(0,math.pi/2,0));prim('cylinder',enamel((.6,.03,.02)),vertices=64,radius=.17,depth=.1,location=(x*1.58,-.3,.05),rotation=(0,math.pi/2,0))
    if n=='esploratore':
        m=M('t');a=m.noise(3,5,.6);m.bump(m.noise(70,3,.6),.3,.01);m.set(Base_Color=m.mix(a,(.42,.27,.13),(.56,.39,.20)),Roughness=.9);k=wood('cu',(.02,.008,.004),(.07,.025,.012),(.12,.05,.022),(3,3,3))
        o=lathe([(1.62,-.06),(1.58,.02),(1.10,.05),(.95,.10,1),(.93,.35),(.86,.75),(.72,.90),(.35,.86),(0,.80)],m.m,96,2,(0,0,.62));o.rotation_euler=(.12,0,0);q=lathe([(.95,.09,1),(.98,.10),(.965,.27),(.93,.27,1)],k,96,1,(0,0,.62));q.rotation_euler=(.12,0,0);box((.2,.05,.2),(.0,-.97,.83),ORO(),.03)
    if n=='basco':
        m=M('b');a=m.noise(4,5,.6);m.bump(a,.4,.05);m.set(Base_Color=m.mix(a,(.20,.02,.03),(.34,.03,.045)),Roughness=.95,Sheen_Weight=.8,Sheen_Tint=(1,.5,.5));o=lathe([(.90,0),(.92,.10),(1.22,.20),(1.30,.36),(1.12,.52),(.6,.62),(0,.64)],m.m,96,3,(.10,0,.58));o.rotation_euler=(.1,.22,0);box((.05,.05,.16),(.23,0,1.27),m.m,.02)
    if n=='tocco':
        m=M('n');m.bump(m.noise(50,3,.6),.2,.01);m.set(Base_Color=(.012,.014,.03),Roughness=.85,Sheen_Weight=.5);g=ORO();lathe([(.92,0),(.93,.42),(.80,.50)],m.m,96,1,(0,0,.60))
        q=prim('cube',m.m,False,size=1,location=(0,0,1.16),rotation=(.34,0,math.pi/4));q.scale=(2.0,2.0,.07);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);q.rotation_euler=(0,0,math.pi/4);mod(q,'BEVEL',width=.02,segments=2);e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,0,1.16);bpy.context.view_layer.update();q.parent=e;q.matrix_parent_inverse=e.matrix_world.inverted();e.rotation_euler=(.30,0,0)
        prim('uv_sphere',g,location=(0,-.05,1.23),radius=.06)
        c=bpy.data.curves.new('g','CURVE');c.dimensions='3D';c.bevel_depth=.022;s_=c.splines.new('NURBS');s_.points.add(3);s_.use_endpoint_u=True
        for p,co in zip(s_.points,((0,-.05,1.24),(.7,-.45,1.17),(1.12,-.6,1.08),(1.12,-.6,.45))):p.co=(*co,1)
        q=bpy.data.objects.new('g',c);bpy.context.collection.objects.link(q);c.materials.append(g);lathe([(.03,0),(.05,-.05),(.09,-.38),(0,-.38)],g,24,1,(1.12,-.6,.47))
    if n=='cuffie':
        k=enamel((.03,.03,.035));r=enamel((.65,.09,.03));g=AG()
        q=prim('torus',k,major_radius=1.17,minor_radius=.10,major_segments=128,minor_segments=24,location=(0,0,.10),rotation=(math.pi/2,0,0));mod(q,'BOOLEAN',operation='DIFFERENCE',object=(lambda c:(setattr(c,'scale',(4,2,2)),setattr(c,'hide_render',True),c)[2])(prim('cube',None,False,size=1,location=(0,0,-.95))))
        for x in(-1,1):
            for rr,d,m,dx in((.42,.24,k,1.13),(.36,.10,r,1.28),(.16,.06,g,1.35)):c=prim('cylinder',m,vertices=64,radius=rr,depth=d,location=(x*dx,-.05,0),rotation=(0,math.pi/2,0));c.scale=(1,.8,1);mod(c,'BEVEL',width=.04,segments=4)
    render('ui/hat_'+n)
def slab(n,w,h,mat,edge,corners=False,k=1.):
    # lastra per i bordi scalabili: 1 unita' = 100 px
    s=top(w,h,max(w,h)/100,72,k);W,H=w/100-.10,h/100-.10
    box((W-.08,H-.08,.2),(0,0,0),mat,.05)
    if edge:
        for a,b,c,d in((W,.085,0,H/2-.04),(W,.085,0,-H/2+.04),(.085,H,W/2-.04,0),(.085,H,-W/2+.04,0)):box((a,b,.16),(c,d,.10),edge,.035)
    if corners:
        for x in(-1,1):
            for y in(-1,1):
                P=[(0,0),(.62,0),(.55,.13),(.34,.17),(.17,.34),(.13,.55),(0,.62)];P=[(-x*a,-y*b) for a,b in P];poly(P if x*y>0 else P[::-1],.05,edge,.02,(x*W/2,y*H/2,.20));prim('uv_sphere',edge,location=(x*(W/2-.15),y*(H/2-.15),.24),radius=.06)
    render('ui/'+n)
def parch():
    s=top(600,600,6,72);m=M('pe');a=m.noise(.9,9,.62,.7);b=m.noise(7,7,.7);c=m.mix(a,(.80,.66,.42),(.62,.45,.24));c=m.mix(m.ramp(b,[(.55,(0,0,0)),(.8,(.4,.4,.4))]),c,(.30,.17,.07));m.bump(a,.35,.08);m.bump(b,.2,.015);m.set(Base_Color=c,Roughness=.85)
    random.seed(1);P=[];N=60
    for q in range(4):
        for i in range(N):
            t=-2.86+5.72*i/N;e=-2.86+.05*noise.noise(Vector((t*3,q*7,0)))+.025*noise.noise(Vector((t*11,q*3,5)));P.append([(t,e),(-e,t),(-t,-e),(e,-t)][q])
    poly(P,.03,m.m,.02);render('ui/parch')
def button(n,c,rim,w=480,h=170):
    s=top(w,h,w/100,72);R=rim();E=enamel(c) if not callable(c) else c();W,H=w/100-.12,h/100-.12
    def rr(W,H,r):
        P=[]
        for cx,cy,a in((W/2-r,H/2-r,0),(-W/2+r,H/2-r,1),(-W/2+r,-H/2+r,2),(W/2-r,-H/2+r,3)):
            for i in range(9):t=(a+i/8)*math.pi/2;P.append((cx+r*math.cos(t),cy+r*math.sin(t)))
        return P
    poly(rr(W-.10,H-.10,.36),.10,R,.05);poly(rr(W-.36,H-.36,.27),.16,E,.06,(0,0,.06))
    for x in(-1,1):prim('uv_sphere',R,location=(x*(W/2-.13),0,.14),radius=.07)
    render('ui/'+n)
def gem(n):
    s=persp(200,200,2.2,78,80,0)
    if n=='coin':
        g=ORO();e=lathe([(0,0),(.95,0,1),(.98,.05),(.95,.16,1),(.80,.16,1),(.76,.12,1),(0,.12)],g,96,1);e.rotation_euler=(1.25,0,.25);P=[(-.34,-.40),(.34,-.40),(.34,-.26),(.22,-.18),(.20,.16),(.36,.24),(.36,.46),(.20,.46),(.20,.34),(.08,.34),(.08,.46),(-.08,.46),(-.08,.34),(-.20,.34),(-.20,.46),(-.36,.46),(-.36,.24),(-.20,.16),(-.22,-.18),(-.34,-.26)];q=poly(P,.05,g,.02,(0,0,.14));q.parent=e
    else:
        m=M('am');a=m.noise(1.4,5,.6,1.5);m.set(Base_Color=m.mix(a,(.75,.17,.0),(1.,.42,.02)),Roughness=.05,Transmission_Weight=.25,Coat_Weight=1.,Emission_Color=(1,.22,.0),Emission_Strength=.22)
        V=[(0,0,-.95),(0,0,.95)];F=[];N=8
        for i in range(N):t=2*math.pi*i/N;V.append((.62*math.cos(t),.62*math.sin(t),-.18));V.append((.62*math.cos(t+.39),.62*math.sin(t+.39),.24))
        for i in range(N):
            a_,b,c,d=2+2*i,3+2*i,2+2*((i+1)%N),3+2*((i+1)%N);F+=[(0,c,a_),(a_,c,b),(c,d,b),(b,d,1)]
        me=bpy.data.meshes.new('g');me.from_pydata(V,[],F);o=add(me,'g',m.m,False);o.rotation_euler=(0,.18,.3);mod(o,'BEVEL',width=.02,segments=2)
    render('ui/'+n)
if __name__=='__main__':
    os.makedirs(OUT+'/ui',exist_ok=True)
    for a in sys.argv[sys.argv.index('--')+1:]:
        k,*r=a.split(':')
        if k=='frame':[frame(x) for x in r[0].split(',')]
        if k=='hat':[hat(x) for x in r[0].split(',')]
        if k=='chest':chest(False);chest(True)
        if k=='rocco':[rocco(x) for x in('','good','bad')]
        if k=='gem':gem('coin');gem('amber')
        if k=='kit':
            slab('panel',600,600,wood('p',(.022,.009,.005),(.07,.028,.012),(.125,.055,.024),(.7,6,6),coat=.2) if False else None,None) if False else None
        if k=='panel':
            for n,mk,ed in(('panel',lambda:wood('p',(.022,.009,.005),(.075,.030,.013),(.13,.058,.026),(.5,6,6),rough=.5,coat=.15),BR),):
                import types;reset(8,8);# i materiali vanno creati dopo il reset della scena
                _t=top
                def t2(*a,**q):
                    s=_t(*a,**q);globals()['_m']=(mk(),ed());return s
                globals()['top']=t2;s=None
                class L:pass
                def go():
                    t2(600,600,6,72);m,e=_m;W=H=5.9;box((W-.08,H-.08,.2),(0,0,0),m,.05)
                    for a_,b,c,d in((W,.085,0,H/2-.04),(W,.085,0,-H/2+.04),(.085,H,W/2-.04,0),(.085,H,-W/2+.04,0)):box((a_,b,.16),(c,d,.10),e,.035)
                    for x in(-1,1):
                        for y in(-1,1):
                            P=[(0,0),(.62,0),(.55,.13),(.34,.17),(.17,.34),(.13,.55),(0,.62)];P=[(-x*q,-y*b) for q,b in P];poly(P if x*y>0 else P[::-1],.05,e,.02,(x*W/2,y*H/2,.20));prim('uv_sphere',e,location=(x*(W/2-.15),y*(H/2-.15),.24),radius=.06)
                    render('ui/'+n)
                go();globals()['top']=_t
            parch()
        if k=='btn':
            button('btn_red',(.34,.018,.012),ORO);button('btn_dark',(.030,.036,.05),BR);button('btn_gold',(.62,.33,.05),ORO)
        if k=='med':
            medal('med_lock',None,FE,lambda:stone('s',(.10,.10,.105),(.17,.17,.17),(.05,.05,.05),.8,2,coat=0),FE)
            medal('med_open',None,BR,lambda:wood('w',(.05,.02,.01),(.15,.065,.028),(.25,.12,.055),(4,4,4)),BR)
            medal('med_red',None,ORO,lambda:enamel((.36,.02,.014)),ORO);medal('med_gold',None,ORO,lambda:metal('o2',(.80,.50,.14),.4,(.2,.1,.02)),ORO);medal('med_bronze',None,BR,lambda:metal('o2',(.50,.27,.12),.42,(.1,.05,.02)),BR);medal('med_silver',None,AG,lambda:metal('o2',(.60,.61,.64),.4,(.12,.12,.13)),AG)
        if k=='rilievo':
            for x in r[0].split(','):
                n,ic_,c=x.split('=');c=tuple(int(c[i:i+2],16)/255 for i in(0,2,4));medal('sc_'+n,ic_,ORO,lambda:enamel(tuple(q**2.2 for q in c)),ORO)
