import {Chess,PN} from '../board.js';import {score,win} from '../engine.js';
const M={K:'K',Q:'Q',R:'R',B:'B',N:'N'};export const LET=M;
export const it=s=>s?s.replace(/[KQRBN]/g,c=>M[c]):'';
const V={p:1,n:3,b:3,r:5,q:9,k:50};
const ART={p:'the pawn',n:'the knight',b:'the bishop',r:'the rook',q:'the queen',k:'the king'};
export const toSan=(fen,u)=>{try{const c=new Chess(fen);return c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san}catch{return u}};
export const lineSan=(fen,pv,n=4)=>{const c=new Chess(fen),o=[];for(const u of pv.slice(0,n)){try{o.push(it(c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san))}catch{break}}return o.join(' ')};
export function classify(loss,isBest){if(isBest)return'best';if(loss<2)return'great';if(loss<5)return'good';if(loss<10)return'ok';if(loss<20)return'inacc';if(loss<30)return'mist';return'blun'}
export const CL={best:['Best','#8fbf6a'],great:['Excellent','#8fbf6a'],good:['Good','#a9b88a'],ok:['Fair','#b9b49c'],inacc:['Inaccuracy','#e3b341'],mist:['Mistake','#e08a3c'],blun:['Blunder','#d9503f']};
export const accuracy=ls=>ls.length?Math.round(ls.reduce((a,l)=>a+Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669)),0)/ls.length):0;
// Perché una mossa funziona: osserva la posizione dopo la mossa
export function why(fen,u){const c=new Chess(fen);let m;try{m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})}catch{return''}
  if(c.isCheckmate())return'gives checkmate';
  const opp=c.turn(),me=opp==='w'?'b':'w',r=[];
  if(m.promotion)r.push('promotes the pawn');
  if(m.captured){const free=!c.isAttacked(m.to,opp);if(free)r.push(`captures ${ART[m.captured]} on ${m.to} and gives nothing in return`);else if(V[m.captured]>V[m.piece])r.push(`captures ${ART[m.captured]} with a less valuable piece`);else r.push(`captures ${ART[m.captured]} on ${m.to}`)}
  const hit=[];for(const row of c.board())for(const q of row)if(q&&q.color===opp&&c.attackers(q.square,me).includes(m.to)){const def=c.isAttacked(q.square,opp);if(q.type==='k'||V[q.type]>V[m.piece]||(!def&&q.type!=='p'))hit.push(q)}
  if(hit.length>1)r.push('attacks both '+hit.slice(0,2).map(q=>ART[q.type]).join(' and '));
  else if(c.inCheck())r.push('gives check');
  else if(hit.length===1&&!m.captured)r.push(`threatens ${ART[hit[0].type]} on ${hit[0].square}`);
  if(m.isKingsideCastle()||m.isQueensideCastle())r.push('brings the king to safety');
  const was=new Chess(fen);if(was.isAttacked(m.from,opp)&&!c.isAttacked(m.to,opp)&&m.piece!=='p'&&!r.length)r.push(`saves ${ART[m.piece]}, which was under attack`);
  if(!r.length&&(m.piece==='n'||m.piece==='b')&&/[18]/.test(m.from[1]))r.push('develops a piece');
  if(!r.length&&m.piece==='p'&&/[de][45]/.test(m.to))r.push('takes the center');
  return r.slice(0,2).join(' and ')}
// Commento a una mossa sbagliata: before/after sono analisi (after dal punto di vista dell'avversario)
export function critique(fen,u,before,after){const s0=score(before.lines[0]),s1=-score(after.lines[0]);const loss=Math.max(0,win(s0)-win(s1));const isBest=before.lines[0]&&before.lines[0].pv[0]===u;
  const cls=classify(loss,isBest);let t='';const c=new Chess(fen);c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});const f2=c.fen(),rep=after.lines[0]&&after.lines[0].pv[0];
  if(loss>=10&&rep){const mt=after.lines[0].mate;if(mt>0)t=mt===1?`This allows mate at once: ${it(toSan(f2,rep))}.`:`This gives your opponent a forced mate in ${mt}.`;
    else{const w=why(f2,rep);t=`After ${it(toSan(f2,rep))} your opponent ${w||'clearly improves the position'}.`}
    if(before.lines[0].mate>0)t=`You had a mate in ${before.lines[0].mate}! `+t}
  return{loss,cls,t,rep,best:before.lines[0]&&before.lines[0].pv[0]}}
export const THEME={mateIn1:['Mate in 1','tat','Look at every possible check.'],mateIn2:['Mate in 2','cal','First the checks, then the moves that take squares from the king.'],mateIn3:['Mate in 3','cal','Follow only forced replies.'],hangingPiece:['Hanging piece','tat','Something is undefended.'],fork:['Fork','tat','Look for a move that attacks two pieces.'],pin:['Pin','tat','A piece can’t move: take advantage.'],skewer:['Skewer','tat','The precious piece in front, the prize behind.'],discoveredAttack:['Discovered attack','tat','Which piece hides another?'],doubleCheck:['Double check','tat','Two checks together force the king to move.'],backRankMate:['Back-rank mate','tat','The king is walled in by his pawns.'],smotheredMate:['Smothered mate','tat','The knight mates a suffocated king.'],capturingDefender:['Removing the defender','tat','Who is holding the defense together?'],trappedPiece:['Trapped piece','tat','An enemy piece has no way out.'],deflection:['Deflection','tat','Distract the defending piece.'],attraction:['Attraction','tat','Drag a piece to a bad square.'],intermezzo:['In-between move','cal','Don’t recapture by reflex.'],interference:['Interference','cal','Break a line of defense.'],clearance:['Clearance','cal','Free a square or a line.'],zugzwang:['Zugzwang','fin','Leave the move to your opponent.'],quietMove:['Quiet move','cal','You don’t need a check.'],sacrifice:['Sacrifice','cal','Give material for something more.'],defensiveMove:['Defense','dif','Only one move holds the position.'],pawnEndgame:['Pawn endgame','fin','Count the moves.'],rookEndgame:['Rook endgame','fin','Active rook, active king.'],bishopEndgame:['Bishop endgame','fin','Look at the colors of the squares.'],knightEndgame:['Knight endgame','fin','The outside pawn is strong.'],queenEndgame:['Queen endgame','fin','Watch out for perpetual check.'],advancedPawn:['Advanced pawn','fin','A pawn close to promotion.'],promotion:['Promotion','fin','Get the pawn there.'],attackingF2F7:['Attack on f2/f7','ape','The weak point near the king.'],exposedKing:['Exposed king','cal','The enemy king has no shelter.'],kingsideAttack:['Attack on the king','cal','Bring everyone against the castled king.'],xRayAttack:['X-rays','tat','A piece acts through another.'],opening:['Opening','ape','A mistake in the first moves.']};
export {ART};
