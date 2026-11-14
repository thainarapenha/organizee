import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class TransferApartmentAdminUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(newAdminId: string): Promise<void> {
    await this.apartmentRepository.transferAdmin(newAdminId);
  }
}
