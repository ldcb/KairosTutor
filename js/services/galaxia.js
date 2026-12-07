import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const galaxyPrint = function galaxyPrint(){let w=window.open('','_blank');if(!w){document.getElementById('galDiploma').insertAdjacentHTML('beforeend','<p>Permite ventanas emergentes para imprimir.</p>');return}w.document.write('<html><head><title>Reconocimiento KAIROS</title></head><body>'+document.getElementById('galCertificate').outerHTML+'</body></html>');w.document.close();w.focus();w.print()};
