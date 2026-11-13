import type {
  Apartment,
  ApartmentMember,
} from "@/domain/entities/Apartment";

export interface ApartmentRepository {
  create(name: string): Promise<void>;
  join(inviteCode: string): Promise<void>;
  generateInviteCode(): Promise<string>;
  getMyApartment(): Promise<Apartment | null>;
  getMembers(): Promise<ApartmentMember[]>;
}
