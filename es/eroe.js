// Personaggio, tesoro, bottega, imprese e cerimonie di premio
export const CORNICI={legno:['Roble',0],ferro:['Hierro forjado',120],bronzo:['Bronce',250],argento:['Plata',500],torre:['Piedra del Torreón',0,'torrione'],alloro:['Laurel',800],oro:['Oro y rubíes',1300],drago:['Escamas de dragón',2600,'drago']};
export const CAPI={'':['Nada',0],occhiali:['Gafas de erudito',80],monocolo:['Monóculo',150],giullare:['Gorro de bufón',220],corona_ferro:['Corona de hierro',380],elmo:['Yelmo de caballero',550],alloro:['Corona de laurel',700],mago:['Sombrero de mago',900,'astro'],corona:['Corona real',1600,'regina']};
export const PEZZI={torneo:['Staunton de torneo',0],classico:['Marfil y granza',0],piatti:['Dibujadas, de manual',0],legno:['Boj y nogal',250],marmo:['Mármol de corte',700],metallo:['Oro y hierro',1200],gemme:['Jade y amatista',1800]};
export const PIANI={torneo:['Arce y palisandro',0],quercia:['Roble y nogal',0],cuoio:['Pergamino y cuero',300],marmo:['Mármol y serpentina',650],notte:['Noche de plata',1000]};
export const TAVOLI={torneo:['Mesa de estudio',0],taverna:['Taberna',0],castello:['Sala del castillo',450],velluto:['Terciopelo real',900]};
export const DRAPPI={ardesia:['Pizarra','#34455c',0],robbia:['Granza','#8a2a1c',0],bosco:['Bosque','#33573a',40],oro:['Ocre','#a8752a',60],viola:['Púrpura','#5a2a5c',100],notte:['Noche','#141c38',100]};
export const REP={frame:['Marcos',CORNICI],hat:['Tocados',CAPI],bg:['Fondos',DRAPPI],set:['Piezas',PEZZI],piano:['Tableros',PIANI],tavolo:['Mesas',TAVOLI]};
export const EQ0={frame:'legno',hat:'',bg:'ardesia',set:'torneo',piano:'torneo',tavolo:'torneo'};
// [id, nome, icona, soglie bronzo/argento/oro, valore, spiegazione]
const n=x=>Object.keys(x).length;
export const IMPRESE=[
 ['lez','Estudiante del Reino','scroll-unfurled',[1,15,58],s=>n(s.done),'lecciones completadas'],
 ['eni','Cazador de problemas','crossed-swords',[10,100,500],s=>s.c.eni||0,'problemas resueltos'],
 ['fila','Mente lúcida','target-arrows',[5,12,25],s=>s.c.filaMax||0,'problemas seguidos sin errores'],
 ['vit','Vencedor','sword-clash',[1,10,50],s=>s.c.vit||0,'partidas ganadas'],
 ['ava','Matagigantes','dragon-head',[1,5,13],s=>n(s.beat),'rivales distintos vencidos en partida puntuada'],
 ['tor','Juego limpio','round-shield',[1,8,30],s=>s.c.pulite||0,'victorias sin ayudas ni rectificaciones'],
 ['ass','Asalto a las murallas','hourglass',[8,18,30],s=>s.rush||0,'problemas resueltos en un Asalto'],
 ['sva','Rey de la taberna','perspective-dice-six-faces-random',[3,9,27],s=>Object.values(s.sv||{}).reduce((a,x)=>a+(x.st||0),0),'estrellas en los minijuegos'],
 ['gio','Paso a paso','calendar',[3,20,100],s=>s.days.length,'días de juego, aunque no sean seguidos'],
 ['mis','Palabra cumplida','archive-research',[1,15,60],s=>s.c.mis||0,'días con las tres misiones cumplidas'],
 ['rev','Aprender de los errores','spell-book',[5,40,150],s=>s.c.rip||0,'errores repasados del cuaderno'],
 ['ana','Analista','light-bulb',[1,10,40],s=>s.c.ana||0,'partidas analizadas con Rocco'],
 ['elo','Ascenso','imperial-crown',[800,1400,2000],s=>s.elo0?0:Math.round(s.peak),'Elo máximo alcanzado'],
 ['tes','Tesorero','gold-bar',[300,2000,8000],s=>s.c.oroTot||0,'monedas ganadas en total']];
IMPRESE[9][1]='Palabra cumplida';
export const LEGA=['','Bronce','Plata','Oro'],MED=['med_lock','med_bronze','med_silver','med_gold'],PREMIO=[0,40,120,350];
export const grado=(s,i)=>{const v=i[4](s);return i[3].filter(x=>v>=x).length};
export function avatar(s,cls=''){const e=s.eq,inn=s.foto?`<img class="fo" src="${s.foto}" alt="">`:`<img class="fp" src="img/p/classico-w${['p','n','b','r','q','k'][s.faccia||0]}.webp" alt="">`;return`<span class="av ${cls}"><span class="tondo" style="background:${DRAPPI[e.bg][1]}">${inn}</span><img class="fr" src="img/ui/frame_${e.frame}.webp" alt="">${e.hat?`<img class="ht" src="img/ui/hat_${e.hat}.webp" alt="">`:''}</span>`}
export const oro=(k,c='')=>`<span class="oro ${c}"><img src="img/ui/coin.webp" alt="monedas">${k}</span>`;
// ritaglio della foto: trascina e ingrandisci; resta solo sul telefono
export function ritaglia(file,host,done){const u=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);done(null)};im.onload=()=>{host.innerHTML=`<h2>Encuadra la cara</h2><p class="sm">Arrastra para mover. Llena el círculo con la cara: así los tocados caen en su sitio.</p><div class="rit"><canvas width="360" height="360"></canvas></div><label for="zm">Ampliación</label><input id="zm" type="range" min="100" max="500" value="100"><button class="btn red" id="ok">Usar esta foto</button><button class="btn gh" data-a="unsheet">Cancelar</button>`;
  const c=host.querySelector('canvas'),x=c.getContext('2d'),b=360/Math.min(im.width,im.height);let z=1,px=0,py=0,d=null;const dis=()=>{const w=im.width*b*z,h=im.height*b*z;px=Math.max(-(w-360)/2,Math.min((w-360)/2,px));py=Math.max(-(h-360)/2,Math.min((h-360)/2,py));x.fillStyle='#222';x.fillRect(0,0,360,360);x.drawImage(im,180-w/2+px,180-h/2+py,w,h)};
  host.querySelector('#zm').oninput=e=>{const q=e.target.value/100;px*=q/z;py*=q/z;z=q;dis()};c.onpointerdown=e=>{d=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!d)return;const k=360/c.clientWidth;px+=(e.clientX-d[0])*k;py+=(e.clientY-d[1])*k;d=[e.clientX,e.clientY];dis()};c.onpointerup=c.onpointercancel=()=>d=null;dis();
  host.querySelector('#ok').onclick=()=>{const r=c.toDataURL('image/jpeg',.86);URL.revokeObjectURL(u);done(r)}};im.src=u}
