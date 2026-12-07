import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const filterCases = function filterCases(q){document.querySelectorAll('[data-case]').forEach(e=>e.hidden=!ctx.kairosCases[+e.dataset.case].join(' ').toLowerCase().includes(q.toLowerCase()))};
