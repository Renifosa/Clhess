// Stockfish 19 lite in un Web Worker: una richiesta alla volta, in coda.
class Engine{
  constructor(){this.q=Promise.resolve();this.ready=null}
  start(){if(this.ready)return this.ready;return this.ready=new Promise((ok,ko)=>{try{this.w=new Worker('sf/stockfish-19-lite-single.js')}catch(e){return ko(e)}
    this.w.onerror=e=>ko(e);this.w.onmessage=e=>{const l=String(e.data);if(l==='uciok'){this.w.postMessage('setoption name Hash value 32');this.w.postMessage('isready')}if(l==='readyok'){this.w.onmessage=e=>this.line(String(e.data));ok()}};this.w.postMessage('uci')})}
  line(l){if(!this.job)return;const j=this.job;
    if(l.startsWith('info')&&l.includes(' pv ')){const g=(r)=>{const m=l.match(r);return m&&m[1]};const i=+(g(/multipv (\d+)/)||1)-1;if(/(lower|upper)bound/.test(l))return;const mate=g(/score mate (-?\d+)/),cp=g(/score cp (-?\d+)/);j.lines[i]={mate:mate==null?null:+mate,cp:cp==null?null:+cp,pv:g(/ pv (.+)/).split(' '),depth:+g(/ depth (\d+)/)}}
    if(l.startsWith('bestmove')){this.job=null;const b=l.split(' ')[1];j.res({best:b==='(none)'?null:b,lines:j.lines.filter(Boolean)})}}
  go(fen,{depth,ms,multipv=1,elo,skill}={}){const run=async()=>{await this.start();return new Promise(res=>{this.job={lines:[],res};const p=x=>this.w.postMessage(x);
      p('setoption name MultiPV value '+multipv);p('setoption name UCI_LimitStrength value '+(elo?'true':'false'));if(elo)p('setoption name UCI_Elo value '+Math.max(1320,Math.min(3190,elo)));p('setoption name Skill Level value '+(skill??20));
      p('position fen '+fen);p('go'+(depth?' depth '+depth:'')+(ms?' movetime '+ms:''))})};
    const r=this.q.then(run);this.q=r.catch(()=>{});return r}
  stop(){this.job&&this.w.postMessage('stop')}
}
export const engine=new Engine();
// punteggio in centipedoni dal punto di vista di chi muove
export const score=l=>!l?0:l.mate!=null?(l.mate>0?10000-l.mate*10:-10000-l.mate*10):l.cp;
export const win=cp=>50+50*(2/(1+Math.exp(-0.00368208*Math.max(-1500,Math.min(1500,cp))))-1);
// Mossa del bot. Sotto 1320 Stockfish non scende: si sceglie fra le mosse candidate con un errore casuale crescente.
export function pickWeak(lines,elo,rnd=Math.random){
  const t=Math.max(0,(1400-elo)/1000); // 0 a 1400, 1 a 400
  const noise=130+t*215, blunder=.03+t*.15;
  if(rnd()<blunder) return lines[Math.floor(rnd()*lines.length)].pv[0];
  let best=null,bs=-1e9;for(const l of lines){const g=Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.283*rnd());const v=Math.max(-1200,Math.min(1200,score(l)))+g*noise;if(v>bs){bs=v;best=l.pv[0]}}return best}
export async function botMove(fen,elo){
  if(elo>=1400){const r=await engine.go(fen,{elo,ms:elo>2200?900:450});return r.best}
  const r=await engine.go(fen,{depth:5,multipv:20});return r.lines.length?pickWeak(r.lines,elo):r.best}
