import {Chess,PN} from '../board.js';import {score,win} from '../engine.js';
const M={K:'R',Q:'D',R:'T',B:'A',N:'C'};export const LET=M;
export const it=s=>s?s.replace(/[KQRBN]/g,c=>M[c]):'';
const V={p:1,n:3,b:3,r:5,q:9,k:50};
const ART={p:'el peón',n:'el caballo',b:'el alfil',r:'la torre',q:'la dama',k:'el rey'};
export const toSan=(fen,u)=>{try{const c=new Chess(fen);return c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san}catch{return u}};
export const lineSan=(fen,pv,n=4)=>{const c=new Chess(fen),o=[];for(const u of pv.slice(0,n)){try{o.push(it(c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san))}catch{break}}return o.join(' ')};
export function classify(loss,isBest){if(isBest)return'best';if(loss<2)return'great';if(loss<5)return'good';if(loss<10)return'ok';if(loss<20)return'inacc';if(loss<30)return'mist';return'blun'}
export const CL={best:['La mejor','#8fbf6a'],great:['Excelente','#8fbf6a'],good:['Buena','#a9b88a'],ok:['Aceptable','#b9b49c'],inacc:['Imprecisión','#e3b341'],mist:['Error','#e08a3c'],blun:['Error grave','#d9503f']};
export const accuracy=ls=>ls.length?Math.round(ls.reduce((a,l)=>a+Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669)),0)/ls.length):0;
// Perché una mossa funziona: osserva la posizione dopo la mossa
export function why(fen,u){const c=new Chess(fen);let m;try{m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})}catch{return''}
  if(c.isCheckmate())return'da jaque mate';
  const opp=c.turn(),me=opp==='w'?'b':'w',r=[];
  if(m.promotion)r.push('corona el peón');
  if(m.captured){const free=!c.isAttacked(m.to,opp);if(free)r.push(`captura ${ART[m.captured]} en ${m.to} sin dar nada a cambio`);else if(V[m.captured]>V[m.piece])r.push(`captura ${ART[m.captured]} con una pieza que vale menos`);else r.push(`captura ${ART[m.captured]} en ${m.to}`)}
  const hit=[];for(const row of c.board())for(const q of row)if(q&&q.color===opp&&c.attackers(q.square,me).includes(m.to)){const def=c.isAttacked(q.square,opp);if(q.type==='k'||V[q.type]>V[m.piece]||(!def&&q.type!=='p'))hit.push(q)}
  if(hit.length>1)r.push('ataca a la vez '+hit.slice(0,2).map(q=>ART[q.type]).join(' y '));
  else if(c.inCheck())r.push('da jaque');
  else if(hit.length===1&&!m.captured)r.push(`amenaza ${ART[hit[0].type]} en ${hit[0].square}`);
  if(m.isKingsideCastle()||m.isQueensideCastle())r.push('pone el rey a salvo');
  const was=new Chess(fen);if(was.isAttacked(m.from,opp)&&!c.isAttacked(m.to,opp)&&m.piece!=='p'&&!r.length)r.push(`salva ${ART[m.piece]}, que estaba bajo ataque`);
  if(!r.length&&(m.piece==='n'||m.piece==='b')&&/[18]/.test(m.from[1]))r.push('desarrolla una pieza');
  if(!r.length&&m.piece==='p'&&/[de][45]/.test(m.to))r.push('ocupa el centro');
  return r.slice(0,2).join(' y ')}
// Commento a una mossa sbagliata: before/after sono analisi (after dal punto di vista dell'avversario)
export function critique(fen,u,before,after){const s0=score(before.lines[0]),s1=-score(after.lines[0]);const loss=Math.max(0,win(s0)-win(s1));const isBest=before.lines[0]&&before.lines[0].pv[0]===u;
  const cls=classify(loss,isBest);let t='';const c=new Chess(fen);c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});const f2=c.fen(),rep=after.lines[0]&&after.lines[0].pv[0];
  if(loss>=10&&rep){const mt=after.lines[0].mate;if(mt>0)t=mt===1?`Así recibes mate enseguida: ${it(toSan(f2,rep))}.`:`Así el rival tiene mate forzado en ${mt}.`;
    else{const w=why(f2,rep);t=`Tras ${it(toSan(f2,rep))} el rival ${w||'mejora claramente su posición'}.`}
    if(before.lines[0].mate>0)t=`Tenías mate en ${before.lines[0].mate}! `+t}
  return{loss,cls,t,rep,best:before.lines[0]&&before.lines[0].pv[0]}}
export const THEME={mateIn1:['Mate en 1','tat','Mira todos los jaques posibles.'],mateIn2:['Mate en 2','cal','Primero los jaques, luego las jugadas que quitan casillas al rey.'],mateIn3:['Mate en 3','cal','Sigue solo respuestas forzadas.'],hangingPiece:['Pieza indefensa','tat','Algo está indefenso.'],fork:['Horquilla','tat','Busca una jugada que ataque dos piezas.'],pin:['Clavada','tat','Una pieza no puede moverse: aprovéchalo.'],skewer:['Enfilada','tat','Delante la pieza valiosa, detrás el premio.'],discoveredAttack:['Ataque a la descubierta','tat','¿Qué pieza esconde a otra?'],doubleCheck:['Jaque doble','tat','Dos jaques a la vez obligan al rey a moverse.'],backRankMate:['Mate del pasillo','tat','El rey está emparedado por sus peones.'],smotheredMate:['Mate de la coz','tat','El caballo da mate a un rey asfixiado.'],capturingDefender:['Eliminar al defensor','tat','¿Quién sostiene la defensa?'],trappedPiece:['Pieza atrapada','tat','Una pieza enemiga no tiene escapatoria.'],deflection:['Desviación','tat','Distrae a la pieza que defiende.'],attraction:['Atracción','tat','Arrastra una pieza a una casilla mala.'],intermezzo:['Jugada intermedia','cal','No recaptures por reflejo.'],interference:['Interferencia','cal','Corta una línea de defensa.'],clearance:['Despeje','cal','Libera una casilla o una línea.'],zugzwang:['Zugzwang','fin','Deja la jugada al rival.'],quietMove:['Jugada tranquila','cal','No hace falta un jaque.'],sacrifice:['Sacrificio','cal','Da material a cambio de algo más.'],defensiveMove:['Defensa','dif','Una sola jugada sostiene la posición.'],pawnEndgame:['Final de peones','fin','Cuenta los tiempos.'],rookEndgame:['Final de torre','fin','Torre activa, rey activo.'],bishopEndgame:['Final de alfil','fin','Mira los colores de las casillas.'],knightEndgame:['Final de caballo','fin','El peón alejado es fuerte.'],queenEndgame:['Final de dama','fin','Cuidado con los perpetuos.'],advancedPawn:['Peón avanzado','fin','Un peón cerca de coronar.'],promotion:['Coronación','fin','Haz llegar al peón.'],attackingF2F7:['Ataque a f2/f7','ape','El punto débil junto al rey.'],exposedKing:['Rey expuesto','cal','El rey enemigo está sin refugio.'],kingsideAttack:['Ataque al rey','cal','Lleva a todos contra el enroque.'],xRayAttack:['Rayos X','tat','Una pieza actúa a través de otra.'],opening:['Apertura','ape','Un error en las primeras jugadas.']};
export {ART};
