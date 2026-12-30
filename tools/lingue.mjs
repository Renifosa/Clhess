// Genera www/en e www/es dai sorgenti italiani in www/ e dalle tabelle in lingue/
// tabella: italiano|english|español   ( _ a inizio o fine = spazio esatto, ~ = testo vuoto )
import fs from 'fs';import {pezzi,interessa} from './testi.mjs';
const C=JSON.parse(fs.readFileSync('lingue/config.json','utf8'));let err=0;
const T=[new Map,new Map],usate=new Set,sp=s=>s.replace(/^_|_$/g,' ');
for(const f of C.tabelle)for(const l of fs.readFileSync('lingue/'+f,'utf8').split('\n')){if(!l.trim()||l.startsWith('//'))continue;const r=l.replace(/\r$/,'').split('|');if(r.length!==3){err++;console.log('ERR campi',f,l.slice(0,90));continue}const k=sp(r[0]);[0,1].forEach(i=>T[i].set(k,r[i+1]))}
const P=fs.existsSync('lingue/patch.json')?JSON.parse(fs.readFileSync('lingue/patch.json','utf8')):[];
const IT=/[àèéìòù]|\b(il|lo|gli|della|dello|degli|delle|nella|sono|che|non|una|per|con|più|alla|questo|questa|tuo|tua|hai|partita|partite|mossa|mosse|scheda|storia|storie|scacchi)\b/i;
['en','es'].forEach((L,i)=>{fs.mkdirSync('www/'+L,{recursive:true});const manca=new Set;
 for(const m of C.moduli){let s=fs.readFileSync(`www/${m}.js`,'utf8');
  for(const p of P.filter(p=>p.f===m)){if(!s.includes(p.it)){err++;console.log('ERR patch',m,p.it.slice(0,60));continue}s=s.split(p.it).join(p[L]??p.x)}
  for(const [a,b,x] of pezzi(s).sort((a,b)=>b[0]-a[0])){const k=x.replace(/\\'/g,"'").replace(/\\n/g,'\n'),t=k.trim();let v=T[i].get(k),raw=v!==undefined;if(!raw)v=T[i].get(t);if(v===undefined){if(interessa(x)&&!C.ignora.some(r=>new RegExp(r).test(t)))manca.add(m+': '+x);continue}
   usate.add(raw?k:t);v=v==='~'?'':v[0]==='^'?sp(v.slice(1)):raw&&/^_|_$/.test(v)?sp(v):raw&&k===t?v:(k.match(/^\s*/)[0]+v.trim()+k.match(/\s*$/)[0]);v=v.replace(/'/g,'’').replace(/`/g,'’');s=s.slice(0,a)+v+s.slice(b)}
  s=s.replace(/from '\.\/([\w]+)\.js'/g,(q,n)=>C.moduli.includes(n)||C.propri.includes(n)?q:`from '../${n}.js'`);
  fs.writeFileSync(`www/${L}/${m}.js`,s)}
 if(manca.size){err+=manca.size;console.log(L,'mancano',manca.size);if(i===0||process.argv.includes('-v'))for(const x of manca)console.log('  '+x)}});
const nu=[...T[0].keys()].filter(k=>!usate.has(k)&&!usate.has(k.trim()));if(nu.length)console.log('righe mai usate',nu.length,nu.slice(0,40).join(' ¦ '));
console.log('errori',err);if(err)process.exitCode=1;
