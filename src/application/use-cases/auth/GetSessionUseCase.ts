import type { SessionRepository } from "@/domain/repositories/SessionRepository";

export class GetSessionUseCase {
  constructor(
    private readonly sessionRepository: SessionRepository,
  ) { }

  async execute(): Promise<string | null> {
    return this.sessionRepository.getToken();
  }
}