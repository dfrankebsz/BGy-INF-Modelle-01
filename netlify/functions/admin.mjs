import {users,progress,sessions,readSession,listAll,userPrefix,progressPrefix,progressKey,publicUser,passwordHash,readBody,json,fail,safeSummary} from '../lib/shared.mjs';
import {randomBytes} from 'node:crypto';
export default async function handler(req){try{
 const s=await readSession(req);if(!s)return fail('Bitte anmelden',401);if(s.user.role!=='teacher')return fail('Nur für Lehrkräfte',403);
 const cls=s.user.className;
 if(req.method==='GET'){
  const keys=await listAll(users(),userPrefix(cls));const out=[];
  for(const key of keys){const user=await users().get(key,{type:'json'});if(!user||user.className.toLowerCase()!==cls.toLowerCase())continue;const data=await progress().get(progressKey(cls,user.id),{type:'json'});out.push({...publicUser(user),...safeSummary(data)})}
  return json({users:out});
 }
 if(req.method!=='POST')return fail('Methode nicht erlaubt',405);
 const body=await readBody(req);
 if(body.action==='reset-all'){
  const keys=await listAll(progress(),progressPrefix(cls));for(const key of keys)await progress().delete(key);return json({ok:true,count:keys.length});
 }
 if(!['reset-password','delete-user'].includes(body.action))return fail('Unbekannte Aktion');
 const id=String(body.userId||'');if(!/^[a-f0-9]{64}$/.test(id))return fail('Ungültiges Konto');
 const keys=await listAll(users(),userPrefix(cls));const key=keys.find(k=>k.endsWith('_'+id));if(!key)return fail('Konto nicht gefunden',404);
 const u=await users().get(key,{type:'json'});if(!u||u.className.toLowerCase()!==cls.toLowerCase()||u.role!=='student')return fail('Aktion für dieses Konto nicht erlaubt',403);
 if(body.action==='reset-password'){
  const newPassword=randomBytes(12).toString('base64url');u.passwordHash=passwordHash(newPassword);await users().setJSON(key,u);
  const sessionKeys=await listAll(sessions(),'sid_');for(const sk of sessionKeys){const rec=await sessions().get(sk,{type:'json'});if(rec?.userKey===key)await sessions().delete(sk)}
  return json({ok:true,password:newPassword});
 }
 await users().delete(key);await progress().delete(progressKey(cls,u.id));
 const sessionKeys=await listAll(sessions(),'sid_');for(const sk of sessionKeys){const rec=await sessions().get(sk,{type:'json'});if(rec?.userKey===key)await sessions().delete(sk)}
 return json({ok:true});
}catch(e){return fail(e.message||'Verwaltung konnte nicht ausgeführt werden',400)}}
