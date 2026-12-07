import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as modelsFns from '../models/galaxia.js';
import * as viewsFns from '../views/galaxia.js';
import * as controllersFns from '../controllers/galaxia.js';
import * as servicesFns from '../services/galaxia.js';
export function initialize(){
ctx.galaxyRank = modelsFns.galaxyRank;
ctx.galaxyView = viewsFns.galaxyView;
ctx.galaxyDraw = controllersFns.galaxyDraw;
ctx.galaxyDiploma = controllersFns.galaxyDiploma;
ctx.galaxyPrint = servicesFns.galaxyPrint;
ctx.galaxyPrevious = ctx.render;
ctx.render=function(){ctx.galaxyPrevious();let v=document.getElementById('view');if(ctx.page==='KAIROS GALAXIA'){v.innerHTML=ctx.galaxyView();ctx.galaxyDraw()}else if(ctx.page==='KAIROS IMPULSA'||ctx.page==='Kárdex de estrellas')v.insertAdjacentHTML('afterbegin',`<button data-kai-click="go('KAIROS GALAXIA')">★ Podio de estrellas · KAIROS GALAXIA</button>`)};
ctx.render();
}
