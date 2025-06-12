// REGISTRO
document.getElementById('form-registro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('reg-nombre').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const fechaNacimiento = document.getElementById('reg-fechaNacimiento').value;

  try {
    const res = await fetch('http://localhost:3001/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password, fechaNacimiento })
    });

    const data = await res.json();
    document.getElementById('mensaje-registro').innerText = data.mensaje;

  } catch (error) {
    document.getElementById('mensaje-registro').innerText = 'Error al registrarse';
    console.error(error);
  }
});

// LOGIN
document.getElementById('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const res = await fetch('http://localhost:3001/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    document.getElementById('mensaje-login').innerText = data.mensaje;

    if (res.ok && data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuarioId', data.usuario.id);
      setTimeout(() => {
        window.location.href = 'turnos.html';
      }, 1500);
    }

  } catch (error) {
    document.getElementById('mensaje-login').innerText = 'Error al iniciar sesión';
    console.error(error);
  }
});
