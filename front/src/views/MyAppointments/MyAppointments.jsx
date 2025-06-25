import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './MyAppointments.module.css';
import AppointmentCard from '../../AppointmentCard/AppointmentCard';
import AppointmentForm from '../../components/AppointmentForm/AppointmentForm';
import axios from 'axios';
import { useUser } from '../../context/UserContext';

function MyAppointments() {
  const { user, setUser } = useUser();
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // console.log("User cargado:", user);

    const fetchAppointments = async () => {
      if (!user?.id) {
        console.warn("No hay user.id disponible para buscar turnos");
        return;
      }

      // console.log("Llamando a /user/:id con ID:", user.id);

      try {
        const response = await axios.get(`http://localhost:3000/user/${user.id}`);
        // console.log("Respuesta de backend:", response.data);

        // Intentamos leer desde response.data.data.appointments
        const updatedAppointments =
          response.data.appointments || // por si viene directo
          response.data.data?.appointments || // por si viene como data.data
          [];

        // console.log("Turnos recibidos:", updatedAppointments);

        setAppointments(updatedAppointments);

        const updatedUser = { ...user, appointments: updatedAppointments };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      } catch (err) {
        console.error("Error al obtener turnos:", err);
        setError('Ocurrió un error al solicitar sus turnos');
      } finally {
        setLoading(false);
      }
    };

    if (!user) {
      const stored = localStorage.getItem('user');
      if (stored) {
        const parsedUser = JSON.parse(stored);
        setUser(parsedUser);
        fetchAppointments(parsedUser); // llamamos con el user completo
      } else {
        navigate('/login');
      }
    } else {
      fetchAppointments();
    }
  }, [user?.id]);

  const handleAppointmentSubmit = async (data) => {
    if (!user || !user.id) {
      alert('Usuario no logueado');
      return;
    }

    const payload = {
      date: data.date,
      time: data.time,
      userId: user.id
    };

    try {
      await axios.post('http://localhost:3000/appointments/schedule', payload);
      alert('Turno creado con éxito');
      await new Promise(res => setTimeout(res, 100)); // espera breve
      const refreshed = await axios.get(`http://localhost:3000/user/${user.id}`);
      const updatedAppointments = refreshed.data.appointments || refreshed.data.data?.appointments || [];
      setAppointments(updatedAppointments);
      const updatedUser = { ...user, appointments: updatedAppointments };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error(err);
      alert('Error al crear el turno');
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:3000/appointments/${id}/cancel`);
      alert('Turno cancelado');
      const refreshed = await axios.get(`http://localhost:3000/user/${user.id}`);
      const updatedAppointments = refreshed.data.appointments || refreshed.data.data?.appointments || [];
      setAppointments(updatedAppointments);
      const updatedUser = { ...user, appointments: updatedAppointments };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error(err);
      alert('Error al cancelar turno');
    }
  };

  return (
    <main className={styles.myAppointmentsContainer}>
      <h2>Appointments</h2>
      <AppointmentForm onSubmit={handleAppointmentSubmit} />
      <div className={styles.appointmentList}>
        {loading ? (
          <h3>Cargando...</h3>
        ) : error ? (
          <h3>{error}</h3>
        ) : appointments.length === 0 ? (
          <h3>No tenés turnos cargados</h3>
        ) : (
          appointments.map((appoint) => (
            <AppointmentCard
              key={appoint.id}
              appointment={appoint}
              onCancel={() => handleCancel(appoint.id)}
            />
          ))
        )}
      </div>
    </main>
  );
}

export default MyAppointments;
