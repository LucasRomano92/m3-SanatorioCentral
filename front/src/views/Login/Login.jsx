import React, { useState } from 'react';
import styles from './Login.module.css';

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid = () => {
    return formData.username.trim() && formData.password.trim();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3001/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Login exitoso');
        localStorage.setItem('user', JSON.stringify(data));
      } else {
        setMessage(`⚠️ ${data.message || 'Credenciales incorrectas'}`);
      }
    } catch (error) {
      console.error(error);
      setMessage('❌ Error de conexión con el servidor');
    }

    setLoading(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles["input-span"]}>
        <label className={styles.label} htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          id="username"
          placeholder="Tu usuario"
          value={formData.username}
          onChange={handleChange}
        />
      </div>

      <div className={styles["input-span"]}>
        <label className={styles.label} htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="Tu contraseña"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <button className={styles.submit} type="submit" disabled={!isFormValid() || loading}>
        {loading ? 'Ingresando...' : 'Log in'}
      </button>

      {message && <p>{message}</p>}

      
    </form>
  );
}

export default Login;
