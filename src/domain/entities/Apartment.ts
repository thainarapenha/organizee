export interface Apartment {
  id: string;
  name: string;
  role: "admin" | "member";
}

export interface ApartmentMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  createdAt: string;
}
