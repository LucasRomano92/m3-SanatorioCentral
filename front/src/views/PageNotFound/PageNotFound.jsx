import React from 'react';
import styles from './PageNotFound.module.css';
import { Link } from 'react-router-dom';

function PageNotFound() {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>404 - Página no encontrada</h1>
      <p className={styles.message}>
        Lo sentimos, la página que estás buscando no existe o fue movida.
      </p>
      <Link to="/" className={styles.link}>
        Volver al inicio
      </Link>
    </section>
  );
}

export default PageNotFound;
