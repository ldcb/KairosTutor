import {storage,validateDatabase} from '../core/Storage.js';
import {ctx} from '../core/context.js';
export function readTutorialContext(){const raw=storage.getItem('kairos_v2_autogestivo');const db=raw===null?ctx.db:JSON.parse(raw);validateDatabase(db);return {db,source:raw===null?'Datos de demostración en memoria; aún no guardados.':'Registros guardados localmente (kairos_v2_autogestivo).'};}
