import type { Apartment } from "@/domain/entities/Apartment";
import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class GetMyApartmentUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(): Promise<Apartment | null> {
    return this.apartmentRepository.getMyApartment();
  }
}