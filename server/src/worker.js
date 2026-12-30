// Cloudflare Worker + un Durable Object con SQLite (piano gratuito). Le connessioni dormono quando nessuno muove.
import {DurableObject} from 'cloudflare:workers';
import {Arbitro} from './arbitro.js';
const esa=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
export const idDi=async k=>esa(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('regno64:'+k))).slice(0,24);
export default{async fetch(r,env){const u=new URL(r.url);if(u.pathname==='/gioco'){if(r.headers.get('Upgrade')!=='websocket')return new Response('serve WebSocket',{status:426});return env.SALA.get(env.SALA.idFromName('unica')).fetch(r)}return new Response('Regno 64: arbitro online\n')}};
export class Sala extends DurableObject{
  constructor(ctx,env){super(ctx,env);const q=ctx.storage.sql;q.exec('CREATE TABLE IF NOT EXISTS d(k TEXT PRIMARY KEY,v TEXT)');
    const db={leggi:k=>{const r=q.exec('SELECT v FROM d WHERE k=?',k).toArray()[0];return r?JSON.parse(r.v):null},scrivi:(k,v)=>q.exec('INSERT INTO d VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v',k,JSON.stringify(v)),togli:k=>q.exec('DELETE FROM d WHERE k=?',k)};
    const tutti=p=>q.exec('SELECT v FROM d WHERE k>=? AND k<?',p+':',p+';').toArray().map(r=>JSON.parse(r.v));
    this.a=new Arbitro({db,ora:()=>Date.now(),caso:n=>crypto.getRandomValues(new Uint32Array(1))[0]%n,manda:(id,m)=>{for(const s of ctx.getWebSockets(id))try{s.send(JSON.stringify(m))}catch{}}});
    this.a.riprendi(tutti('p'),tutti('i'));for(const s of ctx.getWebSockets()){const x=s.deserializeAttachment();if(x?.id)this.a.linea.set(x.id,true);if(x?.cerca)this.a.coda.push(x.cerca)}
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'))}
  async fetch(r){const k=new URL(r.url).searchParams.get('k')||'';const nome=new URL(r.url).searchParams.get('nome');if(!/^[0-9a-f]{64}$/.test(k))return new Response('chiave',{status:400});const id=await idDi(k),{0:c,1:s}=new WebSocketPair();for(const v of this.ctx.getWebSockets(id)){v.serializeAttachment({});try{v.close(4001,'altrove')}catch{}}
    this.ctx.acceptWebSocket(s,[id]);s.serializeAttachment({id});this.a.entra(id,nome);await this.sveglia();return new Response(null,{status:101,webSocket:c})}
  async webSocketMessage(s,t){const x=s.deserializeAttachment();if(!x?.id||typeof t!=='string'||t.length>1000)return;const o=Date.now();x.f=o-(x.fq||0)>1e3?1:(x.f||0)+1;if(x.f===1)x.fq=o;if(x.f>20)return s.close(4008,'troppi');let m;try{m=JSON.parse(t)}catch{return}this.a.ricevi(x.id,m);this.segna();const y={...x};y.cerca=this.a.coda.find(c=>c.id===x.id);s.serializeAttachment(y);await this.sveglia()}
  /** la coda sopravvive al sonno del server perche' sta scritta sulle connessioni */
  segna(){for(const s of this.ctx.getWebSockets()){const x=s.deserializeAttachment();if(x?.cerca&&!this.a.coda.some(c=>c.id===x.id)){delete x.cerca;s.serializeAttachment(x)}}}
  async via(s){const x=s.deserializeAttachment();if(!x?.id)return;s.serializeAttachment({});this.a.esci(x.id);await this.sveglia()}
  async webSocketClose(s,c){try{s.close(c===1005||c===1006?1000:c)}catch{}await this.via(s)}
  async webSocketError(s){await this.via(s)}
  async alarm(){this.a.controlla();this.segna();await this.sveglia()}
  async sveglia(){const t=this.a.prossima();if(t<Infinity)await this.ctx.storage.setAlarm(Math.max(Date.now()+50,t+20));else await this.ctx.storage.deleteAlarm()}
}
