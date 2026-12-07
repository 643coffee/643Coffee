import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';
import { initialState,cleanState,toggleFavorite,quantity,total,beginOrder,acceptResult,advanceOrder } from './client-model.js';
import {freshLoyalty,cleanLoyalty,loyaltyStatus,creditDemo,redeemDemo} from './loyalty.js';
const catalog=window.COFFEE643_DEMO_CATALOG;if(!Array.isArray(catalog))throw Error('Catalogue absent');
const key='coffee643_mobile_demo_v2';let state=initialState(),tab='menu',category='all';try{state=cleanState(JSON.parse(localStorage.getItem(key)),catalog)}catch{}
const loyaltyKey='coffee643_mobile_demo_loyalty_v1';let loyalty=freshLoyalty();try{loyalty=cleanLoyalty(JSON.parse(localStorage.getItem(loyaltyKey)))}catch{}
function saveLoyalty(next){loyalty=next;try{localStorage.setItem(loyaltyKey,JSON.stringify(loyalty))}catch{}}
// Recovery if app stopped between order and loyalty persistence.
saveLoyalty(creditDemo(loyalty,state.order));
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n/100);
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
function save(next){state=next;try{localStorage.setItem(key,JSON.stringify(state));}catch{}saveLoyalty(creditDemo(loyalty,state.order));render()}
function button(text,handler){const b=node('button',text);b.type='button';b.onclick=()=>{try{handler();$('message').textContent=''}catch(e){$('message').textContent=e.message}};return b}
function card(p){const e=node('article',undefined,'card');e.append(node('h3',p.name),node('p',p.description),node('p',money(p.price)));const line=node('div',undefined,'line');const fav=button(state.favorites.includes(p.id)?'Retirer des favoris':'Ajouter aux favoris',()=>save(toggleFavorite(state,p.id,catalog)));fav.setAttribute('aria-pressed',String(state.favorites.includes(p.id)));line.append(fav,button('Ajouter au panier démo',()=>save(quantity(state,p.id,1,catalog))));e.append(line);return e}
function render(){
 const view=$('view');view.replaceChildren();for(const name of ['menu','favorites','cart','tracking','loyalty'])$(name+'Tab').setAttribute('aria-pressed',String(tab===name));
 if(tab==='menu'||tab==='favorites'){view.append(node('h2',tab==='menu'?'La carte de démonstration':'Mes favoris'));if(tab==='menu'){const select=node('select');select.setAttribute('aria-label','Catégorie');for(const c of ['all',...new Set(catalog.map(p=>p.category))]){const opt=node('option',c==='all'?'Toutes les catégories':c);opt.value=c;select.append(opt)}select.value=category;select.onchange=()=>{category=select.value;render()};view.append(select)}const products=catalog.filter(p=>tab==='favorites'?state.favorites.includes(p.id):category==='all'||p.category===category);if(!products.length)view.append(node('p','Aucun produit ici pour le moment.'));for(const p of products)view.append(card(p));return}
 if(tab==='loyalty'){
  const status=loyaltyStatus(loyalty);
  view.append(node('h2','Ma carte de fidélité · Démo'),node('p','Exemple de fonctionnement : 10 tampons fictifs = une récompense fictive. Aucune offre commerciale réelle.'));
  const panel=node('div',undefined,'card');
  panel.append(node('h3',status.stamps+' / 10 tampons'),node('p',status.rewards+' récompense(s) de test disponible(s)'));
  const stamps=node('div',undefined,'stamps');stamps.setAttribute('aria-hidden','true');
  for(let i=0;i<10;i++)stamps.append(node('span',i<status.stamps?'✓':String(i+1),i<status.stamps?'filled':''));
  panel.append(stamps);
  const redeem=button('Utiliser une récompense fictive',()=>{saveLoyalty(redeemDemo(loyalty));render()});redeem.disabled=status.rewards<1;
  panel.append(redeem);view.append(panel,node('p','Un tampon est ajouté après chaque commande de démonstration arrivée au statut prête. Ce stockage local ne constitue pas un justificatif de fidélité.'));
  return;
 }
 if(tab==='cart'){view.append(node('h2','Panier de démonstration'));for(const p of catalog.filter(p=>state.cart[p.id])){const e=node('div',undefined,'card');e.append(node('h3',p.name),node('p',state.cart[p.id]+' × '+money(p.price)));e.append(button('− Retirer',()=>save(quantity(state,p.id,-1,catalog))),button('+ Ajouter',()=>save(quantity(state,p.id,1,catalog))));view.append(e)}view.append(node('h3','Total indicatif : '+money(total(state,catalog))),node('p','Les options, horaires et disponibilités réels ne sont pas simulés.'));const b=button('Simuler une commande',()=>{const id='DEMO-'+crypto.randomUUID().replaceAll('-','').slice(0,8).toUpperCase();const next=beginOrder(state,catalog,id);tab='tracking';save(next)});b.disabled=!Object.keys(state.cart).length;view.append(b);return}
 view.append(node('h2','Suivi de démonstration'));if(!state.order){view.append(node('p','Aucune simulation en cours.'));return}const labels={pending:'Paiement fictif en attente',paid:'Paiement fictif confirmé',preparing:'Préparation simulée',ready:'Commande fictive prête',cancelled:'Simulation annulée'};view.append(node('p',state.order.id),node('h3',labels[state.order.status]));if(state.order.status==='pending'){view.append(button('Simuler le retour : confirmé',()=>save(acceptResult(state,{id:state.order.id,status:'paid'}))),button('Simuler le retour : annulé',()=>save(acceptResult(state,{id:state.order.id,status:'cancelled'}))))}if(['paid','preparing'].includes(state.order.status))view.append(button('Étape suivante (simulation)',()=>save(advanceOrder(state))));
}
for(const name of ['menu','favorites','cart','tracking','loyalty'])$(name+'Tab').onclick=()=>{tab=name;render()};
$('reset').onclick=()=>{tab='menu';loyalty=freshLoyalty();save(initialState());try{localStorage.removeItem(key);localStorage.removeItem(loyaltyKey)}catch{}$('message').textContent='Données de démonstration effacées.'};
$('share').onclick=async()=>{try{await Share.share({title:'643 Coffee & Co',url:'https://www.643coffeeandco.fr/'});}catch{$('message').textContent='Partage indisponible ou annulé.'}};
$('notification').onclick=async()=>{if(!Capacitor.isNativePlatform()){$('message').textContent='Teste cette fonction sur une application native compilée.';return}try{const permission=await LocalNotifications.requestPermissions();if(permission.display!=='granted'){$('message').textContent='Permission de notification refusée.';return}await LocalNotifications.schedule({notifications:[{id:643,title:'643 Coffee & Co · DÉMO',body:'Notification de test : aucune commande réelle.'}]});$('message').textContent='Notification locale demandée.';}catch{$('message').textContent='Notification indisponible sur cet appareil.'}};
render();
