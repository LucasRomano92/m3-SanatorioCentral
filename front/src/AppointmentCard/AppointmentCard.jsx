import React from 'react';
import styles from './AppointmentCard.module.css';
import axios from 'axios';

function AppointmentCard({ appointment, onCancel }) {
  const handleCancel = async () => {
    try {
      await axios.put(`http://localhost:3000/appointments/cancel/${appointment.id}`);
      alert('Turno cancelado');
      if (onCancel) onCancel(appointment.id);
    } catch (error) {
      console.error('Error al cancelar turno:', error);
      alert('No se pudo cancelar el turno');
    }
  };

  // Formatear fecha
  const dateObj = new Date(appointment.date);
  const formattedDate = dateObj.toISOString().split('T')[0];

  // Formatear hora desde appointment.time (ej: "8:5" → "08:05")
  const pad = (value) => value.toString().padStart(2, '0');

  let formattedTime = appointment.time;
  if (formattedTime && formattedTime.includes(':')) {
    const [hour, minute] = formattedTime.split(':');
    formattedTime = `${pad(hour)}:${pad(minute)}`;
  }

  return (
    <div className={styles.card}>
      <p><strong>Fecha:</strong> {formattedDate}</p>
      <p><strong>Hora:</strong> {formattedTime}</p>
      <p>
        <strong>Estado:</strong>{' '}
        <span className={appointment.status === 'active' ? styles.statusActive : styles.statusCancelled}>
          {appointment.status === 'active' ? 'Activo' : 'Cancelado'}
        </span>
      </p>

      {appointment.status === 'active' && (
        <button onClick={handleCancel} className={styles.cancelButton}>
          Cancelar
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
