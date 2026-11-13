import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class GenerateInviteCodeUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(): Promise<string> {
    return this.apartmentRepository.generateInviteCode();
  }
}
