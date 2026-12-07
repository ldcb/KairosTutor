import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/casos.js';
import * as viewsFns from '../views/casos.js';
import * as controllersFns from '../controllers/casos.js';
import * as servicesFns from '../services/casos.js';
export function initialize(){
ctx.casesView = viewsFns.casesView;
ctx.filterCases = controllersFns.filterCases;
ctx.speakCase = servicesFns.speakCase;
ctx.kairosCases = dataFns.kairosCases;
ctx.casePrevRender = ctx.render;
ctx.render=function(){ctx.casePrevRender();if(ctx.page==='KAIROS CASOS')document.getElementById('view').innerHTML=ctx.casesView()};
ctx.caseBtn = document.createElement('button');
ctx.caseBtn.textContent='KAIROS CASOS';
ctx.caseBtn.onclick=()=>ctx.go('KAIROS CASOS');
document.getElementById('nav').append(ctx.caseBtn);
ctx.render();
}
