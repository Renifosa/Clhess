import {Chess,PN} from './board.js';import {score,win} from './engine.js';
const M={K:'R',Q:'D',R:'T',B:'A',N:'C'};export const LET=M;
export const it=s=>s?s.replace(/[KQRBN]/g,c=>M[c]):'';
const V={p:1,n:3,b:3,r:5,q:9,k:50};
const ART={p:'il pedone',n:'il Cavallo',b:'l\'Alfiere',r:'la Torre',q:'la Donna',k:'il Re'};
export const toSan=(fen,u)=>{try{const c=new Chess(fen);return c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san}catch{return u}};
export const lineSan=(fen,pv,n=4)=>{const c=new Chess(fen),o=[];for(const u of pv.slice(0,n)){try{o.push(it(c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san))}catch{break}}return o.join(' ')};
export function classify(loss,isBest){if(isBest)return'best';if(loss<2)return'great';if(loss<5)return'good';if(loss<10)return'ok';if(loss<20)return'inacc';if(loss<30)return'mist';return'blun'}
export const CL={best:['Migliore','#8fbf6a'],great:['Ottima','#8fbf6a'],good:['Buona','#a9b88a'],ok:['Discreta','#b9b49c'],inacc:['Imprecisione','#e3b341'],mist:['Errore','#e08a3c'],blun:['Svista grave','#d9503f']};
export const accuracy=ls=>ls.length?Math.round(ls.reduce((a,l)=>a+Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669)),0)/ls.length):0;
// Perché una mossa funziona: osserva la posizione dopo la mossa
export function why(fen,u){const c=new Chess(fen);let m;try{m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})}catch{return''}
  if(c.isCheckmate())return'dà scacco matto';
  const opp=c.turn(),me=opp==='w'?'b':'w',r=[];
  if(m.promotion)r.push('promuove il pedone');
  if(m.captured){const free=!c.isAttacked(m.to,opp);if(free)r.push(`cattura ${ART[m.captured]} in ${m.to} senza dare nulla in cambio`);else if(V[m.captured]>V[m.piece])r.push(`cattura ${ART[m.captured]} con un pezzo che vale meno`);else r.push(`cattura ${ART[m.captured]} in ${m.to}`)}
  const hit=[];for(const row of c.board())for(const q of row)if(q&&q.color===opp&&c.attackers(q.square,me).includes(m.to)){const def=c.isAttacked(q.square,opp);if(q.type==='k'||V[q.type]>V[m.piece]||(!def&&q.type!=='p'))hit.push(q)}
  if(hit.length>1)r.push('attacca insieme '+hit.slice(0,2).map(q=>ART[q.type]).join(' e '));
  else if(c.inCheck())r.push('dà scacco');
  else if(hit.length===1&&!m.captured)r.push(`minaccia ${ART[hit[0].type]} in ${hit[0].square}`);
  if(m.isKingsideCastle()||m.isQueensideCastle())r.push('mette il Re al sicuro');
  const was=new Chess(fen);if(was.isAttacked(m.from,opp)&&!c.isAttacked(m.to,opp)&&m.piece!=='p'&&!r.length)r.push(`salva ${ART[m.piece]}, che era sotto attacco`);
  if(!r.length&&(m.piece==='n'||m.piece==='b')&&/[18]/.test(m.from[1]))r.push('sviluppa un pezzo');
  if(!r.length&&m.piece==='p'&&/[de][45]/.test(m.to))r.push('occupa il centro');
  return r.slice(0,2).join(' e ')}
// Commento a una mossa sbagliata: before/after sono analisi (after dal punto di vista dell'avversario)
export function critique(fen,u,before,after){const s0=score(before.lines[0]),s1=-score(after.lines[0]);const loss=Math.max(0,win(s0)-win(s1));const isBest=before.lines[0]&&before.lines[0].pv[0]===u;
  const cls=classify(loss,isBest);let t='';const c=new Chess(fen);c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});const f2=c.fen(),rep=after.lines[0]&&after.lines[0].pv[0];
  if(loss>=10&&rep){const mt=after.lines[0].mate;if(mt>0)t=mt===1?`Così subisci matto subito: ${it(toSan(f2,rep))}.`:`Così l'avversario ha un matto forzato in ${mt}.`;
    else{const w=why(f2,rep);t=`Dopo ${it(toSan(f2,rep))} l'avversario ${w||'migliora nettamente la sua posizione'}.`}
    if(before.lines[0].mate>0)t=`Avevi un matto in ${before.lines[0].mate}! `+t}
  return{loss,cls,t,rep,best:before.lines[0]&&before.lines[0].pv[0]}}
export const THEME={mateIn1:['Matto in 1','tat','Guarda tutti gli scacchi possibili.'],mateIn2:['Matto in 2','cal','Prima gli scacchi, poi le mosse che tolgono case al Re.'],mateIn3:['Matto in 3','cal','Segui solo risposte forzate.'],hangingPiece:['Pezzo in presa','tat','Qualcosa è indifeso.'],fork:['Forchetta','tat','Cerca una mossa che attacca due pezzi.'],pin:['Inchiodatura','tat','Un pezzo non può muoversi: approfittane.'],skewer:['Infilata','tat','Davanti il pezzo prezioso, dietro il premio.'],discoveredAttack:['Attacco di scoperta','tat','Quale pezzo ne nasconde un altro?'],doubleCheck:['Scacco doppio','tat','Due scacchi insieme obbligano il Re a muoversi.'],backRankMate:['Matto del corridoio','tat','Il Re è murato dai suoi pedoni.'],smotheredMate:['Matto affogato','tat','Il Cavallo dà matto a un Re soffocato.'],capturingDefender:['Eliminare il difensore','tat','Chi tiene insieme la difesa?'],trappedPiece:['Pezzo in trappola','tat','Un pezzo nemico non ha vie di fuga.'],deflection:['Deviazione','tat','Distrai il pezzo che difende.'],attraction:['Attrazione','tat','Trascina un pezzo su una casa cattiva.'],intermezzo:['Mossa intermedia','cal','Non riprendere per riflesso.'],interference:['Interferenza','cal','Spezza una linea di difesa.'],clearance:['Sgombero','cal','Libera una casa o una linea.'],zugzwang:['Zugzwang','fin','Lascia la mossa all\'avversario.'],quietMove:['Mossa quieta','cal','Non serve uno scacco.'],sacrifice:['Sacrificio','cal','Dai materiale per qualcosa di più.'],defensiveMove:['Difesa','dif','Una sola mossa tiene la posizione.'],pawnEndgame:['Finale di pedoni','fin','Conta i tempi.'],rookEndgame:['Finale di Torre','fin','Torre attiva, Re attivo.'],bishopEndgame:['Finale di Alfiere','fin','Guarda i colori delle case.'],knightEndgame:['Finale di Cavallo','fin','Il pedone lontano è forte.'],queenEndgame:['Finale di Donna','fin','Attento ai perpetui.'],advancedPawn:['Pedone avanzato','fin','Un pedone vicino alla promozione.'],promotion:['Promozione','fin','Fai arrivare il pedone.'],attackingF2F7:['Attacco a f2/f7','ape','Il punto debole vicino al Re.'],exposedKing:['Re esposto','cal','Il Re nemico è senza riparo.'],kingsideAttack:['Attacco al Re','cal','Porta tutti contro l\'arrocco.'],xRayAttack:['Raggi X','tat','Un pezzo agisce attraverso un altro.'],opening:['Apertura','ape','Un errore nelle prime mosse.']};
export {ART};
