import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
import numpy as np
SETS={'classico':(lambda:ivory('w'),lambda:wood('b',(.10,.008,.006),(.30,.022,.014),(.46,.05,.028),(3,3,1.2),rough=.30,coat=.5)),
 'legno':(lambda:wood('w',(.42,.22,.08),(.66,.40,.17),(.80,.55,.28),(4,4,1),rough=.36,coat=.4),lambda:wood('b',(.018,.009,.005),(.055,.024,.012),(.12,.055,.028),(4,4,1),rough=.32,coat=.45)),
 'marmo':(lambda:stone('w',(.86,.84,.80),(.70,.68,.66),(.32,.31,.33),.18,sss=.2,coat=.6),lambda:stone('b',(.012,.014,.018),(.035,.04,.05),(.55,.42,.20),.14,coat=.7,sharp=.012)),
 'metallo':(lambda:metal('w',(.86,.62,.24),.24,(.10,.045,.01)),lambda:metal('b',(.16,.18,.21),.30,(.01,.01,.012))),
 'gemme':(lambda:stone('w',(.10,.42,.27),(.32,.66,.46),(.72,.88,.70),.12,2.4,sss=.45,coat=.9),lambda:stone('b',(.035,.012,.10),(.13,.03,.30),(.55,.32,.85),.10,2.2,coat=1.,sharp=.02))}
BASE=[(0,0),(.355,0,1),(.375,.03),(.375,.09),(.345,.12),(.31,.14,1),(.325,.17),(.32,.21),(.285,.25)]
def knight(mat):
    # profilo di testa di cavallo; lo spessore cresce verso il centro della sagoma
    S=[(-.25,.17),(-.30,.42),(-.30,.62),(-.24,.82),(-.15,.98),(-.085,1.08),(-.07,1.19),(-.02,1.215),(.02,1.12),(.09,1.07),(.17,1.00),(.255,.90),(.345,.79),(.375,.72),(.355,.655),(.30,.635),(.245,.66),(.20,.695),(.13,.705),(.075,.67),(.085,.60),(.15,.50),(.225,.39),(.25,.17)]
    n=170;x0,x1,z0,z1=-.40,.46,.20,1.26;nx=n;nz=int(n*(z1-z0)/(x1-x0))
    X,Z=np.meshgrid(np.linspace(x0,x1,nx),np.linspace(z0,z1,nz),indexing='ij')
    P=np.array(S);ins=np.zeros(X.shape,bool);j=len(P)-1
    for i in range(len(P)):
        a,b=P[i],P[j];c=((a[1]>Z)!=(b[1]>Z))&(X<(b[0]-a[0])*(Z-a[1])/(b[1]-a[1]+1e-12)+a[0]);ins^=c;j=i
    d=np.full(X.shape,9.)
    for i in range(len(P)):
        a,b=P[i-1],P[i];ab=b-a;t=np.clip(((X-a[0])*ab[0]+(Z-a[1])*ab[1])/(ab@ab),0,1);d=np.minimum(d,np.hypot(X-a[0]-t*ab[0],Z-a[1]-t*ab[1]))
    d*=ins
    T=np.interp(Z,[.24,.45,.65,.85,1.0,1.2],[.235,.20,.165,.155,.135,.07]);T=np.where((X>.10)&(Z<.95)&(Z>.6),T*np.interp(X,[.1,.38],[1,.66]),T)
    h=T*np.sqrt(np.clip(1-(1-np.clip(d/(T*.95),0,1))**2,0,1))
    # criniera a ciocche, occhio, narice, briglia
    mane=np.clip(1-np.abs(d-.045)/.05,0,1)*(X<np.interp(Z,[.24,.6,.9,1.1],[-.13,-.16,-.06,-.02]));h+=mane*(.012+.02*np.sin((Z*1.0+X*.8)*52))
    g=lambda cx,cz,r:np.exp(-(((X-cx)**2+(Z-cz)**2)/r**2));h+=-.030*g(.12,.915,.030)+.028*g(.12,.945,.035)-.022*g(.335,.735,.020)+.02*g(.02,.80,.09)
    h-=.020*np.exp(-((Z-.665-(.33-X)*.10)/.010)**2)*(X>.19)
    for a,b,c in ((.215,.98,.60),(.06,1.06,.655)):
        L=np.abs((X-a)*(c-b)-(Z-b)*(0.17-a if a>.1 else .10-a))/np.hypot(c-b,(.17-a if a>.1 else .10-a));h+=.014*np.exp(-(L/.014)**2)*(Z>c-.02)*(Z<b+.02)*(X>-.02)
    h=np.where(ins,np.maximum(h,.004),0);
    V=[];I={};F=[]
    idx=-np.ones(X.shape+(2,),int)
    for i in range(nx):
        for k in range(nz):
            if ins[i,k]:
                for s in (0,1):idx[i,k,s]=len(V);V.append((X[i,k],(1 if s else -1)*h[i,k],Z[i,k]))
    for i in range(nx-1):
        for k in range(nz-1):
            q=[(i,k),(i+1,k),(i+1,k+1),(i,k+1)]
            if all(ins[a] for a in q):
                F.append([idx[a][0] for a in q]);F.append([idx[a][1] for a in q][::-1])
    from collections import Counter
    E=Counter()
    for f in F:
        for a in range(4):E[tuple(sorted((f[a],f[(a+1)%4])))]+=1
    for f in list(F):
        if f[0]%2==0:
            for a in range(4):
                u,v=f[a],f[(a+1)%4]
                if E[tuple(sorted((u,v)))]==1:F.append([v,u,u+1,v+1])
    me=bpy.data.meshes.new('k');me.from_pydata(V,[],F);me.update();o=add(me,'k',mat);r=mod(o,'REMESH',mode='VOXEL',voxel_size=.0065);r.use_smooth_shade=True;mod(o,'SMOOTH',factor=.6,iterations=5)
    lathe(BASE+[(.30,.28),(0,.28)],mat);return o
def piece(k,mat,acc):
    if k=='p':lathe([(r*.86,*z) for r,*z in BASE]+[(.17,.30),(.125,.42),(.115,.52),(.13,.56),(.215,.585,1),(.215,.625,1),(.13,.645),(.11,.655,1),(.19,.70),(.215,.79),(.19,.89),(.11,.955),(0,.97)],mat)
    if k=='r':
        lathe(BASE+[(.255,.30),(.225,.45),(.215,.68),(.235,.76),(.30,.79,1),(.315,.82),(.315,1.02,1),(.235,1.02,1),(.225,.90,1),(0,.90)],mat)
        o=bpy.context.collection.objects[-1]
        for i in range(6):
            c=prim('cube',None,False,size=1,location=(math.cos(i*math.pi/3)*.28,math.sin(i*math.pi/3)*.28,1.0),rotation=(0,0,i*math.pi/3));c.scale=(.22,.095,.17);c.hide_render=True;mod(o,'BOOLEAN',operation='DIFFERENCE',object=c)
        mod(o,'BEVEL',width=.008,segments=2,limit_method='ANGLE')
        for z in (.50,.62):
            pass
    if k=='b':
        o=lathe(BASE+[(.20,.32),(.135,.50),(.12,.70),(.14,.74),(.245,.765,1),(.245,.805,1),(.15,.825),(.125,.845,1),(.20,.92),(.215,1.0),(.17,1.12),(.075,1.23),(.045,1.25)],mat)
        c=prim('cube',None,False,size=1,location=(.13,0,1.13),rotation=(0,math.radians(38),0));c.scale=(.045,.6,.24);c.hide_render=True;mod(o,'BOOLEAN',operation='DIFFERENCE',object=c)
        prim('uv_sphere',acc,location=(0,0,1.275),radius=.052,segments=32,ring_count=16)
    if k=='q':
        lathe(BASE+[(.215,.33),(.145,.52),(.125,.80),(.15,.86),(.255,.885,1),(.255,.93,1),(.155,.95),(.14,.97,1),(.17,1.06),(.265,1.23,1),(.225,1.235,1),(.15,1.18),(.10,1.22),(0,1.27)],mat)
        for i in range(9):
            t=i*2*math.pi/9;prim('uv_sphere',acc,location=(math.cos(t)*.25,math.sin(t)*.25,1.265),radius=.042,segments=24,ring_count=12)
        prim('uv_sphere',acc,location=(0,0,1.315),radius=.062,segments=32,ring_count=16)
    if k=='k':
        lathe(BASE+[(.225,.33),(.16,.54),(.14,.86),(.165,.92),(.27,.945,1),(.27,.995,1),(.165,1.015),(.15,1.035,1),(.185,1.12),(.245,1.27,1),(.235,1.30),(.16,1.34),(.05,1.37),(0,1.375)],mat)
        for s,l in (((.085,.075,.34),(0,0,1.52)),((.29,.075,.09),(0,0,1.54))):box(s,l,acc,.012)
    if k=='n':knight(mat).rotation_euler=(0,0,0)
def scene(w=384,h=512,smp=80):
    s=reset(w,h,smp)
    el=math.radians(41) # inclinazione della camera rispetto alla verticale
    cam((0,-math.sin(el)*8,math.cos(el)*8+.0),(el,0,0),1.0*1.62)
    c=bpy.context.scene.camera;c.data.shift_y=.215;c.data.shift_x=0
    area((-2.4,2.0,6),2.2,470,(1,.84,.62));area((3.6,-2.2,3.4),2.6,95,(.62,.76,1));area((0,4,2.2),2,90,(1,.72,.42))
    # ombra morbida sulla casella
    pl=prim('plane',None,True,size=6);pl.is_shadow_catcher=True
    return s
if __name__=="__main__":
    a=sys.argv[sys.argv.index('--')+1:];sets=a[0].split(',');ps=a[1] if len(a)>1 else 'pnbrqk'
    os.makedirs(OUT+'/p',exist_ok=True)
    for S in sets:
        for ci,c in enumerate('wb'):
            for k in ps:
                scene();mat=SETS[S][ci]();acc=metal('oro',(.90,.62,.22),.2) if S in('classico','legno','marmo','gemme') else mat
                piece(k,mat,acc);render(f'p/{S}-{c}{k}')
