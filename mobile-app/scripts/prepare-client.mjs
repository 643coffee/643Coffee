import {readFile,mkdir,writeFile,copyFile,rm,rename} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {extractCatalog} from './extract-catalog.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),source=resolve(process.argv[2]||resolve(root,'..')),out=resolve(root,'www'),temp=resolve(root,'www-client-tmp');
if(source===out||source===temp||source.startsWith(out+'/')||source.startsWith(temp+'/'))throw Error('Source invalide');
const catalog=extractCatalog(await readFile(resolve(source,'index.html'),'utf8'));
await rm(temp,{recursive:true,force:true});await mkdir(temp,{recursive:true});
try{await copyFile(resolve(root,'src/client.html'),resolve(temp,'index.html'));await copyFile(resolve(root,'src/client.css'),resolve(temp,'client.css'));await copyFile(resolve(source,'icon-192.png'),resolve(temp,'icon-192.png'));await writeFile(resolve(temp,'catalog.js'),'window.COFFEE643_DEMO_CATALOG='+JSON.stringify(catalog)+';\n');await rm(out,{recursive:true,force:true});await rename(temp,out);console.log(catalog.length+' produits de départ copiés ; aucune configuration serveur.');}catch(e){await rm(temp,{recursive:true,force:true});throw e}
