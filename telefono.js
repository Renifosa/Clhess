// Ciò che cambia da un dispositivo all'altro: condividere, copiare, tenere acceso lo schermo, tasto indietro, installazione. Niente testi qui.
const A=window.Android,n=navigator;
export const ios=/iPhone|iPad|iPod/.test(n.userAgent)||(/Macintosh/.test(n.userAgent)&&n.maxTouchPoints>1);
export const dentro=()=>!!A||n.standalone===true||matchMedia('(display-mode: standalone)').matches;
/** copia anche dove gli appunti moderni mancano (rete di casa senza https) */
export async function copia(t,dove=document.body){try{await n.clipboard.writeText(t);return true}catch{}const e=document.createElement('textarea');e.value=t;e.readOnly=true;e.style.cssText='position:fixed;top:0;opacity:0';dove.append(e);e.select();e.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}e.remove();return ok}
/** 'inviato' se si apre il foglio di condivisione, 'copiato' se resta solo la copia, '' se nulla riesce */
export async function condividi(t,dove){if(A?.condividi){A.condividi(t);return'inviato'}if(n.share&&n.maxTouchPoints>0)try{await n.share({text:t});return'inviato'}catch(e){if(e.name==='AbortError')return'inviato'}return await copia(t,dove)?'copiato':''}
// schermo acceso durante lezioni e partite: il blocco cade quando si cambia app, quindi si richiede al ritorno
let vuole=false,lock=null;
export async function acceso(si){if(A){A.sveglio?.(si);return}vuole=si;if(!si){lock?.release().catch(()=>{});lock=null;return}if(lock||document.hidden||!n.wakeLock)return;try{const l=await n.wakeLock.request('screen');if(!vuole)return l.release();lock=l;l.onrelease=()=>{if(lock===l)lock=null}}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vuole)acceso(true)});
// indietro del browser e gesto dal bordo: chiude quello che è aperto, come il tasto di Android
if(!A){let pronto=false;addEventListener('pointerup',()=>{if(!pronto){pronto=true;history.pushState({r:1},'')}});addEventListener('popstate',()=>{if(!pronto)return;if(window.onBack?.())history.pushState({r:1},'');else{pronto=false;history.back()}})}
// installazione
let invito=null,avvisa=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();invito=e;avvisa?.()});addEventListener('appinstalled',()=>{invito=null;avvisa?.()});
export const installabile=()=>dentro()?'':ios?'ios':invito?'altro':'';
export const quandoCambia=f=>{avvisa=f};
export async function installa(){const e=invito;if(!e)return;invito=null;e.prompt();await e.userChoice;avvisa?.()}
if(!A)n.storage?.persist?.().catch(()=>{});
