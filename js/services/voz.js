import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const kaiVoice = function kaiVoice(u){
 const female=ctx.kaiAssistant==='Rina', voices=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));
 const pattern=female?/sabina|dalia|paulina|monica|mónica|helena|laura|elvira|paloma|female|mujer|sofia|sofía|lucia|lucía|camila|ximena|isabella|valentina|google español/i:/jorge|pablo|raul|raúl|alvaro|álvaro|male|hombre|diego|carlos|andres|andrés|javier/i;
 let chosen=voices.filter(v=>pattern.test(v.name)).sort((a,b)=>Number(b.lang==='es-MX')-Number(a.lang==='es-MX'))[0];
 if(female&&!chosen){document.getElementById('rinoStatus').textContent='Rina necesita una voz femenina en español. Instala Microsoft Sabina o Dalia en Windows y vuelve a abrir el navegador.';return false;}
 u.voice=chosen||voices.find(v=>v.lang==='es-MX')||voices[0]||null;u.lang=u.voice?.lang||'es-MX';u.rate=.92;u.pitch=female?1.08:.92;
 document.getElementById('rinoStatus').textContent='Voz: '+(u.voice?.name||'predeterminada');return true;
};
