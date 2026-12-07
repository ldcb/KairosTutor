import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as controllersFns from '../controllers/asistente-dual.js';
import * as viewsFns from '../views/asistente-dual.js';
export function initialize(){
ctx.kaiChooseAssistant = controllersFns.kaiChooseAssistant;
ctx.kaiApplyAssistant = controllersFns.kaiApplyAssistant;
ctx.kaiChoiceUI = viewsFns.kaiChoiceUI;
ctx.kaiRinaImage = './assets/images/original-02.jpg';
ctx.kaiRinoImage = './assets/images/original-03.jpg';
ctx.kaiAssistant = 'Rino';ctx.assistantSelected=false;
try{const saved=storage.getItem('kairos.assistant');if(saved){ctx.kaiAssistant=saved;ctx.assistantSelected=true}}catch(e){}


ctx.kaiDualPrevious = ctx.render;
ctx.render=function(){ctx.kaiDualPrevious();ctx.kaiApplyAssistant()};
ctx.kaiApplyAssistant();
}
