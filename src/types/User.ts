export type Role = "Sekum" | "Bendum" | "Master Admin";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}