import React, { useState } from 'react';
import axios from 'axios';
import styles from './Register.module.css';
import validateRegister from '../../helpers/validateRegister.js'; // ⚠️ Acordate de ajustar el path real

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthdate: '',
    nDni: '',
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);
    setErrors(validateRegister(updatedForm));
  };

  const isFormValid = () => Object.keys(errors).length === 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegister(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      await axios.post('http://localhost:3000/user/register', formData);

      setMessage('🎉 Registro exitoso. Ya podés iniciar sesión.');
      setFormData({
        name: '',
        email: '',
        birthdate: '',
        nDni: '',
        username: '',
        password: '',
      });
      setErrors({});
    } catch (error) {
      if (error.response?.data?.message) {
        setMessage(`⚠️ ${error.response.data.message}`);
      } else {
        setMessage('❌ Error de conexión con el servidor.');
      }
    }

    setLoading(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Register</h2>
      <p>Registrate para tener acceso a nuestra app.</p>

      <input
        className={styles.input}
        type="text"
        name="name"
        placeholder="Full name"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p className={styles.error}>{errors.name}</p>}

      <input
        className={styles.input}
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
      />
      {errors.username && <p className={styles.error}>{errors.username}</p>}

      <input
        className={styles.input}
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && <p className={styles.error}>{errors.email}</p>}

      <input
        className={styles.input}
        type="date"
        name="birthdate"
        placeholder="Birthdate"
        value={formData.birthdate}
        onChange={handleChange}
      />
      {errors.birthdate && <p className={styles.error}>{errors.birthdate}</p>}

      <input
        className={styles.input}
        type="text"
        name="nDni"
        placeholder="DNI"
        value={formData.nDni}
        onChange={handleChange}
      />
      {errors.nDni && <p className={styles.error}>{errors.nDni}</p>}

      <input
        className={styles.input}
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />
      {errors.password && <p className={styles.error}>{errors.password}</p>}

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
