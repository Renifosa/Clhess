// Il campo di gioco: la tavola della taverna, cinque scene 3D o la scacchiera classica. Fuori ha gli stessi comandi di Board.
import {Board,Chess} from './board.js';
export const AMB={
 soggiorno:['Il soggiorno','Whisky, sigaro e camino acceso'],
 pirati:['I pirati','Sul bordo della nave, al tramonto'],
 stregone:['Il castello dello stregone','Un altare di pietra e candele'],
 piramide:['La piramide','Un raggio di sole nella tomba'],
 satellite:['Il satellite','Fuori dalla stazione, sopra la Terra'],
 taverna:['La taverna','Con i pezzi e le scacchiere della Bottega'],
 classica:['Classica','Solo la scacchiera, senza suoni né effetti']};
export const tre=n=>!['taverna','classica'].includes(n);
const TR={invia:'<circle cx="6" cy="12" r="2.600"/><circle cx="17.500" cy="5.500" r="2.600"/><circle cx="17.500" cy="18.500" r="2.600"/><path d="M8.300 10.700l6.900-3.900M8.300 13.300l6.900 3.900"/>',gira:'<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>',scene:'<path d="M3 19l6-9 4 6 3-4 5 7z"/><circle cx="17" cy="6.500" r="2"/>',suoni:'<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path d="M15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/>',muto:'<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>'};
export const tratto=n=>`<svg class="tr" viewBox="0 0 24 24" aria-hidden="true">${TR[n]}</svg>`;
// Una sola scena 3D per tutta l'app: il canvas passa da una partita all'altra
let S=null,cv=null,mod=null,vivo=null;
const opz={legali:s=>vivo?vivo.legali(s):[],mio:s=>!!vivo&&vivo.mio(s),mossa:(a,b)=>vivo&&vivo.prova(a,b),toccato:()=>vivo&&vivo.o.toccato&&vivo.o.toccato()};
export const suoni=v=>S&&S.suoni.imposta(v);
export class Campo{
  static get vivo(){return vivo}
  static get scena(){return S}
  /** scr: la schermata; o: flip, color(), legal(s), onMove(m), pronto(), beep(k), audio(), avviso(t), toccato(), cambiato(n) */
  constructor(scr,nome,o){vivo=this;this.scr=scr;this.o=o;this.flip=!!o.flip;this.enabled=true;this.fen=new Chess().fen();this.last=null;this.fr=[];this.ma={};this.giro=0;this.n=0;this.coda=Promise.resolve();this.pronta=this.monta(nome)}
  get d3(){return tre(this.nome)}
  async monta(nome){const giro=++this.giro,scr=this.scr,velo=scr.querySelector('.velo');this.nome=nome;this.n++;this.coda=Promise.resolve();this.lega=false;this.chiediVia?.();this.b=null;scr.dataset.campo=nome;scr.classList.toggle('d3',this.d3);const bd=scr.querySelector('#bd');bd.className='';bd.replaceChildren();this.o.cambiato?.(nome);
    if(!this.d3){velo.classList.remove('on');this.spegni();cv?.remove();const nuovo=document.createElement('div');nuovo.id='bd';bd.replaceWith(nuovo);this.b=new Board(nuovo,{...this.o,flip:this.flip,set:nome==='classica'?'piatti':null});this.b.set(this.fen,{last:this.last,anim:false});this.b.draw(this.fr,this.ma);return}
    velo.classList.add('on');velo.style.backgroundImage=`url(scene/min-${nome}.webp)`;
    try{mod??=import(new URL('scena.js',document.baseURI).href);const{Scena}=await mod;if(giro!==this.giro||vivo!==this)return;
      if(!cv){cv=document.createElement('canvas');cv.className='cv'}scr.querySelector('.fondo').replaceChildren(cv);S??=new Scena(cv,opz);S.misura();S.ferma=false;const a=this.o.audio();Object.assign(S.suoni,{on:a.on,va:a.ambiente,vm:a.mosse});S.suoni.imposta(a);S.gira=this.flip;S.disegna();S.reset(this.fen);await S.tema(nome);if(giro!==this.giro||vivo!==this)return}
    catch(e){console.error(e);if(giro!==this.giro||vivo!==this)return;mod=null;this.o.avviso('Qui la grafica 3D non parte: uso la scacchiera classica');return this.monta('classica')}
    this.lega=true;S.gira=this.flip;S.reset(this.fen);this.segna();S.disegna(this.fr,this.ma);velo.classList.remove('on')}
  spegni(){if(S){S.ferma=true;S.suoni.ambiente(null)}}
  /** fine della partita o uscita dalla schermata */
  chiudi(){this.giro++;this.n++;this.chiediVia?.();if(vivo===this){this.spegni();vivo=null}}
  segna(){if(!S||!this.lega)return;S.ultima=this.last||[];const c=new Chess(this.fen);S.scacco=null;if(c.inCheck())for(const r of c.board())for(const p of r)if(p&&p.type==='k'&&p.color===c.turn())S.scacco=p.square;S.evid()}
  /** mossa: l'oggetto di chess.js se la posizione nuova nasce da una mossa giocata */
  set(fen,{last=null,anim=true,mossa=null}={}){this.fen=fen;this.last=last;if(this.b){if(mossa&&this.nome==='taverna')this.o.beep?.('mv');return this.b.set(fen,{last,anim})}if(!this.lega)return;
    if(!mossa||!anim){this.n++;this.muove=0;this.coda=Promise.resolve();S.sel=null;S.gira=this.flip;S.reset(fen);this.segna();return}
    const n=this.n;this.muove=(this.muove||0)+1;this.coda=this.coda.then(async()=>{if(n!==this.n||vivo!==this)return;S.annullaDrag();S.sel=null;S.scacco=null;S.ultima=last||[];S.evid();
      // con lo schermo spento le animazioni non girano: la posizione si aggiorna lo stesso
      let t;const fermo=document.hidden||1===await Promise.race([S.mossa(mossa,fen),new Promise(o=>t=setTimeout(()=>o(1),2600))]);clearTimeout(t);if(n!==this.n||vivo!==this)return;if(fermo)S.reset(fen);this.muove--;if(!this.muove)this.segna()})}
  setFlip(f){this.flip=f;if(this.b)return this.b.setFlip(f);if(!this.lega)return;this.set(this.fen,{last:this.last,anim:false});S.disegna(this.fr,this.ma)}
  draw(fr=[],ma={}){this.fr=fr;this.ma=ma;if(this.b)this.b.draw(fr,ma);else if(this.lega)S.disegna(fr,ma)}
  legali(s){return this.enabled&&!this.muove?this.o.legal(s):[]}
  mio(s){const g=S&&S.pezzi[s];return this.lega&&this.enabled&&!this.muove&&!!g&&g.k[0]===this.o.color()&&(!this.o.pronto||this.o.pronto())}
  async prova(a,b){const g=S.pezzi[a];let p;if(g&&g.k[1]==='p'&&(b[1]==='8'||b[1]==='1')){const n=this.n;p=await this.chiedi(g.k[0]);if(n!==this.n)return;if(!p)return this.set(this.fen,{last:this.last,anim:false})}this.o.onMove({from:a,to:b,promotion:p})}
  chiedi(c){return new Promise(ok=>{const d=document.createElement('div'),via=p=>{d.remove();this.chiediVia=null;ok(p||null)};this.chiediVia=via;d.className='pro3';d.innerHTML=`<div>${['q','n','r','b'].map(t=>`<button aria-label="${{q:'Donna',n:'Cavallo',b:'Alfiere',r:'Torre'}[t]}" data-p="${t}"><img src="pieces/${c}${t}.svg" alt=""></button>`).join('')}</div>`;d.onclick=e=>via(e.target.closest('button')?.dataset.p);this.scr.append(d)})}
}
/** la schermata di una partita, uguale contro il computer e contro una persona */
export const schermo=({su,giu,sotto=''})=>`<div class="fondo"></div><div class="velo"></div><div class="bar"><button class="x" data-a="close" aria-label="Esci">✕</button><div class="pl grow">${su}</div><button class="x tn" data-a="ambienti" aria-label="Ambienti">${tratto('scene')}</button><button class="x tn audio" data-a="audio" aria-label="Audio">${tratto('suoni')}</button></div><div class="bw gio"><div id="bd"></div></div><div class="spazio"></div><div class="pl giu">${giu}</div>${sotto}<div id="msg"></div><div class="grow"></div><div class="tools" id="act"></div>`;
export const carteAmb=ora=>`<h1>Dove giochiamo?</h1><div class="amb">${Object.entries(AMB).map(([k,[n,s]])=>`<button data-a="campo" data-v="${k}" class="${k===ora?'on':''} a-${k}" ${tre(k)?`style="background-image:url(scene/min-${k}.webp)"`:''}><span><b>${n}</b>${s}</span></button>`).join('')}</div><button class="btn gh" data-a="unsheet">Chiudi</button>`;
