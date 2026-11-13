import { LoginUseCase } from "@/application/use-cases/auth/LoginUseCase";
import { RegisterUseCase } from "@/application/use-cases/auth/RegisterUseCase";
import { GetSessionUseCase } from "@/application/use-cases/auth/GetSessionUseCase";
import { LogoutUseCase } from "@/application/use-cases/auth/LogoutUseCase";
import { CreateApartmentUseCase } from "@/application/use-cases/apartments/CreateApartmentUseCase";
import { JoinApartmentUseCase } from "@/application/use-cases/apartments/JoinApartmentUseCase";
import { GetMyApartmentUseCase } from "@/application/use-cases/apartments/GetMyApartmentUseCase";

import { AuthRepositoryImpl } from "@/infrastructure/repositories/AuthRepositoryImpl";
import { SessionRepositoryImpl } from "@/infrastructure/repositories/SessionRepositoryImpl";
import { ApartmentRepositoryImpl } from "@/infrastructure/repositories/ApartmentRepositoryImpl";

const authRepository = new AuthRepositoryImpl();
const sessionRepository = new SessionRepositoryImpl();
const apartmentRepository = new ApartmentRepositoryImpl();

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