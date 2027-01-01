// Registrazioni vere in CC0 (BigSoundBank, Kenney). Due volumi separati: ambiente e pezzi. Tutto si puo' spegnere.
const POSA={soggiorno:'legno',pirati:'legno',stregone:'pietra',piramide:'pietra',satellite:'metallo'};
export class Suoni{
  constructor(){this.on=true;this.va=.5;this.vm=.7;this.buf={};this.n=null;document.addEventListener('visibilitychange',()=>{if(this.c)document.hidden?this.c.suspend():this.on&&this.c.resume().catch(()=>{})});
    // su iPhone una telefonata o un'altra app interrompono l'audio: riparte al primo tocco
    document.addEventListener('pointerup',()=>{if(this.c&&this.on&&!document.hidden&&this.c.state!=='running')this.c.resume().catch(()=>{})})}
  imposta({on=this.on,ambiente=this.va,mosse=this.vm}){this.on=on;this.va=ambiente;this.vm=mosse;if(on)this.sveglia();if(!this.c)return;const t=this.c.currentTime;this.ga.gain.setTargetAtTime(on?ambiente:0,t,.12);this.gm.gain.setTargetAtTime(on?mosse:0,t,.05);if(on)this.ambiente(this.n);else setTimeout(()=>{if(!this.on)this.c.suspend()},500)}
  // il contesto audio nasce solo dopo un tocco e solo se l'audio e' acceso
  sveglia(){if(!this.on)return;if(this.c){if(this.c.state!=='running')this.c.resume().catch(()=>{});return}let c;try{c=this.c=new(window.AudioContext||window.webkitAudioContext)()}catch{this.on=false;return} // senza audio la scena va avanti lo stesso
    this.ga=c.createGain();this.gm=c.createGain();this.ga.gain.value=this.va;this.gm.gain.value=this.vm;this.ga.connect(c.destination);this.gm.connect(c.destination);if(this.n)this.ambiente(this.n);for(const k of['legno','pietra','metallo'])if(Object.values(POSA).includes(k)&&POSA[this.n]===k)for(let i=1;i<4;i++)this.carica(k+i)}
  carica(n){return this.buf[n]??=fetch(`scene/s/${n}.m4a`).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>this.c.decodeAudioData(b)).catch(()=>{delete this.buf[n];return null})}
  async colpo(n,g=1,v=1,quando=0){if(!this.on||!this.c||!this.vm)return;const t0=this.c.currentTime+quando,b=await this.carica(n);if(!b)return;const s=this.c.createBufferSource(),k=this.c.createGain();s.buffer=b;s.playbackRate.value=v;k.gain.value=g;s.connect(k);k.connect(this.gm);s.start(Math.max(t0,this.c.currentTime))}
  posa(n,p){const v={p:1.12,n:1,b:1,r:.94,q:.9,k:.86}[p]||1;this.colpo((POSA[n]||'legno')+(1+Math.floor(Math.random()*3)),.8+Math.random()*.15,v*(.97+Math.random()*.06))}
  solleva(){}
  cattura(n){this.colpo((POSA[n]||'legno')+(1+Math.floor(Math.random()*3)),.45,1.25)}
  ghiaccio(){this.colpo('ghiaccio'+(1+Math.floor(Math.random()*4)),.55,.95+Math.random()*.1)}
  async ambiente(n){this.n=n;if(!this.on||!this.c)return;if(this.amb?.n===n&&n)return;const o=this.c.currentTime;if(this.amb){const a=this.amb;a.g.gain.setTargetAtTime(0,o,.6);try{a.s.stop(o+4)}catch{}this.amb=null}if(!n||!POSA[n])return;const A=this.amb={n,g:this.c.createGain()};A.g.gain.value=0;A.g.connect(this.ga);const b=await this.carica(n);A.s=this.c.createBufferSource();if(!b||this.amb!==A)return;A.s.buffer=b;A.s.loop=true;const D={soggiorno:34,pirati:46,stregone:50,piramide:50,satellite:24}[n];A.s.loopStart=.3;A.s.loopEnd=.3+D;A.s.connect(A.g);A.s.start(0,.3+Math.random()*D*.8);A.g.gain.setTargetAtTime(1.6,this.c.currentTime,1.5)}
}
