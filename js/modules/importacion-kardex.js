import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as dataFns from '../data/importacion-kardex.js';
import * as modelsFns from '../models/importacion-kardex.js';
import * as controllersFns from '../controllers/importacion-kardex.js';
import * as viewsFns from '../views/importacion-kardex.js';
import * as servicesFns from '../services/importacion-kardex.js';
export function initialize(){
ctx.rosterNorm = modelsFns.rosterNorm;
ctx.rosterZip = modelsFns.rosterZip;
ctx.rosterXML = modelsFns.rosterXML;
ctx.rosterRead = modelsFns.rosterRead;
ctx.rosterLoad = controllersFns.rosterLoad;
ctx.rosterPreview = controllersFns.rosterPreview;
ctx.rosterSave = controllersFns.rosterSave;
ctx.rosterView = viewsFns.rosterView;
ctx.rosterKardex = viewsFns.rosterKardex;
ctx.rosterData = controllersFns.rosterData;
ctx.rosterDraw = controllersFns.rosterDraw;
ctx.rosterExport = servicesFns.rosterExport;
ctx.rosterRows = dataFns.rosterRows;
ctx.rosterPrevious = ctx.render;
ctx.render=function(){ctx.rosterPrevious();let v=document.getElementById('view');if(ctx.page==='Importar tutorados'){v.innerHTML=ctx.rosterView();ctx.rosterPreview()}else if(ctx.page==='Kárdex de estrellas'){v.innerHTML=ctx.rosterKardex();ctx.rosterDraw()}else if(ctx.page==='Perfil 360°'||ctx.page==='KAIROS IMPULSA')v.insertAdjacentHTML('afterbegin',`<button data-kai-click="go('Importar tutorados')">Importar Excel</button> <button data-kai-click="go('Kárdex de estrellas')">Kárdex de estrellas</button>`)};
ctx.render();
}
