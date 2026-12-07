import assert from 'node:assert/strict';
import {answerQuestion,inspectStudent} from '../js/models/ChatbotModel.js';
import {ctx} from '../js/core/context.js';
import {latest,parts,risk} from '../js/models/core-tutorial.js';
import {techCases} from '../js/data/tech.js';
import {ConversationModel} from '../js/models/ConversationModel.js';
import {readTutorialContext} from '../js/services/StudentContextService.js';
Object.assign(ctx,{latest,parts,risk});
const p=(grade,absent=0,delivered=10,alert=0)=>({hours:10,absent,assigned:10,delivered,grade,alert});
const a={id:'a1',name:'Persona A',group:'3A',periods:{1:p(10),2:p(5,8,3,100)}}, b={id:'b1',name:'Persona B',group:'3A',periods:{1:p(6),2:p(9)}}, c={id:'c1',name:'Persona C',group:'3B'};
const db={students:[a,b,c],actions:[{id:'x1',sid:'a1',description:'Entrevista',date:'2026-12-08',done:false}],agenda:[],badges:[]};
const tests=[
 ['equivalencia IRTK',()=>{for(const [,periods] of techCases){const s={periods};assert.equal(inspectStudent(s)?.score??null,risk(s));}}],
 ['conteo general',()=>assert.match(answerQuestion('¿Cuántos estudiantes tengo registrados?',db).text,/3 estudiantes registrados/)],
 ['conteo grupo',()=>assert.match(answerQuestion('¿Cuántos estudiantes del grupo 3A?',db).text,/2 estudiantes/)],
 ['riesgo individual',()=>assert.match(answerQuestion('Analiza al estudiante seleccionado',db,'a1').text,/68\/100/)],
 ['sin captura',()=>assert.match(answerQuestion('Analiza al estudiante seleccionado',db,'c1').text,/Sin captura/)],
 ['identificador y contexto',()=>{const r=answerQuestion('Analiza a1',db);assert.equal(r.sid,'a1');assert.match(answerQuestion('¿Cuál es su principal factor de riesgo?',db,r.sid).text,/Persona A/);}],
 ['recomendaciones y borrador no mutan datos',()=>{const old=JSON.stringify(db);const r=answerQuestion('¿Qué me recomiendas hacer?',db,'a1');assert.ok(r.actions.some(x=>x.draft));assert.equal(JSON.stringify(db),old);}],
 ['descenso',()=>assert.match(answerQuestion('¿Qué estudiantes han disminuido sus calificaciones?',db).text,/10 → 5 \(-5.0\)/)],
 ['evolución',()=>assert.match(answerQuestion('¿Cómo ha evolucionado el estudiante seleccionado?',db,'b1').text,/Parcial 1:.*\nParcial 2:/)],
 ['intervención',()=>assert.match(answerQuestion('¿Qué intervenciones se han registrado?',db,'a1').text,/Entrevista/)],
 ['homónimos',()=>assert.match(answerQuestion('Analiza Persona A',{...db,students:[a,{...a,id:'a2'}]}).text,/varios expedientes/)],
 ['seguridad',()=>assert.match(answerQuestion('Hay riesgo inmediato de autolesión',db,'a1').text,/protocolo institucional/)],
 ['actualización de registros',()=>{const d=structuredClone(db);d.students[0].periods[2].grade=10;assert.notEqual(answerQuestion('Analiza a1',db).text,answerQuestion('Analiza a1',d).text);}],
 ['almacenamiento y memoria opcional',()=>{const mem=new Map();globalThis.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};localStorage.setItem('kairos_v2_autogestivo',JSON.stringify(db));assert.deepEqual(readTutorialContext().db,db);const m=new ConversationModel();m.add('user','Consulta','a1');assert.equal(mem.has('kairos.chat.history.v1'),false);m.settings.remember=true;m.saveSettings();assert.equal(new ConversationModel().messages.length,1);m.clear();assert.equal(new ConversationModel().messages.length,0);}],
];let failed=0;for(const [n,f] of tests){try{f();console.log('OK',n)}catch(e){failed++;console.error('FALLO',n,e.message)}}if(failed)process.exitCode=1;console.log(`${tests.length-failed}/${tests.length} grupos aprobados`);
