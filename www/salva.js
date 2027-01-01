// Rete di sicurezza dei dati salvati. Un valore rovinato torna a quello di partenza, e se l'app non parte si può comunque recuperare tutto.
const tipo=x=>Array.isArray(x)?'a':x===null?'n':typeof x;
/** copia dei valori di partenza con sopra quelli letti, solo se sono dello stesso tipo */
export const sana=(DEF,o)=>{const r=structuredClone(DEF);if(tipo(o)!=='object')return r;for(const k in o){if(!(k in DEF)||DEF[k]===null||o[k]===null&&DEF[k]===null)r[k]=o[k];else if(tipo(o[k])===tipo(DEF[k])&&!(typeof o[k]==='number'&&!Number.isFinite(o[k])))r[k]=o[k]}return r};
