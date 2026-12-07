import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const autoQuestions = function autoQuestions(i){return [[ctx.courses[i][2],ctx.courses[i][3],ctx.courses[i][4]],...ctx.academyLessons[i][4]]};
