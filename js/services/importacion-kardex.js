import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const rosterExport = function rosterExport(){let quote=x=>'"'+String(x??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"',rows=[['Nombre','Grupo',...ctx.impulsoCatalog.map(x=>x[0]),'Total'],...ctx.rosterData().map(({s,stars,total})=>[s.name,s.group,...stars,total])],u=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='KAIROS_kardex.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
