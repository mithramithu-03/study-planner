const get = id => document.getElementById(id);
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
get('today').textContent = new Date().toDateString();

// days remaining for the exam
function countdown() {
  const value = get('exam').value;
  if (!value) return;
  const days = Math.round((new Date(value + 'T00:00') - new Date().setHours(0, 0, 0, 0)) / 86400000);
  get('left').textContent = days >= 0 ? days + ' days left' : 'That date is over';
  localStorage.setItem('exam', value);
}

// draw the task list
function show() {
  const word = get('find').value.toLowerCase();
  get('list').innerHTML = '';
  tasks.forEach((t, i) => {
    if (!t.name.toLowerCase().includes(word)) return;
    const li = document.createElement('li');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = t.done;
    box.onchange = () => { t.done = box.checked; save(); };
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => { tasks.splice(i, 1); save(); };
    li.append(box, ' ' + t.name, del);
    get('list').append(li);
  });
}

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  const done = tasks.filter(t => t.done).length;
  get('bar').max = tasks.length || 1;
  get('bar').value = done;
  get('status').textContent = done + ' of ' + tasks.length + ' finished';
  show();
}

get('form').onsubmit = e => {
  e.preventDefault();
  tasks.push({ name: get('task').value, done: false });
  get('form').reset();
  save();
};
get('find').oninput = show;
get('exam').onchange = countdown;
get('exam').value = localStorage.getItem('exam') || '';
countdown();
save();
