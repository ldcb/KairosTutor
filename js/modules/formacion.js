import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as modelsFns from '../models/formacion.js';
import * as controllersFns from '../controllers/formacion.js';
export function initialize(){
ctx.autoQuestions = modelsFns.autoQuestions;
ctx.autoGrade = controllersFns.autoGrade;
ctx.kairosReflect = controllersFns.kairosReflect;
ctx.kairosClear = controllersFns.kairosClear;
ctx.trainingView=function(){return `<h2>KAIROS APRENDE · Formación autónoma</h2><p>Consulta los materiales tantas veces como necesites. Evaluación automática, intentos ilimitados y sin entrega obligatoria de evidencias. Reconocimientos internos de prototipo, no oficiales. Duración propuesta: 56 horas más 4 de práctica integradora opcional.</p>`+ctx.constellation()+ctx.academyLessons.map((l,i)=>{let r=ctx.db.training?.[i]||{},q=ctx.autoQuestions(i);return `<details class="course" ${r.lastFeedback?'open':''}><summary>${['EL SER','EL SABER','EL HACER'][Math.floor(i/3)]} · ${i+1}. ${l[0]} ${r.approved?'★':''}</summary><h3>Recursos de aprendizaje</h3><ol>${l[2].map(t=>`<li>${t}</li>`).join('')}</ol><h3>Práctica autónoma (opcional)</h3><p>${l[3]}</p><button data-kai-click="printLesson(${i})">Imprimir cuadernillo / guardar PDF</button> <button type="button" data-kai-click="downloadLesson(${i})">Descargar cuadernillo</button><h3>Evaluación automática</h3><form style="display:block" data-kai-submit="autoGrade(event,${i})">${q.map((x,j)=>`<label>${j+1}. ${x[0]}<select required name="q${j}"><option value="">Selecciona</option>${x[1].map((v,k)=>`<option value="${k}">${v}</option>`).join('')}</select></label>`).join('')}<button>Calificar mi aprendizaje</button></form><p>Intentos: ${r.attempts||0} · Mejor resultado: ${r.best||0}%</p>${r.lastFeedback?`<p>${ctx.esc(r.lastFeedback)}</p>`:''}${r.approved?`<p>★ Reconocimiento interno: ${ctx.esc(r.folio)} · ${ctx.esc(r.date)}</p>`:''}</details>`}).join('')+`<h3>Práctica integradora opcional</h3><p>Diseña un diagnóstico, PAT, intervención y seguimiento para un caso ficticio. Conserva tu reflexión de forma privada.</p><h3>Biblioteca de apoyo</h3><p>Ausubel: Adquisición y retención del conocimiento. Bisquerra: Educación emocional y bienestar. Rosenberg: Comunicación no violenta.</p><p><a href="https://dgeti.sep.gob.mx/">Portal DGETI</a> · <a href="https://www.gob.mx/sep">SEP</a></p>`};
ctx.render();
}
