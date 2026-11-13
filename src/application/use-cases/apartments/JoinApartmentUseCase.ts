import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class JoinApartmentUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(inviteCode: string): Promise<void> {
    await this.apartmentRepository.join(inviteCode);
  }
}