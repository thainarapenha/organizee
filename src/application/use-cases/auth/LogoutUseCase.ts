import type { SessionRepository } from "@/domain/repositories/SessionRepository";

export class LogoutUseCase {
  constructor(
    private readonly sessionRepository: SessionRepository,
  ) { }

  async execute(): Promise<void> {
    await this.sessionRepository.clearToken();
  }
}