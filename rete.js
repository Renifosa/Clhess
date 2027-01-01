// Collegamento con l'arbitro. La chiave segreta resta sul telefono: identifica il giocatore senza account ne' password.
export class Rete{
  constructor({url,chiave,nome,su,stato}){Object.assign(this,{url,chiave,nome,su,stato});this.vuole=false;this.prove=0;
    const torna=()=>{if(!document.hidden&&this.vuole)this.viva?this.prova():this.apri()};addEventListener('online',torna);addEventListener('pageshow',torna);document.addEventListener('visibilitychange',torna)}
  /** dopo una pausa il telefono può credere viva una linea già caduta: se non risponde subito, si rifà */
  prova(){const s=this.s;this.pong=false;try{s.send('ping')}catch{}clearTimeout(this.pv);this.pv=setTimeout(()=>{if(this.s!==s||this.pong!==false)return;this.s=null;clearInterval(this.pi);this.pong=true;s.close();this.stato(false);this.apri()},2500)}
  get viva(){return this.s?.readyState===1}
  apri(){this.vuole=true;clearTimeout(this.rt);if(this.s&&this.s.readyState<2)return;const s=this.s=new WebSocket(`${this.url}?k=${this.chiave}&nome=${encodeURIComponent(this.nome())}`);const lim=setTimeout(()=>s.readyState===0&&s.close(),8000);
    s.onopen=()=>{clearTimeout(lim);this.prove=0;this.stato(true);clearInterval(this.pi);this.pi=setInterval(()=>{if(this.pong===false)return s.close();this.pong=false;try{s.send('ping')}catch{}},20000)};
    s.onmessage=e=>{if(e.data==='pong'){this.pong=true;return}let m;try{m=JSON.parse(e.data)}catch{return}this.su(m)};
    s.onclose=e=>{clearTimeout(lim);if(this.s!==s)return;clearInterval(this.pi);this.pong=true;this.stato(false,e.code);if(e.code===4001){this.vuole=false;return}if(this.vuole)this.rt=setTimeout(()=>this.apri(),Math.min(15000,600*2**this.prove++)*(.8+Math.random()*.4))}}
  manda(m){if(!this.viva)return false;this.s.send(JSON.stringify(m));return true}
  chiudi(){this.vuole=false;clearTimeout(this.rt);this.s?.close()}
}
