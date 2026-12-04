import {users,sessions,attempts,publicUser,accountKey,normalizeUserInput,passwordHash,passwordMatch,validPwd,readSession,createSession,sessionHash,readBody,json,fail} from '../lib/shared.mjs';
export default async function handler(req){try{
 if(req.method==='GET'){const s=await readSession(req);return s?json({user:publicUser(s.user)}):fail('Nicht angemeldet',401)}
 if(req.method!=='POST')return fail('Methode nicht erlaubt',405);
 const body=await readBody(req);
 if(body.action==='logout'){const s=await readSession(req);if(s)await sessions().delete('sid_'+s.sid);return json({ok:true})}
 if(!['register','login'].includes(body.action))return fail('Unbekannte Aktion');
 const {className,nickname}=normalizeUserInput(body),key=accountKey(className,nickname),password=String(body.password||'');
 if(body.action==='register'){
  if(!validPwd(password))return fail('Passwort benötigt 8 bis 128 Zeichen.');
  const role=body.role==='teacher'?'teacher':'student';
  if(role==='teacher'){
    const code=process.env.TEACHER_ACCESS_CODE||'';
    if(code.length<12)return fail('Lehrercode muss auf Netlify mit mindestens 12 Zeichen konfiguriert werden.',503);
    const supplied=String(body.teacherCode||'');
    // Avoid leaking details if teacher code is incorrect.
    if(supplied!==code)return fail('Lehrercode ist nicht korrekt.',403);
  }
  if(await users().get(key))return fail('Dieser Nickname ist in der Klasse bereits vergeben.',409);
  const user={id:key.split('_').at(-1),nickname,className,role,passwordHash:passwordHash(password),createdAt:new Date().toISOString()};
  await users().setJSON(key,user);
  const token=await createSession(user,key);
  return json({token,user:publicUser(user)},201);
 }
 const lockKey='attempt_'+key,attempt=await attempts().get(lockKey,{type:'json'})||{n:0,until:0};
 if(attempt.n>=8&&attempt.until>Date.now())return fail('Zu viele Versuche. Bitte später erneut versuchen.',429);
 const user=await users().get(key,{type:'json'});
 if(!user||!passwordMatch(password,user.passwordHash)){
  const n=attempt.until>Date.now()?attempt.n+1:1;
  await attempts().setJSON(lockKey,{n,until:Date.now()+15*60*1000});
  return fail('Klasse, Nickname oder Passwort sind nicht korrekt.',401);
 }
 await attempts().delete(lockKey);
 const token=await createSession(user,key);return json({token,user:publicUser(user)});
}catch(e){return fail(e.message==='Ungültige Anfrage'?e.message:'Anmeldung konnte nicht verarbeitet werden.',400)}}
