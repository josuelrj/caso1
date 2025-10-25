// Referencias a elementos del DOM
const form = document.getElementById('formEstudiante');
const nombreEl = document.getElementById('nombre');
const notaEl = document.getElementById('nota');
const msg = document.getElementById('mensaje');

const tbody = document.querySelector('#tablaEstudiantes tbody');
const pMayor = document.getElementById('mayor');
const pMenor = document.getElementById('menor');
const pPromedio = document.getElementById('promedio');

const tablaSection = document.getElementById('tabla-section'); // para mostrar/ocultar
const resumenSection = document.getElementById('resumen');

const estudiantes = [];

// Evento submit del formulario
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = (nombreEl.value || '').trim();
  const nota = Number.isFinite(notaEl.valueAsNumber)
    ? notaEl.valueAsNumber
    : Number(notaEl.value);

  if (!nombre || !Number.isFinite(nota) || nota < 0 || nota > 100) {
    return showMsg('⚠ Complete bien los campos (nota 0–100).', true);
  }

  estudiantes.push({ nombre, nota });

  // mostrar secciones al agregar el primero
  tablaSection.style.display = 'block';
  resumenSection.style.display = 'block';

  renderTabla();
  renderResumen();
  form.reset();
  nombreEl.focus();
  showMsg('Estudiante agregado ✅');
});

// Función para renderizar la tabla de estudiantes
function renderTabla() {
  tbody.innerHTML = '';
  for (const { nombre, nota } of estudiantes) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escapeHtml(nombre)}</td><td>${nota}</td>`;
    tbody.appendChild(tr);
  }
}

// Función para renderizar el resumen (mayor, menor, promedio)
function renderResumen() {
  if (estudiantes.length === 0) {
    pMayor.textContent = 'Mayor: –';
    pMenor.textContent = 'Menor: –';
    pPromedio.textContent = 'Promedio: –';
    return;
  }
  const notas = estudiantes.map(e => e.nota);
  const mayor = Math.max(...notas);
  const menor = Math.min(...notas);
  const promedio = (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2);

  pMayor.textContent = `Mayor: ${mayor}`;
  pMenor.textContent = `Menor: ${menor}`;
  pPromedio.textContent = `Promedio: ${promedio}`;
}

// Función para mostrar mensajes
function showMsg(texto, error = false) {
  msg.textContent = texto;
  msg.style.color = error ? 'crimson' : 'inherit';
  setTimeout(() => (msg.textContent = ''), 2000);
}

// Función para escapar caracteres HTML
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[m]));
}
