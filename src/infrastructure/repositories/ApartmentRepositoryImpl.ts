import { api } from "@/infrastructure/api/api";
import type {
  Apartment,
  ApartmentMember,
} from "@/domain/entities/Apartment";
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

interface GenerateInviteCodeResponse {
  inviteCode: string;
}

interface GetMyApartmentResponse {
  apartment: Apartment | null;
}

interface GetApartmentMembersResponse {
  members: ApartmentMember[];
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

  async generateInviteCode(): Promise<string> {
    const response = await api.post<GenerateInviteCodeResponse>(
      "/apartments/invite-code",
    );

    return response.inviteCode;
  }

  async getMyApartment(): Promise<Apartment | null> {
    const response = await api.get<GetMyApartmentResponse>(
      "/apartments/me",
    );

    return response.apartment;
  }

  async getMembers(): Promise<ApartmentMember[]> {
    const response = await api.get<GetApartmentMembersResponse>(
      "/apartments/members",
    );

    return response.members;
  }

  async removeMember(memberId: string): Promise<void> {
    await api.delete<void>(`/apartments/members/${memberId}`);
  }

  async transferAdmin(newAdminId: string): Promise<void> {
    await api.patch<void>(
      "/apartments/admin",
      { newAdminId },
    );
  }

  async leaveApartment(): Promise<void> {
    await api.delete<void>("/apartments/membership");
  }
}
