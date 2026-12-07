import {storage} from '../core/Storage.js';
const SETTINGS='kairos.chat.settings.v1',HISTORY='kairos.chat.history.v1';
export class ConversationModel{
 constructor(){this.settings={remember:false,rate:1,volume:1,voice:'',...this.read(SETTINGS,{})};this.messages=this.settings.remember?this.read(HISTORY,[]):[];if(!Array.isArray(this.messages))this.messages=[];this.messages=this.messages.filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.text==='string'&&typeof m.sid==='string').slice(-60);}
 read(key,def){try{return JSON.parse(storage.getItem(key)||'null')??def}catch{return def}}
 saveSettings(){storage.setItem(SETTINGS,JSON.stringify(this.settings));if(!this.settings.remember)storage.removeItem(HISTORY);else this.persist();}
 persist(){if(this.settings.remember)storage.setItem(HISTORY,JSON.stringify(this.messages.slice(-60).map(({role,text,sid})=>({role,text,sid}))));}
 add(role,text,sid,actions=[]){this.messages.push({role,text,sid,actions});this.messages=this.messages.slice(-60);this.persist();}
 clear(sid){this.messages=sid===undefined?[]:this.messages.filter(m=>m.sid!==sid);if(!this.messages.length)storage.removeItem(HISTORY);else this.persist();}
}
