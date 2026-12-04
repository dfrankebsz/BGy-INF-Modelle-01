import {readSession,progress,progressKey,readBody,correctProgress,json,fail} from '../lib/shared.mjs';
export default async function handler(req){try{const s=await readSession(req);if(!s)return fail('Bitte anmelden',401);
 const key=progressKey(s.user.className,s.user.id);
 if(req.method==='GET'){const saved=await progress().get(key,{type:'json'});return json({progress:saved||null})}
 if(req.method==='POST'||req.method==='PUT'){const body=await readBody(req);const value=correctProgress(body.progress);await progress().setJSON(key,value);return json({ok:true})}
 return fail('Methode nicht erlaubt',405);
}catch(e){return fail(e.message||'Fehler beim Fortschritt',400)}}
