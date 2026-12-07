import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const techRun = function techRun(){document.getElementById('techResults').innerHTML=ctx.table(['Caso','Esperado','Obtenido','Resultado'],ctx.techTests())};
