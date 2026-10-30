import { api } from "@/infrastructure/api/api";
import type { ApartmentRepository } from "@/domain/repositories/ApartmentRepository";

interface CreateApartmentResponse {
  apartment: {
    id: string;
    name: string;
  };
}

interface JoinApartmentResponse {
  apartment: {
    id: string;
    name: string;
  };
  member: {
    id: string;
    userId: string;
    apartmentId: string;
    role: "admin" | "member";
  };
}

export class ApartmentRepositoryImpl implements ApartmentRepository {
  async create(name: string): Promise<void> {
    await api.post<CreateApartmentResponse>(
      "/apartments",
      { name },
    );
  }

  async join(inviteCode: string): Promise<void> {
    await api.post<JoinApartmentResponse>(
      "/apartments/join",
      { inviteCode },
    );
  }
}