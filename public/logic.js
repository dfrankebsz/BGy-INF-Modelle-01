export function compare(t,v){switch(t.type){
 case 'single':case 'tf':return v!==null&&Number(v)===t.answer;
 case 'multi':return Array.isArray(v)&&JSON.stringify([...v].sort((a,b)=>a-b))===JSON.stringify([...t.answer].sort((a,b)=>a-b));
 case 'number':return v!==null&&v!==''&&Number.isFinite(Number(v))&&Math.abs(Number(v)-t.answer)<.00001;
 case 'order':return Array.isArray(v)&&JSON.stringify(v)===JSON.stringify(t.answer);
 case 'match':case 'classify':return Array.isArray(v)&&v.length===t.answer.length&&v.every((x,i)=>x===(t.type==='match'?t.answer[i][1]:t.answer[i]));
 case 'text':return false;
}return false}
export function defaultAnswer(t){if(t.type==='order')return [...t.opts].reverse();if(t.type==='classify')return Array(t.opts.items.length).fill('');if(t.type==='match')return Array(t.opts.length).fill('');return t.type==='multi'?[]:null}
export function points(t){return (t.bonus?8:0)+({1:8,2:14,3:20}[t.afb]||8)}
export function validateTask(t){
 if(!['single','multi','tf','order','match','classify','number','text'].includes(t.type))throw Error('Typ ungültig: '+t.id);
 if(!t.question||!t.solution||t.afb<1||t.afb>3)throw Error('Metadaten unvollständig: '+t.id);
 if(['single','tf'].includes(t.type)&&(!Array.isArray(t.opts)||t.answer<0||t.answer>=t.opts.length))throw Error('Einzelauswahl ungültig: '+t.id);
 if(t.type==='multi'&&(!Array.isArray(t.answer)||!t.answer.length||new Set(t.answer).size!==t.answer.length||t.answer.some(i=>i<0||i>=t.opts.length)))throw Error('Mehrfachauswahl ungültig: '+t.id);
 if(t.type==='number'&&!Number.isFinite(t.answer))throw Error('Zahlenlösung ungültig: '+t.id);
 if(t.type==='order'&&(!Array.isArray(t.opts)||new Set(t.opts).size!==t.opts.length))throw Error('Reihenfolge ungültig: '+t.id);
 if(t.type==='match'&&(!Array.isArray(t.opts)||new Set(t.opts.map(p=>p[1])).size!==t.opts.length))throw Error('Zuordnung ungültig: '+t.id);
 if(t.type==='classify'&&(!t.opts.items.length||t.opts.items.some(x=>!t.opts.categories.includes(x[1]))))throw Error('Kategorisierung ungültig: '+t.id);
 if(t.bonus&&t.afb===1)throw Error('Bonus darf nicht AFB I sein: '+t.id);
 return true;
}
