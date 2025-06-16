import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || 'development';

export const DB_HOST: string = String(process.env.DB_HOST);
export const DB_PORT: number = Number(process.env.DB_PORT);
export const DB_USERNAME: string = String(process.env.DB_USERNAME);
export const DB_PASSWORD: string = String(process.env.DB_PASSWORD);
export const DB_NAME: string = String(process.env.DB_NAME);

// Puedes agregar más exportaciones según sea necesario
