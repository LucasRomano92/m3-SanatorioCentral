import React from 'react';
import styles from './Contact.module.css';

function Contact() {
  return (
    <section className={styles.contactContainer}>
      <h1 className={styles.title}>Contacto</h1>

      <p className={styles.paragraph}>
        Para consultas o más información sobre nuestros servicios, podés comunicarte con nosotros a través de los siguientes medios:
      </p>

      <ul className={styles.list}>
        <li><strong>Teléfono:</strong> (011) 1234-5678</li>
        <li><strong>Email:</strong> info@sanatoriocentral.com</li>
        <li><strong>Dirección:</strong> Av. Salud 1234, Buenos Aires</li>
      </ul>

      <p className={styles.paragraph}>
        También podés acercarte personalmente o usar nuestro sistema de turnos online.
      </p>
    </section>
  );
}

export default Contact;
