import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class LeaveApartmentUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(): Promise<void> {
    await this.apartmentRepository.leaveApartment();
  }
}
