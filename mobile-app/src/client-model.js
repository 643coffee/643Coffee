export function initialState(){return {favorites:[],cart:{},order:null}}

export function cleanState(raw,catalog){
  const s=initialState(),ids=new Set(catalog.map(p=>p.id));
  if(!raw||typeof raw!=="object")return s;
  if(Array.isArray(raw.favorites))s.favorites=[...new Set(raw.favorites.filter(id=>ids.has(id)))];
  if(raw.cart&&typeof raw.cart==="object")for(const [id,n] of Object.entries(raw.cart))if(ids.has(id)&&Number.isInteger(n)&&n>0&&n<=9)s.cart[id]=n;
  const o=raw.order;
  if(o&&typeof o.id==="string"&&/^DEMO-[A-Z0-9]{6,12}$/.test(o.id)&&["pending","paid","preparing","ready","cancelled"].includes(o.status))s.order={id:o.id,status:o.status};
  return s;
}

export function toggleFavorite(s,id,catalog){
  if(!catalog.some(p=>p.id===id))throw Error("Produit inconnu");
  return {...s,favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]};
}

export function quantity(s,id,delta,catalog){
  if(!catalog.some(p=>p.id===id)||![1,-1].includes(delta))throw Error("Quantité invalide");
  if(s.order?.status==="pending")throw Error("Termine la simulation en cours.");
  const cart={...s.cart},n=(cart[id]||0)+delta;
  if(n>9)throw Error("9 articles maximum par produit dans la démo");
  if(n<=0)delete cart[id];else cart[id]=n;
  return {...s,cart};
}

export function total(s,catalog){return catalog.reduce((sum,p)=>sum+(s.cart[p.id]||0)*p.price,0)}

export function beginOrder(s,catalog,id){
  if(s.order&&!["ready","cancelled"].includes(s.order.status))throw Error("Une simulation est déjà en cours");
  if(!Object.values(s.cart).some(n=>n>0)||!Object.keys(s.cart).every(id=>catalog.some(p=>p.id===id)))throw Error("Panier vide ou invalide");
  if(!/^DEMO-[A-Z0-9]{6,12}$/.test(id))throw Error("Identifiant invalide");
  return {...s,order:{id,status:"pending"}};
}

export function acceptResult(s,r){
  if(!s.order||s.order.status!=="pending"||r?.id!==s.order.id)return s;
  if(r.status==="paid")return {...s,cart:{},order:{...s.order,status:"paid"}};
  if(r.status==="cancelled")return {...s,order:{...s.order,status:"cancelled"}};
  return s;
}

export function advanceOrder(s){
  const next={paid:"preparing",preparing:"ready"}[s.order?.status];
  return next?{...s,order:{...s.order,status:next}}:s;
}

export function validateCheckoutUrl(value){
  const u=new URL(value);
  if(u.protocol!=="https:"||u.hostname!=="checkout.sumup.com"||u.port||u.username||u.password)throw Error("Adresse de paiement refusée");
  return u.href;
}

export function createReturnVerifier({readPending,queryStatus,onResult,onError=()=>{}}){
  let active=null;
  return async function verify(){
    if(active)return active;
    const token=readPending();
    if(typeof token!=="string"||!token)return;
    active=(async()=>{try{const result=await queryStatus(token);if(readPending()===token)await onResult(result,token);}catch(e){onError(e);}})();
    try{return await active;}finally{active=null;}
  };
}
