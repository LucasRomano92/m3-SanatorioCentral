import React from "react";
import styles from "./AppointmentCard.module.css";

function AppointmentCard({ appointment }) {
  const { date, time, status } = appointment;

  return (
    <div className={styles.appointmentCardContainer}>
      <p>
        <strong>Date:</strong> {date}
      </p>
      <p>
        <strong>Time:</strong> {time}
      </p>

      <div className={styles.statusContainer}>
        <span
          className={status === "active" ? styles.active : styles.cancelled}
        >
          {status}
        </span>
        {status == "active" && <button className={styles.cancelButton}>Cancel</button>}
      </div>
      </div>
  );
};

export default AppointmentCard;
