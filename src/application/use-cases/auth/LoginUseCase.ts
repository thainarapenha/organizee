import type { AuthRepository, LoginData } from "@/domain/repositories/AuthRepository";
import type { SessionRepository } from "@/domain/repositories/SessionRepository";

export class LoginUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly sessionRepository: SessionRepository,
  ) { }

  async execute(data: LoginData): Promise<void> {
    const token = await this.authRepository.login(data);

    await this.sessionRepository.saveToken(token);
  }
}