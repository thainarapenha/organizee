import type { TaskRoom } from "@/domain/entities/Task";

export type TaskStatus =
  | "concluido"
  | "atrasado"
  | "pendente"
  | "Concluída"
  | "Atrasada"
  | "Pendente";

export interface Task {
  id: string;
  apartmentId: string;
  responsibleMemberId: string | null;
  createdByMemberId: string;
  room: TaskRoom;
  description: string;
  startDate: string;
  endDate: string;
  recurrence: "single" | "weekly";
  status: "completed" | "pending" | "concluido";
  createdAt: string;
  updatedAt: string;
}

const apartmentId = "a1000000-0000-4000-8000-000000000001";
const createdByMemberId = "b1000000-0000-4000-8000-000000000001";

export const tasksMock: Task[] = [
  {
    id: "c1000000-0000-4000-8000-000000000001",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000002",
    createdByMemberId,
    room: "kitchen",
    description: "Limpar a cozinha",
    startDate: "2026-10-22T12:00:00.000Z",
    endDate: "2026-10-22T12:00:00.000Z",
    recurrence: "single",
    status: "completed",
    createdAt: "2026-10-20T12:00:00.000Z",
    updatedAt: "2026-10-22T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000002",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000003",
    createdByMemberId,
    room: "bathroom",
    description: "Lavar os banheiros",
    startDate: "2026-10-22T12:00:00.000Z",
    endDate: "2026-10-22T12:00:00.000Z",
    recurrence: "single",
    status: "completed",
    createdAt: "2026-10-20T12:00:00.000Z",
    updatedAt: "2026-10-22T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000003",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000004",
    createdByMemberId,
    room: "living_room",
    description: "Aspirar a sala",
    startDate: "2026-10-22T12:00:00.000Z",
    endDate: "2026-10-22T12:00:00.000Z",
    recurrence: "single",
    status: "pending",
    createdAt: "2026-10-21T12:00:00.000Z",
    updatedAt: "2026-10-21T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000004",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000002",
    createdByMemberId,
    room: "bedroom",
    description: "Organizar o quarto",
    startDate: "2026-10-21T12:00:00.000Z",
    endDate: "2026-10-21T12:00:00.000Z",
    recurrence: "single",
    status: "pending",
    createdAt: "2026-10-19T12:00:00.000Z",
    updatedAt: "2026-10-19T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000005",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000004",
    createdByMemberId,
    room: "living_room",
    description: "Limpar os vidros",
    startDate: "2026-10-19T12:00:00.000Z",
    endDate: "2026-10-19T12:00:00.000Z",
    recurrence: "single",
    status: "pending",
    createdAt: "2026-10-18T12:00:00.000Z",
    updatedAt: "2026-10-18T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000006",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000003",
    createdByMemberId,
    room: "bathroom",
    description: "Limpar o banheiro",
    startDate: "2026-10-23T12:00:00.000Z",
    endDate: "2026-10-23T12:00:00.000Z",
    recurrence: "single",
    status: "pending",
    createdAt: "2026-10-21T12:00:00.000Z",
    updatedAt: "2026-10-21T12:00:00.000Z",
  },
  {
    id: "c1000000-0000-4000-8000-000000000007",
    apartmentId,
    responsibleMemberId: "b1000000-0000-4000-8000-000000000002",
    createdByMemberId,
    room: "kitchen",
    description: "Organizar a cozinha",
    startDate: "2026-10-26T12:00:00.000Z",
    endDate: "2026-10-26T12:00:00.000Z",
    recurrence: "weekly",
    status: "pending",
    createdAt: "2026-10-20T12:00:00.000Z",
    updatedAt: "2026-10-20T12:00:00.000Z",
  },
];
