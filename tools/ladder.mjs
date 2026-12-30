import {E} from './engcheck.mjs';import {Chess} from '../www/chess.js';import fs from 'fs';
const src=fs.readFileSync('www/engine.js','utf8');
const pickWeak=new Function(src.match(/export const score=.*;/)[0].replace('export','')+src.slice(src.indexOf('export function pickWeak')).split('\nexport async')[0].replace('export','')+';return pickWeak')();
const cfg=e=>['depth 5',20];
const mv=async(en,fen,elo)=>{if(elo>=1400)return(await en.go(fen,'movetime 60',{elo})).best;const[d,m]=cfg(elo);const r=await en.go(fen,d,{multipv:m});return pickWeak(r.lines,elo)};
const pairs=[[400,550],[550,750],[750,950],[950,1100],[1100,1250],[1250,1400]],N=50,res={},jobs=[];for(let i=0;i<N;i++)for(const p of pairs)jobs.push([p,i]);
const t0=Date.now();
await Promise.all([...Array(12)].map(async()=>{const en=new E();let j;while((j=jobs.shift())&&Date.now()-t0<45000){const[[a,b],i]=j;const c=new Chess();const wA=i%2;while(!c.isGameOver()&&c.history().length<160){const lo=(c.turn()=='w')==!!wA;const m=await mv(en,c.fen(),lo?a:b);c.move(m)}
 let s=.5;if(c.isCheckmate())s=((c.turn()=='w')==!!wA)?0:1;else if(!c.isGameOver()){const v=(await en.go(c.fen(),'depth 8')).lines[0].s*(((c.turn()=='w')==!!wA)?1:-1);s=v>300?1:v<-300?0:.5}
 (res[a+'v'+b]??=[]).push(s)}en.end()}));
for(const k in res){const r=res[k],p=r.reduce((a,b)=>a+b,0)/r.length;console.log(k,'score basso',p.toFixed(2),'n',r.length,'diff~',Math.round(-400*Math.log10(Math.max(.01,p)/(1-Math.min(.99,p)))))}
console.log((Date.now()-t0)/1000+'s')
