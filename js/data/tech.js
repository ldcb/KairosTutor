import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const techCases = [['Sin captura',{},null],['Sin riesgo',{1:{hours:20,absent:0,assigned:10,delivered:10,grade:10,alert:0}},0],['Ejemplo medio',{1:{hours:15,absent:6,assigned:10,delivered:4,grade:5,alert:100}},49],['Máximo con descenso',{1:{grade:10},2:{hours:20,absent:20,assigned:10,delivered:0,grade:0,alert:100}},100],['Descenso proporcional',{1:{grade:10},2:{hours:20,absent:0,assigned:10,delivered:10,grade:5,alert:0}},20]];
