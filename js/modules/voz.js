import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';
import * as servicesFns from '../services/voz.js';
export function initialize(){
ctx.kaiVoice = servicesFns.kaiVoice;

}
