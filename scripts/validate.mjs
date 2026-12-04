import {TASKS,TASK_BY_ID} from '../public/tasks.js';
import {CHAPTERS,COMPETENCIES,GLOSSARY} from '../public/content.js';
import {MODELS,MODEL_BY_ID} from '../public/models.js';
import {validateTask,compare,defaultAnswer} from '../public/logic.js';
import {existsSync} from 'node:fs';
const requireOk=(v,m)=>{if(!v)throw Error(m)};
requireOk(TASKS.length>=90,'Zu wenig Aufgaben');
requireOk(new Set(TASKS.map(x=>x.id)).size===TASKS.length,'IDs sind doppelt');
requireOk(new Set(TASKS.map(x=>x.question.toLowerCase())).size===TASKS.length,'Doppelte Fragetexte');
requireOk(COMPETENCIES.length>0&&COMPETENCIES.length<=10,'Checkliste ungültig');
requireOk(CHAPTERS.length>=6&&GLOSSARY.length>=12,'Kapitel oder Glossar fehlen');
for(const c of CHAPTERS){requireOk(TASKS.filter(t=>t.chapter===c.id).length>0,'Kapitel ohne Aufgaben '+c.id);for(const id of c.models)requireOk(Boolean(MODEL_BY_ID[id]),'Modell fehlt: '+id)}
for(const m of MODELS){if(m.image?.startsWith('assets/'))requireOk(existsSync('public/'+m.image),'Bild fehlt '+m.image);if(m.fallback)requireOk(existsSync('public/'+m.fallback),'Fallback fehlt '+m.fallback);if(m.tag==='Reales Modell')requireOk(!!m.source&&!!m.credit&&!!m.license,'Quellenangabe fehlt '+m.id)}
const counts={};for(const t of TASKS){validateTask(t);if(t.model)requireOk(Boolean(MODEL_BY_ID[t.model]),'Modellreferenz fehlt '+t.id);const c=t.type==='match'?t.opts.map(x=>x[1]):t.type==='classify'?t.opts.items.map(x=>x[1]):t.answer;if(t.type==='text'){requireOk(t.answer===null,'Text nicht automatisch korrigieren')}else requireOk(compare(t,c),'Musterlösung wird nicht akzeptiert: '+t.id);counts[t.type]=(counts[t.type]||0)+1;}
for(const [k,v] of Object.entries(counts))requireOk(v>=1,'Aufgabenformat fehlt '+k);
console.log('VALIDIERT',TASKS.length,'Aufgaben',CHAPTERS.length,'Kapitel',MODELS.length,'Modelle',Object.keys(counts).join(', '),'AFB',...[1,2,3].map(i=>TASKS.filter(t=>t.afb===i).length));
