export enum OrderStatus {
  ACTIVE = "active",
  REJECTED = "rejected",
  PENDING = "pending",
}
export type Order = {
  id: number;
  name: string;
  status: OrderStatus;
};
