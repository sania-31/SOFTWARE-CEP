const sessionsTable = document.getElementById('sessionsTable');
const addBtn = document.getElementById('addSession');

async function loadSessions(){
  try {
    const r = await fetch('http://localhost:5000/api/sessions');
    const list = await r.json();
    if (!sessionsTable) return;
    sessionsTable.innerHTML = '';
    list.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
      <td>${s._id}</td>
      <td>${s.name}</td>
      <td>${s.instructor}</td>
      <td>${s.language}</td>
      <td>${s.status}</td>
      <td>
        <button class="btn-side" onclick="endSession('${s._id}')">${s.status==='live'?'End':'Ended'}</button>
      </td>`;
      sessionsTable.appendChild(tr);
    });
  } catch (e) { console.error(e); }
}

async function addSession(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const instructor = document.getElementById('instructor').value.trim();
  const language = document.getElementById('language').value.trim();
  if (!name || !instructor || !language) return alert('Fill all fields');
  await fetch('http://localhost:5000/api/sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, instructor, language })
  });
  document.getElementById('name').value='';
  document.getElementById('instructor').value='';
  document.getElementById('language').value='';
  loadSessions();
}

async function endSession(id){
  await fetch(`http://localhost:5000/api/sessions/${id}/end`, { method: 'PATCH' });
  loadSessions();
}

if (addBtn) addBtn.addEventListener('click', addSession);
document.addEventListener('DOMContentLoaded', loadSessions);
