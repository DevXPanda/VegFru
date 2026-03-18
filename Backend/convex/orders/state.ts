export const orderStatuses = [
  "created",
  "confirmed",
  "packed",
  "picked_up",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "failed",
] as const;

export type OrderStatus = (typeof orderStatuses)[number];

const next: Record<OrderStatus, OrderStatus[]> = {
  created: ["confirmed", "cancelled"],
  confirmed: ["packed", "cancelled"],
  packed: ["picked_up", "cancelled"],
  picked_up: ["out_for_delivery", "failed"],
  out_for_delivery: ["delivered", "failed"],
  delivered: [],
  cancelled: [],
  failed: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus) {
  return next[from].includes(to);
}

