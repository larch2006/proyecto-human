
// 7.7: retroalimentación no bloqueante, accesible y visible durante las entrevistas.
let toastTimer;
function notify(message,kind='info'){
 const live=document.getElementById('globalStatus');if(live)live.textContent=String(message);
 let toast=document.getElementById('globalToast');
 if(!toast){toast=document.createElement('div');toast.id='globalToast';toast.className='global-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast)}
 toast.textContent=String(message);toast.style.borderLeftColor=kind==='error'?'#B11433':kind==='success'?'#169B62':'#B11433';toast.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.hidden=true},4800);
}
function initV770(){
 const picker=document.getElementById('mobileSection');if(picker){const restricted=picker.querySelector('option[value="administracion.html"]');if(restricted&&!isGeneral())restricted.remove();picker.addEventListener('change',()=>{if(picker.value)location.href=picker.value})}
 document.querySelectorAll('.table-wrap').forEach(w=>w.setAttribute('title','Tabla desplazable horizontalmente cuando sea necesario'));
}
/* UPCH · Gestión de objetos perdidos · V7.5.4 · Prototipo de evaluación; referencia app estudiante 2.4 */
const KEY='upch_admin_state_v751', SESSION='upch_admin_session_v751';
const ACCOUNTS={
 'seguridad.lm@upch.edu.pe':{password:'demo123',name:'Responsable de Seguridad · La Molina',area:'Seguridad',role:'Responsable de área',campus:'La Molina'},
 'seguridad.sm@upch.edu.pe':{password:'demo123',name:'Responsable de Seguridad · San Martín',area:'Seguridad',role:'Responsable de área',campus:'San Martín'},
 'seguridad.mf@upch.edu.pe':{password:'demo123',name:'Responsable de Seguridad · Miraflores',area:'Seguridad',role:'Responsable de área',campus:'Miraflores'},
 'administracion.lm@upch.edu.pe':{password:'demo123',name:'Responsable de Administración · La Molina',area:'Administración',role:'Responsable de área',campus:'La Molina'},
 'admin@upch.edu.pe':{password:'demo123',name:'Administrador general',area:'Todas las áreas',role:'Administrador general',campus:'Todas'}
};
const defaultProfile=ACCOUNTS['seguridad.lm@upch.edu.pe'];
const seedPoints=[
 {id:'central-seguridad',name:'Seguridad · acceso principal',area:'Seguridad',campus:'La Molina',location:'Módulo junto al ingreso peatonal',reference:'Módulo rojo junto al ingreso peatonal del plano de demostración.',hours:'Horario de atención por validar',manager:'Personal de Seguridad',status:'Activa'},
 {id:'central-admin',name:'Administración · módulo A',area:'Administración',campus:'La Molina',location:'Edificio A, frente al patio central',reference:'Edificio A, frente al patio central del plano de demostración.',hours:'Horario de atención por validar',manager:'Personal de Administración',status:'Activa'},
 {id:'este-seguridad',name:'Seguridad · recepción Este',area:'Seguridad',campus:'San Martín',location:'Recepción del pabellón B',reference:'Recepción del pabellón B en el plano de demostración.',hours:'Horario de atención por validar',manager:'Personal de Seguridad',status:'Activa'},
 {id:'miraflores-seguridad',name:'Seguridad · Miraflores',area:'Seguridad',campus:'Miraflores',location:'Módulo junto al ingreso',reference:'Módulo junto al ingreso del plano de demostración.',hours:'Horario de atención por validar',manager:'Personal de Seguridad',status:'Activa'}
];
const seedObjects=[
 {code:'OBJ-001',name:'Mochila Nike',category:'Mochilas',campus:'La Molina',area:'Seguridad',pointId:'central-seguridad',place:'Biblioteca',image:'mochila_nike.webp',status:'En revisión',date:'29/10/2026',description:'Mochila Nike negra con logo blanco, cierre rojo y llavero azul.'},
 {code:'OBJ-002',name:'Mochila Adidas',category:'Mochilas',campus:'La Molina',area:'Seguridad',pointId:'central-seguridad',place:'Aula',image:'mochila_adidas.png',status:'En revisión',date:'29/10/2026',description:'Mochila Adidas negra con tres franjas blancas, cierre negro y sin llavero.'},
 {code:'OBJ-003',name:'Termo Stanley',category:'Termos',campus:'Miraflores',area:'Seguridad',pointId:'miraflores-seguridad',place:'Cafetería',image:'termo_stanley.webp',status:'En revisión',date:'01/11/2026',description:'Termo Stanley verde oscuro, tapa negra y pequeña abolladura lateral.'},
 {code:'OBJ-004',name:'Termo genérico',category:'Termos',campus:'Miraflores',area:'Seguridad',pointId:'miraflores-seguridad',place:'Pasillo',image:'termo_generico.png',status:'Disponible',date:'01/11/2026',description:'Termo verde claro con tapa blanca, sin abolladuras.'},
 {code:'OBJ-005',name:'Audífonos Sony',category:'Audífonos',campus:'San Martín',area:'Seguridad',pointId:'este-seguridad',place:'Biblioteca',image:'audifonos_sony.webp',status:'Disponible',date:'25/10/2026',description:'Audífonos Sony negros en un estuche con rayadura.'},
 {code:'OBJ-006',name:'Calculadora Casio',category:'Calculadoras',campus:'La Molina',area:'Seguridad',pointId:'central-seguridad',place:'Laboratorio',image:'calculadora_casio.png',status:'En revisión',date:'27/10/2026',description:'Calculadora Casio gris de modelo científico con funda negra.'},
 {code:'OBJ-007',name:'Laptop Lenovo',category:'Laptops',campus:'Miraflores',area:'Seguridad',pointId:'miraflores-seguridad',place:'Laboratorio',image:'laptop_lenovo.webp',status:'En revisión',date:'30/10/2026',description:'Laptop Lenovo gris con adhesivo azul en la tapa.'},
 {code:'OBJ-008',name:'Llavero de cinta roja',category:'Llaves',campus:'San Martín',area:'Seguridad',pointId:'este-seguridad',place:'Patio',image:'llavero_rojo.png',status:'Disponible',date:'31/10/2026',description:'Tres llaves plateadas con cinta roja.'},
 {code:'OBJ-009',name:'Casaca azul marino',category:'Ropa',campus:'La Molina',area:'Seguridad',pointId:'central-seguridad',place:'Aula',image:'casaca_azul.png',status:'Aprobado para entrega',date:'02/11/2026',description:'Casaca azul marino con capucha y cierre plateado.'},
 {code:'OBJ-010',name:'Lentes de montura negra',category:'Lentes',campus:'San Martín',area:'Seguridad',pointId:'este-seguridad',place:'Biblioteca',image:'lentes_negros.webp',status:'Entregado',date:'02/11/2026',description:'Lentes de montura negra con estuche marrón.'},
 {code:'demo-botella-001',name:'Botella térmica turquesa',category:'Termos',campus:'La Molina',area:'Administración',pointId:'central-admin',place:'Patio central',image:'botella.webp',status:'Disponible',date:'26/10/2026',description:'Botella metálica turquesa con tapa negra.'},
 {code:'demo-llaves-001',name:'Llaves con llavero amarillo',category:'Llaves',campus:'San Martín',area:'Seguridad',pointId:'este-seguridad',place:'Pabellón B',image:'llaves.png',status:'Disponible',date:'24/10/2026',description:'Tres llaves plateadas con un llavero de tela amarillo.'}
];
const seedReports=[
 {code:'RP-2001',name:'Mochila azul',category:'Mochilas',brand:'Adidas',color:'Azul marino',description:'Mochila azul con bolsillo frontal y cierre negro.',features:'Parche pequeño en el bolsillo',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Biblioteca',date:'03/11/2026',lostDate:'02/11/2026',status:'En atención',source:'Atención presencial sin uso de la app',person:'Estudiante A (caso ficticio)',notes:'Consulta realizada en el módulo de Seguridad.'},
 {code:'RP-2002',name:'Cuaderno universitario',category:'Otros',brand:'',color:'Negro',description:'Cuaderno universitario de tapa negra.',features:'Tiene una etiqueta en la contratapa',area:'Seguridad',campus:'San Martín',intakeCampus:'San Martín',place:'Aula',date:'02/11/2026',lostDate:'01/11/2026',status:'Recibido',source:'App de estudiantes · reporte simulado',person:'Estudiante B (caso ficticio)',notes:''},
 {code:'RP-2003',name:'Estuche de audífonos',category:'Audífonos',brand:'Sony',color:'Negro',description:'Estuche pequeño de audífonos negros.',features:'Una marca clara en la tapa',area:'Seguridad',campus:'Miraflores',intakeCampus:'Miraflores',place:'Cafetería',date:'01/11/2026',lostDate:'31/10/2026',status:'Posible coincidencia',source:'Atención presencial sin uso de la app',person:'Estudiante C (caso ficticio)',notes:'Se revisará el catálogo de la sede.'},
 {code:'RP-2004',name:'Calculadora científica',category:'Calculadoras',brand:'Casio',color:'Gris',description:'Calculadora científica gris con funda negra.',features:'Modelo científico',area:'Administración',campus:'La Molina',intakeCampus:'La Molina',place:'Laboratorio',date:'04/11/2026',lostDate:'03/11/2026',status:'Sin coincidencias',source:'App de estudiantes · reporte simulado',person:'Estudiante D (caso ficticio)',notes:'Sin coincidencias en la primera revisión.'},
 {code:'RP-2005',name:'Casaca azul marino',category:'Ropa',brand:'',color:'Azul marino',description:'Casaca azul marino con capucha y cierre plateado.',features:'Cierre plateado',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Aula',date:'05/11/2026',lostDate:'04/11/2026',status:'Posible coincidencia',source:'Atención presencial sin uso de la app',person:'Estudiante E (caso ficticio)',notes:'Revisar OBJ-009 con el área responsable.'},
 {code:'RP-2006',name:'Mochila pequeña roja',category:'Mochilas',brand:'',color:'Rojo',description:'Mochila pequeña roja con dos bolsillos laterales.',features:'Tirador de cierre metálico',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Patio',date:'05/11/2026',lostDate:'04/11/2026',status:'Sin coincidencias',source:'Atención presencial sin uso de la app',person:'Estudiante F (caso ficticio)',notes:'Se deja constancia; sin coincidencia en el catálogo actual.'}
];
// Casos adicionales de la app para pruebas de integración ficticia (sin backend).
const seedAppInterviewReports=[
 {code:'RP-2101',studentCode:'202600101',appMatches:[{objectCode:'OBJ-002',level:'Coincidencia muy alta',score:90}],name:'Mochila Adidas negra',category:'Mochilas',brand:'Adidas',color:'Negro',description:'Mochila negra con tres franjas blancas que dejé en un aula.',features:'Dos cierres frontales; una pequeña marca en la correa.',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Aula',date:'16/11/2026',lostDate:'15/11/2026',status:'En atención',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-041',person:'Estudiante J (caso ficticio)',notes:'Reporte recibido desde la app (simulado). Pendiente de comparar con objetos en custodia.',demoAppExample:true},
 {code:'RP-2102',studentCode:'202600102',appMatches:[{objectCode:'OBJ-005',level:'Coincidencia muy alta',score:88}],name:'Audífonos Sony con estuche',category:'Audífonos',brand:'Sony',color:'Negro',description:'Audífonos negros con estuche pequeño que se perdió en la biblioteca.',features:'Estuche con una rayadura visible.',area:'Seguridad',campus:'San Martín',intakeCampus:'San Martín',place:'Biblioteca',date:'16/11/2026',lostDate:'15/11/2026',status:'Posible coincidencia',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-042',person:'Estudiante K (caso ficticio)',notes:'Se relacionó provisionalmente con OBJ-005 para revisión. No acredita propiedad.',matchObjectCode:'OBJ-005',demoAppExample:true},
 {code:'RP-2103',studentCode:'202600103',appMatches:[],name:'Estuche azul de lentes',category:'Lentes',brand:'',color:'Azul',description:'Estuche rígido azul con lentes de lectura.',features:'Tiene una etiqueta de papel en la parte interior.',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Biblioteca',date:'17/11/2026',lostDate:'16/11/2026',status:'Recibido',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-043',person:'Estudiante L (caso ficticio)',notes:'Reporte generado en la app (simulado); todavía no ha sido atendido.',demoAppExample:true},
 {code:'RP-2104',studentCode:'202600104',appMatches:[{objectCode:'OBJ-003',level:'Coincidencia muy alta',score:91}],name:'Termo verde con tapa negra',category:'Termos',brand:'Stanley',color:'Verde oscuro',description:'Termo verde oscuro con tapa negra que dejé en una cafetería.',features:'Pequeña abolladura en un costado.',area:'Seguridad',campus:'Miraflores',intakeCampus:'Miraflores',place:'Cafetería',date:'16/11/2026',lostDate:'14/11/2026',status:'Resuelto',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-044',person:'Estudiante M (caso ficticio)',notes:'La atención de orientación concluyó. Se informó el procedimiento de reclamación presencial. El cierre del reporte no confirma propiedad ni devolución.',demoAppExample:true},
 {code:'RP-2105',studentCode:'202600105',appMatches:[],name:'Botella metálica turquesa',category:'Termos',brand:'',color:'Turquesa',description:'Botella de agua metálica turquesa que dejé en el patio.',features:'Tapa negra con una pequeña marca.',area:'Administración',campus:'La Molina',intakeCampus:'La Molina',place:'Patio central',date:'17/11/2026',lostDate:'16/11/2026',status:'Sin coincidencias',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-045',person:'Estudiante N (caso ficticio)',notes:'La primera consulta no encontró un resultado confirmado; el caso continúa abierto.',demoAppExample:true},
 {code:'RP-2106',studentCode:'202600106',appMatches:[{objectCode:'OBJ-008',level:'Posible coincidencia',score:79}],name:'Llaves con cinta roja',category:'Llaves',brand:'',color:'Plateado y rojo',description:'Tres llaves unidas a una cinta roja.',features:'La cinta tiene una costura blanca.',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Pasillo',date:'18/11/2026',lostDate:'17/11/2026',status:'Resuelto',source:'App de estudiantes · reporte simulado',appReference:'APP-PL-046',person:'Estudiante O (caso ficticio)',notes:'La consulta quedó cerrada después de brindar orientación presencial. No hubo entrega ni verificación de propiedad dentro de este reporte.',demoAppExample:true}
];
seedReports.push(...seedAppInterviewReports);
// V7.8.2: solicitudes de propiedad recibidas desde la app (datos ficticios).
// El preregistro de un hallazgo continúa siendo un proceso independiente.
const seedAppClaims782=[
 {code:'AT-1032',object:'Mochila Adidas · OBJ-002',objectCode:'OBJ-002',student:'Estudiante J (caso ficticio)',studentCode:'202600101',evidence:'Reconoce las tres franjas blancas y describe una marca interior que no aparece en la ficha pública.',status:'Pendiente de verificación',source:'App de estudiantes · reclamación simulada',appReference:'APP-RC-051',date:'17/11/2026'},
 {code:'AT-1033',object:'Calculadora Casio · OBJ-006',objectCode:'OBJ-006',student:'Estudiante P (caso ficticio)',studentCode:'202600107',evidence:'Reconoce el modelo científico y un detalle de la funda que deberá comprobarse presencialmente.',status:'Pendiente de verificación',source:'App de estudiantes · reclamación simulada',appReference:'APP-RC-052',date:'18/11/2026'}
];

const seedPreRegistrations=[
 {id:'pr-001',code:'PR-3001',name:'Botella térmica turquesa',category:'Termos',color:'Turquesa con tapa negra',description:'Botella metálica turquesa encontrada cerca de las mesas del patio.',campus:'La Molina',area:'Administración',place:'Patio central',foundDate:'13/11/2026',student:'Estudiante G (caso ficticio)',status:'Pendiente de verificación',notes:'Prerregistro de demostración recibido desde la app.'},
 {id:'pr-002',code:'PR-3002',name:'Paraguas negro plegable',category:'Otros',color:'Negro, mango curvo',description:'Paraguas plegable negro con una pequeña cinta gris en el mango.',campus:'San Martín',area:'Seguridad',place:'Pabellón B',foundDate:'14/11/2026',student:'Estudiante H (caso ficticio)',status:'Información verificada · pendiente de recepción',notes:'Datos revisados. Falta completar la entrega física al personal.'},
 {id:'pr-003',code:'PR-3003',name:'Estuche de audífonos',category:'Audífonos',color:'Negro mate',description:'Estuche pequeño de audífonos inalámbricos, sin marca visible.',campus:'La Molina',area:'Seguridad',place:'Biblioteca',foundDate:'15/11/2026',student:'Estudiante I (caso ficticio)',status:'Recibido bajo custodia',notes:'Recepción física simulada. Falta fotografía administrativa para publicarlo en el catálogo.'}
];
function fresh(){return {profile:defaultProfile,objects:seedObjects.map(x=>({...x,...(V8_DEMO_DETAILS[x.code]||{})})),reports:seedReports.map(x=>({...x})),preregistrations:seedPreRegistrations.map(x=>({...x})).concat([{id:'pr-v8-demo',code:'PR-3004',name:'Llavero azul',category:'Llaves',color:'Azul',description:'Llavero con dos llaves, aviso de hallazgo ficticio para evaluación.',campus:'La Molina',area:'Seguridad',place:'Pasillo',foundDate:'18/11/2026',student:'Estudiante J (caso ficticio)',status:'Pendiente de verificación',notes:'Caso de práctica V8.0.0; completar ubicación y confirmar recepción.'}]),points:seedPoints.map(x=>({...x})),claims:[
 {code:'AT-1029',object:'Mochila Nike · OBJ-001',objectCode:'OBJ-001',student:'Estudiante A (caso ficticio)',evidence:'Acudió presencialmente; describió el logo, el cierre y un detalle no publicado.',status:'Pendiente de verificación',source:'Atención presencial simulada'},
 {code:'AT-1030',object:'Mochila Nike · OBJ-001',objectCode:'OBJ-001',student:'Estudiante B (caso ficticio)',evidence:'Acudió presencialmente; descripción parcialmente coincidente.',status:'Pendiente de verificación',source:'Atención presencial simulada'},
 {code:'AT-1024',object:'Termo Stanley · OBJ-003',objectCode:'OBJ-003',student:'Estudiante C (caso ficticio)',evidence:'Reconoció la abolladura lateral y la tapa.',status:'Pendiente de verificación',source:'Atención presencial simulada'},
 {code:'AT-1031',object:'Casaca azul marino · OBJ-009',objectCode:'OBJ-009',student:'Lucía Torres (caso ficticio)',studentCode:'202312345',evidence:'Reconoció el cierre plateado y una pequeña marca interior en el bolsillo.',status:'Aprobada',source:'Atención presencial simulada',date:'12/11/2026'}
 ,...seedAppClaims782.map(c=>({...c}))],history:[],decisions:{},deliveries:{},v782Seeded:true,users:Object.entries(ACCOUNTS).map(([email,a],i)=>({id:'u'+(i+1),name:a.name,email,area:a.area,role:a.role,campus:a.campus,active:true}))}}
function state(){try{
 const saved=JSON.parse(localStorage.getItem(KEY)||'null');
 if(!saved)return enrichV784Demo(fresh());
 const merged={...fresh(),...saved,profile:{...defaultProfile,...saved.profile}};
 const codes=new Set((merged.reports||[]).map(x=>x.code));
 for(const sample of seedAppInterviewReports){
  const existing=merged.reports.find(x=>x.code===sample.code);
  if(!existing){merged.reports.push({...sample});codes.add(sample.code);}
  else {if(!existing.studentCode)existing.studentCode=sample.studentCode;if(!Array.isArray(existing.appMatches))existing.appMatches=sample.appMatches||[];}
 }
 if(!saved.v782Seeded){
  for(const sample of seedAppClaims782){
   if(merged.claims.some(c=>c.code===sample.code))continue;
   const obj=merged.objects.find(o=>o.code===sample.objectCode);
   // Preserve completed/customized demo cases and do not revive delivered objects.
   if(obj&&obj.status==='Disponible'&&!merged.deliveries?.[obj.code]&&!merged.claims.some(c=>c.objectCode===obj.code)){
    merged.claims.push({...sample});obj.status='En revisión';
   }
  }
  merged.v782Seeded=true;
 }
  // V7.8.3: la etapa de atención y el resultado de coincidencias son independientes.
  for(const report of merged.reports||[]){
   if(report.status==='Posible coincidencia'){
    report.status='En atención';report.matchOutcome=report.matchOutcome||'Con coincidencias';
   }else if(report.status==='Sin coincidencias'){
    report.status='En atención';report.matchOutcome=report.matchOutcome||'Sin coincidencias en la última revisión';
   }
   if(!report.matchOutcome){
    if(Array.isArray(report.appMatches))report.matchOutcome=report.appMatches.length?'Con coincidencias':'Sin coincidencias en la última revisión';
    else if(report.matchObjectCode)report.matchOutcome='Con coincidencias';
    else report.matchOutcome='No evaluado';
   }
   if(!Array.isArray(report.closureHistory))report.closureHistory=[];
  }
  // Añadir los recorridos de entrevista en datos guardados de versiones anteriores,
  // sin reintroducir reclamaciones si ya existen otras sobre el objeto.
  if(!merged.v783Seeded){
   for(const sample of seedAppClaims782){
    if(merged.claims.some(c=>c.code===sample.code))continue;
    const obj=merged.objects.find(o=>o.code===sample.objectCode);
    if(obj&&obj.status!=='Entregado'&&!merged.deliveries?.[obj.code]&&!merged.claims.some(c=>c.objectCode===obj.code)){
     merged.claims.push({...sample});if(obj.status==='Disponible')obj.status='En revisión';
    }
   }
   merged.v783Seeded=true;
  }
  return enrichV784Demo(merged);
 }catch{return enrichV784Demo(fresh())}}
function saveState(s){localStorage.setItem(KEY,JSON.stringify(s))}
function isGeneral(){return currentProfile().role==='Administrador general'}
function visibleArea(area,campus){const p=currentProfile();return isGeneral()||(!p.area||area===p.area)&&(!p.campus||p.campus==='Todas'||campus===p.campus)}
function canManageObject(o){const p=currentProfile();return !!o&&!isGeneral()&&o.area===p.area&&o.campus===p.campus}
function requireLogin(){if(!sessionStorage.getItem(SESSION)&&!location.pathname.endsWith('login.html'))location.href='login.html'}
function logout(){sessionStorage.removeItem(SESSION);location.href='login.html'}
function initials(n){return (n||'Personal').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()}
function setupHeader(){const p=currentProfile();const nc=document.getElementById('newCampus');if(nc){nc.value=p.campus||'';nc.disabled=true}const np=document.getElementById('newPoint');if(np)np.value=isGeneral()?'Administración general':`${p.area} · ${p.campus}`;document.querySelectorAll('a[href="administracion.html"]').forEach(a=>{a.hidden=!isGeneral()});let n=document.getElementById('headerName'),a=document.getElementById('headerAvatar');if(n)n.textContent=p.name;if(a)a.textContent=initials(p.name);const sub=document.querySelector('.user small');if(sub)sub.textContent=isGeneral()?'Administrador general':`${p.role} · ${p.area} · ${p.campus}`;document.querySelectorAll('.sidebar .side-bottom').forEach(x=>x.innerHTML=`${p.role}<br><small>${isGeneral()?'Supervisión general':escapeHtml(p.area+' · '+p.campus)}</small>`)}
function exportTable(id,filename){
 const t=document.getElementById(id);if(!t)return;
 const rows=[...t.rows].filter((row,i)=>i===0||!row.hidden);
 const csv='\ufeff'+rows.map(row=>[...row.cells].map(cell=>'"'+cell.innerText.replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 notify(`Exportados ${Math.max(0,rows.length-1)} registros visibles según los filtros.`, 'success');
}

function escapeHtml(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function pointName(id){return state().points.find(p=>p.id===id)?.name||'Punto por confirmar'}
function renderCatalog(){const grid=document.getElementById('catalogGrid');if(!grid)return;const s=state(),items=s.objects;const add=document.querySelector('button[onclick="openObjectForm()"]');if(add)add.hidden=isGeneral();grid.innerHTML=items.map(objectCard).join('')||'<p class="muted">No hay objetos registrados.</p>';filterCatalog()}
function openObjectForm(){if(isGeneral())return;const f=document.getElementById('objectForm');if(f){f.hidden=false;f.querySelector('input')?.focus();f.scrollIntoView({block:'start'});}}
function closeObjectForm(){const f=document.getElementById('objectForm');if(f){f.hidden=true;document.querySelector('button[onclick="openObjectForm()"]')?.focus()}}
function loadDetail(){const code=new URLSearchParams(location.search).get('id');if(!code)return;const s=state(),o=s.objects.find(x=>x.code===code);if(!o)return;const canEdit=canManageObject(o),editForm=document.getElementById('detailForm');if(editForm&&!canEdit)editForm.hidden=true;const heading=editForm?.previousElementSibling;if(heading&&!canEdit)heading.textContent='Información del objeto';const title=document.getElementById('objectCode');if(title)title.textContent=`${o.code} · ${o.name}`;const status=document.getElementById('detailStatus');if(status){status.textContent=o.status;status.className='status '+(o.status==='Disponible'?'ready':o.status==='Entregado'?'neutral':'review')}const photo=document.getElementById('objectImagePlaceholder');if(photo&&o.image){const src=String(o.image).startsWith('data:')?o.image:'assets/'+escapeHtml(o.image);photo.innerHTML=`<img src="${src}" alt="${escapeHtml(o.name)}" style="width:100%;max-height:300px;object-fit:contain">`}const desc=document.getElementById('detailDescription');if(desc)desc.textContent=o.description||'Sin descripción disponible.';const fd=document.getElementById('detailFoundDetails');if(fd)fd.textContent=o.foundDetails||'Sin detalle adicional registrado.';const point=document.getElementById('detailPoint');if(point)point.textContent=`${o.area} · ${pointName(o.pointId)} · ${o.campus}`;const foundPlace=document.getElementById('detailFoundPlace');if(foundPlace)foundPlace.textContent=o.place||'No indicado';const date=document.getElementById('detailDate');if(date)date.textContent=o.date;const details=document.getElementById('foundDetails');if(details)details.value=o.foundDetails||'';const notes=document.getElementById('internalNotes');if(notes)notes.value=o.internal||'';const ps=document.getElementById('pointSelect');if(ps){ps.innerHTML=s.points.filter(x=>x.area===o.area&&x.campus===o.campus).map(x=>`<option value="${x.id}">${escapeHtml(x.name)} · ${escapeHtml(x.campus)}</option>`).join('');ps.value=o.pointId}const claims=s.claims.filter(c=>c.objectCode===code),approved=claims.filter(c=>c.status==='Aprobada').length,done=s.deliveries?.[code],badge=document.getElementById('claimCountBadge');if(badge)badge.textContent=`${claims.length} ${claims.length===1?'reclamación':'reclamaciones'}`;const summary=document.getElementById('claimSummary');if(summary)summary.innerHTML=claims.length?`<div class="claim-mini-list">${claims.map(c=>`<a class="claim-mini" href="reclamacion.html?id=${encodeURIComponent(c.code)}"><b>${escapeHtml(c.student)}</b><span>${escapeHtml(c.code)} · ${escapeHtml(c.status)}</span></a>`).join('')}</div>`:'<p class="muted small">Todavía no hay personas que reclamen este objeto.</p>';const flow=document.getElementById('objectProcess');if(flow){const steps=[['Registrado','Objeto incorporado al catálogo',true],['En revisión',claims.length?`${claims.length} reclamación(es) recibida(s)`:'Aún sin reclamaciones',claims.length>0],['Aprobado','Verificación aprobada',approved>0],['Entregado',done?'Devolución confirmada':'Pendiente de entrega',!!done]];flow.innerHTML=`<div class="visual-steps">${steps.map(([label,sub,on],i)=>`<div class="visual-step ${on?'is-done':''}"><span>${on?'✓':i+1}</span><b>${label}</b><small>${sub}</small></div>`).join('')}</div>`}const timeline=document.getElementById('timeline');if(timeline){const logs=s.history.filter(h=>h.detail?.includes(code));timeline.innerHTML=logs.length?logs.map(h=>`<div class="timeline-item"><b>${escapeHtml(h.action)}</b><small>${escapeHtml(h.at)} · ${escapeHtml(h.actor)}</small></div>`).join(''):'<p class="muted">Registro inicial; aún no hay acciones adicionales.</p>'}}
function openReportForm(){if(isGeneral()){notify('La creación de reportes corresponde al responsable del área.','error');return;}const f=document.getElementById('reportForm');if(f){f.hidden=false;f.scrollIntoView({behavior:'smooth',block:'start'})}}
function closeReportForm(){const f=document.getElementById('reportForm');if(f){f.reset();f.hidden=true}}
function setupReportForm(){const f=document.getElementById('reportForm');if(!f)return;if(isGeneral()){f.hidden=true;return;}const p=currentProfile(),camp=document.getElementById('newReportCampus'),area=document.getElementById('newReportArea');if(camp){camp.innerHTML=(isGeneral()?['La Molina','San Martín','Miraflores']:[p.campus]).map(x=>`<option>${escapeHtml(x)}</option>`).join('');camp.disabled=!isGeneral()}if(area){area.innerHTML=(isGeneral()?['Seguridad','Administración']: [p.area]).map(x=>`<option>${escapeHtml(x)}</option>`).join('');area.disabled=!isGeneral()}const dateInput=document.getElementById('newReportLostDate');if(dateInput){dateInput.max=new Date().toISOString().slice(0,10);dateInput.value=dateInput.max}
 f.addEventListener('submit',e=>{e.preventDefault();const s=state(),campus=camp.value,areaName=area.value;if(!isGeneral()&&(campus!==p.campus||areaName!==p.area)){notify('El reporte debe registrarse desde tu área y sede asignadas.');return}const name=document.getElementById('newReportName').value.trim(),category=document.getElementById('newReportCategory').value,brand=document.getElementById('newReportBrand').value.trim(),color=document.getElementById('newReportColor').value.trim(),description=document.getElementById('newReportDescription').value.trim(),features=document.getElementById('newReportFeatures').value.trim(),place=document.getElementById('newReportPlace').value,lostDate=document.getElementById('newReportLostDate').value,person=document.getElementById('newReportPerson').value.trim(),source=document.getElementById('newReportSource').value;const code='RP-'+String(Math.max(2000,...s.reports.map(x=>Number((String(x.code||'').match(/^RP-(\d+)$/)||[])[1]||0)))+1).padStart(4,'0');const r={code,name,category,brand,color,description,features,area:areaName,campus,intakeCampus:isGeneral()?campus:p.campus,place,...v8Read(f),lostDate,date:new Date().toLocaleDateString('es-PE'),status:'Recibido',source,person,notes:''};s.reports.unshift(r);s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:p.name,area:areaName,action:'Reporte de pérdida registrado',detail:`${code} · ${name} · ${campus}`});saveState(s);location.href=`reporte.html?id=${encodeURIComponent(code)}`;
 });}
// V7.8.3: estados administrativos separados de la búsqueda de coincidencias.
function reportStatusText(r){return r.status==='Resuelto'?'Atención cerrada':r.status;}
function matchOutcomeText(r){return r.matchOutcome||(
 Array.isArray(r.appMatches)?(r.appMatches.length?'Con coincidencias':'Sin coincidencias en la última revisión'):
 r.matchObjectCode?'Con coincidencias':'No evaluado');}
function canConfirmReportLink(report){
 const p=currentProfile();return !!report&&!isGeneral()&&report.area===p.area&&(report.intakeCampus||report.campus)===p.campus;
}
function normalizationTokens(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>=4)}
function reportCandidateScore(report,object){
 const weights={'Categoría':5,'Marca':3,'Color':2,'Nombre':2,'Características':2,'Sede':1};
 return reportCandidateReasons(report,object).reduce((total,reason)=>total+weights[reason],0);
}

/* V7.8.4: permisos, relaciones visibles y filtros de entrevista. */
function canEditReport(report){return canConfirmReportLink(report);}
function reportProposalsFor(s,report){return (s.claims||[]).filter(c=>c.proposedReportCode===report.code&&!c.linkedReportCode);}
function reportLinkedClaimsFor(s,report){return (s.claims||[]).filter(c=>c.linkedReportCode===report.code);}
function reportRelationDescription(s,report){
 const n=reportProposalsFor(s,report).length,linked=reportLinkedClaimsFor(s,report).length;
 return n?`${n} relación${n===1?'':'es'} por confirmar`:linked?`${linked} reclamación${linked===1?'':'es'} vinculada${linked===1?'':'s'}`:'';
}
function reportCandidateReasons(report,object){
 if(!object)return [];
 const reasons=[];
 const normal=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const tokens=x=>normalizationTokens(x).filter(x=>!['objeto','negro','negra','perdido','perdida','donde','color','marca'].includes(x));
 const objectInfo=normal([object.name,object.category,object.description,object.foundDetails,object.brand,object.color,object.model,object.features].join(' '));
 if(report.category&&normal(report.category)===normal(object.category))reasons.push('Categoría');
 if(report.brand&&tokens(report.brand).some(t=>objectInfo.includes(t)))reasons.push('Marca');
 const reportColor=normalizationTokens(report.color);if(reportColor.length&&reportColor.some(t=>objectInfo.includes(t)))reasons.push('Color');
 if(tokens(report.name).some(t=>objectInfo.includes(t)))reasons.push('Nombre');
 if(tokens([report.features,report.description].join(' ')).some(t=>objectInfo.includes(t)))reasons.push('Características');
 if(report.campus===object.campus)reasons.push('Sede');
 return reasons;
}
function enrichV784Demo(s){
 for(const r of s.reports||[]){
  if(r.status==='Posible coincidencia'){r.status='En atención';r.matchOutcome=r.matchOutcome||'Con coincidencias';}
  if(r.status==='Sin coincidencias'){r.status='En atención';r.matchOutcome=r.matchOutcome||'Sin coincidencias en la última revisión';}
  if(!r.matchOutcome)r.matchOutcome=Array.isArray(r.appMatches)?(r.appMatches.length?'Con coincidencias':'Sin coincidencias en la última revisión'):r.matchObjectCode?'Con coincidencias':'No evaluado';
  if(!Array.isArray(r.closureHistory))r.closureHistory=[];
 }
 // Un único ejemplo cruzado estable para entrevistas, sin alterar entregas ni casos personalizados.
 if(s.v784Seeded)return s;
 const o=(s.objects||[]).find(x=>x.code==='demo-botella-001');
 if(o&&o.status==='Disponible'&&!(s.claims||[]).some(c=>c.objectCode===o.code)&&!(s.deliveries||{})[o.code]){
  if(!(s.reports||[]).some(r=>r.code==='RP-2201'))s.reports.push({code:'RP-2201',name:'Botella térmica turquesa',category:'Termos',brand:'',color:'Turquesa',description:'Botella turquesa con tapa negra extraviada en el patio.',features:'Tapa negra',area:'Seguridad',campus:'La Molina',intakeCampus:'La Molina',place:'Patio',date:'18/11/2026',lostDate:'17/11/2026',studentCode:'202600220',person:'Estudiante R (demostración)',source:'App de estudiantes · demostración',appMatches:[{objectCode:'demo-botella-001',level:'Posible coincidencia',score:78}],status:'En atención',matchOutcome:'Con coincidencias',notes:''});
  s.claims.push({code:'AT-1040',object:'Botella térmica turquesa · demo-botella-001',objectCode:o.code,student:'Estudiante R (demostración)',studentCode:'202600220',evidence:'Describe la tapa negra y una marca en la base; pendiente de verificación.',status:'Pendiente de verificación',source:'App de estudiantes · reclamación simulada',date:'18/11/2026',proposedReportCode:'RP-2201',proposedReportBy:'Responsable de Administración · La Molina',proposedReportAt:'18/11/2026'});
  o.status='En revisión';
 }
 s.v784Seeded=true;return s;
}
function historyRefs(h){return ([String(h.detail||''),...(h.caseCodes||[])].join(' ').match(/\b(?:RP|AT|OBJ|PR)-\d+\b|\bdemo-[a-z0-9-]+\b/gi)||[]).map(x=>x.toUpperCase());}
function relevantHistoryRows(s){
 if(isGeneral())return s.history||[];
 const p=currentProfile(),local=(a,c)=>a===p.area&&c===p.campus;
 const objects=new Set((s.objects||[]).filter(o=>local(o.area,o.campus)).map(o=>o.code.toUpperCase()));
 const reports=new Set((s.reports||[]).filter(r=>local(r.area,r.intakeCampus||r.campus)).map(r=>r.code.toUpperCase()));
 const preregs=new Set((s.preregistrations||[]).filter(r=>local(r.area,r.campus)).map(r=>r.code.toUpperCase()));
 const claims=new Set((s.claims||[]).filter(c=>objects.has(String(c.objectCode||'').toUpperCase())||reports.has(String(c.linkedReportCode||c.proposedReportCode||'').toUpperCase())).map(c=>c.code.toUpperCase()));
 const visible=new Set([...objects,...reports,...preregs,...claims]);
 return (s.history||[]).filter(h=>{
  const refs=historyRefs(h);
  if(refs.length)return refs.some(code=>visible.has(code));
  // Los movimientos antiguos sin referencia de caso se muestran solo a su autor,
  // o si incluyen metadatos suficientes de sede y área. No exponer actividad de otras sedes.
  return h.actor===p.name||(h.area===p.area&&h.campus===p.campus);
 });
}

// Ficha de reportes V7.8.1: primero seguimiento, luego comparación contextual.
function reportFromApp(r){return String(r.source||'').trim().toLowerCase().startsWith('app de estudiantes')}
function reportStage(r){if(r.status==='Resuelto')return 3;if(r.status==='Recibido')return 1;return 2}
function reportStateGuidance(r){
 switch(r.status){
  case 'Recibido': return {title:'Pendiente de atención',detail:'El reporte está registrado. El siguiente paso es revisar sus datos y comenzar la búsqueda o comparación.'};
  case 'En atención': return {title:'Atención en curso',detail:'El personal revisa la pérdida y registra las acciones. Las coincidencias automáticas se muestran por separado y no acreditan propiedad.'};
  case 'Posible coincidencia': return {title:'Objeto por verificar',detail:'Hay un objeto potencialmente relacionado. La coincidencia no acredita propiedad; cualquier reclamación se verifica por separado.'};
  case 'Sin coincidencias': return {title:'Sin resultados en la consulta',detail:'No se identificó un objeto relacionado en la revisión realizada. El reporte sigue abierto y puede volver a compararse.'};
  case 'Resuelto': return {title:'Atención cerrada',detail:'La atención administrativa terminó. El resultado y el motivo están registrados; una devolución solo se confirma en Entregas.'};
  default: return {title:'Estado del reporte',detail:'Revisa los datos y registra la acción realizada.'};
 }
}
function updateReportDetailState(r,s){
 const statusBadge=document.getElementById('reportStatusLabel');
 if(statusBadge){statusBadge.textContent=reportStatusText(r);statusBadge.className='status '+(r.status==='Resuelto'?'ready':r.status==='Recibido'?'neutral':r.status==='Posible coincidencia'?'attention':'review');}
 const steps=document.getElementById('reportProcess'),stage=reportStage(r);
 if(steps){steps.innerHTML=[['1','Recibido','Registro de pérdida'],['2','En atención','Revisión del caso'],['3',r.status==='Resuelto'?'Cerrado':'Resultado','Conclusión de la atención']].map(([n,title,detail],i)=>{
  const done=i+1<stage,current=i+1===stage;
  return `<li class="report-process-step ${done?'is-complete':''} ${current?'is-current':''}" ${current?'aria-current="step"':''}><span class="report-step-number" aria-hidden="true">${done?'✓':n}</span><span><strong>${title}</strong><small>${detail}</small></span></li>`;
 }).join('')}
 const help=document.getElementById('reportStatusHelp'),content=reportStateGuidance(r);
 if(help)help.innerHTML=`<strong>${escapeHtml(content.title)}</strong><p>${escapeHtml(content.detail)}</p>`;
 const conclusion=document.getElementById('reportResolvedNote');
 if(conclusion){
  conclusion.hidden=r.status!=='Resuelto';
  if(!conclusion.hidden){
   const delivery=r.closedViaDeliveryCode,why=r.closeReason||'Atención cerrada',result=r.closureResult||r.notes?.trim()||'Sin observación final registrada';const previous=(r.closureHistory||[]).map(h=>`<li><b>${escapeHtml(h.reason||'Cierre anterior')}</b> · ${escapeHtml(h.at||'')}${h.by?' · '+escapeHtml(h.by):''}<p>${escapeHtml(h.result||'Sin detalle registrado')}</p></li>`).join('');
   conclusion.innerHTML=`<strong>Resultado de la atención</strong><p><b>${escapeHtml(why)}</b></p><p>${escapeHtml(result)}</p>${r.closedAt?`<small>Registrado: ${escapeHtml(r.closedAt)} · ${escapeHtml(r.closedBy||'Personal administrativo')}</small>`:''}${delivery?`<div class="closure-crossref"><span class="status ready">Entrega confirmada</span> <a href="entregas.html">Ver entregas · ${escapeHtml(delivery)}</a></div>`:'<small>El cierre administrativo no confirma por sí solo una devolución física.</small>'}${previous?`<details class="case-details closure-prior"><summary>Ver cierres anteriores (${r.closureHistory.length})</summary><ul>${previous}</ul></details>`:''}`;
  }
 }
 const editForm=document.getElementById('reportDetailForm');if(editForm)editForm.hidden=r.status==='Resuelto'||!canEditReport(r);
 const reopenButton=document.getElementById('reportReopenButton');if(reopenButton)reopenButton.hidden=r.status!=='Resuelto'||!!r.closedViaDeliveryCode||!canEditReport(r);
 const compare=document.getElementById('reportComparisonSection');
 if(compare){compare.hidden=r.status==='Resuelto';}
 const compareIntro=document.getElementById('reportCompareIntro');
 if(compareIntro)compareIntro.textContent=r.status==='Recibido'?'Cuando comience la atención, puedes consultar los objetos registrados en el catálogo.':'Los objetos sugeridos son una ayuda para comparar información. No confirman la propiedad.';
 if(r.status==='Resuelto')document.getElementById('reportMatchDisclosure')?.removeAttribute('open');
}
function loadReportDetail(){
 const code=new URLSearchParams(location.search).get('id'),host=document.getElementById('reportDetail');if(!host)return;
 const s=state(),r=s.reports.find(x=>x.code===code);
 if(!r||!visibleArea(r.area,r.intakeCampus||r.campus)){host.innerHTML='<div class="notice">No se encontró el reporte o no pertenece a tu ámbito de atención.</div>';return;}
 const supervisor=document.getElementById('reportSupervisorBanner');if(supervisor){supervisor.hidden=!isGeneral();if(isGeneral())supervisor.textContent=`Vista de supervisión. El seguimiento y cierre corresponden a ${r.area} · ${r.intakeCampus||r.campus}.`;}
 const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v||'No indicado';};
 set('reportRef',r.code);set('reportCode',r.name);set('reportCategory',r.category);set('reportBrand',r.brand||'Sin especificar');set('reportColor',r.color);
 set('reportDescription',r.description);set('reportFeatures',r.features);set('reportCampus',r.campus);set('reportPlace',v8Location(r));
 set('reportLostDate',r.lostDate);set('reportDate',r.date);set('reportArea',r.area);set('reportIntakeCampus',r.intakeCampus||r.campus);
 set('reportPerson',r.person);set('reportSource',r.source||'Atención presencial');
 const fromApp=reportFromApp(r),badge=document.getElementById('reportSourceBadge');
 if(badge){badge.textContent=fromApp?'App de estudiantes · simulado':'Atención presencial';badge.classList.toggle('is-app',fromApp)}
 const appRef=document.getElementById('reportAppReferenceRow');if(appRef)appRef.hidden=!r.appReference;
 set('reportAppReference',r.appReference);
 const status=document.getElementById('reportStatus'),notes=document.getElementById('reportNotes');
 if(status)status.value=r.status;if(notes)notes.value=r.notes||'';const closeReason=document.getElementById('reportCloseReason');if(closeReason)closeReason.value=r.closeReason||'';const conclusionField=document.getElementById('reportConclusion');if(conclusionField)conclusionField.value=r.closureResult||'';const closeWrap=document.getElementById('reportCloseFields');if(closeWrap)closeWrap.hidden=r.status!=='Resuelto';
 updateReportDetailState(r,s);
 const reportClaim=document.getElementById('reportRelatedClaim');
 if(reportClaim){const linkedClaims=s.claims.filter(c=>c.linkedReportCode===r.code);reportClaim.hidden=!linkedClaims.length;reportClaim.innerHTML=linkedClaims.length?`<strong>Reclamación vinculada</strong><div class="relation-rows">${linkedClaims.map(c=>{const obj=s.objects.find(o=>o.code===c.objectCode);const name=escapeHtml(c.code)+' · '+escapeHtml(c.student);return obj&&visibleArea(obj.area,obj.campus)?`<a href="reclamacion.html?id=${encodeURIComponent(c.code)}">${name} <span class="status review">${escapeHtml(c.status)}</span></a>`:`<p>${name} · Custodia: ${escapeHtml(obj?.area||'—')} · ${escapeHtml(obj?.campus||'—')}</p>`;}).join('')}</div><small>La relación no sustituye la verificación de propiedad; el área de custodia conserva las decisiones sobre la reclamación.</small>`:'';}
 renderReportLinkProposals(r,s);const outcome=document.getElementById('reportMatchOutcome');if(outcome){outcome.textContent=matchOutcomeText(r);outcome.className='report-outcome '+(matchOutcomeText(r)==='Con coincidencias'?'is-positive':'is-neutral');}const linked=s.objects.find(o=>o.code===r.matchObjectCode),linkedBox=document.getElementById('linkedMatch');
 if(linkedBox)linkedBox.innerHTML=linked&&!fromApp?`<div class="report-linked"><div><strong>Objeto relacionado en esta revisión</strong><p>${escapeHtml(linked.code)} · ${escapeHtml(linked.name)} <span class="muted">(${escapeHtml(linked.area)} · ${escapeHtml(linked.campus)})</span></p><small>Relación provisional: aún requiere verificación de propiedad.</small></div><div class="report-linked-actions"><a class="button" href="detalle.html?id=${encodeURIComponent(linked.code)}">Ver ficha del objeto</a><a class="button" href="reclamaciones.html?object=${encodeURIComponent(linked.code)}">Registrar reclamación</a></div></div>`:'';
 const keys=(r.name+' '+r.category+' '+r.brand+' '+r.color+' '+r.description+' '+r.features).toLowerCase().split(/\s+/).map(x=>x.replace(/[^a-záéíóúüñ0-9]/gi,'')).filter(x=>x.length>3);
 const matches=fromApp?
  (Array.isArray(r.appMatches)?r.appMatches:[]).map(m=>({o:s.objects.find(o=>o.code===m.objectCode),level:m.level,score:m.score,fromApp:true})).filter(x=>x.o):
  s.objects.filter(o=>o.campus===r.campus&&o.status!=='Entregado'&&o.code!==r.matchObjectCode).map(o=>({o,score:keys.filter(t=>[o.name,o.category,o.description,o.place,o.brand,o.model,o.color,o.features,o.building,o.room].join(' ').toLowerCase().includes(t)).length})).filter(x=>x.score>0||x.o.category===r.category).sort((a,b)=>b.score-a.score).slice(0,4);
 const heading=document.getElementById('comparisonTitle');if(heading)heading.textContent=fromApp?'Coincidencias indicadas por la app':'Consultar objetos encontrados';
 const intro=document.getElementById('reportCompareIntro');if(intro)intro.textContent=fromApp?'Resultados automáticos simulados recibidos con el reporte; son orientativos y no acreditan la propiedad.':'Consulta objetos del catálogo como orientación; la reclamación se gestiona por separado.';
 const box=document.getElementById('reportMatches');
 if(box)box.innerHTML=matches.length?matches.map(({o,level,score,fromApp})=>`<article class="report-match-card"><div class="report-match-thumb">${o.image?`<img alt="${escapeHtml(o.name)}" src="${String(o.image).startsWith('data:')?o.image:'assets/'+escapeHtml(o.image)}">`:'<span aria-label="Sin imagen">Objeto</span>'}</div><div class="report-match-copy"><strong>${escapeHtml(o.name)}</strong><small>${escapeHtml(o.code)} · ${escapeHtml(o.category)} · ${escapeHtml(o.area)} · ${escapeHtml(o.campus)}</small>${fromApp?`<small class="app-match-hint">${escapeHtml(level||'Resultado orientativo')} · ${Number(score)||0}% ilustrativo</small>`:''}<span class="status ${o.status==='Disponible'?'ready':'review'}" aria-label="Estado actual del objeto: ${escapeHtml(o.status)}">Estado actual: ${escapeHtml(o.status)}</span>${v8Comparison(r,o)}</div><div class="report-match-actions"><a class="button" href="detalle.html?id=${encodeURIComponent(o.code)}">Consultar ficha</a>${fromApp||!canEditReport(r)?'':`<button type="button" class="small-btn" onclick="selectReportMatch('${escapeHtml(r.code)}','${escapeHtml(o.code)}')">Marcar candidato</button>`}</div></article>`).join(''):`<p class="report-no-matches">${fromApp?'La app no detectó coincidencias relevantes en la última comparación simulada. El reporte puede seguir abierto para futuras revisiones.':'No se encontraron objetos similares en esta consulta del catálogo. Puedes volver a buscar cuando haya nuevos registros.'}</p>`;
 const noMatchButton=document.getElementById('reportNoMatchButton');if(noMatchButton){noMatchButton.hidden=fromApp||r.status==='Resuelto'||!canEditReport(r);noMatchButton.onclick=()=>markReportNoMatches(code);}
 const reopenButton=document.getElementById('reportReopenButton');
 if(reopenButton&&!reopenButton.dataset.bound){reopenButton.dataset.bound='1';reopenButton.addEventListener('click',()=>{
  const st=state(),item=st.reports.find(x=>x.code===code);
  if(!item||!canEditReport(item)){notify('Solo el área responsable puede reabrir este reporte.','error');return;}
  if(item.status!=='Resuelto')return;
  if(item.closedViaDeliveryCode){notify('El reporte fue cerrado por una entrega física confirmada; no corresponde reabrirlo.','error');return;}
  if(!window.confirm('¿Quieres reabrir la atención de este reporte? Podrás consultar objetos y registrar nuevas acciones.'))return;
  if(item.closedAt){item.closureHistory=item.closureHistory||[];item.closureHistory.push({reason:item.closeReason||'Cierre administrativo',result:item.closureResult||'',at:item.closedAt,by:item.closedBy||'',event:'Reapertura'});}item.status='En atención';delete item.closeReason;delete item.closureResult;delete item.closedAt;delete item.closedBy;st.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:currentProfile().area,action:'Reporte reabierto',detail:code});
  saveState(st);loadReportDetail();notify('Reporte reabierto. Puedes continuar su seguimiento.','success');
 });}
 const form=document.getElementById('reportDetailForm');
 if(form&&!form.dataset.bound){form.dataset.bound='1';form.addEventListener('submit',e=>{
  e.preventDefault();const st=state(),item=st.reports.find(x=>x.code===code),result=document.getElementById('reportSaveResult');
  const error=(msg)=>{if(result){result.hidden=false;result.className='inline-feedback error';result.textContent=msg}notify(msg,'error')};
  if(!item||!canEditReport(item)){error('Solo el área responsable puede actualizar este reporte.');return;}
  const nextStatus=document.getElementById('reportStatus').value,newNotes=document.getElementById('reportNotes').value.trim();const closeReason=document.getElementById('reportCloseReason')?.value||'',closureResult=document.getElementById('reportConclusion')?.value.trim()||'';
  if(nextStatus==='Resuelto'&&(!closeReason||closureResult.length<10)){error('Para cerrar, selecciona un motivo y registra una conclusión de al menos 10 caracteres.');document.getElementById(!closeReason?'reportCloseReason':'reportConclusion')?.focus();return;}
  if(nextStatus==='Resuelto'&&item.status!=='Resuelto'&&!window.confirm('¿Confirmas el cierre del seguimiento? Los objetos para comparar dejarán de mostrarse, pero podrás reabrir el caso.'))return;
  item.status=nextStatus;item.notes=newNotes;if(nextStatus==='Resuelto'){item.closeReason=closeReason;item.closureResult=closureResult;item.closedAt=new Date().toLocaleString('es-PE');item.closedBy=currentProfile().name;}
  st.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:currentProfile().area,action:'Atención de reporte actualizada',detail:`${code} · ${item.status}`});
  saveState(st);loadReportDetail();
  if(result){result.hidden=false;result.className='inline-feedback';result.textContent=item.status==='Resuelto'?'Atención finalizada. La comparación de objetos queda oculta.':'Seguimiento actualizado.';}
  notify(item.status==='Resuelto'?'Atención finalizada.':'Seguimiento actualizado.','success');
 });}
}
function markReportNoMatches(reportCode){
 const s=state(),r=s.reports.find(x=>x.code===reportCode);
 if(!r||!canEditReport(r)||reportFromApp(r)||r.status==='Resuelto'){notify('No puedes actualizar esta comparación.','error');return;}
 if(!window.confirm('¿Registrar que en esta revisión no se hallaron coincidencias relevantes? El reporte seguirá abierto.'))return;
 r.matchOutcome='Sin coincidencias en la última revisión';r.matchReviewedAt=new Date().toLocaleString('es-PE');delete r.matchObjectCode;
 if(r.status==='Recibido')r.status='En atención';
 s.history.unshift({at:r.matchReviewedAt,actor:currentProfile().name,area:r.area,action:'Resultado de comparación registrado',detail:r.code+' · Sin coincidencias en la última revisión'});
 saveState(s);loadReportDetail();notify('Comparación registrada; el reporte continúa abierto.','success');
}
function selectReportMatch(reportCode,objectCode){
 const s=state(),r=s.reports.find(x=>x.code===reportCode),o=s.objects.find(x=>x.code===objectCode);
 if(!r||!o||o.campus!==r.campus||o.status==='Entregado'){notify('No se puede vincular este objeto.','error');return;}
 if(r.status==='Resuelto'){notify('El reporte está resuelto. Reabre la atención antes de vincular otro objeto.','error');return;}
 if(!canEditReport(r)){notify('Solo el área responsable puede actualizar este reporte.','error');return;}
 r.matchObjectCode=o.code;r.matchOutcome='Con coincidencias';r.matchReviewedAt=new Date().toLocaleString('es-PE');if(r.status==='Recibido')r.status='En atención';
 const message=`Posible coincidencia vinculada: ${o.code} (${o.name}), responsable ${o.area}.`;
 if(!String(r.notes||'').includes(message))r.notes=(r.notes?r.notes+'\n':'')+message;
 s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:currentProfile().area,action:'Posible coincidencia vinculada a reporte',detail:`${reportCode} → ${o.code}`});
 saveState(s);loadReportDetail();notify('Objeto relacionado con el reporte. La verificación de propiedad es presencial.','success');
}
function openClaimForm(){const f=document.getElementById('newClaimWrap');if(f){f.hidden=false;f.scrollIntoView({behavior:'smooth',block:'start'});populateClaimObjects()}}
function closeClaimForm(){const f=document.getElementById('newClaimWrap');if(f){f.hidden=true;document.getElementById('newClaimForm')?.reset()}}
function populateClaimObjects(){const sel=document.getElementById('newClaimObject');if(!sel)return;const s=state(),items=s.objects.filter(o=>o.status!=='Entregado');sel.innerHTML=items.map(o=>`<option value="${escapeHtml(o.code)}">${escapeHtml(o.code)} · ${escapeHtml(o.name)} · ${escapeHtml(o.campus)}</option>`).join('');const requested=new URLSearchParams(location.search).get('object');if(requested&&items.some(o=>o.code===requested))sel.value=requested}
function createClaimHandling(){const f=document.getElementById('newClaimForm');if(!f||f.dataset.bound)return;f.dataset.bound='1';populateClaimObjects();f.addEventListener('submit',e=>{e.preventDefault();const s=state(),codeObj=document.getElementById('newClaimObject').value,o=s.objects.find(x=>x.code===codeObj),student=document.getElementById('newClaimStudent').value.trim(),studentCode=document.getElementById('newClaimStudentCode').value.trim(),recognition=document.getElementById('newClaimRecognition').value.trim(),source=document.getElementById('newClaimSource').value;if(!o||recognition.length<10){notify('Selecciona un objeto y describe al menos una característica que la persona reconoce.');return}const next=Math.max(1033,...s.claims.map(c=>Number((c.code||'').match(/^AT-(\d+)$/)?.[1]||0)))+1;const code='AT-'+String(next).padStart(4,'0');const c={code,object:`${o.name} · ${o.code}`,objectCode:o.code,student,studentCode,evidence:recognition,status:'Pendiente de verificación',source,receivedBy:currentProfile().name,receivedArea:currentProfile().area,receivedCampus:currentProfile().campus,date:new Date().toLocaleDateString('es-PE')};s.claims.unshift(c);o.status='En revisión';s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:s.profile.name,area:s.profile.area,action:'Atención presencial registrada',detail:`${code} · ${o.code} · ${student}`});saveState(s);closeClaimForm();renderClaimsTable();notify(`Atención registrada con el código ${code}. El caso queda asignado al área responsable del objeto para su verificación.`);});}
function claimHandling(){const f=document.getElementById('claimForm');if(f){renderClaimsTable();f.addEventListener('submit',e=>{e.preventDefault();const code=document.getElementById('claimCode').value.trim(),ok=saveClaimDecision(code,document.getElementById('decision').value,document.getElementById('claimNotes').value);if(!ok)return;document.getElementById('decisionResult').hidden=false;document.getElementById('decisionResult').textContent=`Resultado guardado para el caso ${code}.`;renderClaimsTable()})}renderClaimsTable();createClaimHandling();if(new URLSearchParams(location.search).get('object'))openClaimForm()}
function selectClaim(code){const input=document.getElementById('claimCode');if(input){input.value=code;input.focus()}const s=state(),c=s.claims.find(x=>x.code===code),same=c?s.claims.filter(x=>x.objectCode===c.objectCode):[];const select=document.getElementById('decision');if(select){let opts=[['En verificación','En verificación'],['Aprobada','Aprobada'],['Rechazada','Rechazada'],['Requiere revisión adicional','Requiere revisión adicional']];if(same.length>1&&!isGeneral())opts=[['Propuesta de aprobación','Propuesta de aprobación'],['Propuesta de rechazo','Propuesta de rechazo'],['Requiere revisión adicional','Requiere revisión adicional']];if(same.length>1&&isGeneral()&&String(c?.status||'').startsWith('Propuesta'))opts=[['Aprobada','Aprobada'],['Rechazada','Rechazada'],['Requiere revisión adicional','Requiere revisión adicional']];select.innerHTML=opts.map(([l,v])=>`<option value="${escapeHtml(v)}">${escapeHtml(v8DecisionLabel(v))}</option>`).join('')}}
function loadClaimDetail(){const host=document.getElementById('claimDetail');if(!host)return;const code=new URLSearchParams(location.search).get('id'),s=state(),c=s.claims.find(x=>x.code===code);if(!c){host.innerHTML='<div class="notice">No se encontró el caso.</div>';return}const o=s.objects.find(x=>x.code===c.objectCode);if(!isGeneral()&&!visibleArea(o?.area||c.area,o?.campus||c.campus)){host.innerHTML='<div class="notice">Este caso corresponde a otra área o sede.</div>';return}const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v||'No indicado'};set('claimDetailCode',c.code);set('claimDetailObject',c.object||o?.name);set('claimDetailArea',`${o?.area||c.area||'—'} · ${o?.campus||c.campus||''}`);set('claimDetailStudent',c.student);set('claimDetailStudentCode',c.studentCode||'No proporcionado');set('claimDetailEvidence',c.evidence);set('claimDetailSource',c.source);set('claimDetailAppReference',c.appReference);const appRow=document.getElementById('claimDetailAppReferenceRow');if(appRow)appRow.hidden=!c.appReference;set('claimDetailDate',c.date);set('claimDetailStatus',s.decisions[c.code]?.decision||c.status);const note=document.getElementById('claimDetailNotes');if(note)note.value=s.decisions[c.code]?.note||'';const sel=document.getElementById('claimDetailDecision');if(sel){const same=s.claims.filter(x=>x.objectCode===c.objectCode);let opts=[['En verificación','En verificación'],['Aprobada','Aprobada'],['Rechazada','Rechazada'],['Requiere revisión adicional','Requiere revisión adicional']];if(same.length>1&&!isGeneral())opts=[['Propuesta de aprobación','Propuesta de aprobación'],['Propuesta de rechazo','Propuesta de rechazo'],['Requiere revisión adicional','Requiere revisión adicional']];if(same.length>1&&isGeneral()&&String(c.status).startsWith('Propuesta'))opts=[['Aprobada','Aprobada'],['Rechazada','Rechazada'],['Requiere revisión adicional','Requiere revisión adicional']];sel.innerHTML=opts.map(([l,v])=>`<option value="${escapeHtml(v)}">${escapeHtml(v8DecisionLabel(v))}</option>`).join('')}
 const form=document.getElementById('claimDetailForm');if(form&&!form.dataset.bound){form.dataset.bound='1';form.addEventListener('submit',e=>{e.preventDefault();const ok=saveClaimDecision(code,sel.value,note.value);if(!ok)return;document.getElementById('claimDetailResult').hidden=false;document.getElementById('claimDetailResult').textContent='Verificación guardada en el prototipo.';set('claimDetailStatus',sel.value);v8ClaimHelp()})}}
function pointHandling(){renderPoints()}
function renderGeneralAdmin(){const wrap=document.getElementById('adminGeneralContent');if(!wrap)return;if(!isGeneral()){wrap.innerHTML='<div class="notice">Este apartado está disponible para el administrador general.</div>';return}const s=state(),users=document.getElementById('userRows'),areas=document.getElementById('managedAreas');if(users)users.innerHTML=s.users.map(u=>`<tr><td>${escapeHtml(u.name)}</td><td>${escapeHtml(u.email)}</td><td>${escapeHtml(u.area)} · ${escapeHtml(u.campus)}</td><td>${escapeHtml(u.role)}</td><td>${u.active===false?'Desactivado':'Activo'}</td><td><button class="small-btn" onclick="toggleUser('${u.id}')">${u.active===false?'Activar':'Desactivar'}</button></td></tr>`).join('');if(areas)areas.innerHTML=s.points.map(p=>`<tr><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.campus)}</td><td>${escapeHtml(p.status||'Activa')}</td><td><button class="small-btn" onclick="toggleArea('${p.id}')">${p.status==='Suspendida'?'Reactivar':'Suspender'}</button></td></tr>`).join('')}
function toggleArea(id){if(!isGeneral())return;const s=state(),p=s.points.find(x=>x.id===id);if(!p)return;if(!confirm(`¿${p.status==='Suspendida'?'Reactivar':'Suspender'} el punto «${p.name}»? Esta acción modifica el acceso simulado del área.`))return;p.status=p.status==='Suspendida'?'Activa':'Suspendida';s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:s.profile.name,area:'Administración',action:p.status==='Suspendida'?'Punto suspendido':'Punto reactivado',detail:p.name});saveState(s);renderGeneralAdmin();notify('Cambios guardados en el prototipo.','success')}
function toggleUser(id){if(!isGeneral())return;const s=state(),u=s.users.find(x=>x.id===id);if(!u)return;if(!confirm(`¿${u.active===false?'Activar':'Desactivar'} el acceso de «${u.name}»?`))return;u.active=u.active===false?true:false;s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:s.profile.name,area:'Administración',action:u.active?'Usuario activado':'Usuario desactivado',detail:u.email});saveState(s);renderGeneralAdmin();notify('Cambios guardados en el prototipo.','success')}
function addUser(){const f=document.getElementById('userForm');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();if(!isGeneral())return;const s=state(),email=document.getElementById('userEmail').value.trim().toLowerCase(),area=document.getElementById('userArea').value,campus=document.getElementById('userCampus').value;if(area==='Administración'&&campus!=='La Molina'){notify('En esta versión, el punto de Administración está configurado solo para La Molina.');return}if(s.users.some(u=>u.email.toLowerCase()===email)){notify('Ya existe un usuario con ese correo.');return}const u={id:'u'+Date.now(),name:document.getElementById('userName').value.trim(),email,area,campus,role:'Responsable de área',active:true};s.users.push(u);s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:s.profile.name,area:'Administración',action:'Usuario creado',detail:email});saveState(s);f.reset();renderGeneralAdmin();notify('Usuario creado para la demostración. Contraseña inicial: demo123.');})}

document.addEventListener('DOMContentLoaded',()=>{initV770();if(location.pathname.endsWith('login.html')){login();return}requireLogin();setupHeader();registerObject();renderCatalog();renderReports();setupReportForm();loadReportDetail();claimHandling();loadClaimDetail();pointHandling();preregistrationHandling();profileHandling();saveDetail();loadDetail();renderHistory();renderDashboard();renderGeneralAdmin();renderDeliveries();saveDelivery();addUser()});


/* V7.8.0 — Correcciones funcionales y mejoras de presentación para entrevistas.
   Datos simulados, sin sincronización con la aplicación estudiantil. */
function currentProfile(){
  const email=sessionStorage.getItem(SESSION);
  const s=state();
  if(!email)return {...defaultProfile,email:'seguridad.lm@upch.edu.pe'};
  const user=(s.users||[]).find(u=>u.email.toLowerCase()===email.toLowerCase());
  const base=ACCOUNTS[email]||{};
  return {...base,...(user||{}),email,role:user?.role||base.role||'Responsable de área',
    name:user?.name||base.name||'Responsable de área',area:user?.area||base.area||'Seguridad',
    campus:user?.campus||base.campus||'La Molina'};
}
function login(){
 const f=document.getElementById('loginForm');if(!f)return;
 f.addEventListener('submit',e=>{
  e.preventDefault();
  const email=document.getElementById('email').value.trim().toLowerCase();
  const password=document.getElementById('password').value;
  const s=state(),saved=(s.users||[]).find(u=>u.email.toLowerCase()===email);
  const account=ACCOUNTS[email]||(saved?{password:'demo123',...saved}:null);
  const msg=document.getElementById('loginMsg');
  const fail=(text)=>{msg.hidden=false;msg.className='inline-feedback error';msg.textContent=text;};
  if(saved?.active===false){fail('Esta cuenta se encuentra desactivada.');return;}
  if(!account||account.password!==password){fail('Verifica las credenciales de acceso.');return;}
  // La suspensión de un punto impide utilizarlo para custodiar objetos;
  // no equivale a suspender el acceso completo del personal al portal.
  sessionStorage.setItem(SESSION,email);
  s.profile={...account,...(saved||{}),email};
  saveState(s);
  location.href='index.html';
 });
}
function saveClaimDecision(code,decision,note){
 const s=state(),c=s.claims.find(x=>x.code===code);
 if(!c)return false;
 const o=s.objects.find(x=>x.code===c.objectCode);
 if(!o){notify('No se encontró el objeto asociado.','error');return false;}
 if(o.status==='Entregado'){notify('El objeto ya fue entregado; no es posible modificar su verificación.','error');return false;}
 if(!isGeneral()&&!canManageObject(o)){
  notify('Esta verificación corresponde al área responsable del objeto.','error');return false;
 }
 const related=s.claims.filter(x=>x.objectCode===o.code),multi=related.length>1;
 const proposal=String(c.status).startsWith('Propuesta');
 if(multi&&!isGeneral()&&!['Propuesta de aprobación','Propuesta de rechazo','Requiere revisión adicional'].includes(decision)){
  notify('Hay varias personas reclamantes: el responsable del área registra una propuesta, que valida administración general.','error');return false;
 }
 if(multi&&isGeneral()&&!proposal&&!['Aprobada','Rechazada'].includes(c.status)){
  notify('Primero el responsable del área debe presentar su propuesta para este caso.','error');return false;
 }
 if(!multi&&isGeneral()){
  notify('La decisión de un caso individual corresponde al responsable del área.','error');return false;
 }
 if(decision==='Aprobada'&&related.some(x=>x.code!==code&&x.status==='Aprobada')){
  notify('Ya existe una reclamación aprobada para este objeto. Debe haber una única persona autorizada para la entrega.','error');return false;
 }
 const allowed=isGeneral()?['Aprobada','Rechazada','Requiere revisión adicional']:
  multi?['Propuesta de aprobación','Propuesta de rechazo','Requiere revisión adicional']:
  ['En verificación','Aprobada','Rechazada','Requiere revisión adicional'];
 if(!allowed.includes(decision)){notify('La decisión seleccionada no corresponde a tu rol.','error');return false;}
 if(['Aprobada','Rechazada','Propuesta de aprobación','Propuesta de rechazo'].includes(decision)&&!window.confirm(v8DecisionLabel(decision)+'? '+v8DecisionHelp(decision)))return false;
 c.status=decision;
 s.decisions[code]={decision,note:note.trim(),date:new Date().toLocaleString('es-PE'),by:currentProfile().name,objectCode:o.code};
 const complete=related.every(x=>['Aprobada','Rechazada'].includes(x.status));
 const approved=related.filter(x=>x.status==='Aprobada');
 o.status=complete&&approved.length===1?'Aprobado para entrega':complete&&approved.length===0?'Disponible':'En revisión';
 s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:o.area,action:'Verificación presencial documentada',detail:`${code} · ${decision}`});
 saveState(s);notify('Decisión registrada en el prototipo.','success');return true;
}
function getDeliverable(s,o){
 const related=s.claims.filter(c=>c.objectCode===o.code);
 const approved=related.filter(c=>c.status==='Aprobada');
 return o.status==='Aprobado para entrega'&&!s.deliveries?.[o.code]&&related.length>0&&
   related.every(c=>['Aprobada','Rechazada'].includes(c.status))&&approved.length===1?approved[0]:null;
}
function registerObject(){
 const f=document.getElementById('objectForm');if(!f)return;
 f.addEventListener('submit',e=>{
  e.preventDefault();const p=currentProfile();
  if(isGeneral()){notify('La recepción cotidiana corresponde al personal responsable del área.','error');return;}
  const s=state(),name=document.getElementById('newObject').value.trim(),category=document.getElementById('newCategory').value;
  const point=s.points.find(x=>x.area===p.area&&x.campus===p.campus&&x.status!=='Suspendida');
  const file=document.getElementById('newObjectImage')?.files?.[0];
  if(!point){notify('No hay un punto de recepción activo en esta área y sede.','error');return;}
  if(!name){notify('Escribe el nombre del objeto.','error');return;}
  if(!file||!file.type.startsWith('image/')){notify('Adjunta una fotografía válida del objeto.','error');return;}
  if(file.size>1800000){notify('La fotografía debe pesar menos de 1.8 MB.','error');return;}
  const extra=v8Read(f);const place=document.getElementById('newPlace').value,foundDetails=document.getElementById('newObjectDetails').value.trim();
  if(!v8DateOK(extra.foundDate)){notify('La fecha de hallazgo no puede estar en el futuro.','error');return;}
  if(f.dataset.saving)return;f.dataset.saving='1';const submit=f.querySelector('button.primary');submit.disabled=true;submit.textContent='Registrando…';
  const unlock=()=>{delete f.dataset.saving;submit.disabled=false;submit.textContent='Registrar objeto';};
  const reader=new FileReader();
  reader.onerror=()=>{unlock();notify('No se pudo leer la fotografía.','error');};
  reader.onload=()=>{
   const latest=state();const code=nextObjectCode(latest);
   latest.objects.unshift({code,name,category,campus:p.campus,area:p.area,pointId:point.id,place,status:'Disponible',date:new Date().toLocaleDateString('es-PE'),description:[extra.brand,extra.model,extra.color].filter(Boolean).join(' · ')||'Objeto recibido físicamente por el personal.',foundDetails,image:reader.result,...extra});
   latest.history.unshift({at:new Date().toLocaleString('es-PE'),actor:p.name,area:p.area,action:'Objeto recibido presencialmente',detail:`${code} · ${name}`});
   try{saveState(latest)}catch{unlock();notify('No se pudo guardar: almacenamiento local lleno. Usa una fotografía más pequeña.','error');return;}unlock();f.reset();f.hidden=true;renderCatalog();notify(`Objeto ${code} registrado y bajo custodia.`, 'success');
  };
  reader.readAsDataURL(file);
 });
}
function nextObjectCode(s){
 const nums=s.objects.map(o=>Number((o.code||'').match(/^OBJ-(\d+)$/)?.[1]||0));
 return 'OBJ-'+String(Math.max(12,...nums)+1).padStart(3,'0');
}
function saveDetail(){
 const f=document.getElementById('detailForm');if(!f)return;
 f.addEventListener('submit',e=>{
  e.preventDefault();const code=new URLSearchParams(location.search).get('id');
  const s=state(),o=s.objects.find(x=>x.code===code),target=document.getElementById('pointSelect')?.value;
  if(!canManageObject(o)){notify('Solo el área responsable puede editar esta ficha.','error');return;}
  const point=s.points.find(p=>p.id===target&&p.area===o.area&&p.campus===o.campus);
  if(!point||point.status==='Suspendida'){notify('Selecciona un punto de recepción activo.','error');return;}
  const extra=v8Read(f);if(!v8DateOK(extra.foundDate)){notify('La fecha de hallazgo no puede estar en el futuro.','error');return;}Object.assign(o,extra);o.description=document.getElementById('v8Description').value.trim();o.place=document.getElementById('v8Place').value.trim();o.foundDetails=document.getElementById('foundDetails').value.trim();
  o.pointId=point.id;o.internal=document.getElementById('internalNotes').value.trim();
  s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:o.area,action:'Información interna del objeto actualizada',detail:`${code} · detalles del hallazgo`});
  saveState(s);const out=document.getElementById('saved');if(out){out.hidden=false;out.textContent='Información guardada en el prototipo.';}
  loadDetail();v8ObjectDetail();notify('Ficha actualizada.','success');
 });
}
function objectCard(o){
 const editable=canManageObject(o);
 const image=o.image?`<img src="${String(o.image).startsWith('data:')?o.image:'assets/'+escapeHtml(o.image)}" alt="Fotografía de ${escapeHtml(o.name)}">`:'<span aria-label="Sin imagen">Sin imagen</span>';
 const cls=o.status==='Disponible'?'ready':o.status==='Entregado'?'neutral':o.status==='Aprobado para entrega'?'approved':'review';
 return `<article class="object-card" data-code="${escapeHtml(o.code)}" data-status="${escapeHtml(o.status)}" data-area="${escapeHtml(o.area)}" data-campus="${escapeHtml(o.campus)}">
  <div class="object-image">${image}</div><div class="object-card-body">
   <div class="card-topline"><span class="object-code">${escapeHtml(o.code)}</span><span class="status ${cls}">${escapeHtml(o.status)}</span></div>
   <h3>${escapeHtml(o.name)}</h3><p>${escapeHtml([o.category,o.brand,o.model,o.color].filter(Boolean).join(" · "))}</p>
   <div class="object-meta"><span><b>Hallazgo</b> ${escapeHtml([o.campus,v8Location(o)].filter(Boolean).join(" · "))}</span><span><b>Custodia</b> ${escapeHtml(o.area+" · "+o.campus)}</span></div>
   <a class="button object-link" href="detalle.html?id=${encodeURIComponent(o.code)}">${editable?'Ver y gestionar ficha':'Consultar ficha'} <span aria-hidden="true">›</span></a>
  </div></article>`;
}
function filterCatalog(){
 const grid=document.getElementById('catalogGrid');if(!grid)return;
 const q=(document.getElementById('search')?.value||'').toLowerCase().trim();
 const status=document.getElementById('state')?.value||'',area=document.getElementById('area')?.value||'',campus=document.getElementById('campusFilter')?.value||'';
 const objects=state().objects;let n=0;grid.querySelectorAll('.object-card').forEach(card=>{
  const o=objects.find(x=>x.code===card.dataset.code)||{};const searchable=[card.textContent,o.description,o.place,o.building,o.floor,o.room,o.brand,o.model,o.color].join(' ');const hit=v8Norm(searchable).includes(v8Norm(q))&&(!status||card.dataset.status===status)&&(!area||card.dataset.area===area)&&(!campus||card.dataset.campus===campus);
  card.hidden=!hit;if(hit)n++;
 });
 const empty=document.getElementById('empty');if(empty)empty.hidden=n>0;
 const count=document.getElementById('catalogVisibleCount');if(count)count.textContent=`${n} objeto${n===1?'':'s'} encontrado${n===1?'':'s'}`;
}
function renderReports(){
 const table=document.querySelector('#reports tbody');if(!table)return;
 const s=state(),rows=s.reports.filter(r=>visibleArea(r.area,r.intakeCampus||r.campus))
  .sort((a,b)=>Number(a.status==='Resuelto')-Number(b.status==='Resuelto')||Number(reportProposalsFor(s,b).length>0)-Number(reportProposalsFor(s,a).length>0)||Number(reportFromApp(b))-Number(reportFromApp(a)));
 const origin=r=>reportFromApp(r)?'App de estudiantes':'Atención presencial';
 const relation=r=>{
  const pending=reportProposalsFor(s,r).length;
  const related=reportLinkedClaimsFor(s,r).length;
  return pending?`<span class="case-relation case-relation-pending">${pending} relación${pending===1?'':'es'} por confirmar</span>`:
   related?`<span class="case-relation">Reclamación vinculada</span>`:'';
 };
 table.innerHTML=rows.map(r=>`<tr data-code="${escapeHtml(r.code)}" data-source="${reportFromApp(r)?'app':'presencial'}" data-area="${escapeHtml(r.area)}" data-status="${escapeHtml(r.status)}" data-pending="${reportProposalsFor(s,r).length?'si':'no'}" data-search="${escapeHtml([r.code,r.name,r.person,r.studentCode,r.area,r.campus,r.description,r.category,r.brand].join(' ').toLowerCase())}"><td><b>${escapeHtml(r.code)}</b></td><td><a class="report-table-link" href="reporte.html?id=${encodeURIComponent(r.code)}">${escapeHtml(r.name)} <span aria-hidden="true">›</span></a></td><td>${escapeHtml(r.area)}</td><td>${escapeHtml(r.campus)}</td><td>${escapeHtml(r.date)}</td><td><span class="source-pill">${reportFromApp(r)?'App de estudiantes':'Presencial'}</span></td><td><span class="status ${r.status==='Resuelto'?'ready':'review'}">${escapeHtml(reportStatusText(r))}</span><small class="report-table-outcome">${escapeHtml(matchOutcomeText(r))}</small>${relation(r)}</td></tr>`).join('')||'<tr><td colspan="7">No hay reportes para esta área y sede.</td></tr>';
 const subtitle=document.querySelector('#reports')?.closest('.panel')?.querySelector('.panel-head p');
 if(subtitle)subtitle.textContent=`${rows.filter(reportFromApp).length} casos de la app (simulados) y ${rows.filter(r=>!reportFromApp(r)).length} registros presenciales. Abre un caso para revisar su atención.`;
 const mobile=document.getElementById('reportsMobile');
 if(mobile)mobile.innerHTML=rows.map(r=>`<article class="case-mobile-card" data-code="${escapeHtml(r.code)}"><div class="case-mobile-top"><small>${escapeHtml(r.code)} · ${reportFromApp(r)?'App de estudiantes':'Presencial'}</small><span class="status ${r.status==='Resuelto'?'ready':'review'}">${escapeHtml(reportStatusText(r))}</span></div><h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.area)} · ${escapeHtml(r.intakeCampus||r.campus)} · ${escapeHtml(r.date)}</p><div class="case-mobile-meta"><span>${escapeHtml(matchOutcomeText(r))}</span>${relation(r)}</div><a class="button case-mobile-action" href="reporte.html?id=${encodeURIComponent(r.code)}">Abrir ficha <span aria-hidden="true">›</span></a></article>`).join('');
 const count=rows.reduce((n,r)=>n+reportProposalsFor(s,r).length,0);
 const note=document.getElementById('reportProposalNotice');
 if(note){note.hidden=!count;note.innerHTML=count?`<strong>${count} relación${count===1?'':'es'} por confirmar</strong><p>${isGeneral()?'Casos pendientes de las áreas. Puedes supervisar, pero cada área responsable confirma sus vínculos.':'Revisa las propuestas recibidas en las fichas de los reportes correspondientes.'}</p>`:'';}
 const supervision=document.getElementById('reportSupervisionNote');if(supervision)supervision.hidden=!isGeneral();
 const add=document.getElementById('newReportButton');if(add)add.hidden=isGeneral();
 const form=document.getElementById('reportForm');if(form&&isGeneral())form.hidden=true;
 ['search','state','area','sourceFilter','relationFilter'].forEach(id=>{
  const el=document.getElementById(id);if(el&&!el.dataset.bound){el.dataset.bound='1';el.addEventListener(id==='search'?'input':'change',filterReports);}
 });
 if(new URLSearchParams(location.search).get('relaciones')==='pendientes'){
  const control=document.getElementById('relationFilter');if(control)control.value='si';
 }
 filterReports();
}
function filterReports(){
 const table=document.getElementById('reports');if(!table?.tBodies.length)return;
 const q=(document.getElementById('search')?.value||'').toLowerCase().trim(),status=document.getElementById('state')?.value||'',area=document.getElementById('area')?.value||'',source=document.getElementById('sourceFilter')?.value||'',relation=document.getElementById('relationFilter')?.value||'';
 let count=0;[...table.tBodies[0].rows].forEach(row=>{
  if(!row.dataset.code){row.hidden=true;return;}
  const hit=(row.dataset.search||row.innerText.toLowerCase()).includes(q)&&(!status||row.dataset.status===status)&&(!area||row.dataset.area===area)&&(!source||row.dataset.source===source)&&(!relation||row.dataset.pending===relation);
  row.hidden=!hit;
  const card=[...document.querySelectorAll('#reportsMobile [data-code]')].find(card=>card.dataset.code===row.dataset.code);
  if(card)card.hidden=!hit;
  if(hit)count++;
 });
 const empty=document.getElementById('empty');if(empty)empty.hidden=count>0;
 const countLabel=document.getElementById('reportVisibleCount');if(countLabel)countLabel.textContent=`${count} reporte${count===1?'':'s'} en la vista · el CSV incluye los resultados filtrados`;
}
function renderPoints(){
 const grid=document.getElementById('pointGrid');if(!grid)return;
 grid.innerHTML=state().points.map(p=>{
  const suspended=p.status==='Suspendida';
  return `<article class="panel point ${suspended?'point-suspended':''}"><div class="point-topline"><span class="campus-tag">${escapeHtml(p.campus)}</span><span class="status ${suspended?'attention':'ready'}">${suspended?'Suspendido':'Activo'}</span></div><h3>${escapeHtml(p.name)}</h3><p class="muted">${suspended?'No disponible para nuevas recepciones.':'Ubicación de recepción y custodia asignada.'}</p><dl><div><dt>Área</dt><dd>${escapeHtml(p.area)}</dd></div><div><dt>Ubicación</dt><dd>${escapeHtml(p.location)}</dd></div><div><dt>Referencia</dt><dd>${escapeHtml(p.reference)}</dd></div><div><dt>Horario</dt><dd>${escapeHtml(p.hours)}</dd></div></dl><small class="muted">Ubicación y horario de demostración, pendientes de validación institucional.</small></article>`;
 }).join('');
}
function renderClaimsTable(){
 const table=document.querySelector('#claimTable tbody');if(!table)return;
 const s=state(),rows=s.objects.filter(o=>visibleArea(o.area,o.campus)).map(o=>({o,claims:s.claims.filter(c=>c.objectCode===o.code)})).filter(x=>x.claims.length);
 const badge=(c)=>`<span class="status ${c.status==='Aprobada'?'ready':c.status==='Rechazada'?'neutral':'review'}">${escapeHtml(c.status)}</span>`;
 table.innerHTML=rows.map(({o,claims})=>{
  const pending=claims.filter(c=>!['Aprobada','Rechazada'].includes(c.status)).length;
  const entries=claims.map(c=>`<div class="claim-list-item"><div><b>${escapeHtml(c.student)}</b><small>${escapeHtml(c.code)} · ${escapeHtml(reportClaimOrigin(c))}${c.linkedReportCode?' · Reporte '+escapeHtml(c.linkedReportCode):c.proposedReportCode?' · Vínculo pendiente':''}</small></div>${badge(c)}<a href="reclamacion.html?id=${encodeURIComponent(c.code)}" class="small-btn">Ver caso</a></div>`).join('');
  return `<tr><td><b>${escapeHtml(o.code)}</b></td><td><a href="detalle.html?id=${encodeURIComponent(o.code)}">${escapeHtml(o.name)}</a></td><td>${escapeHtml(o.area)} · ${escapeHtml(o.campus)}</td><td><b>${claims.length}</b> ${claims.length===1?'persona':'personas'}<small class="table-note">${pending} sin resolver</small></td><td><details class="claim-disclosure"><summary>Ver ${claims.length} caso${claims.length===1?'':'s'}</summary><div class="claim-list">${entries}</div></details></td><td><span class="status ${o.status==='Disponible'?'ready':o.status==='Entregado'?'neutral':'review'}">${escapeHtml(o.status)}</span></td></tr>`;
 }).join('')||'<tr><td colspan="6">No hay reclamaciones para esta área y sede.</td></tr>';
 const mobile=document.getElementById('claimsMobile');
 if(mobile)mobile.innerHTML=rows.flatMap(({o,claims})=>claims.map(c=>`<article class="case-mobile-card"><div class="case-mobile-top"><small>${escapeHtml(c.code)} · ${escapeHtml(reportClaimOrigin(c))}</small>${badge(c)}</div><h3>${escapeHtml(o.name)}</h3><p>${escapeHtml(c.student)} · ${escapeHtml(o.area)} · ${escapeHtml(o.campus)}</p><div class="case-mobile-meta"><span>Objeto ${escapeHtml(o.code)}</span>${c.linkedReportCode?`<span class="case-relation">Reporte ${escapeHtml(c.linkedReportCode)}</span>`:c.proposedReportCode?'<span class="case-relation case-relation-pending">Vínculo pendiente</span>':''}</div><a class="button case-mobile-action" href="reclamacion.html?id=${encodeURIComponent(c.code)}">Abrir reclamación <span aria-hidden="true">›</span></a></article>`)).join('');
}
function renderDashboard(){
 const active=document.getElementById('dashboardArea');if(!active)return;
 const s=state(),objs=s.objects.filter(o=>visibleArea(o.area,o.campus));
 const reports=s.reports.filter(r=>visibleArea(r.area,r.intakeCampus||r.campus));
 const pre=(s.preregistrations||[]).filter(r=>visibleArea(r.area,r.campus));
 const claims=s.claims.filter(c=>{const o=s.objects.find(o=>o.code===c.objectCode);return o&&visibleArea(o.area,o.campus)});
 const pendingPre=pre.filter(p=>p.status!=='Publicado en catálogo');
 const pendingClaims=claims.filter(c=>!['Aprobada','Rechazada'].includes(c.status));
 const pendingReports=reports.filter(r=>r.status!=='Resuelto');
 const proposals=reports.flatMap(r=>reportProposalsFor(s,r).map(c=>({r,c})));
 active.textContent=isGeneral()?'Todas las áreas y sedes':`${currentProfile().area} · ${currentProfile().campus}`;
 const statCards=[
  ['Prerregistros por revisar',pendingPre.length,'prerregistros.html','Revisar entradas'],
  ['Reclamaciones pendientes',pendingClaims.length,'reclamaciones.html','Ver reclamaciones'],
  ['Reportes sin resolver',pendingReports.length,'reportes.html','Consultar reportes'],
  ['Entregas autorizadas',objs.filter(o=>getDeliverable(s,o)).length,'entregas.html','Registrar devolución']
 ];
 const counts=[['Disponibles','Disponible'],['En revisión','En revisión'],['Aprobados','Aprobado para entrega'],['Entregados','Entregado']].map(([label,status])=>[label,objs.filter(o=>o.status===status).length]);
 const stats=document.getElementById('dashboardStats');
 if(stats)stats.innerHTML=statCards.map(([label,n,target,action])=>`<a class="stat-card stat-link" href="${target}"><span class="stat-label">${label}</span><strong>${n}</strong><span class="stat-action">${action} <span aria-hidden="true">›</span></span></a>`).join('')+`<div class="chart-card"><h3>Estado de los objetos bajo custodia</h3><p class="muted small">Solo objetos registrados en el catálogo; los prerregistros no se contabilizan hasta su publicación.</p><div class="bar-chart">${counts.map(([label,value])=>`<div class="bar-row"><span>${label}</span><div class="bar-track" aria-hidden="true"><i style="width:${Math.round(value/Math.max(1,objs.length)*100)}%"></i></div><b aria-label="${value} objetos">${value}</b></div>`).join('')}</div></div>`;
 const indicator=document.getElementById('dashboardProposalNotice');
 if(indicator){indicator.hidden=!proposals.length;indicator.innerHTML=proposals.length?`<div><strong>${proposals.length} relación${proposals.length===1?'':'es'} por confirmar entre áreas</strong><p>${isGeneral()?'Pendientes de los responsables. Puedes supervisar su avance.':'Revisa las propuestas de vinculación de reportes de tu área.'}</p></div><a class="button" href="reportes.html?relaciones=pendientes">Ver reportes pendientes</a>`:'';}
 const jobs=[
  ...proposals.slice(0,3).map(({r,c})=>[r.code,r.name,isGeneral()?'Propuesta pendiente · supervisión':'Confirmar vínculo · '+c.code,`reporte.html?id=${encodeURIComponent(r.code)}`]),
  ...pendingPre.slice(0,2).map(r=>[r.code,r.name,r.status,'prerregistros.html']),
  ...pendingClaims.slice(0,2).map(c=>[c.code,c.object||c.objectCode,c.status,`reclamacion.html?id=${encodeURIComponent(c.code)}`]),
  ...pendingReports.filter(r=>!proposals.some(x=>x.r.code===r.code)).slice(0,2).map(r=>[r.code,r.name,r.status,`reporte.html?id=${encodeURIComponent(r.code)}`])
 ].slice(0,6);
 const attention=document.getElementById('attentionRows');
 if(attention)attention.innerHTML=jobs.map(([code,name,status,link])=>`<a class="task-row" href="${link}"><div><small class="object-code">${escapeHtml(code)}</small><b>${escapeHtml(name)}</b><span class="status review">${escapeHtml(status)}</span></div><span class="task-open">${isGeneral()?'Consultar':'Atender'} <span aria-hidden="true">›</span></span></a>`).join('')||'<div class="empty-state">No hay casos pendientes de atención para este perfil.</div>';
}
function renderPreregistrations(){
 const list=document.getElementById('preregistrationList');if(!list)return;
 const rows=(state().preregistrations||[]).filter(r=>visibleArea(r.area,r.campus));
 const count=document.getElementById('preregCount');if(count)count.textContent=String(rows.length);
 list.innerHTML=rows.map(r=>{
  const next=r.status==='Pendiente de verificación'?'Revisar la información':r.status==='Información verificada · pendiente de recepción'?'Confirmar entrega física':r.status==='Recibido bajo custodia'?'Fotografiar y publicar':'Consultar objeto publicado';
  const st=r.status==='Recibido bajo custodia'?'ready':r.status==='Publicado en catálogo'?'neutral':r.status==='Información verificada · pendiente de recepción'?'review':'attention';
  const point=state().points.find(p=>p.area===r.area&&p.campus===r.campus&&p.status!=='Suspendida');
  const pending=!point&&r.status!=='Publicado en catálogo';
  const action=isGeneral()?'<p class="muted small">Supervisión: la recepción y publicación corresponden al responsable del área.</p>':r.status==='Pendiente de verificación'?`<button class="primary" type="button" data-pr-action="verify" data-id="${escapeHtml(r.id)}">Verificar información</button>`:
   r.status==='Información verificada · pendiente de recepción'?`<button class="primary" type="button" data-pr-action="receive" data-id="${escapeHtml(r.id)}">Confirmar recepción física</button>`:
   r.status==='Recibido bajo custodia'?`<label class="pr-photo-label">Fotografía del objeto recibido<input type="file" accept="image/*" data-pr-photo="${escapeHtml(r.id)}"></label><button class="primary" type="button" data-pr-action="publish" data-id="${escapeHtml(r.id)}" disabled>Validar y publicar</button><small class="field-help">Adjunta una imagen para habilitar la publicación.</small>`:
   `<a class="button" href="detalle.html?id=${encodeURIComponent(r.publishedObjectCode||'')}">Consultar ${escapeHtml(r.publishedObjectCode||'objeto')} <span aria-hidden="true">›</span></a>`;
  return `<article class="prereg-card">
   <div class="prereg-card-head"><div><span class="object-code">${escapeHtml(r.code)}</span><h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.category)} · ${escapeHtml(r.color)}</p></div><span class="status ${st}">${escapeHtml(r.status)}</span></div>
   <div class="prereg-summary"><div><small>Sede y área</small><strong>${escapeHtml(r.campus)} · ${escapeHtml(r.area)}</strong></div><div><small>Hallazgo</small><strong>${escapeHtml(v8Location(r))} · ${escapeHtml(v8DateLabel(r.foundDate))}</strong></div></div>
   <details class="case-details"><summary>Ver información completa del hallazgo</summary><dl><div><dt>Estudiante</dt><dd>${escapeHtml(r.student)}</dd></div><div><dt>Descripción</dt><dd>${escapeHtml(r.description)}</dd></div><div><dt>Observaciones de revisión</dt><dd>${escapeHtml(r.notes||'Aún sin observaciones.')}</dd></div></dl></details>
   ${v8PreregEditor(r)}<div class="prereg-action"><div class="next-step"><small>Siguiente paso</small><strong>${next}</strong>${pending?'<small class="field-error">No hay punto activo; no se podrá completar recepción o publicación.</small>':''}</div>${action}</div>
  </article>`;
 }).join('')||'<div class="empty-state">No hay prerregistros para esta área y sede.</div>';
}
function preregistrationHandling(){
 const list=document.getElementById('preregistrationList');if(!list)return;
 list.addEventListener('change',e=>{
  const input=e.target.closest('[data-pr-photo]');if(!input)return;
  const button=input.closest('.prereg-card')?.querySelector('[data-pr-action="publish"]');if(!button)return;
  const file=input.files?.[0];
  if(file&&(!file.type.startsWith('image/')||file.size>1800000)){
   notify('Selecciona una imagen de hasta 1.8 MB.','error');input.value='';button.disabled=true;return;
  }
  button.disabled=!file;
 });
 list.addEventListener('click',e=>{
  const button=e.target.closest('[data-pr-action]');if(!button)return;
  if(isGeneral()){notify('Estas acciones corresponden al personal responsable del área.','error');return;}
  const s=state(),r=(s.preregistrations||[]).find(x=>x.id===button.dataset.id);
  if(!r||!visibleArea(r.area,r.campus)){notify('Este prerregistro no pertenece a tu ámbito.','error');return;}
  const action=button.dataset.prAction,stamp=new Date().toLocaleString('es-PE'),actor=currentProfile().name;
  const point=s.points.find(p=>p.area===r.area&&p.campus===r.campus&&p.status!=='Suspendida');
  if(action==='verify'&&r.status==='Pendiente de verificación'){
   if(!v8SavePrereg(r,button.closest('.prereg-card')))return;
   r.status='Información verificada · pendiente de recepción';r.notes='Datos revisados. Falta recibir físicamente el objeto.';
   s.history.unshift({at:stamp,actor,area:r.area,action:'Prerregistro verificado',detail:`${r.code} · ${r.name}`});saveState(s);renderPreregistrations();notify('Información verificada. Pendiente de recepción física.','success');return;
  }
  if(action==='edit'){if(r.status==='Publicado en catálogo')return;if(!v8SavePrereg(r,button.closest('.prereg-card')))return;s.history.unshift({at:stamp,actor,area:r.area,action:'Datos de hallazgo complementados',detail:r.code});saveState(s);renderPreregistrations();notify('Datos del hallazgo guardados.','success');return;}
  if(action==='receive'&&r.status==='Información verificada · pendiente de recepción'){
   if(!point){notify('No hay un punto activo de custodia para recibir el objeto.','error');return;}
   if(!window.confirm(`¿Confirmas que el objeto «${r.name}» fue entregado físicamente y quedó bajo custodia de ${r.area} · ${r.campus}?`))return;
   if(!v8SavePrereg(r,button.closest('.prereg-card')))return;
   r.status='Recibido bajo custodia';r.receivedDate=new Date().toLocaleDateString('es-PE');r.pointId=point.id;r.notes=`Recepción física simulada confirmada en ${point.name}. Falta fotografía para publicar.`;
   s.history.unshift({at:stamp,actor,area:r.area,action:'Objeto recibido bajo custodia',detail:`${r.code} · ${r.name}`});saveState(s);renderPreregistrations();notify('Recepción física confirmada en la simulación.','success');return;
  }
  if(action==='publish'&&r.status==='Recibido bajo custodia'){
   const file=button.closest('.prereg-card')?.querySelector('[data-pr-photo]')?.files?.[0];
   if(!file||!file.type.startsWith('image/')||file.size>1800000){notify('Adjunta una imagen de hasta 1.8 MB.','error');return;}
   const selected=s.points.find(p=>p.id===r.pointId&&p.status!=='Suspendida')||point;
   if(!selected){notify('No se puede publicar: el punto de custodia está suspendido o no existe.','error');return;}
   if(!window.confirm(`¿Publicar «${r.name}» después de confirmar verificación, fotografía y custodia?`))return;
   if(!v8SavePrereg(r,button.closest('.prereg-card')))return;
   const values={...v8Copy(r),name:r.name,place:r.place,description:r.description,foundDetails:r.foundDetails,originalV8:r.originalV8};
   button.disabled=true;button.textContent='Publicando…';
   const reader=new FileReader();reader.onerror=()=>{button.disabled=false;button.textContent='Validar y publicar';notify('No se pudo leer la fotografía.','error');};
   reader.onload=()=>{
    const latest=state(),entry=latest.preregistrations.find(p=>p.id===r.id);
    const activePoint=latest.points.find(p=>p.id===selected.id&&p.status!=='Suspendida');
    if(!entry||entry.status!=='Recibido bajo custodia'||!activePoint){button.disabled=false;button.textContent='Validar y publicar';notify('El preregistro cambió de estado o el punto dejó de estar activo.','error');return;}
    Object.assign(entry,values);const code=nextObjectCode(latest);
    latest.objects.unshift({code,name:entry.name,category:entry.category,campus:entry.campus,area:entry.area,pointId:activePoint.id,place:entry.place,status:'Disponible',date:entry.receivedDate||new Date().toLocaleDateString('es-PE'),description:entry.description,foundDetails:entry.foundDetails||`Prerregistro ${entry.code}.`,image:reader.result,...v8Copy(entry)});
    entry.status='Publicado en catálogo';entry.publishedObjectCode=code;entry.notes=`Publicado como ${code}. Custodia: ${activePoint.name}.`;
    latest.history.unshift({at:stamp,actor,area:entry.area,action:'Prerregistro publicado en catálogo',detail:`${entry.code} → ${code}`});
    try{saveState(latest)}catch{button.disabled=false;button.textContent='Validar y publicar';notify('No se pudo guardar: almacenamiento local lleno. Usa una imagen más pequeña.','error');return;}renderPreregistrations();notify(`Objeto ${code} publicado en el catálogo simulado.`,'success');
   };reader.readAsDataURL(file);
  }
 });renderPreregistrations();
}
function renderDeliveries(){
 const body=document.querySelector('#deliveryTable tbody');if(!body)return;
 const s=state(),rows=s.objects.filter(o=>visibleArea(o.area,o.campus)&&getDeliverable(s,o));
 body.innerHTML=rows.map(o=>{
  const c=getDeliverable(s,o);
  return `<tr><td><a href="detalle.html?id=${encodeURIComponent(o.code)}"><b>${escapeHtml(o.code)}</b> · ${escapeHtml(o.name)}</a></td><td>${escapeHtml(o.area)} · ${escapeHtml(o.campus)}</td><td><span class="status approved">Aprobado para entrega</span></td><td>${escapeHtml(c.student)}<small class="table-note">Caso ${escapeHtml(c.code)}${c.linkedReportCode?' · Reporte '+escapeHtml(c.linkedReportCode):' · Sin reporte previo'}</small></td><td><button type="button" class="small-btn" data-delivery-object="${escapeHtml(o.code)}" ${isGeneral()?'disabled':''}>Registrar entrega</button></td></tr>`;
 }).join('')||'<tr><td colspan="5">No hay objetos autorizados pendientes de entrega para este perfil.</td></tr>';
 const done=Object.entries(s.deliveries||{}).filter(([code])=>{const o=s.objects.find(o=>o.code===code);return o&&visibleArea(o.area,o.campus)});
 const hist=document.querySelector('#deliveryHistory tbody');
 if(hist)hist.innerHTML=done.map(([code,d])=>`<tr><td><b>${escapeHtml(code)}</b></td><td>${escapeHtml(d.name)}<small class="table-note">${escapeHtml(d.studentCode||'')}</small></td><td>${escapeHtml(d.date)}</td><td>${escapeHtml(d.worker)}</td><td><span class="status neutral">Entregado</span></td></tr>`).join('')||'<tr><td colspan="5">Aún no se han registrado devoluciones.</td></tr>';
}
function saveDelivery(){
 const table=document.getElementById('deliveryTable'),form=document.getElementById('deliveryConfirmForm');
 if(!table||!form)return;
 table.addEventListener('click',e=>{
  const btn=e.target.closest('[data-delivery-object]');if(!btn)return;
  const s=state(),o=s.objects.find(o=>o.code===btn.dataset.deliveryObject),claim=o&&getDeliverable(s,o);
  if(!claim||!canManageObject(o)){notify('No se puede registrar esta entrega con tu cuenta o estado actual.','error');return;}
  form.reset();form.querySelector('[name="code"]').value=o.code;
  form.querySelector('[name="receiver"]').value=claim.student||'';
  form.querySelector('[name="studentCode"]').value=claim.studentCode||'';
  document.getElementById('deliveryCaseTitle').textContent=`${o.code} · ${o.name}`;
  document.getElementById('deliveryCaseReference').textContent=`Reclamación ${claim.code} aprobada · ${claim.linkedReportCode?'Se actualizará a «Objeto recuperado» el reporte '+claim.linkedReportCode+' al confirmar la entrega':'Sin reporte de pérdida previo'} · Custodia: ${o.area} · ${o.campus}.`;
  const panel=document.getElementById('deliveryConfirmPanel');panel.hidden=false;
  panel.scrollIntoView({behavior:'smooth',block:'start'});
  form.querySelector('[name="receiver"]').focus();
 });
 const cancel=document.getElementById('cancelDelivery');if(cancel)cancel.addEventListener('click',()=>{document.getElementById('deliveryConfirmPanel').hidden=true;form.reset();document.getElementById('deliveryTable').focus();});
 form.addEventListener('submit',e=>{
  e.preventDefault();const s=state(),code=form.querySelector('[name="code"]').value,o=s.objects.find(x=>x.code===code);
  const c=o&&getDeliverable(s,o),name=form.querySelector('[name="receiver"]').value.trim(),studentCode=form.querySelector('[name="studentCode"]').value.trim();
  const checked=form.querySelector('[name="confirm"]').checked,file=form.querySelector('[name="evidence"]').files?.[0];
  const out=document.getElementById('deliveryResult');const error=(text)=>{out.hidden=false;out.className='inline-feedback error';out.textContent=text;};
  if(!c||!canManageObject(o)){error('La reclamación ya no tiene una única aprobación válida o no tienes permiso.');return;}
  if(!name||!studentCode||!checked){error('Completa los datos y confirma que la devolución física se realizó.');return;}
  if(c.studentCode&&c.studentCode.trim().toLowerCase()!==studentCode.trim().toLowerCase()){error('El código institucional debe coincidir con el reclamante aprobado. Verifica la identidad antes de entregar.');return;}
  if(file&&(!file.type.startsWith('image/')||file.size>1500000)){error('La evidencia debe ser una imagen de hasta 1.5 MB.');return;}
  if(!window.confirm(`¿Confirmas que ${code} fue entregado físicamente a ${name}? Esta acción cierra el caso.`))return;
  const finish=(evidence='')=>{
   const latest=state(),target=latest.objects.find(x=>x.code===code),valid=target&&getDeliverable(latest,target);
   if(!valid){error('Este caso cambió de estado. Actualiza la página antes de intentar la entrega.');return;}
   const stamp=new Date().toLocaleString('es-PE'),worker=currentProfile().name;
   const report=valid.linkedReportCode?latest.reports.find(r=>r.code===valid.linkedReportCode):null;
   // No closing from similarity: only a confirmed claim -> loss-report relation.
   const confirmedReport=report&&valid.studentCode&&report.studentCode&&valid.studentCode.trim().toLowerCase()===report.studentCode.trim().toLowerCase()?report:null;
   latest.deliveries[code]={name,studentCode,confirm:'Devolución física y documento verificados cuando corresponde',evidence,date:stamp,worker,area:target.area,campus:target.campus,approvedClaimCode:valid.code,reportCode:confirmedReport?.code||''};
   target.status='Entregado';latest.history.unshift({at:stamp,actor:worker,area:target.area,action:'Entrega presencial registrada',detail:`${code} · recibido por ${name} · ${valid.code}`});
   if(confirmedReport){
    if(confirmedReport.status==='Resuelto'&&confirmedReport.closedAt){
     confirmedReport.closureHistory=confirmedReport.closureHistory||[];
     confirmedReport.closureHistory.push({reason:confirmedReport.closeReason||'Atención cerrada',result:confirmedReport.closureResult||'',at:confirmedReport.closedAt,by:confirmedReport.closedBy||'',event:'Resultado actualizado por entrega'});
     latest.history.unshift({at:stamp,actor:worker,area:confirmedReport.area,action:'Cierre anterior conservado en historial',detail:`${confirmedReport.code} · ${confirmedReport.closeReason||'Atención cerrada'} · ${confirmedReport.closedAt}`});
    }
    confirmedReport.status='Resuelto';confirmedReport.closeReason='Objeto recuperado · entrega institucional';
    confirmedReport.closureResult=`Objeto ${code} devuelto físicamente a la persona autorizada mediante la reclamación ${valid.code}.`;
    confirmedReport.closedAt=stamp;confirmedReport.closedBy=worker;confirmedReport.closedViaDeliveryCode=code;confirmedReport.closedViaClaimCode=valid.code;
    latest.history.unshift({at:stamp,actor:worker,area:confirmedReport.area,action:'Resultado de reporte actualizado por entrega',detail:`${confirmedReport.code} · ${code} · ${valid.code} · Objeto recuperado`});
   }
   saveState(latest);form.reset();document.getElementById('deliveryConfirmPanel').hidden=true;renderDeliveries();
   notify(confirmedReport?`Entrega registrada. Reporte ${confirmedReport.code} actualizado a «Objeto recuperado».`:'Entrega registrada. No había reporte de pérdida vinculado.','success');
  };
  if(file){const reader=new FileReader();reader.onload=()=>finish(reader.result);reader.onerror=()=>error('No se pudo leer la evidencia.');reader.readAsDataURL(file);}else finish();
 });
}
function renderHistory(){
 const host=document.getElementById('historyList');if(!host)return;
 const s=state(),rows=relevantHistoryRows(s);
 const q=(document.getElementById('historySearch')?.value||'').trim().toLowerCase();
 const type=document.getElementById('historyType')?.value||'';
 const filtered=rows.filter(h=>[h.action,h.at,h.actor,h.area,h.detail].join(' ').toLowerCase().includes(q)&&(!type||String(h.action).toLowerCase().includes(type)));
 host.innerHTML=filtered.length?filtered.map(h=>`<div class="timeline-item"><b>${escapeHtml(h.action)}</b><small>${escapeHtml(h.at)} · ${escapeHtml(h.actor)} · ${escapeHtml(h.area)}</small><p>${escapeHtml(h.detail)}</p></div>`).join(''):'<div class="empty-state">No hay movimientos visibles con estos filtros.</div>';
 const count=document.getElementById('historyVisibleCount');if(count)count.textContent=`${filtered.length} movimiento${filtered.length===1?'':'s'} visible${filtered.length===1?'':'s'}`;
 const note=document.getElementById('historyScopeNotice');if(note)note.textContent=isGeneral()?'Vista de supervisión: todas las áreas y sedes.':'Actividad de tu área y de otras áreas únicamente cuando afecta tus casos. Los movimientos sin relación identificable se mantienen privados.';
}
function profileHandling(){
 const profile=currentProfile(),name=document.getElementById('profileName');if(!name)return;
 document.getElementById('profileEmail').value=profile.email||'';
 name.value=profile.name;
 for(const [id,val] of Object.entries({profileRole:profile.role,profileArea:profile.area,profileCampus:profile.campus==='Todas'?'Todas las sedes':profile.campus,profileAvatar:initials(profile.name),accountName:profile.name,accountRole:profile.role==='Administrador general'?'Administrador general':`${profile.role} · ${profile.area} · ${profile.campus}`})){
  const el=document.getElementById(id);if(el)el.textContent=val;
 }
 document.getElementById('profileForm')?.addEventListener('submit',e=>{
  e.preventDefault();const clean=name.value.trim(),out=document.getElementById('profileResult');
  if(!clean){out.hidden=false;out.className='inline-feedback error';out.textContent='Escribe un nombre válido.';name.focus();return;}
  const s=state(),email=sessionStorage.getItem(SESSION),user=s.users.find(u=>u.email===email);
  if(!user){out.hidden=false;out.textContent='No se encontró el perfil de la sesión.';return;}
  user.name=clean;s.profile={...s.profile,name:clean};
  s.history.unshift({at:new Date().toLocaleString('es-PE'),actor:clean,area:user.area,action:'Nombre de perfil actualizado',detail:'Cambios de cuenta simulados'});
  saveState(s);out.hidden=false;out.className='inline-feedback';out.textContent='Nombre guardado para esta cuenta en este navegador.';
  document.getElementById('accountName').textContent=clean;document.getElementById('profileAvatar').textContent=initials(clean);setupHeader();notify('Nombre actualizado.','success');
 });
 document.getElementById('passwordForm')?.addEventListener('submit',e=>{
  e.preventDefault();const a=document.getElementById('currentPassword').value,b=document.getElementById('newPassword').value,c=document.getElementById('confirmPassword').value,out=document.getElementById('passwordResult');
  out.hidden=false;out.className='inline-feedback error';
  if(a!=='demo123'){out.textContent='La contraseña de demostración no coincide.';return;}
  if(b.length<6){out.textContent='La nueva contraseña debe tener al menos seis caracteres.';return;}
  if(b!==c){out.textContent='Las contraseñas no coinciden.';return;}
  if(b===a){out.textContent='Elige una contraseña diferente a la actual.';return;}
  out.className='inline-feedback';out.textContent='Validación simulada. Por ahora la contraseña de acceso sigue siendo demo123.';e.currentTarget.reset();
 });
 document.querySelectorAll('[data-toggle-password]').forEach(b=>b.addEventListener('click',()=>{
  const field=document.getElementById(b.dataset.togglePassword);if(!field)return;
  const currentlyVisible=field.type==='text';field.type=currentlyVisible?'password':'text';b.textContent=currentlyVisible?'Mostrar':'Ocultar';
  b.setAttribute('aria-label',`${currentlyVisible?'Mostrar':'Ocultar'} ${b.dataset.togglePassword==='currentPassword'?'contraseña actual':b.dataset.togglePassword==='newPassword'?'nueva contraseña':'confirmación de contraseña'}`);
 }));
}
function initV780(){
 // Rendered after the existing page initializers so legacy components remain functional.
 if(document.getElementById('catalogGrid')){for(const id of ['search','state','area','campusFilter']){const el=document.getElementById(id);if(el)el.addEventListener(id==='search'?'input':'change',filterCatalog);}}
 const h=document.getElementById('historySearch'),t=document.getElementById('historyType');
 if(h)h.addEventListener('input',renderHistory);
 if(t)t.addEventListener('change',renderHistory);
 const code=new URLSearchParams(location.search).get('id');
 if(document.getElementById('objectProcess')&&code){
  const s=state(),o=s.objects.find(o=>o.code===code);if(o){
   const claims=s.claims.filter(c=>c.objectCode===code);
   const review=o.status==='En revisión'||['Aprobado para entrega','Entregado'].includes(o.status);
   const approved=['Aprobado para entrega','Entregado'].includes(o.status);
   const delivered=o.status==='Entregado';
   const steps=[['Registrado','Objeto bajo custodia',true],
    ['En revisión',review?(claims.length?`${claims.length} reclamación(es) registrada(s)`:'Estado en revisión · motivo por confirmar'):'Sin reclamaciones en curso',review],
    ['Aprobado',approved?'Única reclamación aprobada':'Aún sin decisión final',approved],
    ['Entregado',delivered?'Devolución confirmada':'Pendiente de entrega',delivered]];
   document.getElementById('objectProcess').innerHTML=`<ol class="process-flow">${steps.map(([label,detail,done],i)=>`<li class="process-step ${done?'is-done':''}"><span class="process-node" aria-hidden="true">${done?'✓':i+1}</span><div><b>${label}</b><small>${detail}</small></div></li>`).join('')}</ol>`;
   const point=document.getElementById('pointSelect');if(point){
    [...point.options].forEach(opt=>{
     const found=s.points.find(p=>p.id===opt.value);if(found?.status==='Suspendida'){
      opt.textContent+=' · Suspendido';opt.disabled=true;
     }
    });
    const current=s.points.find(p=>p.id===o.pointId);
    if(current?.status==='Suspendida'){
     const msg=document.createElement('p');msg.className='field-error';msg.textContent='Este punto está suspendido. Selecciona uno activo antes de guardar.';
     point.insertAdjacentElement('afterend',msg);
    }
   }
  }
 }
 if(document.getElementById('claimDetail')){
  const s=state(),c=s.claims.find(c=>c.code===code);
  if(c){
   const conflict=s.claims.some(other=>other.objectCode===c.objectCode&&other.code!==code&&other.status==='Aprobada');
   const sel=document.getElementById('claimDetailDecision');
   if(conflict&&sel){const option=[...sel.options].find(o=>o.value==='Aprobada');if(option)option.disabled=true;
    const note=document.createElement('div');note.className='inline-feedback error';note.textContent='Ya existe una aprobación para este objeto. No se puede aprobar a otra persona sin resolver antes el conflicto.';
    sel.closest('form')?.prepend(note);
   }
  }
 }
 const statusLabels=document.querySelectorAll('.page-context');
 statusLabels.forEach(x=>x.setAttribute('role','note'));
}
document.addEventListener('DOMContentLoaded',initV780);


/* V7.8.2 — relación opcional entre reclamaciones y reportes de pérdida.
   Identidad validada por código de estudiante; sin backend, simulación local. */
function reportClaimOrigin(c){return String(c.source||'').toLowerCase().includes('app de estudiantes')?'App de estudiantes':'Atención presencial';}
function compatibleLossReports(s,c){
 const id=String(c.studentCode||'').trim().toLowerCase();if(!id)return [];
 const object=s.objects.find(o=>o.code===c.objectCode);
 return s.reports.filter(r=>r.studentCode&&String(r.studentCode).trim().toLowerCase()===id&&
  r.status!=='Resuelto'&&!s.claims.some(other=>other.code!==c.code&&(other.linkedReportCode===r.code||other.proposedReportCode===r.code)))
 .map(r=>({...r,candidateScore:reportCandidateScore(r,object)}))
 .sort((a,b)=>b.candidateScore-a.candidateScore||a.code.localeCompare(b.code));
}
function renderClaimLossRelation(){
 const panel=document.getElementById('claimLossRelation');if(!panel)return;
 const code=new URLSearchParams(location.search).get('id'),s=state(),c=s.claims.find(x=>x.code===code);
 if(!c){panel.hidden=true;return;}panel.hidden=false;
 const object=s.objects.find(o=>o.code===c.objectCode),linked=s.reports.find(r=>r.code===c.linkedReportCode),proposed=s.reports.find(r=>r.code===c.proposedReportCode);
 const allowed=!!object&&canManageObject(object)&&object.status!=='Entregado';
 const choices=compatibleLossReports(s,c);
 const select=document.getElementById('claimLossReportSelect'),result=document.getElementById('claimLossRelationResult');
 const intro=document.getElementById('claimLossRelationIntro'),status=document.getElementById('claimLossRelationCurrent'),btn=document.getElementById('claimLossLinkButton');
 if(status)status.innerHTML=linked?`<span class="status ready">Vínculo confirmado</span> <span>${escapeHtml(linked.code)} · ${escapeHtml(linked.name)} · ${escapeHtml(linked.area)} / ${escapeHtml(linked.intakeCampus||linked.campus)}</span>`:
  proposed?`<span class="status review">Confirmación pendiente</span> <span>${escapeHtml(proposed.code)} · ${escapeHtml(proposed.name)} · Responsable: ${escapeHtml(proposed.area)} / ${escapeHtml(proposed.intakeCampus||proposed.campus)}</span>`:
  '<span class="status neutral">Sin reporte relacionado</span>';
 if(intro)intro.textContent=linked?'La relación está confirmada. Si se entrega el objeto, este reporte actualizará su resultado a «Objeto recuperado».':
  proposed?'La propuesta fue enviada al área responsable del reporte. Todavía no produce un vínculo confirmado ni un cierre automático.':
  choices.length?'El sistema prioriza pérdidas compatibles del mismo estudiante. Revisa los datos y confirma el vínculo; si pertenece a otra área, se enviará una propuesta.':
  'No se identificaron reportes abiertos de esta persona. La reclamación puede continuar normalmente sin reporte previo.';
 if(select){
  const matching=choices.filter(r=>r.candidateScore>=4),others=choices.filter(r=>r.candidateScore<4);
  const makeOption=r=>`<option value="${escapeHtml(r.code)}">${escapeHtml(r.code)} · ${escapeHtml(r.name)} · ${escapeHtml(reportCandidateReasons(r,object).filter(x=>x!=='Sede').slice(0,3).join(', ')||'Comparación manual')} · ${escapeHtml(r.area)} / ${escapeHtml(r.intakeCampus||r.campus)}</option>`;
  select.innerHTML='<option value="">Sin reporte de pérdida previo</option>'+
   (matching.length?`<optgroup label="Sugeridos · características compatibles">${matching.map(makeOption).join('')}</optgroup>`:'')+
   (others.length?`<optgroup label="Otros reportes del mismo estudiante · revisar manualmente">${others.map(makeOption).join('')}</optgroup>`:'')+
   (linked&&!choices.some(r=>r.code===linked.code)?`<option value="${escapeHtml(linked.code)}">${escapeHtml(linked.code)} · Vinculado actualmente</option>`:'')+
   (proposed&&!choices.some(r=>r.code===proposed.code)?`<option value="${escapeHtml(proposed.code)}">${escapeHtml(proposed.code)} · Propuesta pendiente</option>`:'');
  select.value=linked?.code||proposed?.code||'';
  select.disabled=!allowed||(!choices.length&&!linked&&!proposed);
 }
 const labelButton=()=>{
  if(!btn)return;
  const report=s.reports.find(r=>r.code===select?.value);
  const current=linked?.code||proposed?.code||'';
  btn.textContent=select?.value===current?'Sin cambios':select?.value&&!canConfirmReportLink(report)?'Proponer relación':'Guardar relación';
  btn.disabled=!allowed||(!choices.length&&!linked&&!proposed)||select?.value===current;
 };
 labelButton();
 if(select&&!select.dataset.bound){select.dataset.bound='1';select.addEventListener('change',()=>{
  const candidate=state().reports.find(r=>r.code===select.value);
  const cNow=state().claims.find(x=>x.code===code);
  const current=cNow?.linkedReportCode||cNow?.proposedReportCode||'';
  if(btn){btn.textContent=select.value===current?'Sin cambios':candidate&&!canConfirmReportLink(candidate)?'Proponer relación':'Guardar relación';btn.disabled=!allowed||select.value===current;}
 });}
 if(result){result.hidden=true;result.textContent='';}
 if(btn&&!btn.dataset.bound){btn.dataset.bound='1';btn.addEventListener('click',()=>{
  const latest=state(),current=latest.claims.find(x=>x.code===code),obj=latest.objects.find(o=>o.code===current?.objectCode);
  if(!current||!canManageObject(obj)||obj.status==='Entregado'){notify('No tienes permiso para modificar este vínculo.','error');return;}
  const selected=select.value,previous=current.linkedReportCode||current.proposedReportCode||'';
  if(selected===previous){notify('No hay cambios en el vínculo.');return;}
  let target=null;
  if(selected){
   target=compatibleLossReports(latest,current).find(r=>r.code===selected);
   if(!target){notify('El reporte ya no está disponible para vincular.','error');return;}
  }
  const direct=!!target&&canConfirmReportLink(target);
  const caution=target&&target.candidateScore<4?' ATENCIÓN: no se detectó compatibilidad suficiente en las características del objeto; comprueba manualmente los datos antes de continuar.':'';
  const msg=selected?(direct?`¿Confirmar que ${code} y ${selected} corresponden a la misma persona y pérdida?${caution}`:`¿Proponer el vínculo con ${selected}? El área ${target.area} de ${target.intakeCampus||target.campus} deberá confirmarlo.${caution}`):`¿Quitar el vínculo o propuesta de ${code}?`;
  if(!window.confirm(msg+' La coincidencia no acredita propiedad.'))return;
  delete current.linkedReportCode;delete current.proposedReportCode;delete current.proposedReportBy;delete current.proposedReportAt;
  if(selected){
   if(direct)current.linkedReportCode=selected;
   else{current.proposedReportCode=selected;current.proposedReportBy=currentProfile().name;current.proposedReportAt=new Date().toLocaleString('es-PE');}
  }
  latest.history.unshift({at:new Date().toLocaleString('es-PE'),actor:currentProfile().name,area:obj.area,action:selected?(direct?'Vínculo confirmado':'Vínculo propuesto a otra área'):'Vínculo de reporte retirado',detail:`${code} · ${previous||'ninguno'} → ${selected||'ninguno'}`});
  saveState(latest);renderClaimLossRelation();notify(selected?(direct?'Relación confirmada.':'Propuesta registrada. El área responsable del reporte debe confirmarla.'):'Relación retirada.','success');
 });}
}

// Reclamaciones de otra sede/área pueden proponer, pero solo el área del reporte confirma.
function renderReportLinkProposals(report,s){
 const host=document.getElementById('reportLinkProposals');if(!host)return;
 const choices=s.claims.filter(c=>c.proposedReportCode===report.code && !c.linkedReportCode);
 host.hidden=!choices.length;
 if(!choices.length){host.innerHTML='';return;}
 const confirmAllowed=canConfirmReportLink(report)&&report.status!=='Resuelto';
 host.innerHTML=`<h3>Relaciones pendientes de confirmación</h3><p class="muted small">El personal responsable de este reporte confirma o descarta propuestas de otras áreas. La reclamación seguirá su verificación por separado.</p>${choices.map(c=>{const o=s.objects.find(x=>x.code===c.objectCode);return `<div class="proposal-row"><div><strong>${escapeHtml(c.code)} · ${escapeHtml(o?.name||c.objectCode)}</strong><small>${escapeHtml(c.student)} · Custodia: ${escapeHtml(o?.area||'—')} · ${escapeHtml(o?.campus||'—')}</small></div><div>${confirmAllowed?`<button type="button" class="primary" data-report-confirm="${escapeHtml(c.code)}">Confirmar relación</button><button type="button" class="button" data-report-decline="${escapeHtml(c.code)}">Descartar</button>`:'<span class="status review">Pendiente del área responsable</span>'}</div></div>`}).join('')}`;
 if(!host.dataset.bound){host.dataset.bound='1';host.addEventListener('click',e=>{
  const el=e.target.closest('[data-report-confirm],[data-report-decline]');if(!el)return;
  decideReportLinkProposal(report.code,el.dataset.reportConfirm||el.dataset.reportDecline,!!el.dataset.reportConfirm);
 });}
}
function decideReportLinkProposal(reportCode,claimCode,accept){
 const s=state(),r=s.reports.find(x=>x.code===reportCode),c=s.claims.find(x=>x.code===claimCode);
 if(!c||!r||!canConfirmReportLink(r)||c.proposedReportCode!==reportCode||r.status==='Resuelto'){notify('Esta propuesta no se puede resolver con tu cuenta o el reporte ya está cerrado.','error');return false;}
 const o=s.objects.find(x=>x.code===c.objectCode);
 if(!o||o.status==='Entregado'||(c.linkedReportCode&&c.linkedReportCode!==reportCode)||!c.studentCode||!r.studentCode||String(c.studentCode).trim().toLowerCase()!==String(r.studentCode).trim().toLowerCase()||s.claims.some(other=>other.code!==c.code&&other.linkedReportCode===reportCode)){
  notify('La propuesta ya no corresponde a un caso vinculable.','error');return false;
 }
 const caution=accept&&reportCandidateScore(r,o)<4?' Las características del objeto no parecen coincidir: revisa la pérdida antes de aprobar el vínculo.':'';
 if(!window.confirm(accept?`¿Confirmas que ${claimCode} corresponde al mismo estudiante y pérdida del reporte ${reportCode}? Esto no verifica la propiedad.${caution}`:`¿Descartar la propuesta de vínculo entre ${claimCode} y ${reportCode}?`))return false;
 if(accept)c.linkedReportCode=reportCode;
 delete c.proposedReportCode;delete c.proposedReportBy;delete c.proposedReportAt;
 const stamp=new Date().toLocaleString('es-PE');s.history.unshift({at:stamp,actor:currentProfile().name,area:r.area,action:accept?'Vínculo entre áreas confirmado':'Propuesta de vínculo descartada',detail:`${claimCode} · ${reportCode}`});
 saveState(s);loadReportDetail();notify(accept?'Relación confirmada por el área del reporte.':'Propuesta descartada.','success');return true;
}

function initV782(){
 // Migration for a previously opened local demo; no reset of existing work.
 const s=state();if(s.v783Seeded)saveState(s);
 renderClaimLossRelation();
 const status=document.getElementById('reportStatus'),wrap=document.getElementById('reportCloseFields');
 if(status&&wrap){const update=()=>{wrap.hidden=status.value!=='Resuelto';};status.addEventListener('change',update);update();}
}
document.addEventListener('DOMContentLoaded',initV782);

/* V8.0.0 — iteración de evaluación. Los estados y permisos de V7.8.4 se conservan. */
const V8_DEMO_DETAILS={'OBJ-001':{brand:'Nike',color:'Negro',room:'Sala de lectura',features:'Llavero azul'},'OBJ-002':{brand:'Adidas',color:'Negro',building:'Pabellón B',floor:'2',room:'Aula 204'},'OBJ-006':{brand:'Casio',color:'Gris',room:'Laboratorio de demostración',features:'Funda negra'},'OBJ-009':{color:'Azul marino',building:'Pabellón A',room:'Aula 102'},'demo-botella-001':{color:'Turquesa',room:'Zona de mesas del patio',features:'Tapa negra'}};
const V8_FIELDS=['brand','model','color','building','floor','room','foundDate','features','finderName','finderType','finderContact','handoverBy'];
function v8Norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function v8Location(o){return [...new Set([o.place,o.building,o.floor,o.room].filter(Boolean))].join(' · ')||'No indicado'}
function v8Read(form){return Object.fromEntries([...form.querySelectorAll('[data-v8-field]')].map(el=>[el.dataset.v8Field,el.value.trim()]))}
function v8Copy(o){return Object.fromEntries(V8_FIELDS.filter(k=>o[k]!=null).map(k=>[k,o[k]]))}
function v8Today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function v8DateOK(v){return !v||!/^\d{4}-\d{2}-\d{2}$/.test(v)||v<=v8Today()}
function v8ISO(v){if(!v)return '';if(/^\d{4}-\d{2}-\d{2}$/.test(v))return v;const m=String(v).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return m?`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`:''}
function v8DateLabel(v){return /^\d{4}-\d{2}-\d{2}$/.test(v||'')?v.split('-').reverse().join('/'):v||'No indicada'}
function v8ObjectDetail(){
 const id=new URLSearchParams(location.search).get('id'),o=state().objects.find(x=>x.code===id),f=document.getElementById('detailForm');if(!f||!o)return;
 const put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v||'No indicado'};
 put('detailFoundPlace',v8Location(o));put('v8ObjectSpecs',[o.brand,o.model,o.color].filter(Boolean).join(' · '));put('v8FoundDate',v8DateLabel(o.foundDate));
 const allowed=isGeneral()||canManageObject(o),priv=document.getElementById('v8PrivateDetails');if(priv){priv.hidden=!allowed;if(allowed){const pairs=[['Características reservadas',o.features],['Encontrado por',o.finderName],['Tipo de persona',o.finderType],['Contacto',o.finderContact],['Entregado por',o.handoverBy]];document.getElementById('v8PrivateValues').innerHTML=pairs.map(([k,v])=>`<div><dt>${k}</dt><dd>${escapeHtml(v||'No indicado')}</dd></div>`).join('')}}
 // Los datos de procedencia no se incorporan al DOM de otros responsables.
 if(canManageObject(o)){for(const el of f.querySelectorAll('[data-v8-field]')){el.value=el.dataset.v8Field==='foundDate'?v8ISO(o.foundDate):o[el.dataset.v8Field]||'';if(el.type==='date')el.max=v8Today();}document.getElementById('v8Description').value=o.description||'';document.getElementById('v8Place').value=o.place||'';}
}
function v8PreregEditor(r){
 const editable=!isGeneral()&&visibleArea(r.area,r.campus)&&r.status!=='Publicado en catálogo';
 const original=r.originalV8?`<details class="v8-disclosure"><summary>Consultar aviso original</summary><dl>${[['Nombre',r.originalV8.name],['Color',r.originalV8.color],['Lugar',r.originalV8.place],['Fecha',r.originalV8.foundDate],['Descripción',r.originalV8.description]].map(([k,v])=>`<div><dt>${k}</dt><dd>${escapeHtml(v||'No indicado')}</dd></div>`).join('')}</dl></details>`:'';
 if(!editable)return original;
 const field=(k,label,type='text')=>`<label>${label}<input data-v8-field="${k}" type="${type}" ${type==='date'?`max="${v8Today()}"`: 'maxlength="150"'} value="${escapeHtml(type==='date'?v8ISO(r[k]):r[k]||'')}" /></label>`;
 return `<details class="v8-disclosure v8-pr-editor"><summary>Completar o corregir datos del hallazgo</summary><p class="field-help">El aviso original se conserva. Completa solo información conocida; verificar no equivale a recibir.</p><div class="v8-field-grid">${field('name','Nombre')}${field('color','Color')}${field('brand','Marca')}${field('model','Modelo')}${field('place','Lugar general')}${field('building','Pabellón / edificio')}${field('floor','Piso')}${field('room','Ambiente')}${field('foundDate','Fecha de hallazgo','date')}<label class="v8-wide">Descripción general<textarea data-v8-field="description" maxlength="500" rows="2">${escapeHtml(r.description||'')}</textarea></label><label class="v8-wide">Referencia del hallazgo<textarea data-v8-field="foundDetails" maxlength="500" rows="2">${escapeHtml(r.foundDetails||'')}</textarea></label><label class="v8-wide">Características reservadas<textarea data-v8-field="features" maxlength="500" rows="2">${escapeHtml(r.features||'')}</textarea></label>${field('finderName','Persona que encontró (opcional)')}${field('finderType','Tipo de persona (opcional)')}${field('finderContact','Contacto (opcional)')}${field('handoverBy','Persona que entregó (opcional)')}</div><button type="button" class="button" data-pr-action="edit" data-id="${escapeHtml(r.id)}">Guardar datos</button></details>${original}`;
}
function v8SavePrereg(r,card){const values=v8Read(card);if(!values.name){notify('Indica el nombre del objeto.','error');card.querySelector('.v8-pr-editor').open=true;card.querySelector('[data-v8-field="name"]').focus();return false}if(!v8DateOK(values.foundDate)){notify('La fecha del hallazgo no puede ser futura.','error');return false}if(!r.originalV8)r.originalV8={...v8Copy(r),name:r.name,category:r.category,place:r.place,description:r.description,student:r.student,code:r.code,notes:r.notes};Object.assign(r,values);return true}
function v8Comparison(r,o){
 const pairs=[['Categoría',r.category,o.category],['Marca',r.brand,o.brand],['Color',r.color,o.color],['Lugar',v8Location(r),v8Location(o)]];
 return `<details class="v8-disclosure v8-compare"><summary>Comparar pérdida y hallazgo</summary><div class="v8-compare-grid"><span></span><strong>Reporte de pérdida</strong><strong>Objeto encontrado</strong>${pairs.map(([k,a,b])=>`<strong>${k}</strong><span>${escapeHtml(a||'No indicado')}</span><span>${escapeHtml(b||'No indicado')}</span>`).join('')}<strong>Descripción</strong><span>${escapeHtml(r.description||'No indicada')}</span><span>${escapeHtml(o.description||'No indicada')}</span></div><p class="field-help">Coincidencias orientativas: ${escapeHtml(reportCandidateReasons(r,o).join(', ')||'Sin coincidencias identificadas')}. No confirman la propiedad.</p></details>`;
}
function v8DecisionLabel(v){return ({'En verificación':'Mantener reclamación en verificación','Aprobada':'Aprobar reclamación','Rechazada':'Rechazar reclamación','Propuesta de aprobación':'Recomendar aprobar reclamación','Propuesta de rechazo':'Recomendar rechazar reclamación','Requiere revisión adicional':'Solicitar revisión adicional'})[v]||v}
function v8DecisionHelp(v){return ({'En verificación':'El caso permanece abierto; no se autoriza la entrega.','Aprobada':'La propiedad se considera verificada. Solo se permite entregar cuando exista una única aprobación válida y todos los casos estén resueltos.','Rechazada':'Esta persona no queda autorizada para recibir el objeto.','Propuesta de aprobación':'Administración general deberá resolver la recomendación. No autoriza la entrega.','Propuesta de rechazo':'Administración general deberá resolver la recomendación. No constituye un rechazo definitivo.','Requiere revisión adicional':'El caso sigue pendiente hasta completar la verificación.'})[v]||'Selecciona una decisión para conocer su consecuencia.'}
function v8ClaimHelp(){const id=new URLSearchParams(location.search).get('id'),s=state(),c=s.claims.find(x=>x.code===id),sel=document.getElementById('claimDetailDecision');if(!sel||!c)return;const o=s.objects.find(x=>x.code===c.objectCode),multi=s.claims.filter(x=>x.objectCode===c.objectCode).length>1,form=sel.closest('form');
 let help=document.getElementById('v8DecisionHelp');if(!help){help=document.createElement('p');help.id='v8DecisionHelp';help.className='v8-note';help.setAttribute('aria-live','polite');sel.closest('label').after(help);sel.setAttribute('aria-describedby',help.id);sel.addEventListener('change',()=>help.textContent=v8DecisionHelp(sel.value));const note=document.createElement('p');note.className='field-help';note.textContent=multi?'Varios reclamantes: el responsable recomienda y administración general resuelve.':'Un reclamante: el responsable del objeto verifica y decide.';form.prepend(note);}
 help.textContent=v8DecisionHelp(sel.value);form.querySelector('button.primary').textContent='Registrar decisión';
 const allowed=o&&o.status!=='Entregado'&&(isGeneral()?multi&&(String(c.status).startsWith('Propuesta')||['Aprobada','Rechazada'].includes(c.status)):canManageObject(o));
 if(!allowed){form.querySelectorAll('input,textarea,select,button').forEach(x=>x.disabled=true);help.textContent='Consulta únicamente: este caso no admite decisiones con tu rol o estado actual.'}
 if(!document.getElementById('v8ClaimObjectSpecs')&&o){const el=document.createElement('details');el.id='v8ClaimObjectSpecs';el.className='v8-disclosure';el.innerHTML=`<summary>Consultar características registradas del objeto</summary><p>${escapeHtml([o.brand,o.model,o.color,o.description].filter(Boolean).join(' · '))}</p><p>${escapeHtml(o.features||'Sin características reservadas adicionales.')}</p><p>Hallazgo: ${escapeHtml(v8Location(o))}</p><a href="detalle.html?id=${encodeURIComponent(o.code)}">Consultar ficha completa</a>`;form.before(el)}
}
function initV800(){if(location.pathname.endsWith('login.html'))return;
 document.querySelectorAll('input[type="date"][data-v8-field]').forEach(x=>x.max=v8Today());v8ObjectDetail();v8ClaimHelp();
 const welcome=document.getElementById('v8Welcome');if(welcome){const k='upch_v8_orientation_seen';if(!localStorage.getItem(k)){welcome.open=true;localStorage.setItem(k,'1')}}
 if(location.pathname.endsWith('ayuda.html')&&location.hash){const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS'){target.open=true;target.scrollIntoView({block:'start'})}}
 const reset=document.getElementById('v8Reset');if(reset)reset.addEventListener('click',()=>{if(confirm('¿Restablecer toda la demostración local? Se perderán los cambios de este prototipo en el navegador.')){localStorage.removeItem(KEY);localStorage.removeItem('upch_v8_orientation_seen');sessionStorage.removeItem(SESSION);location.href='login.html'}});
 const decision=document.getElementById('decision');if(decision){const help=document.createElement('p');help.className='v8-note';help.setAttribute('aria-live','polite');decision.closest('label')?.after(help);const update=()=>{for(const opt of decision.options)if(opt.textContent!==v8DecisionLabel(opt.value))opt.textContent=v8DecisionLabel(opt.value);help.textContent=v8DecisionHelp(decision.value)};decision.addEventListener('change',update);new MutationObserver(update).observe(decision,{childList:true});update()}
}
document.addEventListener('DOMContentLoaded',initV800);
