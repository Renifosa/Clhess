// Personaggio, tesoro, bottega, imprese e cerimonie di premio
export const CORNICI={legno:['Quercia',0],ferro:['Ferro battuto',120],bronzo:['Bronzo',250],argento:['Argento',500],torre:['Pietra del Torrione',0,'torrione'],alloro:['Alloro',800],oro:['Oro e rubini',1300],drago:['Scaglie di drago',2600,'drago']};
export const CAPI={'':['Niente',0],occhiali:['Occhiali da studioso',80],monocolo:['Monocolo',150],giullare:['Berretto da giullare',220],corona_ferro:['Corona di ferro',380],elmo:['Elmo da cavaliere',550],alloro:['Corona d\'alloro',700],mago:['Cappello da mago',900,'astro'],corona:['Corona reale',1600,'regina']};
export const PEZZI={torneo:['Staunton da torneo',0],classico:['Avorio e robbia',0],piatti:['Disegnati, da manuale',0],legno:['Bosso e noce',250],marmo:['Marmo di corte',700],metallo:['Oro e ferro',1200],gemme:['Giada e ametista',1800]};
export const PIANI={torneo:['Acero e palissandro',0],quercia:['Quercia e noce',0],cuoio:['Pergamena e cuoio',300],marmo:['Marmo e serpentino',650],notte:['Notte d\'argento',1000]};
export const TAVOLI={torneo:['Tavolo da studio',0],taverna:['Taverna',0],castello:['Sala del castello',450],velluto:['Velluto reale',900]};
export const DRAPPI={ardesia:['Ardesia','#34455c',0],robbia:['Robbia','#8a2a1c',0],bosco:['Bosco','#33573a',40],oro:['Ocra','#a8752a',60],viola:['Porpora','#5a2a5c',100],notte:['Notte','#141c38',100]};
export const REP={frame:['Cornici',CORNICI],hat:['Copricapi',CAPI],bg:['Sfondi',DRAPPI],set:['Pezzi',PEZZI],piano:['Scacchiere',PIANI],tavolo:['Tavoli',TAVOLI]};
export const EQ0={frame:'legno',hat:'',bg:'ardesia',set:'torneo',piano:'torneo',tavolo:'torneo'};
// [id, nome, icona, soglie bronzo/argento/oro, valore, spiegazione]
const n=x=>Object.keys(x).length;
export const IMPRESE=[
 ['lez','Studente del Regno','scroll-unfurled',[1,15,58],s=>n(s.done),'lezioni completate'],
 ['eni','Cacciatore di enigmi','crossed-swords',[10,100,500],s=>s.c.eni||0,'enigmi risolti'],
 ['fila','Mente lucida','target-arrows',[5,12,25],s=>s.c.filaMax||0,'enigmi di fila senza errori'],
 ['vit','Vincitore','sword-clash',[1,10,50],s=>s.c.vit||0,'partite vinte'],
 ['ava','Ammazzagiganti','dragon-head',[1,5,13],s=>n(s.beat),'avversari diversi battuti in partita valutata'],
 ['tor','Gioco pulito','round-shield',[1,8,30],s=>s.c.pulite||0,'vittorie senza aiuti né ripensamenti'],
 ['ass','Assalto alle mura','hourglass',[8,18,30],s=>s.rush||0,'enigmi risolti in un Assalto'],
 ['sva','Re della taverna','perspective-dice-six-faces-random',[3,9,27],s=>Object.values(s.sv||{}).reduce((a,x)=>a+(x.st||0),0),'stelle nei minigiochi'],
 ['gio','Passo dopo passo','calendar',[3,20,100],s=>s.days.length,'giorni di gioco, anche non di fila'],
 ['mis','Uomo di parola','archive-research',[1,15,60],s=>s.c.mis||0,'giornate con le tre missioni compiute'],
 ['rev','Impara dagli errori','spell-book',[5,40,150],s=>s.c.rip||0,'errori ripassati dal quaderno'],
 ['ana','Analista','light-bulb',[1,10,40],s=>s.c.ana||0,'partite analizzate con Rocco'],
 ['elo','Ascesa','imperial-crown',[800,1400,2000],s=>s.elo0?0:Math.round(s.peak),'Elo massimo raggiunto'],
 ['tes','Tesoriere','gold-bar',[300,2000,8000],s=>s.c.oroTot||0,'monete guadagnate in tutto']];
IMPRESE[9][1]='Parola mantenuta';
export const LEGA=['','Bronzo','Argento','Oro'],MED=['med_lock','med_bronze','med_silver','med_gold'],PREMIO=[0,40,120,350];
export const grado=(s,i)=>{const v=i[4](s);return i[3].filter(x=>v>=x).length};
export function avatar(s,cls=''){const e=s.eq,inn=s.foto?`<img class="fo" src="${s.foto}" alt="">`:`<img class="fp" src="img/p/classico-w${['p','n','b','r','q','k'][s.faccia||0]}.webp" alt="">`;return`<span class="av ${cls}"><span class="tondo" style="background:${DRAPPI[e.bg][1]}">${inn}</span><img class="fr" src="img/ui/frame_${e.frame}.webp" alt="">${e.hat?`<img class="ht" src="img/ui/hat_${e.hat}.webp" alt="">`:''}</span>`}
export const oro=(k,c='')=>`<span class="oro ${c}"><img src="img/ui/coin.webp" alt="monete">${k}</span>`;
// ritaglio della foto: trascina e ingrandisci; resta solo sul telefono
export function ritaglia(file,host,done){const u=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);done(null)};im.onload=()=>{host.innerHTML=`<h2>Inquadra il viso</h2><p class="sm">Trascina per spostare. Riempi il cerchio con la faccia: così i copricapi cadono al posto giusto.</p><div class="rit"><canvas width="360" height="360"></canvas></div><label for="zm">Ingrandimento</label><input id="zm" type="range" min="100" max="500" value="100"><button class="btn red" id="ok">Usa questa foto</button><button class="btn gh" data-a="unsheet">Annulla</button>`;
  const c=host.querySelector('canvas'),x=c.getContext('2d'),b=360/Math.min(im.width,im.height);let z=1,px=0,py=0,d=null;const dis=()=>{const w=im.width*b*z,h=im.height*b*z;px=Math.max(-(w-360)/2,Math.min((w-360)/2,px));py=Math.max(-(h-360)/2,Math.min((h-360)/2,py));x.fillStyle='#222';x.fillRect(0,0,360,360);x.drawImage(im,180-w/2+px,180-h/2+py,w,h)};
  host.querySelector('#zm').oninput=e=>{const q=e.target.value/100;px*=q/z;py*=q/z;z=q;dis()};c.onpointerdown=e=>{d=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!d)return;const k=360/c.clientWidth;px+=(e.clientX-d[0])*k;py+=(e.clientY-d[1])*k;d=[e.clientX,e.clientY];dis()};c.onpointerup=c.onpointercancel=()=>d=null;dis();
  host.querySelector('#ok').onclick=()=>{const r=c.toDataURL('image/jpeg',.86);URL.revokeObjectURL(u);done(r)}};im.src=u}
