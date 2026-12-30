// sceglie la lingua: quella salvata, poi quella del telefono, altrimenti inglese
const L=['it','en','es'];let l=localStorage.lingua;
if(!L.includes(l))l=(navigator.languages||[navigator.language]).map(x=>x.slice(0,2).toLowerCase()).find(x=>L.includes(x))||'en';
document.documentElement.lang=window.LINGUA=l;
addEventListener('click',e=>{const b=e.target.closest('[data-lingua]');if(b){e.stopPropagation();localStorage.lingua=b.dataset.lingua;location.reload()}},true);
import(l==='it'?'./app.js':`./${l}/app.js`);
