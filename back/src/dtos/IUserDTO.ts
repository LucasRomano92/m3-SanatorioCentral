export interface IUserResponseDTO {
  id: number;
  name: string;
  email: string;
  birthdate: Date;
  nDni: number;
}
export interface IUserCreateDTO {
  name: string;
  email: string;
  birthdate: Date;
  nDni: number;
  username: string;
  password: string;
}
