import React, { useEffect } from 'react';
import { useState } from 'react';
import styles from "./MyAppointments.module.css"
import AppointmentCard from '../../AppointmentCard/AppointmentCard';
import axios from 'axios';

function MyAppointments () {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState (false);

    const getAppointments = async () => {
        setLoading (true);
        try {
     const response = await  axios.get("http://localhost:3000/appointments");
     setAppointments (response.data.data)
        } catch (error) {
        console.error(error);
        setError ("Ocurrio un error al solicitar sus turnos" )
        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        getAppointments();
    }, []);
    
return (
<main className={styles.myAppointmentsContainer}>
  <h2>Appointments</h2>
  <div className={styles.appointmentList}>
    {!appointments.length ? (
      <h3>Cargando...</h3>
    ) : error ? (
      <h3>{error}</h3>
    ) : (
      Array.isArray(appointments) &&
      appointments.map((appoint) => (
        <AppointmentCard key={appoint.id} appointment={appoint} />
      ))
    )}
  </div>
</main>
);
}
export default MyAppointments;
