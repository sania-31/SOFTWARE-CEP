const socket = io('http://localhost:5000');
const chatBox = document.getElementById('chatBox');

function showMessage(msg){
  if (!chatBox) return;
  const el = document.createElement('div');
  el.classList.add('chat-row');
  el.innerHTML = `<div class="chat-meta">${new Date(msg.time).toLocaleString()} • <strong>${msg.sender}</strong> (${msg.role})</div>
                  <div class="chat-text">${msg.message}</div>`;
  chatBox.appendChild(el);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function loadExisting(){
  try {
    const r = await fetch('http://localhost:5000/api/chat');
    const list = await r.json();
    chatBox.innerHTML='';
    list.forEach(m => showMessage(m));
  } catch(e){console.error(e);}
}

// Listen for real-time
socket.on('newMessage', (m) => {
  showMessage(m);
});

// load on start
loadExisting();
