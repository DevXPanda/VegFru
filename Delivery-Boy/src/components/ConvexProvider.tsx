"use client";

import type { ReactNode } from "react";
import { ConvexProvider, ConvexAuthState, useConvexAuth } from "convex/react";
import { convex } from "@/lib/convex";

export function AppConvexProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}

export function useAuthState(): ConvexAuthState {
  return useConvexAuth();
}

