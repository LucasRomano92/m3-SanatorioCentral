import React from 'react';
import styles from './Home.module.css';
import doctorImage from '../../assets/img/consultorio-medico.jpg'; // usá tu imagen real

function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Bienvenido a Sanatorio Central</h1>
      <p className={styles.subtitle}>Solicitá turnos de forma rápida y segura</p>
      <img src={doctorImage} alt="Recepción médica" className={styles.image} />
    </main>
  );
}

export default Home;
