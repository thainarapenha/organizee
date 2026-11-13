import { api } from "@/infrastructure/api/api";
import type { User } from "@/domain/entities/User";
import type { UserRepository } from "@/domain/repositories/UserRepository";

export class UserRepositoryImpl implements UserRepository {
  async getCurrentUser(): Promise<User> {
    return api.get<User>("/users/me");
  }
}
