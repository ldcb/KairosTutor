import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const speakCase = function speakCase(i){if(!window.speechSynthesis)return;ctx.rinoStop();let u=new SpeechSynthesisUtterance(ctx.kairosCases[i][2]);u.lang='es-MX';if(!ctx.kaiVoice(u))return;speechSynthesis.speak(u)};
