// Verifica il calcolo contro gli articoli del regolamento FIDE B.02
import * as E from '../www/elo.js';let n=0,bad=0;const eq=(a,b,m)=>{n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('ERRORE',m,'ottenuto',a,'atteso',b)}};
// 8.1.2, estremi di alcune fasce, per il più forte e il più debole
for(const[a,b,h]of[[0,3,.5],[4,10,.51],[47,53,.57],[92,98,.63],[146,153,.7],[198,206,.76],[236,245,.8],[291,302,.85],[345,357,.89],[358,374,.9],[375,391,.91],[392,400,.92]])for(const d of[a,b]){eq(E.expected(1500+d,1500),h,'PD H '+d);if(d>3)eq(E.expected(1500,1500+d),+(1-h).toFixed(2),'PD L '+d)}
eq(E.expected(1500,2300),.08,'regola dei 400 punti');eq(E.expected(2700,1900),1,'sopra 2650 la differenza conta tutta');eq(E.expected(2700,2280),.93,'2650+ differenza 420');
// 8.1.1
for(const[p,d]of[[1,800],[.99,677],[.83,273],[.75,193],[.66,117],[.5,0],[.49,-7],[.36,-102],[.25,-193],[.1,-366],[.01,-677],[0,-800]])eq(E.dp(p),d,'dp '+p);
// tabelle speculari
for(let i=1;i<50;i++)eq(E.dp(.5+i/100),-E.dp(.5-i/100),'simmetria');
// 8.2: 5 partite con media 1600 e 3 punti: Ra=(8000+3600)/7=1657,14; p=4/7=.57 -> 50; Ru=1707
const g=(o,s)=>({o,s});eq(E.initial([g(1500,1),g(1600,1),g(1700,1),g(1550,0),g(1650,0)]).r,1707,'Ru');
eq(E.initial(Array(5).fill(g(2500,1))).r,2200,'massimo iniziale 2200');eq(E.initial(Array(5).fill(g(1500,0))).ok,false,'zero punti');eq(E.initial(Array(4).fill(g(1500,1))).ok,false,'meno di 5');
// 8.3.3
eq([E.kFactor(0,1500),E.kFactor(30,1500),E.kFactor(30,2400),E.kFactor(99,2390,true),E.kFactor(50,2200,false,true),E.kFactor(50,2300,false,true)],[40,20,10,10,40,20],'K');
eq([E.kCap(40,17),E.kCap(40,18),E.kCap(20,35),E.kCap(20,36),E.kCap(10,71)],[40,38,20,19,9],'K x n <= 700');
// 8.3.2 e 8.3.4: 1500, K20: vince con 1600 (.36), patta con 1400 (.64), perde con 1500 (.5): .64-.14-.5=0
eq(E.change(1500,[g(1600,1),g(1400,.5),g(1500,0)],20).ch,0,'somma zero');eq(E.change(1500,[g(1500,1),g(1507,.5)],40).raw,20.4,'somma');
eq(E.change(1500,[g(1503,.5),g(1536,1)],10).ch,6,'5,5 -> 6');eq(E.change(1536,[g(1500,0)],10).ch,-6,'-5,5 -> -6');
// registro mensile
const D=(y,m,d)=>new Date(y,m-1,d,12).getTime(),R=E.nuovo();[[1500,1],[1600,1],[1700,1],[1550,0]].forEach(([o,s],i)=>E.gioca(R,o,s,'',D(2026,1,3+i)));eq(E.vivo(R).r,null,'4 partite: senza punteggio');E.gioca(R,1650,0,'',D(2026,1,20));eq(E.vivo(R).r,1707,'provvisorio');eq(R.r,null,'non ancora pubblicato');
E.gioca(R,1707,1,'',D(2026,2,2));eq([R.r,R.done,R.liste.length],[1707,5,1],'lista di febbraio');eq(E.vivo(R).r,1727,'K40 x .5');E.chiudi(R,D(2026,3,1));eq([R.r,R.done],[1727,6],'chiusura febbraio');
const Z=E.nuovo();for(let i=0;i<5;i++)E.gioca(Z,900,0,'',D(2026,1,3+i));eq(Z.pool.length,0,'8.2.1');
console.log(`${n} verifiche, ${bad} errori`);process.exitCode=bad?1:0;
