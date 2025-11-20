const userTable = document.getElementById('userTable');

async function loadUsers(){
  try {
    const r = await fetch('http://localhost:5000/api/users');
    const users = await r.json();
    if (!userTable) return;
    userTable.innerHTML = '';
    users.forEach(u => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${u.username}</td>
        <td>${u.email || '-'}</td>
        <td>${u.blocked ? '<span class="status-offline">Blocked</span>' : '<span class="status-online">Active</span>'}</td>
        <td>
          <button class="btn-side" onclick="toggleBlock('${u._id}')">${u.blocked ? 'Unblock' : 'Block'}</button>
          <button class="btn-side" onclick="deleteUser('${u._id}')">Delete</button>
        </td>`;
      userTable.appendChild(tr);
    });
  } catch (e) { console.error(e); }
}

async function toggleBlock(id){
  try {
    await fetch(`http://localhost:5000/api/users/${id}/block`, { method: 'PATCH' });
    loadUsers();
  } catch(e){ console.error(e); }
}

async function deleteUser(id){
  if (!confirm('Delete user?')) return;
  await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
  loadUsers();
}

if (document.readyState !== 'loading') loadUsers();
else document.addEventListener('DOMContentLoaded', loadUsers);
