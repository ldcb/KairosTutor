import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const kaiChoiceUI = function kaiChoiceUI(){let d=document.createElement('div');d.className='kaiAssistantChoice';d.innerHTML=`<small>Elige tu asistente tutorial</small><button type="button" data-kai-assistant="Rino" data-kai-click="kaiChooseAssistant('Rino')">Rino</button><button type="button" data-kai-assistant="Rina" data-kai-click="kaiChooseAssistant('Rina')">Rina</button>`;return d;};
