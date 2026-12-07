import {ctx} from '../core/context.js';
import {mountWelcome} from '../views/WelcomeView.js';
export function initialize(){mountWelcome(document.getElementById('welcomeRoot'),n=>ctx.kaiChooseAssistant(n));const b=document.createElement('button');b.type='button';b.textContent='Cambiar asistente';b.onclick=()=>ctx.go('Bienvenida');document.querySelector('.rinoWelcome > div').append(b);}
