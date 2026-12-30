import {REGIONS,BOTS} from '../www/lessons.js';import {Chess} from '../www/chess.js';import fs from 'fs';
const names=new Set(fs.readFileSync('tools/iconnames.txt','utf8').split(' '));let n=0,st=0,err=0;const jobs=[];
const E=(...a)=>{err++;console.log('ERR',...a)};
for(const b of BOTS)if(!names.has(b.i))E('icon',b.i);
for(const r of REGIONS){if(!names.has(r.icon))E('icon',r.icon);if(!BOTS.find(b=>b.id==r.boss))E('boss');for(const l of r.L){n++;if(!names.has(l.i))E('icon',l.id,l.i);
for(const s of l.s){st++;const id=l.id+'/'+l.s.indexOf(s);
 for(const a of (s.a||'').split(' ').filter(Boolean))if(!/^[a-h][1-8][a-h][1-8](:[rgb])?$/.test(a))E('arrow',id,a);
 if(s.f&&s.t!='stars'){try{new Chess(s.f)}catch(e){if(!/missing (white|black) king/.test(e.message))E('fen',id,e.message)}}
 if(s.t=='do'||s.t=='game'){const c=new Chess(s.f||undefined);const mv=(s.l||s.pgn).split(' ');mv.forEach((m,i)=>{try{if(s.t=='do'&&i%2==0)jobs.push({id,fen:c.fen(),san:m,uci:new Chess(c.fen()).move(m).lan,strict:s.strict,book:s.book});const x=c.move(m);if(x.san!==m)console.log('san',id,m,x.san)}catch(e){E('move',id,m,e.message)}});if(/#$/.test(mv.at(-1))&&!c.isCheckmate())E('mate',id)}
 if(s.t=='play')jobs.push({id,fen:s.f,play:s.goal});}}}
console.log({regions:REGIONS.length,lessons:n,steps:st,err});fs.writeFileSync('tools/jobs.json',JSON.stringify(jobs));
