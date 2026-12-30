import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
random.seed(4)
BRONZO=lambda:metal('br',(.62,.40,.16),.30,(.045,.03,.015))
def lights(k=1.):
    area((-6,8,9),4,2600*k,(1,.80,.55));area((7,-6,8),6,700*k,(.60,.74,1));area((0,0,14),10,500*k,(1,.9,.78))
def corner(x,y,sx,sy,m):
    pts=[(0,0),(1.25,0),(1.18,.16),(.92,.20),(.80,.36),(.52,.40),(.40,.52),(.36,.80),(.20,.92),(.16,1.18),(0,1.25)]
    pts=[(p*sx,q*sy) for p,q in pts]
    if sx*sy<0:pts=pts[::-1]
    poly(pts,.08,m,.025,(x,y,.30))
    prim('uv_sphere',m,location=(x+.28*sx,y+.28*sy,.34),radius=.11,segments=24,ring_count=12)
    for a,b in((.95,.10),(.10,.95)):prim('uv_sphere',m,location=(x+a*sx,y+b*sy,.34),radius=.045,segments=16,ring_count=8)
def board(name,L,D,F,inlay,gap=.012,metalc=BRONZO):
    s=reset(1080,1080,90,False);cam((0,0,20),(0,0,0),9.0);lights(.8);s.view_settings.look="AgX - High Contrast";s.view_settings.exposure=-.25
    ml=[L(i) for i in range(5)];md=[D(i) for i in range(5)];fr=F()
    for x in range(8):
        for y in range(8):
            m=(md if (x+y)%2==0 else ml)[random.randrange(5)]
            o=box((1-gap,1-gap,.2),(x-3.5,y-3.5,-.02+random.uniform(-.006,.006)),m,.018);Mx=__import__('mathutils').Matrix;o.data.transform(Mx.Rotation(random.choice((0,math.pi)),4,'Z'));q=Vector((random.uniform(-40,40),random.uniform(-40,40),0));o.data.transform(Mx.Translation(q));o.location-=q
    box((8.9,8.9,.1),(0,0,-.2),inlay(),.01)
    W=4.5;b=4.03
    for k in range(4): # cornice a 45 gradi
        r=k*math.pi/2;o=poly([(-W,-W),(W,-W),(b,-b),(-b,-b)],.32,fr,.045,(0,0,.06),(0,0,r))
    g=metalc()
    for k in range(4):
        r=k*math.pi/2;c,q=math.cos(r),math.sin(r);o=box((8.08,.035,.06),(0-(-4.05)*-q*-1 if False else 4.05*q,-4.05*c,.225),g,.01,(0,0,r))
    for sx in(1,-1):
        for sy in(1,-1):corner(-sx*W,-sy*W,sx,sy,g)
    render('board_'+name)
def planks(mat,n,w,h,z=-.5):
    y=-h/2;i=0
    pw=w/n
    for k in range(n):
        y=-h/2+random.uniform(-3,0)
        while y<h/2:
            l=random.uniform(6,11);o=box((pw-.05,l-.05,.4),(-w/2+pw*(k+.5),y+l/2,z+random.uniform(-.03,.03)),mat[random.randrange(len(mat))],.05);y+=l
def nail(x,y,m,r=.09,z=-.27):o=prim('uv_sphere',m,location=(x,y,z),radius=r,segments=20,ring_count=10);o.scale=(1,1,.45)
def coin(x,y,m,z=-.27,r=.42,rot=(0,0,0)):
    o=lathe([(0,0),(r*.98,0,1),(r,.03),(r*.98,.07,1),(r*.84,.07,1),(r*.80,.05,1),(0,.05)],m,64,1,(x,y,z));o.rotation_euler=rot
    return o
def candle(x,y,g,z=-.3):
    l=bpy.data.lights.new('c','POINT');l.energy=330;l.color=(1,.55,.22);l.shadow_soft_size=.3;o=bpy.data.objects.new('c',l);bpy.context.collection.objects.link(o);o.location=(x,y,z+2.35)
W_,H_=9,19.5
def table(name):
    s=reset(900,1950,80,False);cam((0,0,30),(0,0,0),H_);g=BRONZO();gold=metal('oro',(.88,.60,.20),.24)
    if name=='taverna':
        lights(.42);ms=[wood('t%d'%i,(.035,.014,.006),tuple(a*(.75+i*.13) for a in(.15,.065,.026)),tuple(a*(.75+i*.13) for a in(.27,.13,.055)),(5,.55,5),rough=.42,coat=.25) for i in range(4)]
        planks(ms,6,W_+1,H_+4)
        for y in(-8.9,8.9):
            box((W_+1,.75,.12),(0,y,-.25),metal('fe',(.13,.125,.12),.42,(.03,.012,.005)),.03)
            for x in(-3.6,-1.2,1.2,3.6):nail(x,y,g,.16,-.17)
        candle(-3.35,7.3,g)
        for i in range(8):coin(3.2+random.uniform(-.8,.7),7.1+random.uniform(-.8,.7),gold,-.28+i*.05,.38,(random.uniform(-.12,.12),random.uniform(-.12,.12),0))
        for i in range(4):coin(-3.4+random.uniform(-.6,.6),-7.4+random.uniform(-.5,.5),gold,-.28+i*.06,.36,(random.uniform(-.1,.1),0,0))
    if name=='castello':
        lights(.5);ms=[stone('s%d'%i,tuple(a*(.7+.12*i) for a in(.17,.175,.185)),tuple(a*(.7+.12*i) for a in(.29,.285,.275)),(.16,.16,.16),.8,.35,coat=0,sharp=.004) for i in range(4)]
        y=-H_/2-1;r=0
        while y<H_/2+1:
            h=random.choice((1.5,1.8,2.1));x=-W_/2-random.uniform(.3,1.6)
            while x<W_/2+1:
                w=random.uniform(1.6,3.0);box((w-.08,h-.08,.5),(x+w/2,y+h/2,-.5+random.uniform(-.05,.05)),ms[random.randrange(4)],.09,(random.uniform(-.012,.012),random.uniform(-.012,.012),0));x+=w
            y+=h
        prim('plane',stone('malta',(.05,.048,.045),(.09,.085,.08),(.03,.03,.03),.95,2,coat=0),size=40,location=(0,0,-.42))
        candle(3.3,7.4,g);candle(-3.45,-7.5,g)
    if name=='velluto':
        lights(.62)
        m=M('v');a=m.noise(1.1,5,.5,.6);t=m.n('ShaderNodeTexVoronoi',feature='F1');t.inputs['Scale'].default_value=1.15;m.l(m.map((1,1,0)),t.inputs['Vector']) if False else None
        c=m.mix(a,(.012,.028,.075),(.028,.065,.15));m.bump(a,.7,.25);m.bump(m.noise(60,3,.7),.25,.01);m.set(Base_Color=c,Roughness=.85,Sheen_Weight=.9,Sheen_Tint=(.35,.50,1.),Sheen_Roughness=.35)
        prim('plane',m.m,size=40,location=(0,0,-.3))
        for q in(1,-1):
            box((.10,H_+1,.10),(q*4.22,0,-.25),gold,.03)
            for i in range(28):prim('uv_sphere',gold,location=(q*4.36,-9.4+i*.7,-.22),radius=.075,segments=16,ring_count=8)
        candle(-3.0,7.6,gold)
        for i in range(5):coin(2.9+random.uniform(-.6,.6),7.6+random.uniform(-.5,.5),gold,-.28+i*.05,.36,(random.uniform(-.12,.12),0,0))
    render('table_'+name)
if __name__=='__main__':
    for a in sys.argv[sys.argv.index('--')+1:]:
        k,n=a.split(':')
        if k=='t':table(n);continue
        v=lambda c,i:tuple(x*(.86+.07*i) for x in c)
        if n=='quercia':board(n,lambda i:wood('l',v((.36,.19,.075),i),v((.56,.34,.15),i),v((.70,.47,.23),i),(6,.9,4),rough=.4),lambda i:wood('d',v((.035,.014,.007),i),v((.105,.045,.02),i),v((.19,.085,.04),i),(6,.9,4),rough=.4),lambda:wood('f',(.03,.011,.005),(.095,.036,.015),(.17,.07,.03),(.8,7,4),rough=.34,coat=.5),lambda:wood('i',(.01,.004,.002),(.02,.01,.005),(.03,.015,.008)))
        if n=='marmo':board(n,lambda i:stone('l',v((.78,.75,.70),i),v((.60,.58,.56),i),(.30,.27,.24),.35,.5,coat=.7,sharp=.008),lambda i:stone('d',v((.06,.105,.095),i),v((.11,.18,.155),i),(.22,.30,.25),.3,.5,coat=.7,sharp=.008),lambda:stone('f',(.10,.085,.075),(.18,.155,.135),(.45,.36,.22),.2,.6,coat=.6,sharp=.012),lambda:metal('i',(.75,.52,.2),.3))
        if n=='cuoio':board(n,lambda i:stone('l',v((.62,.46,.27),i),v((.50,.34,.18),i),(.40,.26,.13),.6,1.5,coat=.05,sharp=.01),lambda i:stone('d',v((.20,.035,.025),i),v((.13,.02,.016),i),(.07,.01,.01),.55,1.5,coat=.08,sharp=.01),lambda:wood('f',(.016,.007,.004),(.05,.02,.01),(.10,.042,.02),(.8,7,4),coat=.6),lambda:metal('i',(.75,.52,.2),.3))
        if n=='notte':board(n,lambda i:stone('l',v((.36,.44,.58),i),v((.25,.33,.47),i),(.48,.56,.70),.35,.6,coat=.6,sharp=.008),lambda i:stone('d',v((.030,.045,.10),i),v((.05,.075,.16),i),(.20,.24,.42),.3,.6,coat=.8,sharp=.007),lambda:metal('f',(.13,.15,.20),.36,(.01,.012,.02)),lambda:metal('i',(.7,.72,.8),.25),metalc=lambda:metal('ag',(.70,.72,.78),.24,(.05,.05,.07)))
