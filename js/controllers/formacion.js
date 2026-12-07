import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const autoGrade = function autoGrade(e,i){e.preventDefault();let f=new FormData(e.target),q=ctx.autoQuestions(i),wrong=q.filter((x,j)=>Number(f.get('q'+j))!==x[2]),score=Math.round(100*(q.length-wrong.length)/q.length);ctx.db.training=ctx.db.training||{};let r=ctx.db.training[i]||{},fresh=!r.approved&&score>=80;Object.assign(r,{attempts:(r.attempts||0)+1,best:Math.max(r.best||0,score),lastFeedback:'Resultado: '+score+'%. '+(wrong.length?'Revisa: '+wrong.map(x=>x[0]+' Respuesta recomendada: '+x[1][x[2]]).join(' / '):'¡Excelente!')});if(fresh)Object.assign(r,{approved:true,folio:'KAIROS-DEMO-'+ctx.uid(),date:new Date().toISOString().slice(0,10)});ctx.db.training[i]=r;ctx.save();if(fresh&&typeof ctx.rinoSpeak==='function')ctx.rinoSpeak(3)};

export const kairosReflect = function kairosReflect(btn){const root=btn.parentElement;const selected=[...root.querySelectorAll('input:checked')];const out=root.querySelector('#kairosPrivateResult');out.textContent=selected.length!==5?'Responde las cinco preguntas si deseas recibir una orientación.':selected.every(x=>x.value==='Sí')?'Continúa fortaleciendo tus hábitos de autocuidado y escucha consciente.':'Elige una respuesta que quieras trabajar y una acción pequeña para hoy. Solicita apoyo si lo necesitas.';};

export const kairosClear = function kairosClear(btn){const root=btn.parentElement;root.querySelectorAll('input').forEach(x=>x.checked=false);root.querySelector('#kairosPrivateResult').textContent='';};
