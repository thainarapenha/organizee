import type { User } from "@/domain/entities/User";
import type { UserRepository } from "@/domain/repositories/UserRepository";

export class GetCurrentUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
  ) { }

  async execute(): Promise<User> {
    return this.userRepository.getCurrentUser();
  }
}
