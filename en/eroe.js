// Personaggio, tesoro, bottega, imprese e cerimonie di premio
export const CORNICI={legno:['Oak',0],ferro:['Wrought iron',120],bronzo:['Bronze',250],argento:['Silver',500],torre:['Bastion’s stone',0,'torrione'],alloro:['Laurel',800],oro:['Gold and rubies',1300],drago:['Dragon scales',2600,'drago']};
export const CAPI={'':['Nothing',0],occhiali:['Scholar’s glasses',80],monocolo:['Monocle',150],giullare:['Jester’s cap',220],corona_ferro:['Iron crown',380],elmo:['Knight’s helm',550],alloro:['Laurel wreath',700],mago:['Wizard’s hat',900,'astro'],corona:['Royal crown',1600,'regina']};
export const PEZZI={torneo:['Tournament Staunton',0],classico:['Ivory and madder',0],piatti:['Drawn, book style',0],legno:['Boxwood and walnut',250],marmo:['Court marble',700],metallo:['Gold and iron',1200],gemme:['Jade and amethyst',1800]};
export const PIANI={torneo:['Maple and rosewood',0],quercia:['Oak and walnut',0],cuoio:['Parchment and leather',300],marmo:['Marble and serpentine',650],notte:['Silver night',1000]};
export const TAVOLI={torneo:['Study table',0],taverna:['Tavern',0],castello:['Castle hall',450],velluto:['Royal velvet',900]};
export const DRAPPI={ardesia:['Slate','#34455c',0],robbia:['Madder','#8a2a1c',0],bosco:['Forest','#33573a',40],oro:['Ochre','#a8752a',60],viola:['Purple','#5a2a5c',100],notte:['Night','#141c38',100]};
export const REP={frame:['Frames',CORNICI],hat:['Headgear',CAPI],bg:['Backgrounds',DRAPPI],set:['Pieces',PEZZI],piano:['Boards',PIANI],tavolo:['Tables',TAVOLI]};
export const EQ0={frame:'legno',hat:'',bg:'ardesia',set:'torneo',piano:'torneo',tavolo:'torneo'};
// [id, nome, icona, soglie bronzo/argento/oro, valore, spiegazione]
const n=x=>Object.keys(x).length;
export const IMPRESE=[
 ['lez','Student of the Kingdom','scroll-unfurled',[1,15,58],s=>n(s.done),'lessons completed'],
 ['eni','Puzzle hunter','crossed-swords',[10,100,500],s=>s.c.eni||0,'puzzles solved'],
 ['fila','Clear mind','target-arrows',[5,12,25],s=>s.c.filaMax||0,'puzzles in a row without mistakes'],
 ['vit','Winner','sword-clash',[1,10,50],s=>s.c.vit||0,'games won'],
 ['ava','Giant slayer','dragon-head',[1,5,13],s=>n(s.beat),'different opponents beaten in rated games'],
 ['tor','Clean play','round-shield',[1,8,30],s=>s.c.pulite||0,'wins without help or takebacks'],
 ['ass','Storming the walls','hourglass',[8,18,30],s=>s.rush||0,'puzzles solved in one Assault'],
 ['sva','King of the tavern','perspective-dice-six-faces-random',[3,9,27],s=>Object.values(s.sv||{}).reduce((a,x)=>a+(x.st||0),0),'stars in the minigames'],
 ['gio','Step by step','calendar',[3,20,100],s=>s.days.length,'days played, not necessarily in a row'],
 ['mis','True to your word','archive-research',[1,15,60],s=>s.c.mis||0,'days with all three quests completed'],
 ['rev','Learning from mistakes','spell-book',[5,40,150],s=>s.c.rip||0,'mistakes reviewed from the notebook'],
 ['ana','Analyst','light-bulb',[1,10,40],s=>s.c.ana||0,'games analyzed with Rocco'],
 ['elo','Ascent','imperial-crown',[800,1400,2000],s=>s.elo0?0:Math.round(s.peak),'highest Elo reached'],
 ['tes','Treasurer','gold-bar',[300,2000,8000],s=>s.c.oroTot||0,'coins earned in all']];
IMPRESE[9][1]='True to your word';
export const LEGA=['','Bronze','Silver','Gold'],MED=['med_lock','med_bronze','med_silver','med_gold'],PREMIO=[0,40,120,350];
export const grado=(s,i)=>{const v=i[4](s);return i[3].filter(x=>v>=x).length};
export function avatar(s,cls=''){const e=s.eq,inn=s.foto?`<img class="fo" src="${s.foto}" alt="">`:`<img class="fp" src="img/p/classico-w${['p','n','b','r','q','k'][s.faccia||0]}.webp" alt="">`;return`<span class="av ${cls}"><span class="tondo" style="background:${DRAPPI[e.bg][1]}">${inn}</span><img class="fr" src="img/ui/frame_${e.frame}.webp" alt="">${e.hat?`<img class="ht" src="img/ui/hat_${e.hat}.webp" alt="">`:''}</span>`}
export const oro=(k,c='')=>`<span class="oro ${c}"><img src="img/ui/coin.webp" alt="coins">${k}</span>`;
// ritaglio della foto: trascina e ingrandisci; resta solo sul telefono
export function ritaglia(file,host,done){const u=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);done(null)};im.onload=()=>{host.innerHTML=`<h2>Frame your face</h2><p class="sm">Drag to move. Fill the circle with your face: that way the headgear sits in the right place.</p><div class="rit"><canvas width="360" height="360"></canvas></div><label for="zm">Zoom</label><input id="zm" type="range" min="100" max="500" value="100"><button class="btn red" id="ok">Use this photo</button><button class="btn gh" data-a="unsheet">Cancel</button>`;
  const c=host.querySelector('canvas'),x=c.getContext('2d'),b=360/Math.min(im.width,im.height);let z=1,px=0,py=0,d=null;const dis=()=>{const w=im.width*b*z,h=im.height*b*z;px=Math.max(-(w-360)/2,Math.min((w-360)/2,px));py=Math.max(-(h-360)/2,Math.min((h-360)/2,py));x.fillStyle='#222';x.fillRect(0,0,360,360);x.drawImage(im,180-w/2+px,180-h/2+py,w,h)};
  host.querySelector('#zm').oninput=e=>{const q=e.target.value/100;px*=q/z;py*=q/z;z=q;dis()};c.onpointerdown=e=>{d=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!d)return;const k=360/c.clientWidth;px+=(e.clientX-d[0])*k;py+=(e.clientY-d[1])*k;d=[e.clientX,e.clientY];dis()};c.onpointerup=c.onpointercancel=()=>d=null;dis();
  host.querySelector('#ok').onclick=()=>{const r=c.toDataURL('image/jpeg',.86);URL.revokeObjectURL(u);done(r)}};im.src=u}
