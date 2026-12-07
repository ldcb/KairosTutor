import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/asistente.js';
import * as servicesFns from '../services/asistente.js';
export function initialize(){
ctx.rinoStop = servicesFns.rinoStop;
ctx.rinoSpeak = servicesFns.rinoSpeak;
ctx.rinoToggle = servicesFns.rinoToggle;
ctx.rinoLines = dataFns.rinoLines;
ctx.originalApprove = ctx.approveCourse;
ctx.approveCourse=function(i){let before=!!ctx.db.training?.[i]?.approved;ctx.originalApprove(i);if(!before&&ctx.db.training?.[i]?.approved)ctx.rinoSpeak(3)};
ctx.originalRender = ctx.render;
ctx.render=function(){ctx.originalRender();const tips={Personal:[1,'Tu bienestar también importa.'],Microcredenciales:[2,'Cada competencia te acerca a una nueva estrella.'],Acompañar:[4,'Escuchemos antes de intervenir.'],Radar:[4,'Una alerta es una invitación a revisar, no una sentencia.'],Acción:[4,'Registra acuerdos y da seguimiento.'],Ruta:[2,'Sigue aprendiendo a tu ritmo.']};let t=tips[ctx.page];if(t){let el=document.createElement('div');el.className='rinoContext';let im=document.createElement('img');im.src=document.querySelector('#rinoPanel img').src;im.alt='Rino Tutor 217';let body=document.createElement('div');let title=document.createElement('strong');title.textContent='Rino te acompaña';let p=document.createElement('p');p.textContent=t[1];let b=document.createElement('button');b.textContent='▶ Escuchar a Rino';b.onclick=()=>ctx.rinoSpeak(t[0]);body.append(title,p,b);el.append(im,body);document.getElementById('view').prepend(el)}};
ctx.render();
}
