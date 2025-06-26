import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import { useUser } from '../../context/UserContext';

function Navbar() {
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setTimeout(() => {
      navigate('/'); // 🔁 Asegura redirección después del cambio de estado
    }, 0);
  };

  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li><Link to="/" className={styles.link}>Inicio</Link></li>

        {!user && (
          <>
            <li><Link to="/login" className={styles.link}>Login</Link></li>
            <li><Link to="/register" className={styles.link}>Registro</Link></li>
          </>
        )}

        <li><Link to="/about" className={styles.link}>About</Link></li>
        <li><Link to="/contact" className={styles.link}>Contact</Link></li>

        {user && (
          <>
            <li><Link to="/myappointments" className={styles.link}>Mis Turnos</Link></li>
            <li>
              <button
                onClick={handleLogout}
                className={styles.navLink}   style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
