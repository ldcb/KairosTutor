import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const deepDownload = function deepDownload(b,i){
 const a=ctx.kairosDeep[i],root=b.closest('section'),v=[...root.querySelectorAll('textarea')];
 const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rtf=x=>String(x).split('').map(c=>c==='\n'?'\\line ':c==='\r'?'':/[\\{}]/.test(c)?'\\'+c:c.charCodeAt(0)>127?'\\u'+(c.charCodeAt(0)>32767?c.charCodeAt(0)-65536:c.charCodeAt(0))+'?':c).join('');
 const rows=[...root.querySelectorAll('select')].map(x=>[x.parentElement.firstChild.textContent.trim(),x.value]).concat(a[3].map((x,j)=>[x,v[j].value]),[['Mi reto',a[4]]]);
 const content='{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Calibri;}}{\\colortbl;\\red104\\green21\\blue42;}\\paperw12240\\paperh15840\\margl1200\\margr1200\\fs24\\qc\\cf1\\b\\fs36 KAIROS TUTOR 217\\par\\fs28 Reflexion docente\\par\\b0\\cf0\\fs24 '+rtf(a[0])+'\\par\\pard\\sa180 '+rows.map(([k,val])=>'\\b '+rtf(k)+'\\b0\\par '+rtf(val||'Sin respuesta')+'\\par ').join('')+'}';
 const link=document.createElement('a'),u=URL.createObjectURL(new Blob([content],{type:'application/rtf'}));link.href=u;link.download='KAIROS_reflexion_'+(i+1)+'.rtf';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
 let msg=root.querySelector('.kaiReflectionStatus');if(!msg){msg=document.createElement('p');msg.className='kaiReflectionStatus';msg.setAttribute('role','status');b.after(msg)}msg.textContent='Archivo RTF solicitado. Abre Descargas y elige Microsoft Word. Si el navegador no permite descargar, usa Imprimir / PDF.';
};

export const deepPrint = function deepPrint(b,i){const root=b.closest('section'),a=ctx.kairosDeep[i],v=[...root.querySelectorAll('textarea')],safe=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));const w=window.open('','_blank');if(!w){alert('Permite ventanas emergentes para imprimir.');return}w.document.write('<!doctype html><html lang="es"><meta charset="utf-8"><title>Reflexión docente KAIROS</title><style>body{font:16px Arial;margin:48px}h1,h2{color:#68152a}p{white-space:pre-wrap}</style><h1>KAIROS TUTOR 217</h1><h2>'+safe(a[0])+'</h2>'+[...root.querySelectorAll('select')].map(x=>'<p>'+safe(x.parentElement.firstChild.textContent)+': '+safe(x.value)+'</p>').join('')+a[3].map((x,j)=>'<h3>'+safe(x)+'</h3><p>'+safe(v[j].value)+'</p>').join('')+'<h3>Mi reto</h3><p>'+safe(a[4])+'</p></html>');w.document.close();w.focus();w.print()};
