// Hardcoded admin credentials (as you requested)
const HARD_ADMIN = { username: 'Sania', password: 'Sania123' };

document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const role = document.getElementById('role').value;
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (role === 'admin') {
    if (username === HARD_ADMIN.username && password === HARD_ADMIN.password) {
      Swal.fire({ icon: 'success', title: 'Welcome Admin, Sania', timer: 900, showConfirmButton: false })
        .then(() => window.location.href = 'dashboard.html');
    } else {
      Swal.fire({ icon: 'error', title: 'Invalid admin credentials' });
    }
    return;
  }

  // non-admin roles - placeholder: will be connected to backend later
  try {
    const res = await fetch('http://localhost:5000/api/users');
    if (!res.ok) throw new Error('Backend unreachable');
    Swal.fire({ icon: 'success', title: 'Login OK', text: 'Redirecting...', timer: 800, showConfirmButton: false })
      .then(() => window.location.href = 'dashboard.html');
  } catch (err) {
    Swal.fire({ icon: 'error', title: 'Server not reachable', text: err.message });
  }
});
