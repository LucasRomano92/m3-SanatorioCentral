import React, { useState } from 'react';
import styles from './Register.module.css';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthdate: '',
    nDni: '',
    username: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.birthdate.trim() &&
      formData.nDni.trim() &&
      formData.username.trim() &&
      formData.password.trim()
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3000/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('🎉 Registro exitoso. Ya podés iniciar sesión.');
        setFormData({
          name: '',
          email: '',
          birthdate: '',
          nDni: '',
          username: '',
          password: '',
        });
      } else {
        const data = await response.json();
        setMessage(`⚠️ ${data.message || 'Registro fallido'}`);
      }
    } catch {
      setMessage('❌ Error de conexión con el servidor.');
    }

    setLoading(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Register</h2>
      <p>Signup now and get full access to our app.</p>

      <input
        className={styles.input}
        type="text"
        name="name"
        placeholder="Full name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        className={styles.input}
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
      />

      <input
        className={styles.input}
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        className={styles.input}
        type="date"
        name="birthdate"
        placeholder="Birthdate"
        value={formData.birthdate}
        onChange={handleChange}
      />

      <input
        className={styles.input}
        type="text"
        name="nDni"
        placeholder="DNI"
        value={formData.nDni}
        onChange={handleChange}
      />

      <input
        className={styles.input}
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      <button
        className={styles.submit}
        type="submit"
        disabled={!isFormValid() || loading}
      >
        {loading ? 'Enviando...' : 'Submit'}
      </button>

      {message && <p>{message}</p>}

      
    </form>
  );
}

export default Register;
