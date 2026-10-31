import type { Apartment } from "@/domain/entities/Apartment";

export interface ApartmentRepository {
  create(name: string): Promise<void>;
  join(inviteCode: string): Promise<void>;
  getMyApartment(): Promise<Apartment | null>;
}