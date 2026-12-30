// Regolamento FIDE B.02, in vigore dal 1/3/2024 con la modifica del 1/10/2025 (art. 8.3.1).
// https://handbook.fide.com/chapter/B022024
// 8.1.2: differenza di punteggio -> probabilità
const T=[3,10,17,25,32,39,46,53,61,68,76,83,91,98,106,113,121,129,137,145,153,162,170,179,188,197,206,215,225,235,245,256,267,278,290,302,315,328,344,357,374,391,411,432,456,484,517,559,619,735];
// 8.1.1: percentuale di punti (da .50 a 1.0) -> differenza dp
const DP=[0,7,14,21,29,36,43,50,57,65,72,80,87,95,102,110,117,125,133,141,149,158,166,175,184,193,202,211,220,230,240,251,262,273,284,296,309,322,336,351,366,383,401,422,444,470,501,538,589,677,800];
export const dp=p=>{const c=Math.round(p*100);return c>=50?DP[c-50]:-DP[50-c]};
const half=x=>Math.sign(x)*Math.floor(Math.abs(x)+.5+1e-9); // 0,5 si arrotonda lontano da zero (8.3.4)
export const diff=(me,opp)=>{const d=me-opp;return me<2650?Math.max(-400,Math.min(400,d)):d};
export function expected(me,opp){const d=diff(me,opp),a=Math.round(Math.abs(d));let i=T.findIndex(x=>a<=x);if(i<0)i=50;const h=(50+i)/100;return d>=0?h:+(1-h).toFixed(2)}
// 8.3.3: K. done = partite in periodi già chiusi; top = ha già avuto un punteggio pubblicato >= 2400
export function kFactor(done,rating,top=false,under18=false){if(top||rating>=2400)return 10;if(done<30)return 40;if(under18&&rating<2300)return 40;return 20}
export const kCap=(k,n)=>k*n>700?Math.floor(700/n):k;
// 8.2: primo punteggio, con due avversari virtuali da 1800 pareggiati
export function initial(games){const n=games.length,s=games.reduce((a,g)=>a+g.s,0);if(n<5)return{ok:false,n,why:'poche'};if(!s)return{ok:false,n,why:'zero'};
  const ra=(games.reduce((a,g)=>a+g.o,0)+3600)/(n+2),p=(s+1)/(n+2),d=dp(p);return{ok:true,n,s,ra,p,d,r:Math.min(2200,half(ra+d))}}
// 8.3: variazione di un periodo
export function change(r,games,k0){const n=games.length,k=n?kCap(k0,n):k0,rows=games.map(g=>{const e=expected(r,g.o);return{...g,D:r-g.o,d:diff(r,g.o),e,x:+(g.s-e).toFixed(2)}}),sum=+rows.reduce((a,g)=>a+g.x,0).toFixed(2),raw=+(sum*k).toFixed(2),ch=half(raw);return{rows,sum,k,k0,raw,ch,r:r+ch}}
// ── Registro del giocatore: liste mensili come quelle ufficiali ──
export const per=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const months=(a,b)=>{const[x,y]=a.split('-').map(Number),[z,w]=b.split('-').map(Number);return(z-x)*12+w-y};
export const nuovo=()=>({r:null,done:0,top:false,per:null,g:[],pool:[],liste:[],nato:0});
const u18=(R,p)=>!!R.nato&&+p.slice(0,4)-R.nato<=18;
// chiude i periodi passati
export function chiudi(R,now=Date.now()){const p=per(now);if(!R.per)R.per=p;if(R.per===p)return false;
  if(R.r==null){R.pool=R.pool.filter(g=>months(per(g.t),R.per)<=26);const I=initial(R.pool);
    if(I.ok){R.liste.push({p:R.per,tipo:'iniziale',games:R.pool,...I});R.r=I.r;R.done=R.pool.length;R.pool=[]}else if(I.why==='zero')R.pool=[]}
  else if(R.g.length){const c=change(R.r,R.g,kFactor(R.done,R.r,R.top,u18(R,R.per)));R.liste.push({p:R.per,tipo:'periodo',da:R.r,games:R.g,...c});R.r=c.r;R.done+=R.g.length;R.g=[]}
  if(R.r>=2400)R.top=true;R.per=p;return true}
export function gioca(R,o,s,nome,now=Date.now()){chiudi(R,now);const g={t:now,o,s,n:nome};(R.r==null?R.pool:R.g).push(g);if(R.r==null&&R.pool.length===5&&!R.pool.some(x=>x.s))R.pool=[]}
// punteggio che uscirebbe se la lista fosse pubblicata adesso
export function vivo(R){if(R.r==null){const I=initial(R.pool);return{r:I.ok?I.r:null,I,n:R.pool.length}}const c=change(R.r,R.g,kFactor(R.done,R.r,R.top,u18(R,R.per||per(Date.now()))));return{r:c.r,c,n:R.g.length}}
export const seVinco=(R,o,s)=>{const c=JSON.parse(JSON.stringify(R)),a=vivo(c).r;gioca(c,o,s,'');const b=vivo(c).r;return a==null||b==null?null:b-a};
// per il rating degli enigmi: stessa formula, partita per partita
export function delta(me,opp,score,k){const e=expected(me,opp);return{e,k,d:+(k*(score-e)).toFixed(1)}}
