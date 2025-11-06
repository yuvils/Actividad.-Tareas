/* script.js — Lógica de la To-Do list
  Funcionalidades: agregar, validar, eliminar, marcar completadas, contador, filtros, localStorage, modo tema
*/

const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const tasksList = document.getElementById('tasksList');
const feedback = document.getElementById('feedback');
const totalCount = document.getElementById('totalCount');
const pendingCount = document.getElementById('pendingCount');
const filters = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const themeToggle = document.getElementById('themeToggle');

let tasks = []; // {id, text, completed}
let currentFilter = 'all';

/* --- Persistencia --- */
function save() {
  localStorage.setItem('todo_tasks_v1', JSON.stringify(tasks));
}
function load(){
  const raw = localStorage.getItem('todo_tasks_v1');
  tasks = raw ? JSON.parse(raw) : [];
}

/* --- Utilidades --- */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

/* --- Render --- */
function render() {
  tasksList.innerHTML = '';
  const shown = tasks.filter(t => {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'pending') return !t.completed;
    if (currentFilter === 'completed') return t.completed;
  });

  shown.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    const left = document.createElement('div');
    left.className = 'task-left';

    const checkbox = document.createElement('button');
    checkbox.className = 'checkbox' + (task.completed ? ' checked' : '');
    checkbox.setAttribute('aria-label', task.completed ? 'Marcar como pendiente' : 'Marcar como completada');
    checkbox.addEventListener('click', () => toggleComplete(task.id));
    checkbox.innerHTML = task.completed ? '✓' : '';

    const span = document.createElement('div');
    span.className = 'task-text' + (task.completed ? ' completed' : '');
    span.textContent = task.text;
    span.title = task.text;

    // doble click para editar
    span.addEventListener('dblclick', () => editTask(task.id));

    left.appendChild(checkbox);
    left.appendChild(span);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.setAttribute('aria-label', 'Eliminar tarea');
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.addEventListener('click', () => removeTask(task.id));

    actions.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(actions);

    tasksList.appendChild(li);
  });

  totalCount.textContent = tasks.length;
  pendingCount.textContent = tasks.filter(t => !t.completed).length;
  save();
}

/* --- Operaciones --- */
function addTask(text){
  const trimmed = text.trim();
  if (!trimmed) {
    showFeedback('No se permiten tareas vacías.');
    return;
  }
  tasks.unshift({id: uid(), text: trimmed, completed:false});
  input.value = '';
  showFeedback('Tarea agregada ✓', 'ok');
  render();
}

function removeTask(id){
  tasks = tasks.filter(t => t.id !== id);
  render();
}

function toggleComplete(id){
  tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
  render();
}

function editTask(id){
  const t = tasks.find(x=>x.id===id);
  if(!t) return;
  const newText = prompt('Editar tarea:', t.text);
  if(newText === null) return; // cancel
  const trimmed = newText.trim();
  if(!trimmed){showFeedback('La tarea no puede quedar vacía.'); return}
  t.text = trimmed;
  render();
}

function clearCompleted(){
  tasks = tasks.filter(t => !t.completed);
  render();
}

/* --- Filtros --- */
filters.forEach(btn => btn.addEventListener('click', (e)=>{
  filters.forEach(b=>b.classList.remove('active'));
  e.currentTarget.classList.add('active');
  currentFilter = e.currentTarget.dataset.filter;
  render();
}));

/* --- Feedback --- */
let feedbackTimeout;
function showFeedback(msg, type='error'){
  feedback.textContent = msg;
  clearTimeout(feedbackTimeout);
  feedbackTimeout = setTimeout(()=>{ feedback.textContent = '' }, 2500);
}

/* --- Form --- */
form.addEventListener('submit', e => {
  e.preventDefault();
  addTask(input.value);
});

/* --- Clear Completed --- */
clearCompletedBtn.addEventListener('click', ()=>{
  clearCompleted();
});

/* --- Theme toggle --- */
function applyTheme(theme){
  if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
}

themeToggle.addEventListener('click', ()=>{
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
  themeToggle.setAttribute('aria-pressed', String(!isDark));
  // save pref
  localStorage.setItem('todo_theme_v1', isDark ? 'light' : 'dark');
});

/* --- Iniciar --- */
function init(){
  load();
  // cargar tema
  const savedTheme = localStorage.getItem('todo_theme_v1') || 'light';
  applyTheme(savedTheme);
  themeToggle.setAttribute('aria-pressed', savedTheme === 'dark');
  render();
}

init();
