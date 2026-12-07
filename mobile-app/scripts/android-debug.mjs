import {spawnSync} from 'node:child_process';import {existsSync} from 'node:fs';import {resolve,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const win=process.platform==='win32';
function run(cmd,args,cwd=root){const r=spawnSync(cmd,args,{cwd,stdio:'inherit',shell:win});if(r.error||r.status!==0)throw Error('Échec : '+cmd+' '+args.join(' '))}
if(Number(process.versions.node.split('.')[0])<22)throw Error('Node 22+ nécessaire');
if(!process.env.ANDROID_HOME&&!process.env.ANDROID_SDK_ROOT&&!existsSync(resolve(root,'android/local.properties')))throw Error('SDK Android non configuré');
if(!existsSync(resolve(root,'node_modules/@capacitor/cli')))throw Error('Lancer npm install avant la compilation');
run('npm',['test']);run('npm',['run','build:client']);
if(!existsSync(resolve(root,'android/gradlew')))run('npx',['--no-install','cap','add','android']);
run('npx',['--no-install','cap','sync','android']);
run(win?'gradlew.bat':'./gradlew',['assembleDebug'],resolve(root,'android'));
console.log('APK de test : android/app/build/outputs/apk/debug/app-debug.apk. Ne pas publier.');
