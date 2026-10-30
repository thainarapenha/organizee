import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class CreateApartmentUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(name: string): Promise<void> {
    await this.apartmentRepository.create(name);
  }
}