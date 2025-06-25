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

  return (
    <div className={styles.card}>
      <p><strong>Fecha:</strong> {appointment.date}</p>
      <p><strong>Hora:</strong> {appointment.time}</p>
      <p><strong>Estado:</strong> {appointment.status}</p>

      {appointment.status !== 'cancelled' && (
        <button onClick={handleCancel} className={styles.cancelButton}>
          Cancelar
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
