import fs from 'fs';import zlib from 'zlib';import rl from 'readline';
const T='mateIn1 mateIn2 mateIn3 hangingPiece fork pin skewer discoveredAttack doubleCheck backRankMate smotheredMate capturingDefender trappedPiece deflection attraction intermezzo interference clearance zugzwang quietMove sacrifice defensiveMove pawnEndgame rookEndgame bishopEndgame knightEndgame queenEndgame advancedPawn promotion attackingF2F7 exposedKing kingsideAttack xRayAttack opening'.split(' ');
const cnt={},out=[];const CAP=36;
const r=rl.createInterface({input:(()=>{const s=fs.createReadStream(process.argv[2]).pipe(zlib.createZstdDecompress());s.on('error',()=>fin());return s})()});
let d=0;function fin(){if(d++)return;out.sort((a,b)=>a[3]-b[3]);const lines=out.map(p=>[p[0],p[1],p[2],p[3],p[4].map(t=>T.indexOf(t).toString(36)).join(',')].join('|'));
fs.writeFileSync(process.argv[3],'export const THEMES='+JSON.stringify(T)+';\nexport const RAW=`'+lines.join('\n')+'`;\n');console.log(out.length,JSON.stringify(Object.fromEntries(T.map(t=>[t,out.filter(o=>o[4].includes(t)).length]))));process.exit()}
r.on('line',l=>{const f=l.split(',');if(!(+f[5]>=92&&+f[4]<85&&+f[6]>500))return;const b=Math.max(600,Math.min(2400,Math.floor(+f[3]/200)*200));const th=f[7].split(' ').filter(t=>T.includes(t));if(!th.length)return;
 if(!th.some(t=>(cnt[t+b]||0)<CAP))return;th.forEach(t=>cnt[t+b]=(cnt[t+b]||0)+1);out.push([f[0],f[1],f[2],+f[3],th])});r.on('close',fin);r.on('error',()=>{});
