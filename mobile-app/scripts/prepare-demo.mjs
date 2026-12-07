import { readFile, mkdir, writeFile, cp, rm, rename } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
export function patchIndex(html) {
  const replaceOnce = (s, old, next) => {
    if (s.split(old).length !== 2) throw new Error('Source incompatible : ' + old.slice(0, 60));
    return s.replace(old, next);
  };
  html = replaceOnce(html, "const isAdmin=new URLSearchParams(location.search).get('admin')==='1', demo=!URL_SB||!KEY_SB;", 'const isAdmin=false, demo=true;');
  html = replaceOnce(html, 'location.assign(u.href);', "if(window.coffee643NativeOpenCheckout){\n      window.coffee643NativeOpenCheckout(u.href).catch(()=>{msg('result','Impossible d’ouvrir le paiement. Vérifie son statut avant de réessayer.',true)});\n    }else{\n      throw Error('Paiement désactivé dans la démonstration.');\n    }");
  const guard = `<meta http-equiv="Content-Security-Policy" content="connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'">\n<script>if(location.search){history.replaceState(null,'',location.pathname+location.hash);}</script>`;
  html = replaceOnce(html, '</head>', guard + '</head>');
  html = replaceOnce(html, '</body>', '<script src="native.js"></script></body>');
  return html;
}
export async function prepare(source, dest) {
  source=resolve(source); dest=resolve(dest);
  if(source===dest || dest.startsWith(source+'/') || source.startsWith(dest+'/')) throw new Error('Utilise un dépôt source indépendant du dossier www.');
  const patched=patchIndex(await readFile(resolve(source,'index.html'),'utf8'));
  const temp=dest+'.tmp';
  await rm(temp,{recursive:true,force:true});
  await mkdir(temp,{recursive:true});
  try {
    const files=['carte.html','click-and-collect.html','coffee-shop-montauroux.html','confidentialite.html','cookies.html','cgv.html','evenements.html','mentions-legales.html','planning.html','restauration-montauroux.html','icon-192.png','icon-512.png','assets'];
    for (const f of files) await cp(resolve(source,f),resolve(temp,f),{recursive:true,errorOnExist:true,force:false});
    await writeFile(resolve(temp,'index.html'),patched);
    await rm(dest,{recursive:true,force:true});
    await rename(temp,dest);
  } catch(e) { await rm(temp,{recursive:true,force:true}); throw e; }
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const source=process.argv[2];
  if(!source) throw new Error('Usage : npm run prepare:demo -- /chemin/vers/643Coffee');
  await prepare(source,resolve(dirname(fileURLToPath(import.meta.url)),'../www'));
  console.log('Bundle de démonstration préparé (API désactivée). Lance npm run bundle.');
}
