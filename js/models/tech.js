import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const techTests = function techTests(){return ctx.techCases.map(([name,periods,expected])=>{let actual=ctx.risk({periods});return [name,String(expected??'Sin captura'),String(actual??'Sin captura'),actual===expected?'Correcto':'Error']})};
