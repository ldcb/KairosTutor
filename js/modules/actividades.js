import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/actividades.js';
import * as viewsFns from '../views/actividades.js';
import * as servicesFns from '../services/actividades.js';
export function initialize(){
ctx.deepActivity = viewsFns.deepActivity;
ctx.deepDownload = servicesFns.deepDownload;
ctx.deepPrint = servicesFns.deepPrint;
ctx.kairosDeep = dataFns.kairosDeep;
ctx.deepPrevious = ctx.trainingView;
ctx.trainingView=function(){let h=ctx.deepPrevious();ctx.academyLessons.forEach((l,i)=>{h=h.replace('<p>'+l[3]+'</p>','<p>'+l[3]+'</p>'+ctx.deepActivity(i))});return h};
ctx.deepLessonPrevious = ctx.lessonMarkup;
ctx.lessonMarkup=function(i){let a=ctx.kairosDeep[i];return ctx.deepLessonPrevious(i)+`<h2>${a[0]}</h2><p>${a[1]}</p><p>${a[2]}</p>${a[3].map(x=>`<p>${x}</p><p>________________________________________________________</p><p>________________________________________________________</p>`).join('')}<p>Reto: ${a[4]}</p>`};
ctx.render();
}
