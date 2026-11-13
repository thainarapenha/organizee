import type { ApartmentMember } from "@/domain/entities/Apartment";
import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

export class GetApartmentMembersUseCase {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
  ) { }

  async execute(): Promise<ApartmentMember[]> {
    return this.apartmentRepository.getMembers();
  }
}
