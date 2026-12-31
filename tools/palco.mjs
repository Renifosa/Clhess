// Controlla che ogni spiegazione abbia le sue battute, uguali nelle tre lingue, e che le mosse mostrate partano da un pezzo e siano possibili
import {frasi,BATTUTE,battute} from '../www/palco.js';import {Chess} from '../www/chess.js';
const L=[];for(const k of['','en/','es/'])L.push((await import(`../www/${k}lessons.js`)).REGIONS);let e=0,n=0;const err=(...x)=>{e++;console.log(...x)},usate=new Set;
const leggi=f=>{const p={};f.split(' ')[0].split('/').forEach((r,y)=>{let x=0;for(const c of r)if(+c)x+=+c;else p['abcdefgh'[x++]+(8-y)]=c});return p};
L[0].forEach((r,i)=>r.L.forEach((l,j)=>l.s.forEach((s,k)=>{if(s.t!=='say')return;const id=l.id+'.'+k,q=L.map(z=>frasi(z[i].L[j].s[k].x).length);n++;usate.add(id);
 if(!BATTUTE[id]){if(q[0]>1)err(id,'senza battute');return}if(new Set(q).size>1||BATTUTE[id].length!==q[0])err(id,'frasi',q.join(),'battute',BATTUTE[id].length);
 let p;for(const b of battute({...s,k:id})){const base=leggi(b.f);if(!b.piu)p={...base};let fen=b.f,ch=null;
  if(!b.piu)try{ch=new Chess(fen)}catch{}
  for(const u of b.g){if(u==='<'){p={...base};try{ch=ch&&new Chess(fen)}catch{ch=null}continue}
   for(const m of u.split('+')){const a=m.slice(0,2),z=m.slice(2,4);if(!p[a])err(id,'nessun pezzo in',a,b.g.join(' '));p[z]=p[a];delete p[a]}
   if(ch){const m=u.split('+')[0];const t=ch.fen().split(' ');t[1]=ch.get(m.slice(0,2))?.color||t[1];t[3]='-';try{const c2=new Chess(t.join(' '));c2.move({from:m.slice(0,2),to:m.slice(2,4)});ch=c2}catch(x){err(id,'mossa impossibile',u,'in',t[0])}}}
  for(const[a,z]of b.a)if(!p[a]&&!/^(quadrato|triangolo|cavallo)\.0$/.test(id))err(id,'freccia da casa vuota',a+z);}})));
for(const k in BATTUTE)if(!usate.has(k))err('battuta mai usata',k);console.log('spiegazioni',n,'errori',e);process.exitCode=e?1:0;
