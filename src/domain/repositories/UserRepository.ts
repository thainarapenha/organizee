import type { User } from "@/domain/entities/User";

export interface UserRepository {
  getCurrentUser(): Promise<User>;
  changePassword(currentPassword: string, newPassword: string): Promise<void>;
}
