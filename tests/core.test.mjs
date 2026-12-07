import assert from 'node:assert/strict';
import {StorageService,validateDatabase} from '../js/core/Storage.js';
import {ctx} from '../js/core/context.js';
import {risk,parts,latest,level} from '../js/models/core-tutorial.js';
import {techCases} from '../js/data/tech.js';
Object.assign(ctx,{risk,parts,latest,level});
for(const [name,periods,expected] of techCases){assert.equal(risk({periods}),expected,name);console.log('OK IRTK:',name);}
const mem=new Map();const provider=()=>({getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)});const storage=new StorageService(provider);const key='kairos_v2_autogestivo';const db={students:[{id:'test1',name:'Ficticio',group:'3A',periods:{1:{hours:20,absent:4,assigned:10,delivered:8,grade:8,alert:0}}}],actions:[],badges:[],agenda:[]};
validateDatabase(db);storage.setItem(key,JSON.stringify(db));assert.deepEqual(JSON.parse(new StorageService(provider).getItem(key)),db);console.log('OK persistencia entre instancias con proveedor de memoria');
const backup=storage.snapshot();storage.setItem(key,JSON.stringify({...db,students:[]}));storage.restore(backup);assert.deepEqual(JSON.parse(storage.getItem(key)),db);console.log('OK respaldo y restauración');
assert.throws(()=>storage.setItem(key,'{invalid'));assert.throws(()=>storage.setItem(key,JSON.stringify({...db,students:[db.students[0],db.students[0]]})));assert.throws(()=>storage.setItem('unknown','{}'));console.log('OK JSON inválido, duplicados y claves ajenas');
mem.set(key,'{invalid');assert.throws(()=>storage.setItem(key,JSON.stringify(db)));assert.equal(mem.get(key),'{invalid');console.log('OK datos corruptos no se sobrescriben');
