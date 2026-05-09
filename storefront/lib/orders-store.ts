"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/types/product";

export type OrderStatus =
  | "pending"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type CourierKey = "bex" | "dex" | "post";

export type ShippingAddress = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  postcode: string;
  city: string;
};

export type Order = {
  id: string;
  placedAt: string;
  status: OrderStatus;
  items: CartItem[];
  subtotalRSD: number;
  totalRSD: number;
  courier: CourierKey;
  address: ShippingAddress;
  note?: string;
};

type OrdersState = {
  orders: Order[];
  createOrder: (input: Omit<Order, "id" | "placedAt" | "status">) => Order;
  getById: (id: string) => Order | undefined;
};

function generateOrderId(): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `IK-${ts}-${rand}`;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      createOrder: (input) => {
        const order: Order = {
          ...input,
          id: generateOrderId(),
          placedAt: new Date().toISOString(),
          status: "pending",
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },
      getById: (id) => get().orders.find((o) => o.id === id),
    }),
    {
      name: "tattoo-brand-orders",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
