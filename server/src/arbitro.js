// Arbitro delle partite online. Logica pura: nessuna rete, nessun orologio di sistema, nessun disco.
// Il server decide tutto: legalita' delle mosse, tempi, risultati, Elo. L'app mostra soltanto.
import {Chess} from '../../www/chess.js';
import {expected,kFactor} from '../../www/elo.js';
export const TEMPI={'5+3':[300,3],'10+5':[600,5],'15+10':[900,10],'0':[0,0]};
export const PARTENZA=1400,GRAZIA={gara:60e3,libera:600e3},PRIMA=45e3,STESSO=2;
const ALF='ABCDEFGHJKMNPQRSTUVWXYZ23456789',altro=c=>c==='w'?'b':'w',un=x=>Math.round(x*10)/10;
export const nomePulito=s=>String(s??'').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,16)||'Ospite';
/** articolo 6.9: se chi resta non puo' piu' dare matto, il tempo scaduto vale patta */
export function puoVincere(g,c){let m=[];for(const r of g.board())for(const p of r)if(p&&p.color===c&&p.type!=='k')m.push(p.type);return m.some(t=>'pqr'.includes(t))||m.length>1}
/** variazione secondo il regolamento FIDE: tabella 8.1.2, K 40/20/10, scarto massimo 400 */
export function variazione(io,altroElo,punti){const k=kFactor(io.n,io.elo,io.top),e=expected(Math.round(io.elo),Math.round(altroElo));return{k,e,d:un(k*(punti-e))}}
export class Arbitro{
  /** db: {leggi(k),scrivi(k,v),togli(k)} sincroni; manda(id,msg); ora(); caso(n) intero in [0,n) */
  constructor({db,manda,ora,caso}){Object.assign(this,{db,manda,ora,caso});this.linea=new Map();this.coda=[];this.inviti=new Map();this.p=new Map();this.di=new Map()}
  /** dopo un riavvio: riprende le partite aperte */
  riprendi(partite,inviti=[]){for(const q of partite){q.g=new Chess();for(const m of q.mosse)q.g.move(m);this.p.set(q.id,q);for(const c of'wb')this.di.set(q[c],q.id)}for(const i of inviti)this.inviti.set(i.codice,i)}
  gioc(id){return this.db.leggi('g:'+id)}
  salva(q){const{g,...r}=q;this.db.scrivi('p:'+q.id,r)}
  scheda(id){const g=this.gioc(id);return{id,nome:g.nome,elo:Math.round(g.elo),provvisorio:g.n<5,n:g.n,v:g.v,x:g.x,s:g.s,ultime:g.ultime}}
  entra(id,nome){const n=nomePulito(nome);let g=this.gioc(id);if(!g)g={id,nome:n,elo:PARTENZA,n:0,v:0,x:0,s:0,top:false,ultime:[],nato:this.ora()};else if(nome!=null)g.nome=n;this.db.scrivi('g:'+id,g);this.linea.set(id,true);this.manda(id,{t:'io',...this.scheda(id)});
    const q=this.p.get(this.di.get(id));if(!q){const v=[...this.inviti.values()].find(v=>v.id===id&&this.ora()-v.q<=36e5);if(v){if(v.ospite&&this.linea.has(v.ospite)&&!this.di.has(v.ospite))return this.accoppia(v,v.ospite);this.manda(id,{t:'invito',codice:v.codice,modo:v.modo,tempo:v.tempo,ancora:true})}}
    if(q){const c=q.w===id?'w':'b';q.via[c]=0;this.salva(q);this.manda(id,this.vista(q,c));this.manda(q[altro(c)],{t:'avv',linea:true})}}
  esci(id){this.linea.delete(id);this.coda=this.coda.filter(x=>x.id!==id);this.sospendi(id);const q=this.p.get(this.di.get(id));if(q){const c=q.w===id?'w':'b';q.via[c]=this.ora();this.salva(q);this.manda(q[altro(c)],{t:'avv',linea:false,entro:GRAZIA[q.modo]})}}
  tempi(q){const t={w:q.resta.w,b:q.resta.b};if(q.base&&q.mosse.length>=2){const c=q.g.turn();t[c]=Math.max(0,t[c]-(this.ora()-q.da))}return t}
  vista(q,c){return{t:'partita',id:q.id,modo:q.modo,tempo:q.tempo,colore:c,avv:this.scheda(q[altro(c)]),linea:!q.via[altro(c)],mosse:q.mosse,resta:this.tempi(q),corre:!!q.base&&q.mosse.length>=2,offerta:q.off&&q.off.c!==c?q.off.k:null}}
  err(id,m){this.manda(id,{t:'errore',m})}
  libero(id){if(this.di.has(id)){this.err(id,'occupato');return false}return true}
  limite(a,b){const g=this.gioc(a),d=Math.floor(this.ora()/864e5);return(g.ultime||[]).filter(u=>u.av===b&&Math.floor(u.q/864e5)===d).length>=STESSO}
  ricevi(id,m){if(!this.linea.has(id)||!m||typeof m!=='object')return;const f={cerca:this.cerca,annulla:this.annulla,crea:this.crea,codice:this.codice,mossa:this.mossa,abbandona:this.abbandona,offri:this.offri,rispondi:this.rispondi,nome:this.nome}[m.t];if(f)f.call(this,id,m)}
  nome(id,m){const g=this.gioc(id);g.nome=nomePulito(m.nome);this.db.scrivi('g:'+id,g);this.manda(id,{t:'io',...this.scheda(id)})}
  cerca(id,m){if(!this.libero(id))return;const modo=m.modo==='gara'?'gara':'libera',tempo=modo==='gara'?(m.tempo in TEMPI&&m.tempo!=='0'?m.tempo:'10+5'):(m.tempo in TEMPI?m.tempo:'0');this.annulla(id,{},true);this.coda.push({id,modo,tempo,q:this.ora()});this.manda(id,{t:'attesa',modo,tempo});this.abbina()}
  annulla(id,_,zitto){this.coda=this.coda.filter(x=>x.id!==id);this.sospendi(id);for(const[k,v]of this.inviti)if(v.id===id){this.inviti.delete(k);this.db.togli('i:'+k)}if(!zitto)this.manda(id,{t:'annullata'})}
  /** in gara si cercano avversari vicini; la forbice si allarga di 50 punti ogni 5 secondi */
  abbina(){for(let i=0;i<this.coda.length;i++){const a=this.coda[i];let b=null,bd=1e9;for(let j=i+1;j<this.coda.length;j++){const x=this.coda[j];if(x.modo!==a.modo||x.tempo!==a.tempo)continue;const d=Math.abs(this.gioc(a.id).elo-this.gioc(x.id).elo),lar=150+50*Math.floor((this.ora()-Math.min(a.q,x.q))/5e3);if(a.modo==='gara'&&(d>lar||this.limite(a.id,x.id)))continue;if(d<bd){bd=d;b=x}}if(b){this.coda=this.coda.filter(x=>x!==a&&x!==b);this.inizia(a.id,b.id,a.modo,a.tempo);i=-1}}}
  crea(id,m){if(!this.libero(id))return;const modo=m.modo==='gara'?'gara':'libera',tempo=m.tempo in TEMPI&&!(modo==='gara'&&m.tempo==='0')?m.tempo:modo==='gara'?'10+5':'0';this.annulla(id,{},true);let c;do{c='';for(let i=0;i<6;i++)c+=ALF[this.caso(ALF.length)]}while(this.inviti.has(c));const v={codice:c,id,modo,tempo,q:this.ora()};this.inviti.set(c,v);this.db.scrivi('i:'+c,v);this.manda(id,{t:'invito',codice:c,modo,tempo})}
  codice(id,m){if(!this.libero(id))return;const c=String(m.codice||'').toUpperCase().replace(/[^A-Z0-9]/g,''),v=this.inviti.get(c);if(!v||this.ora()-v.q>36e5||this.di.has(v.id)||(v.ospite&&v.ospite!==id&&this.linea.has(v.ospite)))return this.err(id,'codice');if(v.id===id)return this.err(id,'tuo');if(v.modo==='gara'&&this.limite(id,v.id))return this.err(id,'limite');this.annulla(id,{},true);
    // chi ha invitato sta mandando il codice da un'altra app, e il telefono ha sospeso questa: l'ospite aspetta
    if(!this.linea.has(v.id)){v.ospite=id;this.db.scrivi('i:'+c,v);return this.manda(id,{t:'attesa',amico:true})}this.accoppia(v,id)}
  accoppia(v,id){this.annulla(v.id,{},true);this.annulla(id,{},true);this.inizia(v.id,id,v.modo,v.tempo)}
  /** l'ospite in attesa se ne va */
  sospendi(id){for(const v of this.inviti.values())if(v.ospite===id){delete v.ospite;this.db.scrivi('i:'+v.codice,v)}}
  inizia(a,b,modo,tempo){this.coda=this.coda.filter(x=>x.id!==a&&x.id!==b);const ga=this.gioc(a),gb=this.gioc(b);let w=this.caso(2);if(ga.ucol&&ga.ucol!==gb.ucol)w=ga.ucol==='w'?1:0;const[W,B]=w?[b,a]:[a,b],[s,inc]=TEMPI[tempo];for(const[i,c]of[[W,'w'],[B,'b']]){const g=this.gioc(i);g.ucol=c;this.db.scrivi('g:'+i,g)}
    const q={id:Array.from({length:12},()=>ALF[this.caso(ALF.length)]).join(''),w:W,b:B,modo,tempo,base:s*1e3,inc:inc*1e3,resta:{w:s*1e3,b:s*1e3},da:this.ora(),nata:this.ora(),mosse:[],via:{w:0,b:0},off:null,g:new Chess()};this.p.set(q.id,q);this.di.set(W,q.id);this.di.set(B,q.id);this.salva(q);for(const c of'wb')this.manda(q[c],this.vista(q,c))}
  mia(id,m){const q=this.p.get(this.di.get(id));return q&&(!m.p||m.p===q.id)?q:null}
  mossa(id,m){const q=this.mia(id,m);if(!q)return;const c=q.w===id?'w':'b';if(q.g.turn()!==c||m.n!==q.mosse.length||typeof m.m!=='string'||!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m.m))return this.manda(id,this.vista(q,c));
    const ora=this.ora();if(q.base&&q.mosse.length>=2){const r=q.resta[c]-(ora-q.da);if(r<=0){this.controlla();return}q.resta[c]=r+q.inc}
    let x;try{x=q.g.move({from:m.m.slice(0,2),to:m.m.slice(2,4),promotion:m.m[4]})}catch{x=null}if(!x)return this.manda(id,this.vista(q,c));q.mosse.push(x.san);q.da=ora;if(q.off)q.off=null;this.salva(q);
    const v={t:'mossa',p:q.id,m:x.from+x.to+(x.promotion||''),n:q.mosse.length,resta:this.tempi(q),corre:!!q.base&&q.mosse.length>=2};this.manda(q.w,v);this.manda(q.b,v);
    if(q.g.isCheckmate())this.fine(q,c,'matto');else if(q.g.isStalemate())this.fine(q,null,'stallo');else if(q.g.isInsufficientMaterial())this.fine(q,null,'materiale');else if(q.g.isThreefoldRepetition())this.fine(q,null,'ripetizione');else if(q.g.isDraw())this.fine(q,null,'50')}
  abbandona(id,m){const q=this.mia(id,m);if(!q)return;if(q.mosse.length<2)this.fine(q,undefined,'annullata');else this.fine(q,altro(q.w===id?'w':'b'),'abbandono')}
  /** patta in ogni modo; ritirare la mossa solo in allenamento */
  offri(id,m){const q=this.mia(id,m);if(!q||q.off||!['patta','indietro'].includes(m.k)||(m.k==='indietro'&&(q.modo!=='libera'||!q.mosse.length)))return;const c=q.w===id?'w':'b';if(m.k==='patta'&&(q.mosse.length<2||q.ult?.[c]===q.mosse.length))return;q.off={c,k:m.k};(q.ult??={})[c]=q.mosse.length;this.salva(q);this.manda(q[altro(c)],{t:'offerta',k:m.k});this.manda(id,{t:'offerto',k:m.k})}
  rispondi(id,m){const q=this.mia(id,m),c=q&&(q.w===id?'w':'b');if(!q||!q.off||q.off.c===c)return;const o=q.off;q.off=null;if(!m.si){this.salva(q);return this.manda(q[o.c],{t:'rifiutata',k:o.k})}if(o.k==='patta')return this.fine(q,null,'accordo');
    const n=q.g.turn()===o.c?2:1;for(let i=0;i<n&&q.mosse.length;i++){q.g.undo();q.mosse.pop()}q.da=this.ora();this.salva(q);for(const k of'wb')this.manda(q[k],{...this.vista(q,k),ritirata:true})}
  /** vince: 'w' | 'b' | null (patta) | undefined (annullata, non conta) */
  fine(q,vince,motivo){this.p.delete(q.id);this.di.delete(q.w);this.di.delete(q.b);this.db.togli('p:'+q.id);const gara=q.modo==='gara'&&vince!==undefined,G={w:this.gioc(q.w),b:this.gioc(q.b)},prima={w:G.w.elo,b:G.b.elo},E={};
    for(const c of'wb'){const s=vince==null?.5:vince===c?1:0,g=G[c];if(gara){const v=variazione(g,prima[altro(c)],s);E[c]={...v,prima:un(prima[c]),dopo:un(prima[c]+v.d),avv:Math.round(prima[altro(c)])};g.elo=un(g.elo+v.d);g.n++;if(s===1)g.v++;else if(s)g.x++;else g.s++;if(g.elo>=2400)g.top=true;g.ultime=[{q:this.ora(),av:q[altro(c)],nome:G[altro(c)].nome,elo:Math.round(prima[altro(c)]),s,d:v.d},...(g.ultime||[])].slice(0,20);this.db.scrivi('g:'+q[c],g)}}
    for(const c of'wb')this.manda(q[c],{t:'fine',p:q.id,modo:q.modo,esito:vince===undefined?'annullata':vince===null?'patta':vince===c?'vinta':'persa',motivo,conto:E[c]||null,io:this.scheda(q[c]),mosse:q.mosse,avversario:q[altro(c)]})}
  /** scadenze: tempo finito, prima mossa mancata, avversario sparito */
  scadenze(q){const L=[];if(q.mosse.length<2&&q.modo==='gara')L.push([q.da+PRIMA,'prima']);if(q.base&&q.mosse.length>=2)L.push([q.da+q.resta[q.g.turn()],'tempo']);for(const c of'wb')if(q.via[c])L.push([q.via[c]+GRAZIA[q.modo],'via'+c]);return L}
  controlla(){const ora=this.ora();for(const q of[...this.p.values()]){const s=this.scadenze(q).filter(x=>x[0]<=ora).sort((a,b)=>a[0]-b[0])[0];if(!s)continue;const k=s[1];if(k==='prima')this.fine(q,undefined,'annullata');else if(k==='tempo'){const v=altro(q.g.turn());this.fine(q,puoVincere(q.g,v)?v:null,'tempo')}else{const c=k[3];this.fine(q,q.mosse.length<2||q.modo==='libera'||q.via[altro(c)]?undefined:altro(c),'uscito')}}for(const[k,v]of this.inviti)if(ora-v.q>36e5){this.inviti.delete(k);this.db.togli('i:'+k)}this.abbina()}
  prossima(){let m=Infinity;for(const q of this.p.values())for(const s of this.scadenze(q))m=Math.min(m,s[0]);if(this.coda.length>1)m=Math.min(m,this.ora()+5e3);return m}
}
