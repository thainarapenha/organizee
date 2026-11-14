import type { UserRepository } from "@/domain/repositories/UserRepository";

export class ChangePasswordUseCase {
  constructor(
    private readonly userRepository: UserRepository,
  ) { }

  async execute(
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    await this.userRepository.changePassword(
      currentPassword,
      newPassword,
    );
  }
}
