import { api } from "@/infrastructure/api/api";
import type { User } from "@/domain/entities/User";
import type { UserRepository } from "@/domain/repositories/UserRepository";

export class UserRepositoryImpl implements UserRepository {
  async getCurrentUser(): Promise<User> {
    return api.get<User>("/users/me");
  }

  async changePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    await api.patch<void>(
      "/users/me/password",
      { currentPassword, newPassword },
    );
  }
}
