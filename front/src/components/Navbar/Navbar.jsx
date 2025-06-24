import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css'; // opcional si usás estilos

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.link}>Inicio</Link>
        </li>
        <li>
          <Link to="/login" className={styles.link}>Login</Link>
        </li>
        <li>
          <Link to="/register" className={styles.link}>Registro</Link>
        </li>
         <li>
          <Link to="/about" className={styles.link}>About</Link>
        </li>
         <li>
          <Link to="/contact" className={styles.link}>Contact</Link>
        </li>
        <li>
         <Link to="/myappointments" className={styles.link}>Mis Turnos</Link>
         </li>

      </ul>
    </nav>
  );
}

export default Navbar;
