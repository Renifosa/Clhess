import {spawn} from 'child_process';import fs from 'fs';import {Chess} from '../www/chess.js';
export class E{constructor(){this.p=spawn('node',['www/sf/stockfish-19-lite-single.js']);this.b='';this.p.stdout.on('data',d=>{this.b+=d;let i;while((i=this.b.indexOf('\n'))>=0){this.l(this.b.slice(0,i).trim());this.b=this.b.slice(i+1)}});this.p.stdin.write('uci\n')}
 l(l){if(!this.j)return;const g=r=>(l.match(r)||[])[1];if(/ pv /.test(l)&&!/bound/.test(l)){const i=+(g(/multipv (\d+)/)||1);const m=g(/score mate (-?\d+)/),c=g(/score cp (-?\d+)/);this.j.r[i-1]={s:m!=null?(m>0?10000-10*m:-10000-10*m):+c,mate:m!=null?+m:null,cp:c!=null?+c:null,pv:g(/ pv (.+)/).split(' ')}}if(/^bestmove/.test(l)){const j=this.j;this.j=null;j.ok({best:l.split(' ')[1],lines:j.r.filter(Boolean)})}}
 go(fen,cmd,o={}){return new Promise(ok=>{this.j={r:[],ok};const w=x=>this.p.stdin.write(x+'\n');w('setoption name MultiPV value '+(o.multipv||1));w('setoption name UCI_LimitStrength value '+!!o.elo);if(o.elo)w('setoption name UCI_Elo value '+o.elo);w('position fen '+fen);w('go '+cmd)})}
 end(){this.p.kill()}}
if(process.argv[2]==='jobs'){const jobs=JSON.parse(fs.readFileSync('tools/jobs.json'));await Promise.all([0,1,2,3].map(async()=>{const e=new E();let j;while(j=jobs.shift()){
 const r=await e.go(j.fen,'depth 18');const b=r.lines[0].s;if(j.play){console.log('PLAY',j.id,j.play,b);continue}
 if(j.fen.startsWith('rnbqkbnr/pppppppp'))continue;const c=new Chess(j.fen);c.move(j.san);let v;if(c.isCheckmate())v=10000;else if(c.isDraw())v=0;else v=-(await e.go(c.fen(),'depth 17')).lines[0].s;
 if(b-v>45&&!(b>9000&&v>9000))console.log('CHECK',j.id,j.san,'val',v,'best',r.best,b,j.fen)}e.end()}));console.log('ok')}
