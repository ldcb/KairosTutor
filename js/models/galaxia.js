import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const galaxyRank = function galaxyRank(students,badges,group,from,to){return students.filter(s=>!group||s.group===group).map(s=>({s,total:new Set(badges.filter(b=>b.sid===s.id&&b.kind==='impulsa'&&Number.isInteger(+b.competency)&&+b.competency>=0&&+b.competency<10&&(!from||b.date>=from)&&(!to||b.date<=to)).map(b=>+b.competency)).size})).sort((a,b)=>b.total-a.total||a.s.name.localeCompare(b.s.name,'es'))};
