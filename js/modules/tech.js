import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/tech.js';
import * as modelsFns from '../models/tech.js';
import * as viewsFns from '../views/tech.js';
import * as controllersFns from '../controllers/tech.js';
export function initialize(){
ctx.techTests = modelsFns.techTests;
ctx.techView = viewsFns.techView;
ctx.techRun = controllersFns.techRun;
ctx.techCases = dataFns.techCases;
ctx.techPrev = ctx.render;
ctx.render=function(){if(ctx.page==='KAIROS TECH'){document.getElementById('view').innerHTML=ctx.techView();return}ctx.techPrev()};
ctx.techBtn = document.createElement('button');
ctx.techBtn.textContent='KAIROS TECH';
ctx.techBtn.onclick=()=>ctx.go('KAIROS TECH');
document.getElementById('nav').append(ctx.techBtn);
}
