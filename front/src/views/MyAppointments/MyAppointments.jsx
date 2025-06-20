import { useState } from 'react';
import styles from "./MyAppointments.module.css"
import { appointmentsData } from '../../helpers/MyAppointments';
import AppointmentCard from '../../AppointmentCard/AppointmentCard';
function MyAppointments () {
    const [appointments, setAppointments] = useState(appointmentsData);
    console.log(appointments);
    
return (
<main className={styles.myAppointmentsContainer}>

<h2>Appointments</h2>
<div className={styles.appointmentList}>
    {appointments.map((appointments)=> (
   <AppointmentCard key={appointments.id} appointment={appointments} />
    ))}
</div>
</main>
)
}

export default MyAppointments;