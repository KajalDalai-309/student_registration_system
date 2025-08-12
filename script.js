// script.js - validation, localStorage CRUD, dynamic scrollbar
const form = document.getElementById('studentForm');
const tbody = document.getElementById('studentsTbody');
const listWrap = document.getElementById('listWrap');
const saveBtn = document.getElementById('saveBtn');
const resetBtn = document.getElementById('resetBtn');
let editIndex = -1;
const LS_KEY = 'students_v1';

// Helpers - validation
function isAlpha(str){ return /^[A-Za-z ]+$/.test(str.trim()); }
function isNumeric(str){ return /^[0-9]+$/.test(str); }
function validEmail(str){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str); }

// Load from localStorage
function load(){ 
  const raw = localStorage.getItem(LS_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Save to localStorage
function save(list){
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

// Render table
function render(){
  const list = load();
  tbody.innerHTML = '';
  if(list.length === 0){
    tbody.innerHTML = '<tr><td colspan="5" class="students-empty">No students registered yet.</td></tr>';
  } else {
    list.forEach((s, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${escapeHtml(s.name)}</td>
        <td>${escapeHtml(s.studentId)}</td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.contact)}</td>
        <td>
          <button class="action-btn edit" data-i="${i}">Edit</button>
          <button class="action-btn delete" data-i="${i}">Delete</button>
        </td>`;
      tbody.appendChild(tr);
    });
  }
  // dynamic vertical scrollbar: enable overflow if content bigger than container
  requestAnimationFrame(()=>{
    if(listWrap.scrollHeight > listWrap.clientHeight) listWrap.style.overflowY = 'auto';
    else listWrap.style.overflowY = 'hidden';
  });
  attachRowEvents();
}

// Escape to avoid accidental HTML injection
function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// Attach edit/delete listeners
function attachRowEvents(){
  document.querySelectorAll('.edit').forEach(btn=> btn.onclick = onEdit);
  document.querySelectorAll('.delete').forEach(btn=> btn.onclick = onDelete);
}

function onEdit(e){
  const i = Number(e.currentTarget.dataset.i);
  const list = load();
  const s = list[i];
  document.getElementById('name').value = s.name;
  document.getElementById('studentId').value = s.studentId;
  document.getElementById('email').value = s.email;
  document.getElementById('contact').value = s.contact;
  saveBtn.textContent = 'Update Student';
  editIndex = i;
  window.scrollTo({top:0,behavior:'smooth'});
}

function onDelete(e){
  const i = Number(e.currentTarget.dataset.i);
  const list = load();
  if(!confirm('Are you sure you want to delete this record?')) return;
  list.splice(i,1);
  save(list);
  render();
}

// Form submit - add or update
form.addEventListener('submit', function(ev){
  ev.preventDefault();
  const name = form.name.value.trim();
  const studentId = form.studentId.value.trim();
  const email = form.email.value.trim();
  const contact = form.contact.value.trim();

  // Validation
  if(!name || !studentId || !email || !contact){
    alert('Please fill all fields.'); return;
  }
  if(!isAlpha(name)){ alert('Name should contain only letters and spaces.'); return; }
  if(!isNumeric(studentId)){ alert('Student ID should contain only numbers.'); return; }
  if(!validEmail(email)){ alert('Please enter a valid email address.'); return; }
  if(!isNumeric(contact) || contact.length < 10){ alert('Contact should be numeric and at least 10 digits.'); return; }

  const list = load();

  // prevent duplicate empty row and duplicate studentId
  if(editIndex === -1){
    if(list.some(s => s.studentId === studentId)){
      if(!confirm('Student ID already exists. Do you want to add duplicate?')) return;
    }
    list.push({name, studentId, email, contact});
  } else {
    // update
    list[editIndex] = {name, studentId, email, contact};
    editIndex = -1;
    saveBtn.textContent = 'Add Student';
  }

  save(list);
  form.reset();
  render();
});

// Reset handler
resetBtn.onclick = ()=>{ form.reset(); editIndex = -1; saveBtn.textContent = 'Add Student'; }

// Initialize render
render();

// Make sure dynamic scrollbar updates on window resize or storage change (multiple tabs)
window.addEventListener('resize', render);
window.addEventListener('storage', render);