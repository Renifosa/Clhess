// Formule FIDE Handbook B.02 (regolamento in vigore dal 1/3/2024, regola dei 400 punti dal 1/10/2025)
const T=[3,10,17,25,32,39,46,53,61,68,76,83,91,98,106,113,121,129,137,145,153,162,170,179,188,197,206,215,225,235,245,256,267,278,290,302,315,328,344,357,374,391,411,432,456,484,517,559,619,735];
export function expected(me,opp){
  let d=me-opp; if(me<2650) d=Math.max(-400,Math.min(400,d));
  const a=Math.round(Math.abs(d)); let i=T.findIndex(x=>a<=x); if(i<0)i=50;
  const h=(50+i)/100; return d>=0?h:+(1-h).toFixed(2);
}
export function kFactor(games,rating,peak=rating,under18=false){
  if(games<30) return 40;
  if(under18&&rating<2300) return 40;
  if(peak>=2400) return 10;
  return 20;
}
export function delta(me,opp,score,k){const e=expected(me,opp);return{e,k,d:+(k*(score-e)).toFixed(1)}}
