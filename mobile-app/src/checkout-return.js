import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { createReturnVerifier,validateCheckoutUrl } from './client-model.js';
// Non importé dans le bundle de démonstration. Nécessite un backend de recette
// autorisé. Un retour navigateur ne prouve jamais un paiement.
export async function connectCheckoutReturn({readPending,queryStatus,onResult,onError}){
 const verify=createReturnVerifier({readPending,queryStatus,onResult,onError});
 const listeners=[];
 try{listeners.push(await Browser.addListener('browserFinished',()=>void verify()));listeners.push(await App.addListener('appStateChange',s=>{if(s.isActive)void verify()}));}catch(e){await Promise.allSettled(listeners.map(l=>l.remove()));throw e}
 return {verify,open:async url=>Browser.open({url:validateCheckoutUrl(url)}),dispose:async()=>Promise.allSettled(listeners.map(l=>l.remove()))};
}
