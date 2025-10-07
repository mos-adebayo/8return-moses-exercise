// import { getAPI } from "./api.ts";
import { OrderStatus } from "../types/orders.ts";

export const fetchOrders = async (query: string) => {
  // const res = await getAPI("Utilities/AuditAction");
  // if (!res.ok) {
  //   return [];
  // }

  return [
    {
      id: 1,
      name: "Two shoes",
      status: OrderStatus.ACTIVE,
    },
    {
      id: 2,
      name: "A big shelf",
      status: OrderStatus.REJECTED,
    },
    {
      id: 3,
      name: "Two purses",
      status: OrderStatus.PENDING,
    },
  ];

  // return (await res.json()) as Order[];
};
