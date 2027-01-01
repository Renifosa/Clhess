// Il palco delle spiegazioni: una frase alla volta, e per ogni frase che cosa si vede sulla scacchiera. Vale per tutte le lingue.
/** divide un testo in frasi senza spezzare i grassetti */
export const frasi=t=>{const o=[];let g=0,s='';for(let i=0;i<t.length;i++){if(t.startsWith('**',i)){g^=1;s+='**';i++;continue}s+=t[i];if(!g&&/[.!?]/.test(t[i])&&/^[»”"’)]*(\s+)(\*\*)?[«“¿¡"(]*[A-ZÀ-ÝŁ]/.test(t.slice(i+1))){const m=t.slice(i+1).match(/^[»”"’)]*/)[0];o.push((s+m).trim());s='';i+=m.length}}if(s.trim())o.push(s.trim());return o};
const S='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
// frecce ; case ; mosse da mostrare ; posizione.  '' = resta tutto com'è, '=' = la frase si unisce alla precedente
// case: e4:g verde, r rossa, b blu, con un'etichetta facoltativa (d2:b1); e* e *4 = tutta la colonna o la traversa.  '<' fra le mosse = si torna all'inizio.  posizione '^' = quella della frase prima
const B={
'torre.0':['','=',';e*:b *4:g',';e4:g'],
'torre.1':['','d4d8 d4d1 d4a4 d4h4;;d4d8 < d4h4 <','d4d5;d6:r;;8/8/3P4/8/3R4/8/8/8 w - - 0 1'],
'alfiere.0':['d4h8 d4a7 d4g1 d4a1;;d4g7 < d4a7 <','d4h8:b d4a1:b d4a7:b d4g1:b e4a8 e4h1 e4b1 e4h7;;;8/8/8/8/3BB3/8/8/8 w - - 0 1'],
'donna-re.0':['d4d8 d4h4 d4d1 d4a4 d4h8:b d4a7:b d4g1:b d4a1:b;;d4d8 < d4h8 <'],
'donna-re.2':['d4d5 d4e5 d4e4 d4e3 d4d3 d4c3 d4c4 d4c5',';d4:g','e8e3:r;e5:r e4:r e3:r;;4r3/8/8/8/3K4/8/8/8 w - - 0 1'],
'cavallo.0':['d4e6 d4f5 d4f3 d4e2 d4c2 d4b3 d4b5 d4c6;d5:b d6:b e6:g;d4e6 <','d4e6;e6:g;d4e6 <;8/8/8/2PPP3/2PNP3/2PPP3/8/8 w - - 0 1','d4e6 e6f4:b;d4:b e6:g f4:b;;8/8/8/8/3N4/8/8/8 w - - 0 1'],
'pedone.0':['e2e3;e3:g;e2e3 <','e2e4;e3:g e4:g;e2e4 <','e4e5;e3:r;;4k3/8/8/8/4P3/8/8/4K3 w - - 0 1'],
'matto.0':['e1e8:r;e8:r','e8d8 a7e7:b a5e1:r;e8:r;;4k3/r7/8/b7/8/8/8/4R1K1 b - - 0 1'],
'matto.1':['a8g8:r;g8:r f8:r h8:r','='],
'speciali.0':['e1g1;;e1g1+h1f1 <',';g1:g;e1g1+h1f1'],
'valore.0':[';b5:b1 c5:b3 d5:b3 e5:b5 f5:b9;;8/8/8/1PNBRQ2/8/8/8/8 w - - 0 1',';d5:g;;8/8/8/3K4/8/8/8/8 w - - 0 1'],
'presa.0':['f3e5:r;e5:r;;rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2','f3e5:r c6e5:b;e5:g;;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'],
'conta.0':[';d5:g','d2d5 c6d5:r d8d5:r;d5:g d2:b1 d1:b2 c6:r1 d8:r2',''],
'apertura1.0':['',';e4:g d4:g e5:g d5:g;e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1+h1f1'],
'forchetta.0':['c7e8:r c7a8:r',';a8:r;e8d7 c7a8','='],
'inchiodatura.0':['e1e8:r;e5:r',''],
'infilata.0':['e1e5:r e5e8:r;e5:r',';;e5d5 e1e8'],
'duetorri.0':[';*4:b;b3b5',';;b3b5 e5e6 a4a6 e6e7 b5b7 e7e8 a6a8','a5g5;a5:r;;8/8/1k6/R7/7R/8/8/6K1 w - - 0 1'],
'mattodonna.0':['',';;e5d6 c4b5 d6c7 b5a6','+;;c7d8 a6b7',';;b7d7;3k4/1Q6/3K4/8/8/8/8/8 w - - 0 1'],
'mattodonna.1':[';a8:r a7:b b7:b b8:b'],
'scoperta.0':['e4a8;e4:g','e4a8 e1e8:r;e4:g'],
'doppio.0':['g5d8:r d1d8:r;d8:r','d8c7:b d8e8:b;d8:r','='],
'corridoio.0':[';f7:r g7:r h7:r;;6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','d8g8:r;f7:r g7:r h7:r;d1d8;^'],
'difensore.0':[';d5:g','f6d5:b;f6:r d5:g','g5f6;f6:r d5:g'],
'matto2.0':['','a2a7'],
'opposizione.0':['',';e4:g e6:r e5:b',''],
'quadrato.0':['a5a8;a8:g','a5d5:b d5d8:b d8a8:b a8a5:b','','a5a8;a8:g'],
'italiana.0':[';;e2e4 e7e5 g1f3 b8c6 f1c4;'+S,'c4f7;f7:r'],
'mattotorre.0':['',';*5:b;a1a5',';;a1a6 e6e7'],
'deviazione.0':['d8e8:b;d8:r e8:b','e1e8 a4e8;d8:r',''],
'attrazione.0':['','f7h8:r;g8:b g7:b h7:b'],
'lucena.0':['','c2c8:r;d8:g d7:g','e1e4;*4:b'],
'philidor.0':['','=','h6a6:b;*6:b e8:g'],
'pedoni.0':['',';d5:r c*:b e*:b',';d3:r d4:r;;4k3/pp3ppp/8/8/3P4/3P4/PP3PPP/4K3 w - - 0 1','d5d8;d5:g;;4k3/pp3ppp/8/3P4/8/8/PP3PPP/4K3 w - - 0 1'],
'colonne.0':[';b*:b','b7a7 b7f7;*7:b'],
'gambetto.0':[';c4:g;d2d4 d7d5 c2c4;'+S,'d5c4:r;c4:g'],
'attacco.0':[';g8:r','d3h7 f3g5:b;h7:r'],
'intrappolato.0':['a7b6:b a7b8:b;a7:r',''],
'greco.0':['d3h7','d3h7 f3g5:b d1h5:b;d3:g f6:r'],
'intermezzo.0':['',''],
'interferenza.0':['d8d2:b c4d5;d5:g d2:r;;3r2k1/5ppp/8/8/2B1P3/8/R2n1PPP/6K1 w - - 0 1','e4d5 e1e8:b;e4:g;;6k1/5ppp/8/8/4B3/8/5PPP/4R1K1 w - - 0 1'],
'avamposto.0':[';d5:g c*:b e*:b','e4d5:b d5e7 d5c7 d5f6;d5:g'],
'coloriopposti.0':['d5a8:b d5h1:b d2a5 d2h6;d5:b d2:g',''],
'siciliana.0':[';;e2e4 c7c5;'+S,'c5d4;d4:g',''],
'profilassi.0':['c8g4:r;g4:r','h3g4:b;h3:g'],
'cavallofin.0':['a5a8;a5:g'],
'zugzwang.0':[';d4:g d5:r','='],
'quieta.0':['','a2a7',''],
'candidate.0':['e2e4 d2d4 g1f3 c2c4','='],
'qualita.0':['c8c3;c3:r',''],
'minoranza.0':[';a2:g b4:g a7:r b7:r c6:r',';c6:r;b4b5 a7a6 b5c6 b7c6','='],
'raggix.0':['d8d2:r;d4:b','d1d8;d2:g'],
'difesa.0':[';;;6k1/6p1/8/7Q/8/8/1q4PP/7K w - - 0 1',';;h5e8 g8h7 e8h5 h7g8 h5e8;^'],
'triangolo.0':[';c5:g','c5d5 d5d4:b d4c4:b c4d5:b;;c5d5 c7c8 d5d4 c8d8 d4c4 d8c8 c4d5'],
'fortezza.0':['','h6h8:b;h8:r',''],
'iniziativa.0':['',''],
'opera.0':['','=','','='],'immortale.0':['','=',''],'sempreverde.0':['','=',''],'rubinstein.0':['','=',''],
'convertire.0':[';;;6k1/5ppp/8/8/1P6/8/5PPP/6K1 w - - 0 1','b4b8;b4:g g7:r;;^']};
export const BATTUTE=B;
export const frecce=a=>(a||'').split(' ').filter(Boolean).map(x=>[x.slice(0,2),x.slice(2,4),x[5]||'g']);
export const caselle=m=>{const o={};for(const x of(m||'').split(' ').filter(Boolean)){const[c,k]=x.split(':');if(c[1]==='*')for(let i=1;i<9;i++)o[c[0]+i]=k;else if(c[0]==='*')for(const f of'abcdefgh')o[f+c[1]]=k;else o[c]=k}return o};
/** le battute di un passo «say»: testo, frecce, case, mosse e posizione di partenza */
export function battute(s){const F=frasi(s.x),R=B[s.k],o=[];if(!R||R.length!==F.length)return[{x:s.x,a:frecce(s.a),m:caselle(s.m),g:[],f:s.f}];
  F.forEach((x,i)=>{const r=R[i];if(r==='='&&o.length){o.at(-1).x+=' '+x;return}const p=o.at(-1);if(!r||r==='='){o.push(p?{...p,x,g:[],piu:true}:{x,a:[],m:{},g:[],f:s.f});return}
    const[a,m,g,f]=r.split(';');o.push({x,piu:a==='+',a:a==='+'?[]:frecce(a),m:caselle(m),g:(g||'').split(' ').filter(Boolean),f:f==='^'?p.f:f||s.f})});return o}
/** toglie «Esatto.» e simili quando la risposta era sbagliata */
export const senzaSi=t=>{const r=t.replace(/^(Esatto|Giusto|Sì|Exactly|Right|Yes|Exacto|Correcto|Sí)[.:,]\s*(ed |and |y )?/,'');return r[0].toUpperCase()+r.slice(1)};
/** il ritmo scelto: moltiplica le attese; scorri = durata dello scivolamento dei pezzi */
export const RITMO={calmo:[1.5,.5],normale:[1,.32],rapido:[.6,.18]};
