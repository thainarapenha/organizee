import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class RemoveApartmentMemberUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(memberId: string): Promise<void> {
    await this.apartmentRepository.removeMember(memberId);
  }
}
