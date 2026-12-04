import type { TaskRoom } from "@/domain/entities/Task"

export interface RoomOption {
  value: TaskRoom
  label: string
  icon: string
}

export const roomLabels: Record<TaskRoom, string> = {
  living_room: "Sala",
  kitchen: "Cozinha",
  bedroom: "Quarto",
  balcony: "Varanda",
  garage: "Garagem",
  bathroom: "Banheiro",
  laundry_area: "Área de serviço",
  bills: "Pagamentos",
  other: "Outros",
}

export const rooms: RoomOption[] = [
  { value: "living_room", label: "Sala", icon: "tv-outline" },
  { value: "kitchen", label: "Cozinha", icon: "restaurant-outline" },
  { value: "bedroom", label: "Quarto", icon: "bed-outline" },
  { value: "balcony", label: "Varanda", icon: "sunny-outline" },
  { value: "garage", label: "Garagem", icon: "car-outline" },
  { value: "bathroom", label: "Banheiro", icon: "water-outline" },
  { value: "laundry_area", label: "Área de serviço", icon: "shirt-outline" },
  { value: "bills", label: "Pagamentos", icon: "receipt-outline" },
  { value: "other", label: "Outros", icon: "ellipsis-horizontal-outline" },
]
