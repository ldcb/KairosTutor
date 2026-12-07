import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const evDownload = function evDownload(){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({preguntas:ctx.evHeaders,...ctx.evState},null,2)],{type:'application/json'}));a.href=u;a.download='KAIROS_diagnostico_agregado.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
