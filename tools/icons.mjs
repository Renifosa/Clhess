// uso: node icons.mjs <sorgenti...> <out> : estrae solo le icone citate
import fs from 'fs';const a=process.argv.slice(2),out=a.pop();const J=JSON.parse(fs.readFileSync('tools/npm/icons/package/icons.json')).icons;const t=a.map(f=>fs.readFileSync(f,'utf8')).join('\n');const o={};
for(const m of t.matchAll(/['"|]([a-z0-9]+(?:-[a-z0-9]+)*)(?=['"|])/g))if(J[m[1]])o[m[1]]=J[m[1]].body;
for(const x of(process.env.X||'').split(' '))if(J[x])o[x]=J[x].body;fs.writeFileSync(out,'export const ICONS='+JSON.stringify(o)+';');console.log(Object.keys(o).length,(fs.statSync(out).size/1024|0)+'KB');
