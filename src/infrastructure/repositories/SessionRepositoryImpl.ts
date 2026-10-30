import { tokenStorage } from "@/infrastructure/storage/tokenStorage";
import type { SessionRepository } from "@/domain/repositories/SessionRepository";

export class SessionRepositoryImpl implements SessionRepository {
  async getToken(): Promise<string | null> {
    return tokenStorage.get();
  }

  async saveToken(token: string): Promise<void> {
    await tokenStorage.save(token);
  }

  async clearToken(): Promise<void> {
    await tokenStorage.remove();
  }
}