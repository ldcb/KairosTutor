import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const latest = function latest(s){return [3,2,1].find(i=>s.periods?.[i])||0};

// Pesos originales: 30/30/20/10/10. Datos no capturados no generan diagnóstico.
const clamp=n=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;
export const parts = function parts(s,i){const p=s.periods?.[i]||{},prev=s.periods?.[i-1];const values=[clamp(p.hours>0?100*p.absent/p.hours:0),clamp(100-10*p.grade),clamp(p.assigned>0?100*(p.assigned-p.delivered)/p.assigned:0),clamp(prev&&prev.grade>0?100*(prev.grade-p.grade)/prev.grade:0),clamp(p.alert)];return ['Inasistencias','Brecha respecto a 10','Actividades pendientes','Descenso respecto al parcial anterior','Alerta docente'].map((label,j)=>[label,values[j],values[j]*[.3,.3,.2,.1,.1][j]]);};

export const risk = s=>{let p=ctx.latest(s);return p?Math.round(ctx.parts(s,p).reduce((a,b)=>a+b[2],0)):null};

export const level = s=>ctx.risk(s)===null?'Sin captura':ctx.risk(s)>=70?'Alto':ctx.risk(s)>=40?'Medio':'Bajo';

export const uid = ()=>globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2,8);
