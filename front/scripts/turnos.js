const token = localStorage.getItem('token');
const usuarioId = localStorage.getItem('usuarioId');

if (!token || !usuarioId) {
  alert('Debés iniciar sesión primero.');
  window.location.href = 'index.html';
}

// Reservar turno
document.getElementById('form-turno').addEventListener('submit', async (e) => {
  e.preventDefault();

  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;

  try {
    const res = await fetch('http://localhost:3001/api/turnos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ usuarioId, fecha, hora })
    });

    const data = await res.json();
    document.getElementById('mensaje-turno').innerText = data.mensaje;
    if (res.ok) {
      cargarTurnos();
    }

  } catch (error) {
    console.error('Error al reservar turno:', error);
  }
});

// Cargar lista de turnos
async function cargarTurnos() {
  try {
    const res = await fetch(`http://localhost:3001/api/turnos/usuario/${usuarioId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await res.json();
    const lista = document.getElementById('lista-turnos');
    lista.innerHTML = '';

    data.turnos.forEach(turno => {
      const li = document.createElement('li');
      li.innerHTML = `
        ${turno.fecha.split('T')[0]} ${turno.hora} - Estado: ${turno.estado}
        ${turno.estado === 'activo' ? `<button onclick="cancelarTurno('${turno._id}')">Cancelar</button>` : ''}
      `;
      lista.appendChild(li);
    });

  } catch (error) {
    console.error('Error al cargar turnos:', error);
  }
}

// Cancelar turno
async function cancelarTurno(id) {
  if (!confirm('¿Seguro que querés cancelar este turno?')) return;

  try {
    const res = await fetch(`http://localhost:3001/api/turnos/${id}/cancelar`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await res.json();
    alert(data.mensaje);
    cargarTurnos();

  } catch (error) {
    console.error('Error al cancelar turno:', error);
  }
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = 'index.html';
}

// Cargar al entrar
cargarTurnos();
