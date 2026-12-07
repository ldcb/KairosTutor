import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const rinoStop = function rinoStop(){if(window.speechSynthesis) speechSynthesis.cancel();document.getElementById('rinoPanel').classList.remove('talking')};

export const rinoSpeak = function rinoSpeak(i){ctx.rinoStop();document.getElementById('rinoMessage').textContent=ctx.rinoLines[i];if(!window.speechSynthesis){document.getElementById('rinoStatus').textContent='Voz no disponible en este navegador';return}let u=new SpeechSynthesisUtterance(ctx.rinoLines[i]);u.lang='es-MX';let vs=speechSynthesis.getVoices();if(!ctx.kaiVoice(u))return;u.onstart=()=>document.getElementById('rinoPanel').classList.add('talking');u.onend=u.onerror=()=>document.getElementById('rinoPanel').classList.remove('talking');speechSynthesis.speak(u)};

export const rinoToggle = function rinoToggle(){let b=document.getElementById('rinoBody');b.hidden=!b.hidden;document.getElementById('rinoToggleBtn').textContent=b.hidden?'Abrir':'Minimizar';if(b.hidden)ctx.rinoStop()};
