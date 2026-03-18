export type DeliveryStatus = "assigned" | "picked_up" | "delivered" | "failed";

export type DeliveryItem = {
  id: string;
  customerName: string;
  address: string;
  amount: number;
  paymentMode: "cod" | "online";
  status: DeliveryStatus;
  eta: string;
};

export const deliveries: DeliveryItem[] = [
  {
    id: "DLV-1029",
    customerName: "Aman Verma",
    address: "Sector 18, Noida",
    amount: 349,
    paymentMode: "online",
    status: "assigned",
    eta: "35 min",
  },
  {
    id: "DLV-1030",
    customerName: "Priya Singh",
    address: "Indirapuram, Ghaziabad",
    amount: 499,
    paymentMode: "cod",
    status: "picked_up",
    eta: "20 min",
  },
  {
    id: "DLV-1031",
    customerName: "Rahul Jain",
    address: "Raj Nagar Extension",
    amount: 219,
    paymentMode: "online",
    status: "delivered",
    eta: "Delivered",
  },
  {
    id: "DLV-1032",
    customerName: "Neha Sharma",
    address: "Crossings Republik",
    amount: 279,
    paymentMode: "cod",
    status: "failed",
    eta: "Re-attempt",
  },
];

