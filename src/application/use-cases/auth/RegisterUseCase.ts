import type { User } from "@/domain/entities/User";
import type { AuthRepository, RegisterData } from "@/domain/repositories/AuthRepository";

export class RegisterUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
  ) { }

  async execute(data: RegisterData): Promise<User> {
    return this.authRepository.register(data);
  }
}