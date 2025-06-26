import React, { useState } from 'react';
import { validateAppointment } from '../../helpers/validateAppointments.js';
import styles from './AppointmentForm.module.css'; // nuevo CSS

function AppointmentForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    date: '',
    time: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateAppointment(formData.date, formData.time);
    if (errors.length > 0) {
      alert(errors.join('\n'));
      return;
    }

    onSubmit(formData);
    setFormData({ date: '', time: '' });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Solicitar Turno</h2>

      <label className={styles.label}>Fecha:</label>
      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
        className={styles.input}
      />

      <label className={styles.label}>Hora:</label>
      <input
        type="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        required
        className={styles.input}
      />

      <button type="submit" className={styles.button}>Crear Turno</button>
    </form>
  );
}

export default AppointmentForm;
