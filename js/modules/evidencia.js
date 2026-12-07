import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/evidencia.js';
import * as modelsFns from '../models/evidencia.js';
import * as controllersFns from '../controllers/evidencia.js';
import * as servicesFns from '../services/evidencia.js';
import * as viewsFns from '../views/evidencia.js';
export function initialize(){
ctx.evParse = modelsFns.evParse;
ctx.evAggregate = modelsFns.evAggregate;
ctx.evImport = controllersFns.evImport;
ctx.evDownload = servicesFns.evDownload;
ctx.evInterpret = viewsFns.evInterpret;
ctx.evView = viewsFns.evView;
ctx.evHeaders = dataFns.evHeaders;
ctx.evSeed = dataFns.evSeed;
ctx.evState = ctx.evSeed;
try{let v=storage.getItem('kairosEvidence38');if(v){let cached=JSON.parse(v);if(cached.n>0)ctx.evState=cached}}catch(e){}
ctx.evPrevRender = ctx.render;
ctx.render=function(){ctx.evPrevRender();if(ctx.page==='Diagnóstico')document.getElementById('view').innerHTML=ctx.evView();else if(ctx.page==='Analytics')document.getElementById('view').insertAdjacentHTML('afterbegin',ctx.evView())};
ctx.render();
}
