import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum AppointmentStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
}

@Entity({ name: 'appointments' })  // corregí también el nombre de la tabla
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string; // o Date si preferís manejarlo como objeto Date

  @Column({
    type: 'enum',
    enum: AppointmentStatus,
    default: AppointmentStatus.ACTIVE
  })
  status: AppointmentStatus;
}
