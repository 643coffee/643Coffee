export function freshLoyalty(){return {credited:[],redeemed:0}}

export function cleanLoyalty(raw){const result=freshLoyalty();if(!raw||typeof raw!=="object")return result;if(Array.isArray(raw.credited))result.credited=[...new Set(raw.credited.filter(x=>typeof x==="string"&&/^DEMO-[A-Z0-9]{6,12}$/.test(x)))].slice(0,1000);if(Number.isInteger(raw.redeemed)&&raw.redeemed>=0&&raw.redeemed<=Math.floor(result.credited.length/10))result.redeemed=raw.redeemed;return result}

export function loyaltyStatus(s){const available=s.credited.length-s.redeemed*10;return {stamps:available%10,rewards:Math.floor(available/10),total:s.credited.length}}

export function creditDemo(s,order){if(order?.status!=="ready"||typeof order.id!=="string"||!/^DEMO-[A-Z0-9]{6,12}$/.test(order.id)||s.credited.includes(order.id)||s.credited.length>=1000)return s;return {...s,credited:[...s.credited,order.id]}}

export function redeemDemo(s){if(loyaltyStatus(s).rewards<1)throw Error("Aucune récompense de démonstration disponible.");return {...s,redeemed:s.redeemed+1}}
