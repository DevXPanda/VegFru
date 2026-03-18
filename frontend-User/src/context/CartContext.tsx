"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  emoji: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "processing" | "shipped" | "delivered";
  date: string;
  address: string;
}

interface CartContextType {
  cart: CartItem[];
  orders: Order[];
  user: { name: string; email: string; phone?: string } | null;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  placeOrder: (address: string) => void;
  login: (name: string, email: string, phone?: string) => void;
  logout: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    // Demo order
    {
      id: "ORD-2026-001",
      items: [
        { id: 1, name: "Alphonso Mango", price: 799, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop", emoji: "🥭", quantity: 2 },
        { id: 2, name: "Organic Strawberry", price: 249, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop", emoji: "🍓", quantity: 1 },
      ],
      total: 1847,
      status: "shipped",
      date: "2026-03-15",
      address: "123 Green Street, Fresh City",
    },
    {
      id: "ORD-2026-002",
      items: [
        { id: 5, name: "Wild Blueberry", price: 349, image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=400&fit=crop", emoji: "🫐", quantity: 3 },
      ],
      total: 1047,
      status: "delivered",
      date: "2026-03-10",
      address: "456 Orchard Lane, Harvest Town",
    },
  ]);
  const [user, setUser] = useState<{ name: string; email: string; phone?: string } | null>(null);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => setCart((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, quantity: qty } : i));
  };
  const clearCart = () => setCart([]);

  const placeOrder = (address: string) => {
    const newOrder: Order = {
      id: `ORD-2026-${String(orders.length + 1).padStart(3, "0")}`,
      items: [...cart],
      total: cartTotal,
      status: "processing",
      date: new Date().toISOString().split("T")[0],
      address,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  const login = (name: string, email: string, phone?: string) => setUser({ name, email, phone });
  const logout = () => setUser(null);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, orders, user, addToCart, removeFromCart, updateQty, clearCart, placeOrder, login, logout, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
