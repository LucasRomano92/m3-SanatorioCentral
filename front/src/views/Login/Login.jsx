import React, { useState } from 'react';
import axios from 'axios';
import styles from './Login.module.css';
import validateLogin from '../../helpers/validateLogin.js'; // ⚠️ Ajustá la ruta
import { useUser } from '../../context/UserContext.jsx';
import { useNavigate } from 'react-router-dom';


function Login() {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const [formData, setFormData] = useState({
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
    setErrors(validateLogin(updatedForm));
  };

  const isFormValid = () => Object.keys(errors).length === 0;

  const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validateLogin(formData);
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setLoading(true);
  setMessage('');

  try {
    const response = await axios.post('http://localhost:3000/users/login', formData);
    const loggedUser = response.data.user;

    localStorage.setItem('user', JSON.stringify(loggedUser));

    const turnsResponse = await axios.get(`http://localhost:3000/user/${loggedUser.id}`);
    const fullUser = {
      ...loggedUser,
      appointments: turnsResponse.data.appointments || []
    };

    localStorage.setItem('user', JSON.stringify(fullUser));
    setUser(fullUser);

    setMessage('✅ Login exitoso');
    navigate('/myappointments'); // ⬅️ redirige tras login exitoso
  } catch (error) {
    if (error.response?.data?.message) {
      setMessage(`⚠️ ${error.response.data.message}`);
    } else {
      setMessage('❌ Error de conexión con el servidor');
    }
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
        {errors.username && <p className={styles.error}>{errors.username}</p>}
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
        {errors.password && <p className={styles.error}>{errors.password}</p>}
      </div>

      <button
        className={styles.submit}
        type="submit"
        disabled={!isFormValid() || loading}
      >
        {loading ? 'Ingresando...' : 'Log in'}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default Login;
