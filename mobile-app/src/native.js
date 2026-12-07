import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
if (Capacitor.isNativePlatform()) {
  // Le prototype interdit tout paiement réel. Le parcours de retour sera validé en recette.
  window.coffee643NativeOpenCheckout = async value => {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'checkout.sumup.com' || url.username || url.password) throw new Error('URL non autorisée');
    throw new Error('Paiement désactivé dans le prototype');
    // Pour la recette future : intégrer le navigateur natif et la vérification serveur au retour.
  };
  const header = document.querySelector('main > header');
  if (header) {
    const notice = document.createElement('p');
    notice.setAttribute('role','status');
    notice.textContent='Version de démonstration — commandes et paiements désactivés.';
    notice.style.fontWeight='bold';
    header.prepend(notice);
    const share = document.createElement('button');
    share.type='button';
    share.textContent='Partager 643 Coffee & Co';
    share.addEventListener('click',async()=>{
      try{await Share.share({title:'643 Coffee & Co',url:'https://www.643coffeeandco.fr/'});}catch{ /* Annulation ou indisponibilité. */ }
    });
    header.append(share);
  }
}
