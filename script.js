'use strict';
/* ===== Contenido educativo ===== */
const LECCIONES = [
 {id:'sol',ic:'☀️',t:'El Sistema Solar',txt:[
  'El Sistema Solar es el Sol y todo lo que gira a su alrededor: 8 planetas, planetas enanos, lunas, asteroides y cometas.',
  'El Sol contiene cerca del 99,86 % de la masa total del sistema. Su luz tarda unos 8 minutos y 20 segundos en llegar a la Tierra.',
  'Los planetas rocosos son Mercurio, Venus, Tierra y Marte. Los gigantes gaseosos son Júpiter y Saturno, y los gigantes helados, Urano y Neptuno.',
  'Júpiter es el planeta más grande: cabrían más de 1.000 Tierras en su volumen.'],
  q:[{p:'¿Cuántos planetas tiene el Sistema Solar?',o:['7','8','9','10'],c:1},
     {p:'¿Cuál es el planeta más grande?',o:['Saturno','Neptuno','Júpiter','Tierra'],c:2},
     {p:'¿Cuánto tarda la luz del Sol en llegar a la Tierra?',o:['Unos 8 minutos','Un segundo','Una hora','Un día'],c:0}]},
 {id:'est',ic:'⭐',t:'Las estrellas',txt:[
  'Las estrellas son enormes esferas de gas que brillan porque en su núcleo fusionan hidrógeno para formar helio, liberando energía.',
  'El Sol es una enana amarilla de tipo espectral G y tiene unos 4.600 millones de años; le queda aproximadamente la mitad de su vida.',
  'El color indica la temperatura: las estrellas rojas son más frías y las azules, más calientes.',
  'Las estrellas muy masivas terminan su vida como supernova y dejan una estrella de neutrones o un agujero negro.'],
  q:[{p:'¿Qué fusionan las estrellas en su núcleo?',o:['Hierro en oro','Hidrógeno en helio','Agua en vapor','Helio en hidrógeno'],c:1},
     {p:'¿Qué estrellas son más calientes?',o:['Las rojas','Las amarillas','Las azules','Todas igual'],c:2},
     {p:'¿Qué tipo de estrella es el Sol?',o:['Gigante roja','Enana blanca','Enana amarilla','Púlsar'],c:2}]},
 {id:'gal',ic:'🌌',t:'Galaxias y el Universo',txt:[
  'Una galaxia es un enorme conjunto de estrellas, gas, polvo y materia oscura unido por la gravedad.',
  'Vivimos en la Vía Láctea, una galaxia espiral barrada con cientos de miles de millones de estrellas y unos 100.000 años luz de diámetro.',
  'Un año luz es la distancia que recorre la luz en un año: unos 9,46 billones de kilómetros. Es una medida de distancia, no de tiempo.',
  'La galaxia grande más cercana es Andrómeda, a unos 2,5 millones de años luz. El Universo tiene unos 13.800 millones de años.'],
  q:[{p:'¿Cómo se llama nuestra galaxia?',o:['Andrómeda','Vía Láctea','Remolino','Sombrero'],c:1},
     {p:'¿Qué mide un año luz?',o:['Tiempo','Velocidad','Distancia','Masa'],c:2},
     {p:'¿Cuál es la edad aproximada del Universo?',o:['4.600 millones de años','13.800 millones de años','100.000 años','1 billón de años'],c:1}]},
 {id:'agu',ic:'🕳️',t:'Agujeros negros',txt:[
  'Un agujero negro es una región del espacio donde la gravedad es tan intensa que ni la luz puede escapar.',
  'Su frontera se llama horizonte de sucesos: pasado ese límite no hay retorno.',
  'Pueden formarse cuando una estrella muy masiva colapsa. En el centro de muchas galaxias hay agujeros negros supermasivos.',
  'No son «aspiradoras»: desde lejos su gravedad actúa como la de cualquier objeto de la misma masa.'],
  q:[{p:'¿Cómo se llama la frontera de un agujero negro?',o:['Corona','Horizonte de sucesos','Órbita','Nebulosa'],c:1},
     {p:'¿Puede escapar la luz de un agujero negro?',o:['Sí, siempre','Solo la roja','No, dentro del horizonte','Solo de día'],c:2},
     {p:'¿Cómo se forman muchos agujeros negros?',o:['Por el colapso de estrellas masivas','Por choques de cometas','Por lunas heladas','Por auroras'],c:0}]},
 {id:'lun',ic:'🌙',t:'La Luna y los eclipses',txt:[
  'La Luna es el único satélite natural de la Tierra y tarda unos 27,3 días en orbitarla.',
  'Las fases dependen de cuánta cara iluminada vemos desde la Tierra, no de la sombra de la Tierra.',
  'En un eclipse solar la Luna se interpone entre el Sol y la Tierra (luna nueva). En uno lunar, la Tierra queda entre el Sol y la Luna (luna llena).',
  'Nunca mires un eclipse solar directamente sin gafas especiales homologadas.'],
  q:[{p:'En un eclipse solar, ¿qué está en medio?',o:['La Tierra','La Luna','Marte','Venus'],c:1},
     {p:'¿Con qué fase ocurre un eclipse lunar?',o:['Luna nueva','Cuarto creciente','Luna llena','Cuarto menguante'],c:2},
     {p:'¿Cuántos satélites naturales tiene la Tierra?',o:['Ninguno','Uno','Dos','Tres'],c:1}]},
 {id:'gra',ic:'🪐',t:'Gravedad y órbitas',txt:[
  'La gravedad es la fuerza de atracción entre objetos con masa. Mantiene a los planetas orbitando alrededor del Sol.',
  'Según la tercera ley de Kepler, el cuadrado del periodo orbital es proporcional al cubo de la distancia media: T² = a³ (T en años y a en unidades astronómicas).',
  'Una unidad astronómica (UA) es la distancia media Tierra-Sol: unos 150 millones de km.',
  'Tu masa es la misma en todas partes, pero tu peso cambia según la gravedad del astro donde estés. Pruébalo en el Laboratorio.'],
  q:[{p:'¿Qué mantiene a los planetas en órbita?',o:['El viento solar','La gravedad','El magnetismo lunar','La luz'],c:1},
     {p:'¿Qué es una unidad astronómica?',o:['Distancia Tierra-Sol','Un año luz','Una galaxia','Una estrella'],c:0},
     {p:'Si cambias de planeta, ¿qué cambia?',o:['Tu masa','Tu peso','Tu edad','Tu altura'],c:1}]}
];
const GLOSARIO = [
 ['Asteroide','Cuerpo rocoso pequeño que orbita el Sol, sobre todo entre Marte y Júpiter.'],
 ['Cometa','Cuerpo de hielo y polvo que desarrolla cola al acercarse al Sol.'],
 ['Constelación','Región del cielo con un patrón de estrellas al que se le dio nombre.'],
 ['Exoplaneta','Planeta que orbita una estrella distinta del Sol.'],
 ['Galaxia','Conjunto de estrellas, gas, polvo y materia oscura unido por la gravedad.'],
 ['Horizonte de sucesos','Frontera de un agujero negro de la que nada puede escapar.'],
 ['Nebulosa','Nube de gas y polvo donde pueden nacer estrellas.'],
 ['Órbita','Trayectoria de un cuerpo alrededor de otro por efecto de la gravedad.'],
 ['Púlsar','Estrella de neutrones que gira rápido y emite pulsos de radiación.'],
 ['Supernova','Explosión de una estrella masiva al final de su vida.'],
 ['Unidad astronómica','Distancia media Tierra-Sol, unos 150 millones de km.'],
 ['Año luz','Distancia que recorre la luz en un año, unos 9,46 billones de km.']
];
const DATOS = ['Un día en Venus dura más que un año venusiano.','La Vía Láctea y Andrómeda se acercan y se fusionarán dentro de miles de millones de años.','Saturno es menos denso que el agua.','Las huellas de los astronautas en la Luna durarán millones de años: no hay viento.','El Sol representa casi toda la masa del Sistema Solar.','Mercurio es el planeta más cercano al Sol, pero Venus es el más caliente.'];
const GRAV = {Mercurio:.38,Venus:.91,Tierra:1,Luna:.165,Marte:.38,Júpiter:2.53,Saturno:1.07,Urano:.89,Neptuno:1.14};

/* ===== Estado ===== */
const $ = s => document.querySelector(s), app = $('#app');
let S = {xp:0,done:[],streak:0,last:'',snd:false};
try { Object.assign(S, JSON.parse(localStorage.getItem('cosmobit') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('cosmobit', JSON.stringify(S)); } catch (e) {} };
const hoy = () => new Date().toISOString().slice(0,10);
(function racha(){
  const h = hoy(); if (S.last === h) return;
  const ayer = new Date(Date.now()-864e5).toISOString().slice(0,10);
  S.streak = S.last === ayer ? S.streak+1 : 1; S.last = h; save();
})();
function hud(){
  const lv = Math.floor(S.xp/100)+1;
  $('#lvl').textContent = `Nivel ${lv} · ${S.xp} XP`;
  $('#xpfill').style.width = (S.xp%100)+'%';
  $('#streak').textContent = '🔥 '+S.streak;
  $('#snd').textContent = S.snd ? '🔊' : '🔇';
}
function addXP(n){ S.xp += n; save(); hud(); }

/* ===== Sonido opcional (Web Audio, sin archivos) ===== */
let ac;
function beep(f, d=.15){
  if (!S.snd) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(ac.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime+d); o.stop(ac.currentTime+d);
  } catch (e) {}
}
$('#snd').onclick = () => { S.snd = !S.snd; save(); hud(); beep(660); };

/* ===== Navegación ===== */
let deferred;
function go(v){
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  app.innerHTML = ''; app.style.animation = 'none'; void app.offsetWidth; app.style.animation = '';
  ({inicio:vInicio,lecciones:vLecciones,lab:vLab,examen:vExamen,dicc:vDicc})[v]();
  app.focus({preventScroll:true}); scrollTo(0,0); beep(440,.06);
}
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d; };

function vInicio(){
  const dato = DATOS[new Date().getDate() % DATOS.length];
  const c = el(`<h2>¡Hola, explorador! 👋</h2>
   <div class="card"><b>Soy ASTRO.</b> Aprende astronomía y astrofísica paso a paso.<br>
   <small>Lecciones completadas: ${S.done.length}/${LECCIONES.length}</small>
   <div class="bar"><i style="width:${S.done.length/LECCIONES.length*100}%"></i></div>
   <button class="btn" data-g="lecciones">Continuar aprendiendo</button><button class="btn alt" data-g="examen">Examen</button></div>
   <div class="card"><b>🌠 Dato del día</b><p>${dato}</p></div>
   <button class="btn alt" id="inst" hidden>📲 Instalar COSMOBIT</button>`);
  c.querySelectorAll('[data-g]').forEach(b => b.onclick = () => go(b.dataset.g));
  const i = c.querySelector('#inst'); i.hidden = !deferred;
  i.onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; i.hidden = true; };
  app.append(...c.childNodes);
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const i = $('#inst'); if (i) i.hidden = false; });

function vLecciones(){
  app.append(el('<h2>📚 Lecciones</h2>'));
  LECCIONES.forEach(l => {
    const d = el(`<button class="card lesson ${S.done.includes(l.id)?'done':''}"><span class="ic">${l.ic}</span><span><b>${l.t}</b><br><small>${S.done.includes(l.id)?'✅ Completada':'3 preguntas · +20 XP'}</small></span></button>`);
    d.firstChild.onclick = () => abrir(l); app.append(d.firstChild);
  });
}
function abrir(l){
  app.innerHTML = `<h2>${l.ic} ${l.t}</h2>` + l.txt.map(p => `<div class="card">${p}</div>`).join('') +
   '<button class="btn" id="qz">Hacer cuestionario</button><button class="btn alt" id="bk">Volver</button>';
  $('#bk').onclick = () => go('lecciones');
  $('#qz').onclick = () => quiz(l.q, l.t, (ok, n) => {
    if (ok === n && !S.done.includes(l.id)) { S.done.push(l.id); addXP(20); }
    return ok === n ? '¡Lección completada! 🎉' : 'Necesitas acertar todas para completarla. ¡Inténtalo de nuevo!';
  }, () => go('lecciones'));
}

/* ===== Motor de cuestionarios ===== */
function quiz(qs, titulo, fin, salir){
  let i = 0, ok = 0;
  (function ver(){
    const q = qs[i];
    app.innerHTML = `<h2>${titulo}</h2><small>Pregunta ${i+1} de ${qs.length}</small><div class="bar"><i style="width:${i/qs.length*100}%"></i></div><div class="card"><b>${q.p}</b><div id="ops"></div></div>`;
    const ops = $('#ops');
    q.o.map((t,k) => [t,k]).sort(() => Math.random()-.5).forEach(([t,k]) => {
      const b = document.createElement('button'); b.className = 'opt'; b.textContent = t;
      b.onclick = () => {
        ops.querySelectorAll('button').forEach(x => x.disabled = true);
        const bien = k === q.c; b.classList.add(bien?'ok':'bad');
        if (!bien) [...ops.children].find(x => x.textContent === q.o[q.c]).classList.add('ok');
        if (bien) { ok++; addXP(10); beep(880); } else beep(220,.3);
        const nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = i+1 < qs.length ? 'Siguiente' : 'Ver resultado';
        nx.onclick = () => { i++; i < qs.length ? ver() : resultado(); }; ops.append(nx);
      };
      ops.append(b);
    });
  })();
  function resultado(){
    const msg = fin(ok, qs.length);
    app.innerHTML = `<div class="card pop"><h2>Resultado</h2><div class="big">${ok} / ${qs.length}</div><p>${msg}</p><small>+10 XP por cada acierto</small><br><button class="btn" id="fx">Continuar</button></div>`;
    $('#fx').onclick = salir; beep(ok>=qs.length/2?990:300,.4);
  }
}

function vExamen(){
  const todas = LECCIONES.flatMap(l => l.q);
  app.innerHTML = '<h2>📝 Examen aleatorio</h2><div class="card">5 preguntas al azar de todas las lecciones.<br><br><button class="btn" id="go">Comenzar</button></div>';
  $('#go').onclick = () => quiz([...todas].sort(() => Math.random()-.5).slice(0,5), 'Examen', (ok,n) =>
    ok === n ? '¡Perfecto, eres un astrónomo! 🏆' : ok >= 3 ? '¡Buen trabajo! Sigue practicando. 🚀' : 'Repasa las lecciones e inténtalo otra vez. 🌠', () => go('examen'));
}

function vDicc(){
  app.innerHTML = '<h2>📖 Glosario</h2><input type="text" id="bs" placeholder="Buscar término..." aria-label="Buscar término"><div id="ls"></div>';
  const pintar = t => { $('#ls').innerHTML = GLOSARIO.filter(([a]) => a.toLowerCase().includes(t.toLowerCase()))
    .map(([a,b]) => `<div class="card"><b>${a}</b><br>${b}</div>`).join('') || '<div class="card">Sin resultados.</div>'; };
  pintar(''); $('#bs').oninput = e => pintar(e.target.value);
}

function vLab(){
  app.innerHTML = `<h2>🔭 Laboratorio espacial</h2>
  <div class="card"><b>Órbita y tercera ley de Kepler</b>
   <div class="orbit"><div class="sun"></div><div class="arm" id="arm"><i></i></div></div>
   <label for="ua">Distancia al Sol: <b id="uav">1</b> UA</label>
   <input type="range" id="ua" min="0.4" max="30" step="0.1" value="1">
   <div>Periodo orbital: <span class="big" id="per"></span></div>
   <small>Fórmula: T = √(a³). La animación no está a escala real.</small></div>
  <div class="card"><b>¿Cuánto pesarías en otro astro?</b>
   <label for="ms">Tu masa (kg)</label><input type="number" id="ms" min="1" max="300" value="50" inputmode="decimal">
   <label for="cu">Astro</label><select id="cu">${Object.keys(GRAV).map(k=>`<option>${k}</option>`).join('')}</select>
   <div>Tu peso allí equivale a <span class="big" id="pw"></span></div>
   <small>Se expresa como la masa que marcaría una báscula en la Tierra (kg).</small></div>`;
  const calcA = () => {
    const a = +$('#ua').value, T = Math.sqrt(a*a*a);
    $('#uav').textContent = a.toFixed(1).replace('.',',');
    $('#per').textContent = T < 1 ? `${(T*365.25).toFixed(0)} días` : `${T.toFixed(2).replace('.',',')} años`;
    $('#arm').style.animationDuration = Math.max(1.5, Math.min(20, 3*Math.sqrt(T))) + 's';
  };
  const calcG = () => { const m = Math.max(0, +$('#ms').value || 0);
    $('#pw').textContent = (m*GRAV[$('#cu').value]).toFixed(1).replace('.',',') + ' kg'; };
  $('#ua').oninput = calcA; $('#ms').oninput = calcG; $('#cu').onchange = calcG; calcA(); calcG();
}

/* ===== Fondo de estrellas ligero ===== */
(function estrellas(){
  const cv = $('#stars'), cx = cv.getContext('2d'); let W, H, st = [], run = true, t = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight;
    st = Array.from({length: Math.min(90, Math.floor(W*H/9000))}, () => ({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,s:Math.random()*2})); draw(); }
  function draw(){
    cx.clearRect(0,0,W,H); cx.fillStyle = '#fff';
    st.forEach(s => { cx.globalAlpha = .4+.6*Math.abs(Math.sin(t+s.s)); cx.beginPath(); cx.arc(s.x,s.y,s.r,0,6.3); cx.fill(); });
  }
  function loop(){ if (!run) return; t += .015; draw(); requestAnimationFrame(loop); }
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { run = !document.hidden && !reduce; if (run) loop(); });
  size(); if (!reduce) loop();
})();

/* ===== PWA ===== */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
hud(); go('inicio');
