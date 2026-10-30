import { api } from "@/infrastructure/api/api";
import type { User } from "@/domain/entities/User";
import type {
  AuthRepository,
  LoginData,
  RegisterData,
} from "@/domain/repositories/AuthRepository";

interface RegisterResponse {
  user: User;
}

interface LoginResponse {
  token: string;
}

export class AuthRepositoryImpl implements AuthRepository {
  async register(data: RegisterData): Promise<User> {
    const response = await api.post<RegisterResponse>(
      "/auth/register",
      data,
      { authenticated: false },
    );

    return response.user;
  }

  async login(data: LoginData): Promise<string> {
    const response = await api.post<LoginResponse>(
      "/auth/login",
      data,
      { authenticated: false },
    );

    return response.token;
  }
}