import type { User } from "@/domain/entities/User";

export interface UserRepository {
  getCurrentUser(): Promise<User>;
}
