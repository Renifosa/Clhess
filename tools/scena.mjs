// Impacchetta le scene 3D (scena/ + three.js) in www/scena.js. Prima volta: npm install dentro scena/
import path from 'path';import {createRequire} from 'module';
const S=path.resolve(import.meta.dirname,'../scena'),{build}=createRequire(S+'/')('esbuild');
await build({entryPoints:[S+'/scena.js'],bundle:true,format:'esm',minify:true,legalComments:'eof',outfile:path.resolve(S,'../www/scena.js'),logLevel:'warning'});console.log('www/scena.js');
