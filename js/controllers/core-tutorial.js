import { ctx } from '../core/context.js';
import { storage } from '../core/Storage.js';

export const planned = function planned(f){return (ctx.subjectCatalog[f.elements.namedItem("subject").value]||0)*[0,5,5,6][+f.elements.namedItem("period").value]};

export const showPlan = function showPlan(f){let w=ctx.subjectCatalog[f.elements.namedItem("subject").value];document.getElementById('subjectPlan').textContent=w?`${w} horas semanales · ${w*16} horas semestrales · P1: ${w*5} · P2: ${w*5} · P3: ${w*6} · Parcial seleccionado: ${ctx.planned(f)} horas programadas. Captura las horas realmente impartidas.`:'Selecciona una asignatura del catálogo. Para asignaturas anteriores sin carga definida, captura las horas impartidas.'};

export const subjectChanged = function subjectChanged(){let f=document.getElementById('pf');ctx.showPlan(f);if(!f.elements.namedItem("id").value&&!f.elements.namedItem("hours").value)f.elements.namedItem("hours").value=ctx.planned(f)||''};

export const deletePeriodRecord = function deletePeriodRecord(id){
 const record=ctx.db.students.find(s=>s.id===id);if(!record)return;
 ctx.pendingDeleteId=id;
 const panel=document.getElementById('deletePanel');panel.hidden=false;
 document.getElementById('deleteText').textContent='¿Borrar '+record.name+' · '+(record.subject||'Sin asignatura')+'? Se eliminarán sus parciales y registros vinculados.';
 panel.scrollIntoView({block:'nearest'});
};

export const cancelDelete = function cancelDelete(){ctx.pendingDeleteId=null;document.getElementById('deletePanel').hidden=true;};

export const confirmDelete = function confirmDelete(){
 const id=ctx.pendingDeleteId,record=ctx.db.students.find(s=>s.id===id);if(!record)return;
 const next=JSON.parse(JSON.stringify(ctx.db));next.students=next.students.filter(s=>s.id!==id);
 for(const k of ['actions','agenda','badges'])if(Array.isArray(next[k]))next[k]=next[k].filter(a=>a.sid!==id);
 let persistent=true;try{const raw=JSON.stringify(next);storage.setItem(ctx.key,raw);if(storage.getItem(ctx.key)!==raw)throw Error('No verificado');}catch(e){persistent=false;}
 ctx.db=next;ctx.pendingDeleteId=null;ctx.render();document.getElementById('saveNotice').textContent='Registro borrado: '+record.name+'. '+(persistent?'Borrado permanente verificado.':'Borrado solo en memoria. Descarga un respaldo antes de cerrar; el navegador no permitió verificar el almacenamiento.');
};

export const editPeriod = function editPeriod(id){let s=ctx.db.students.find(x=>x.id===id),f=document.getElementById('pf');for(let k of ['id','name','group','subject'])f.elements.namedItem(k).value=s[k]||'';f.elements.namedItem("period").value=ctx.latest(s)||1;ctx.loadPeriod();document.getElementById('studentMode').textContent='Editando '+s.name;f.elements.namedItem("name").focus()};

export const loadPeriod = function loadPeriod(){let f=document.getElementById('pf'),s=ctx.db.students.find(x=>x.id===f.elements.namedItem("id").value),i=+f.elements.namedItem("period").value,p=s?.periods?.[i];for(let k of ['hours','absent','assigned','delivered','grade','alert'])f.elements.namedItem(k).value=p?.[k]??(k==='alert'?0:k==='hours'?ctx.planned(f)||'':'');ctx.showPlan(f)};

export const storePeriod = function storePeriod(e){e.preventDefault();let f=e.target,a=Object.fromEntries(new FormData(f)),i=+a.period,p={};let status=document.getElementById("saveNotice");if(!f.checkValidity()){status.textContent="Revisa: "+Array.from(f.elements).filter(x=>x.validity&&!x.validity.valid).map(x=>x.parentElement.textContent.trim()+": "+x.validationMessage).join("; ");f.reportValidity();return false;}for(let k of ['hours','absent','assigned','delivered','grade','alert'])p[k]=+a[k];if(!a.name.trim()||!a.group.trim()||!a.subject.trim()||p.hours<=0||p.assigned<=0||p.absent>p.hours||p.delivered>p.assigned){status.textContent='Revisa cantidades: faltas y entregas no pueden superar sus totales.';return false}let next=JSON.parse(JSON.stringify(ctx.db)),s=next.students.find(x=>x.id===a.id);if(!s){s={id:ctx.uid(),periods:{}};next.students.push(s)}s.name=a.name.trim();s.group=a.group.trim();if(s.subject&&s.subject!==a.subject.trim()&&Object.keys(s.periods||{}).length){status.textContent="Este registro ya tiene parciales de otra asignatura. Crea un registro nuevo para la otra materia.";return false}s.subject=a.subject.trim();s.periods=s.periods||{};s.history=s.history||[];if(s.periods[i])s.history.push({period:i,previous:s.periods[i],date:new Date().toISOString()});s.periods[i]=p;try{let raw=JSON.stringify(next);storage.setItem(ctx.key,raw);if(storage.getItem(ctx.key)!==raw)throw Error()}catch(err){ctx.db=next;ctx.render();ctx.editPeriod(s.id);document.getElementById('pf').elements.namedItem('period').value=i;ctx.loadPeriod();document.getElementById('saveNotice').textContent='Registro actualizado solo en memoria: el navegador bloqueó el almacenamiento. Descarga un respaldo antes de cerrar.';return false}ctx.db=next;ctx.render();ctx.editPeriod(s.id);document.getElementById('pf').elements.namedItem('period').value=i;ctx.loadPeriod();document.getElementById('saveNotice').textContent='Guardado verificado: '+s.name+' · '+s.subject+' · parcial '+i+'. Se conservaron los demás parciales.';return false};

export const save = ()=>{try{storage.setItem(ctx.key,JSON.stringify(ctx.db))}catch(e){alert('No se pudo guardar localmente')}ctx.render()};

export const go = function go(n){ctx.page=n;ctx.render()};

export const kaiGuide = function kaiGuide(){const sel=document.getElementById('kaiProblem'), box=document.getElementById('kaiGuide');if(sel.value===''){box.textContent='Selecciona una problemática para consultar orientaciones.';return;}const c=ctx.kaiCases[Number(sel.value)];box.innerHTML='<h3>Rino me orienta · '+ctx.esc(c[0])+'</h3><p><b>Escucha activa:</b> '+ctx.esc(c[1])+'</p><p><b>Estrategia:</b> '+ctx.esc(c[2])+'</p><p><b>Seguimiento:</b> '+ctx.esc(c[3])+'</p><p>Si hay violencia, amenazas o riesgo inmediato, prioriza la protección y activa el protocolo institucional; no fuerces una mediación.</p><button type="button" data-kai-click="kaiApply()">Usar sugerencia en el compromiso</button>';};

export const kaiRegister = function kaiRegister(e){
 if(e)e.preventDefault();
 const f=document.getElementById('kaiActionForm'), status=document.getElementById('kaiActionStatus');
 const notice=(msg)=>{status.textContent=msg;status.style.cssText='grid-column:1/-1;padding:14px;background:#f6efe2;border-left:4px solid #b9934c';};
 const a=Object.fromEntries(new FormData(f));
 for(const [k,label] of [['sid','estudiante'],['description','acción o compromiso'],['date','fecha de seguimiento'],['responsible','responsable']]){if(!String(a[k]||'').trim()){notice('Falta capturar: '+label+'.');f.elements.namedItem(k).focus();return false;}}
 if(!ctx.db.students.some(s=>s.id===a.sid)){notice('Selecciona un estudiante válido.');return false;}
 a.problem=a.problem===''?'':(ctx.kaiCases[Number(a.problem)]?.[0]||'');a.description=a.description.trim();a.responsible=a.responsible.trim();a.id=ctx.uid();a.done=false;a.result='';
 const next={...ctx.db,actions:[...(ctx.db.actions||[]),a]};let persistent=true;
 try{const raw=JSON.stringify(next);storage.setItem(ctx.key,raw);if(storage.getItem(ctx.key)!==raw)throw Error('No verificado');}catch(err){persistent=false;}
 ctx.db=next;ctx.render();const out=document.getElementById('kaiActionStatus');out.style.cssText='grid-column:1/-1;padding:14px;background:#f6efe2;border-left:4px solid #b9934c';out.textContent='Intervención registrada: '+(ctx.db.students.find(s=>s.id===a.sid)?.name||'')+' · '+a.date+'. '+(persistent?'Guardado permanente verificado.':'Guardado temporal; descarga un respaldo antes de cerrar.');return false;
};

export const kaiApply = function kaiApply(){const sel=document.getElementById('kaiProblem');if(!sel.value)return;const c=ctx.kaiCases[Number(sel.value)];if(!c)return;document.querySelector('textarea[name="description"]').value=c[0]+': '+c[2]+' '+c[3];};

export const render = function render(){document.getElementById('view').innerHTML=ctx.renderPage()};

export const addStudent = function addStudent(e){e.preventDefault();const f=document.getElementById('sf');const a={};for(const k of ['id','name','group','absence','grade','missing','decline','alert'])a[k]=f.elements.namedItem(k).value;a.name=a.name.trim();a.group=a.group.trim();if(!a.name||!a.group){alert('Escribe el nombre y grupo.');return false}for(const k of ['absence','grade','missing','decline','alert']){if(a[k]===''||!Number.isFinite(Number(a[k]))||Number(a[k])<0||Number(a[k])>(k==='grade'?10:100)){alert('Revisa el campo '+k);return false}a[k]=Number(a[k])}const updating=!!a.id;const next=JSON.parse(JSON.stringify(ctx.db));if(updating){const index=next.students.findIndex(s=>s.id===a.id);if(index<0){alert('No se encontró el registro.');return false}next.students[index]={...next.students[index],...a}}else{a.id=ctx.uid();next.students.push(a)}try{storage.setItem(ctx.key,JSON.stringify(next));if(JSON.parse(storage.getItem(ctx.key)).students.find(s=>s.id===a.id)?.name!==a.name)throw Error('verificación')}catch(err){document.getElementById('studentMode').textContent='No se pudo guardar: abre el archivo descargado en Chrome fuera de la vista previa y habilita almacenamiento local.';return false}ctx.db=next;ctx.render();document.getElementById('studentMode').textContent=updating?'Cambios guardados y verificados: '+a.name:'Estudiante registrado: '+a.name;return false};

export const edit = function edit(id){const s=ctx.db.students.find(s=>s.id===id);if(!s)return;const f=document.getElementById('sf');for(const k of ['id','name','group','absence','grade','missing','decline','alert']){const el=f.elements.namedItem(k);if(el){el.disabled=false;el.readOnly=false;el.value=s[k]??''}}document.getElementById('studentMode').textContent='Editando: '+s.name+'. Modifica los campos y guarda los cambios.';document.getElementById('studentSubmit').textContent='Guardar cambios';const n=f.elements.namedItem('name');n.focus();n.select()};

export const cancelStudentEdit = function cancelStudentEdit(){const f=document.getElementById('sf');f.reset();f.elements.namedItem('id').value='';document.getElementById('studentMode').textContent='Nuevo estudiante: captura sus datos.';document.getElementById('studentSubmit').textContent='Guardar estudiante';f.elements.namedItem('name').focus()};

export const kaiAgendaSave = function kaiAgendaSave(e){e.preventDefault();const f=document.getElementById('kaiAgendaForm'),status=document.getElementById('kaiAgendaStatus'),a=Object.fromEntries(new FormData(f));a.description=a.description.trim();if(!a.description||!a.date){status.textContent='Completa la actividad y la fecha.';return false}if(a.sid&&!ctx.db.students.some(s=>s.id===a.sid)){status.textContent='Selecciona un estudiante válido.';return false}a.id=ctx.uid();const next=JSON.parse(JSON.stringify(ctx.db));next.agenda.push(a);try{storage.setItem(ctx.key,JSON.stringify(next));if(!JSON.parse(storage.getItem(ctx.key)).agenda.some(x=>x.id===a.id))throw Error('verificación')}catch(err){status.textContent='No se pudo guardar permanentemente. Revisa el almacenamiento del navegador.';return false}ctx.db=next;ctx.render();document.getElementById('kaiAgendaStatus').textContent='Actividad guardada y verificada.';return false};

export const add = function add(e,k){e.preventDefault();let a=Object.fromEntries(new FormData(e.target));if(k==='actions'&&a.problem!==undefined){a.problem=a.problem===''?'':ctx.kaiCases[Number(a.problem)][0];}a.id=ctx.uid();ctx.db[k].push(a);ctx.save()};

export const toggle = function toggle(id){let a=ctx.db.actions.find(a=>a.id===id);a.done=!a.done;ctx.save()};

export const result = function result(id,v){ctx.db.actions.find(a=>a.id===id).result=v;ctx.save()};

export const moodTip = function moodTip(i){const d=[["Verde · Estoy en equilibrio", "Mantén tu bienestar", "Reconoce qué hábitos te ayudan.", "Escucha sin anticipar juicios.", "Protege tus pausas y horarios de descanso.", "Reconoce un logro pequeño al terminar el día.", "Cuidarte también es parte de tu labor."], ["Amarillo · Necesito regularme", "Recupera tu equilibrio", "Identifica la emoción y su detonante.", "Haz una pausa y respira cómodamente antes de responder.", "Distingue lo urgente de lo que puede esperar.", "Solicita apoyo o pospón conversaciones difíciles si es posible.", "No tienes que resolver todo hoy."], ["Rojo · Necesito apoyo", "Prioriza tu bienestar y seguridad", "Busca un espacio tranquilo y contacta a una persona de confianza.", "Solicita apoyo para atender situaciones complejas del aula.", "Si el malestar es intenso o persistente, busca atención profesional.", "Si existe peligro inmediato para ti u otra persona, llama al 911 en México.", "Pedir ayuda también es una decisión responsable."]][i];const el=document.getElementById("moodResult");el.style.cssText="margin:16px 0;padding:16px;border-left:5px solid "+["#23734b","#c69b22","#a52d38"][i]+";background:#fff;border-radius:8px";el.innerHTML="<h3>"+d[0]+"</h3><strong>"+d[1]+"</strong><ol>"+d.slice(2,6).map(x=>"<li>"+x+"</li>").join("")+"</ol><p><b>Rino te recuerda:</b> "+d[6]+"</p>";};

export const selfScore = function selfScore(){const a=[...document.querySelectorAll('#self select')];document.getElementById('selfResult').textContent=a.every(x=>x.value)?'Fortalezas: '+(a.filter(x=>+x.value>=3).map(x=>x.parentElement.firstChild.textContent).join(', ')||'Por desarrollar')+'. Prioridades: '+(a.filter(x=>+x.value<=2).map(x=>x.parentElement.firstChild.textContent).join(', ')||'Mantener competencias'):'Completa las seis dimensiones.'};

export const submitCourse = function submitCourse(e,i){e.preventDefault();let f=new FormData(e.target);if(Number(f.get('answer'))!==ctx.courses[i][4]){alert('Revisa el contenido y vuelve a intentarlo.');return}ctx.db.training=ctx.db.training||{};if(ctx.db.training[i]?.approved)return;ctx.db.training[i]={evidence:f.get('evidence'),approved:false};ctx.save()};

export const approveCourse = function approveCourse(i){if(!ctx.db.training?.[i]?.evidence||ctx.db.training[i].approved)return;if(!confirm('Simulación local de revisión, no certificación real. ¿Continuar?'))return;Object.assign(ctx.db.training[i],{approved:true,folio:'DEMO-'+ctx.uid(),date:new Date().toISOString().slice(0,10)});ctx.save()};

export const academySubmit = function academySubmit(e,i){e.preventDefault();let f=new FormData(e.target),q=[[ctx.courses[i][2],ctx.courses[i][3],ctx.courses[i][4]],...ctx.academyLessons[i][4]];let n=q.filter((x,j)=>Number(f.get('q'+j))===x[2]).length;if(n!==q.length){alert('Aciertos: '+n+' de '+q.length+'. Revisa el contenido y vuelve a intentar.');return}ctx.db.training=ctx.db.training||{};if(ctx.db.training[i]?.approved)return;ctx.db.training[i]={evidence:f.get('evidence'),approved:false,score:100};ctx.save()};

export const saveProject = function saveProject(e){e.preventDefault();if(!ctx.courses.every((_,i)=>ctx.db.training?.[i]?.approved)){alert('Completa primero las nueve estrellas de demostración.');return}ctx.db.integrator=new FormData(e.target).get('project');ctx.save()};
