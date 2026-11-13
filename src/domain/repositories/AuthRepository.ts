import type { User } from "@/domain/entities/User";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthRepository {
  register(data: RegisterData): Promise<User>;
  login(data: LoginData): Promise<string>;
}