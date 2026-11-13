import { LoginUseCase } from "@/application/use-cases/auth/LoginUseCase";
import { RegisterUseCase } from "@/application/use-cases/auth/RegisterUseCase";
import { GetSessionUseCase } from "@/application/use-cases/auth/GetSessionUseCase";
import { LogoutUseCase } from "@/application/use-cases/auth/LogoutUseCase";
import { CreateApartmentUseCase } from "@/application/use-cases/apartments/CreateApartmentUseCase";
import { JoinApartmentUseCase } from "@/application/use-cases/apartments/JoinApartmentUseCase";
import { GetMyApartmentUseCase } from "@/application/use-cases/apartments/GetMyApartmentUseCase";
import { GetApartmentMembersUseCase } from "@/application/use-cases/apartments/GetApartmentMembersUseCase";
import { GenerateInviteCodeUseCase } from "@/application/use-cases/apartments/GenerateInviteCodeUseCase";
import { GetCurrentUserUseCase } from "@/application/use-cases/users/GetCurrentUserUseCase";

import { AuthRepositoryImpl } from "@/infrastructure/repositories/AuthRepositoryImpl";
import { SessionRepositoryImpl } from "@/infrastructure/repositories/SessionRepositoryImpl";
import { ApartmentRepositoryImpl } from "@/infrastructure/repositories/ApartmentRepositoryImpl";
import { UserRepositoryImpl } from "@/infrastructure/repositories/UserRepositoryImpl";

const authRepository = new AuthRepositoryImpl();
const sessionRepository = new SessionRepositoryImpl();
const apartmentRepository = new ApartmentRepositoryImpl();
const userRepository = new UserRepositoryImpl();

export const registerUseCase = new RegisterUseCase(
  authRepository,
);

export const loginUseCase = new LoginUseCase(
  authRepository,
  sessionRepository,
);

export const getSessionUseCase = new GetSessionUseCase(
  sessionRepository,
);

export const logoutUseCase = new LogoutUseCase(
  sessionRepository,
);

export const createApartmentUseCase = new CreateApartmentUseCase(
  apartmentRepository,
);

export const joinApartmentUseCase = new JoinApartmentUseCase(
  apartmentRepository,
);

export const getMyApartmentUseCase = new GetMyApartmentUseCase(
  apartmentRepository,
);

export const getApartmentMembersUseCase = new GetApartmentMembersUseCase(
  apartmentRepository,
);

export const generateInviteCodeUseCase = new GenerateInviteCodeUseCase(
  apartmentRepository,
);

export const getCurrentUserUseCase = new GetCurrentUserUseCase(
  userRepository,
);
