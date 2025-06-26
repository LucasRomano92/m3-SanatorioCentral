import React from 'react';
import styles from './About.module.css';

function About() {
  return (
    <section className={styles.aboutContainer}>
      <h1 className={styles.title}>Sobre Sanatorio Central</h1>
      <p className={styles.paragraph}>
        En Sanatorio Central nos comprometemos con la salud y el bienestar de nuestra comunidad.
        Nuestro equipo médico ofrece atención de calidad con calidez humana, integrando tecnología
        de última generación con profesionales altamente capacitados.
      </p>
      <p className={styles.paragraph}>
        Nuestra plataforma digital permite a los pacientes gestionar sus turnos de manera rápida,
        segura y eficiente, mejorando la experiencia de atención en cada etapa.
      </p>
    </section>
  );
}

export default About;
