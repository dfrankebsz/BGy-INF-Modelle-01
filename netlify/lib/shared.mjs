import {getStore} from '@netlify/blobs';
import {createHash,randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {TASK_BY_ID as taskMeta} from '../../public/tasks.js';
const USERS='modellab-users-v2',SESSIONS='modellab-sessions-v2',PROGRESS='modellab-progress-v2',ATTEMPTS='modellab-attempts-v2';
export const store=(name)=>getStore(name);
export const users=()=>store(USERS),sessions=()=>store(SESSIONS),progress=()=>store(PROGRESS),attempts=()=>store(ATTEMPTS);
const digest=s=>createHash('sha256').update(s).digest('hex');
export const cleanName=(s,max=40)=>String(s||'').trim().normalize('NFKC').replace(/\s+/g,' ').slice(0,max);
export const checkClass=s=>/^[\p{L}\p{N} _.-]{2,40}$/u.test(s);
export const checkNick=s=>/^[\p{L}\p{N}_ .-]{2,40}$/u.test(s);
export const classKey=s=>digest(s.toLowerCase()).slice(0,24);
export const accountId=(c,n)=>digest(c.toLowerCase()+'\x00'+n.toLowerCase());
export const accountKey=(c,n)=>'usr_'+classKey(c)+'_'+accountId(c,n);
export const userPrefix=c=>'usr_'+classKey(c)+'_';
export const progressKey=(c,id)=>'prog_'+classKey(c)+'_'+id;
export const progressPrefix=c=>'prog_'+classKey(c)+'_';
export const validPwd=p=>typeof p==='string'&&p.length>=8&&p.length<=128;
export function passwordHash(password,salt=randomBytes(16).toString('hex')){return `${salt}:${scryptSync(password,salt,64).toString('hex')}`}
export function passwordMatch(password,stored){try{const [salt,hex]=stored.split(':');const a=Buffer.from(hex,'hex'),b=scryptSync(password,salt,a.length);return a.length===b.length&&timingSafeEqual(a,b)}catch{return false}}
export const sessionHash=token=>digest(token);
export function publicUser(u){return {id:u.id,nickname:u.nickname,className:u.className,role:u.role}}
export function json(data,status=200,extra={}){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':extra.origin||'null','X-Content-Type-Options':'nosniff'}})}
export function fail(message,status=400){return json({error:message},status)}
export async function readBody(req){try{if((Number(req.headers.get('content-length'))||0)>500000)throw Error('Anfrage zu groß');return await req.json()}catch{throw Error('Ungültige Anfrage')}}
export async function readSession(req){const h=req.headers.get('authorization')||'';const token=h.startsWith('Bearer ')?h.slice(7):'';if(!/^[a-zA-Z0-9_-]{30,130}$/.test(token))return null;const sid=sessionHash(token),record=await sessions().get('sid_'+sid,{type:'json'});if(!record||record.expires<Date.now())return null;const user=await users().get(record.userKey,{type:'json'});return user?{token,sid,user,record}:null}
export async function createSession(u,key){const token=randomBytes(32).toString('base64url');await sessions().setJSON('sid_'+sessionHash(token),{userKey:key,expires:Date.now()+21*24*60*60*1000});return token}
export async function listAll(storeInstance,prefix){const r=await storeInstance.list({prefix,paginate:false});return r.blobs.map(x=>x.key);}
export function correctProgress(v){if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Ungültiger Fortschritt');const s=JSON.stringify(v);if(s.length>350000)throw Error('Fortschritt zu groß');return v}
export function safeSummary(pr){if(!pr?.answers)return {done:0,xp:0};const entries=Object.entries(pr.answers).filter(([id,a])=>/^M[0-9]{3}$/.test(id)&&a?.done===true);const done=entries.length;return {done,xp:entries.reduce((acc,[id])=>{const t=taskMeta[id];return acc+(t?(t.bonus?8:0)+({1:8,2:14,3:20}[t.afb]||8):0)},0)}}
export function normalizeUserInput(body){const className=cleanName(body.className),nickname=cleanName(body.nickname);if(!checkClass(className)||!checkNick(nickname))throw Error('Bitte gültige Klasse und einen Nicknamen mit mindestens zwei Zeichen eingeben.');return {className,nickname}}
