export function validateAppointment(date, time) {
  const selectedDate = new Date(`${date}T${time}`);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // reset hora actual

  const errors = [];

  // Fin de semana
  const dayOfWeek = selectedDate.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    errors.push('No se pueden reservar turnos los fines de semana (sábado o domingo).');
  }

  // Mismo día
  if (selectedDate.toDateString() === today.toDateString()) {
    errors.push('No se puede reservar turno el mismo día.');
  }

  // Rango horario (7:30 a 17:00)
  const hour = selectedDate.getHours();
  const minutes = selectedDate.getMinutes();
  const timeInMinutes = hour * 60 + minutes;

  const minTime = 7 * 60 + 30;  // 7:30 AM
  const maxTime = 17 * 60;     // 17:00 PM

  if (timeInMinutes < minTime || timeInMinutes > maxTime) {
    errors.push('El horario del turno debe ser entre las 07:30 y las 17:00.');
  }

  return errors;
}
