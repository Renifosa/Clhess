// La voce: legge un testo a pezzi. Nell'app usa la sintesi vocale di Android, nel browser quella del browser. Nessun testo esce dal telefono.
const A=window.Android,S=window.speechSynthesis,L=()=>({it:'it-IT',en:'en-US',es:'es-ES'}[window.LINGUA]||'it-IT');
let giro=0,att=null,tasto=null;
export const puo=()=>!!(A?.parla||S);
const pulisci=t=>String(t).replace(/<small class="cr">.*?<\/small>/g,' ').replace(/<br>/g,'. ').replace(/<[^>]+>/g,' ').replace(/\*\*/g,'').replace(/&amp;/g,'&').replace(/&#?\w+;/g,' ').replace(/\s+/g,' ').trim();
// la sintesi ha un limite di lunghezza: si spezza a fine frase
const frasi=t=>{const o=[];let s='';for(const f of (t.match(/[^.!?…»]*(?:[.!?…»]+(?=\s|$)|[.!?…»]+|$)/g)||[]).reduce((a,x)=>{if(!x)return a;const u=a.length-1;if(a.length&&!/^\s/.test(x))a[u]+=x;else a.push(x);return a},[]).map(x=>x.trim()).filter(Boolean)){if(s&&(s+f).length>600){o.push(s);s=''}s+=(s?' ':'')+f}if(s)o.push(s);return o};
window.onVoce=(id,esito)=>{if(att&&att.id===id)att.ok(esito)};
const una=(t,vel)=>new Promise(ok=>{const id=String(++giro);att={id,ok};
  if(A?.parla)return A.parla(t,L(),vel,id);
  const u=new SpeechSynthesisUtterance(t);u.lang=L();u.rate=vel;const v=S.getVoices().find(v=>v.lang.replace('_','-').startsWith(L().slice(0,2)));if(v)u.voice=v;u.onend=()=>window.onVoce(id,'fine');u.onerror=()=>window.onVoce(id,'fermo');S.speak(u)});
/** ferma subito */
export function ferma(){tasto=null;const a=att;att=null;giro++;if(a){A?.zitto?A.zitto():S?.cancel();a.ok('fermo')}}
/** legge i pezzi uno dopo l'altro; passo(i) prima di ognuno. Torna 'fine', 'fermo' o 'manca' (voce della lingua non installata) */
export async function leggi(P,{vel=1,da=0,passo}={}){ferma();const io=tasto={};for(let i=da;i<P.length;i++){const F=frasi(pulisci(P[i]));if(!F.length)continue;passo?.(i);for(const f of F){const e=await una(f,vel);if(tasto!==io)return'fermo';if(e!=='fine'){att=null;tasto=null;return e}}}att=null;tasto=null;return'fine'}
export const parla=()=>!!tasto;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&tasto&&!window.voceSempre)ferma()});
