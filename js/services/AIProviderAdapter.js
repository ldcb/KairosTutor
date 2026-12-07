import {answerQuestion} from '../models/ChatbotModel.js';
// Contrato para adaptadores futuros; esta versión no realiza peticiones externas.
export class LocalTutorialProvider{answer(question,db,studentId){return answerQuestion(question,db,studentId);}}
