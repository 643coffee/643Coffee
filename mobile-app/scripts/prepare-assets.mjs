import {mkdir,copyFile,readFile} from 'node:fs/promises';import {resolve,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const src=resolve(root,'../icon-512.png'),data=await readFile(src);
if(data.length<24||data.toString('hex',0,8)!=='89504e470d0a1a0a'||data.readUInt32BE(16)!==512||data.readUInt32BE(20)!==512)throw Error('Logo source inattendu');
await mkdir(resolve(root,'assets'),{recursive:true});await copyFile(src,resolve(root,'assets/logo.png'));
console.log('Logo 512x512 prêt. Pour les stores, vérifier un master 1024x1024 et générer les ressources natives selon la documentation Capacitor.');
