export function extractCatalog(html){
  const line=html.split("\n").find(x=>x.startsWith("const SEED="));
  if(!line)throw Error("Catalogue introuvable");
  const raw=JSON.parse(line.slice(11).replace(/;$/,""));
  if(!Array.isArray(raw.menu))throw Error("Catalogue invalide");
  const seen=new Set();
  return raw.menu.filter(p=>p.available===true).map(p=>{
    if(typeof p.id!=="string"||!p.id||["__proto__","constructor","prototype"].includes(p.id)||seen.has(p.id)||typeof p.name!=="string"||typeof p.category!=="string"||!Number.isSafeInteger(p.price)||p.price<0)throw Error("Produit invalide");
    seen.add(p.id);
    return {id:p.id,name:p.name,category:p.category,price:p.price,description:typeof p.description==="string"?p.description:""};
  });
}
