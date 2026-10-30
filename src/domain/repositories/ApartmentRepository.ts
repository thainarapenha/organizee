export interface ApartmentRepository {
  create(name: string): Promise<void>;
  join(inviteCode: string): Promise<void>;
}