// Mette il sito installabile nel ramo gh-pages, da cui GitHub Pages lo pubblica. Poi: git push origin gh-pages
import {execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {prepara} from './web.mjs';
const R=fileURLToPath(new URL('..',import.meta.url)),I=path.join(R,'.git/indice-pagine'),{versione,file}=prepara();fs.rmSync(path.join(R,'server/sito/_headers'));fs.rmSync(I,{force:true});
const g=(...a)=>execFileSync('git',['-c','core.autocrlf=false','-c','core.safecrlf=false',...a],{cwd:R,env:{...process.env,GIT_INDEX_FILE:I},encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
g('--work-tree=server/sito','add','-A','-f','.');const albero=g('write-tree');let prima='';try{prima=g('rev-parse','--verify','-q','refs/heads/gh-pages')}catch{}
if(prima&&g('rev-parse',prima+'^{tree}')===albero)console.log('gh-pages è già aggiornato');else{const c=g('commit-tree',albero,...(prima?['-p',prima]:[]),'-m','Regno 64 '+versione+': sito','-m','Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>');g('update-ref','refs/heads/gh-pages',c);console.log('gh-pages',c.slice(0,7),file,'file')}
fs.rmSync(I,{force:true});
