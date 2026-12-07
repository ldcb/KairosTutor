import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/impulsa.js';
import * as viewsFns from '../views/impulsa.js';
import * as controllersFns from '../controllers/impulsa.js';
export function initialize(){
ctx.impulsoView = viewsFns.impulsoView;
ctx.impulsoDraw = controllersFns.impulsoDraw;
ctx.impulsoCommit = controllersFns.impulsoCommit;
ctx.impulsoSave = controllersFns.impulsoSave;
ctx.impulsoRemove = controllersFns.impulsoRemove;
ctx.impulsoCatalog = dataFns.impulsoCatalog;
ctx.impulsoSid = '';
ctx.impulsoPrevRender = ctx.render;
ctx.render=function(){ctx.impulsoPrevRender();if(ctx.page==='KAIROS IMPULSA'){document.getElementById('view').innerHTML=ctx.impulsoView();ctx.impulsoDraw()}else if(ctx.page==='Perfil 360°'){document.getElementById('view').insertAdjacentHTML('afterbegin',`<button data-kai-click="go('KAIROS IMPULSA')">★ Microcredenciales del estudiante · KAIROS IMPULSA</button>`)}};
ctx.render();
}
