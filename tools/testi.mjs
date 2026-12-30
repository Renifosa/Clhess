// Pezzi di testo dentro un file JS (stringhe e testo dei template), con le posizioni esatte
import {pathToFileURL} from 'url';import fs from 'fs';
export function pezzi(src){const P=[];let i=0;const N=src.length;
 const agg=(a,b,tpl)=>{if(b<=a)return;const s=src.slice(a,b);if(!tpl){P.push([a,b,s]);return}
  // nel template: testo fuori dai tag, piu gli attributi leggibili
  let k=0,st=a,dentro=tpl.tag;while(k<s.length){if(!dentro){const j=s.indexOf('<',k);if(j<0){P.push([st,b,s.slice(st-a)]);break}if(!/[a-zA-Z\/!]/.test(s[j+1]||'a')){k=j+1;continue}if(a+j>st)P.push([st,a+j,s.slice(st-a,j)]);dentro=true;k=j}else{const j=s.indexOf('>',k);const tag=s.slice(k,j<0?undefined:j);for(const m of tag.matchAll(/(aria-label|placeholder|title|alt)="([^"]*)/g)){const x=a+k+m.index+m[1].length+2;if(m[2])P.push([x,x+m[2].length,m[2]])}if(j<0)break;dentro=false;k=j+1;st=a+k;if(k>=s.length)break}}tpl.tag=dentro};
 let prev='';
 function codice(fine){let g=0;while(i<N){const c=src[i];
  if(fine&&c==='}'&&g===0){i++;return}
  if(c==='{')g++;if(c==='}')g--;
  if(c==='/'&&src[i+1]==='/'){while(i<N&&src[i]!=='\n')i++;continue}
  if(c==='/'&&src[i+1]==='*'){i=src.indexOf('*/',i)+2;continue}
  if(c==="'"||c==='"'){const a=i+1;i++;while(src[i]!==c){if(src[i]==='\\')i++;i++}
   const s=src.slice(a,i);if(/<[a-z]/.test(s))agg(a,i,{tag:false});else agg(a,i);i++;prev='s';continue}
  if(c==='`'){templ();prev='s';continue}
  if(c==='/'&&(/[(,=:\[!&|?{};\n>]/.test(prev)||/\breturn$/.test(src.slice(Math.max(0,i-6),i)))){i++;let k=false;while(src[i]!=='/'||k){if(src[i]==='\\')i++;else if(src[i]==='[')k=true;else if(src[i]===']')k=false;i++}i++;prev='r';continue}
  if(!/\s/.test(c))prev=c;i++}}
 function templ(){i++;let a=i;const tpl={tag:false};while(src[i]!=='`'){if(src[i]==='\\'){i+=2;continue}if(src[i]==='$'&&src[i+1]==='{'){agg(a,i,tpl);i+=2;prev='{';codice(true);a=i;continue}i++}agg(a,i,tpl);i++}
 codice(false);return P}
export const interessa=s=>/[a-zàèéìòù]{2}/i.test(s)&&(/[ A-ZÀÈÉÌÒÙàèéìòù’]/.test(s))&&!/^[\w-]*[_\-\/.#\[][\w\-\/.#\[\]=]*$/.test(s)&&!/^M?[\dMLHVCSQAZmlhvcsqaz., -]+$/.test(s);
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){for(const f of process.argv.slice(2)){const s=fs.readFileSync(f,'utf8');const u=[...new Set(pezzi(s).map(p=>p[2]).filter(interessa))];console.log('=== '+f+' '+u.length+' '+u.join('').length);for(const x of u)console.log(JSON.stringify(x).slice(1,-1).replace(/\\"/g,'"'))}}
