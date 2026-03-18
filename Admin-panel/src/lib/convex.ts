"use client";

import { ConvexReactClient } from "convex/react";
import { makeFunctionReference } from "convex/server";

const url = process.env.NEXT_PUBLIC_CONVEX_URL;
if (!url) throw new Error("Missing NEXT_PUBLIC_CONVEX_URL");

export const convex = new ConvexReactClient(url);

convex.setAuth(async () => {
  try {
    return localStorage.getItem("fs_token");
  } catch {
    return null;
  }
});

export const fns = {
  auth: {
    adminLogin: makeFunctionReference<"mutation">("auth/adminLogin:adminLogin"),
    me: makeFunctionReference<"query">("auth/me:me"),
  },
  admin: {
    metrics: makeFunctionReference<"query">("admin/metrics:metrics"),
    listShops: makeFunctionReference<"query">("admin/listShops:listShops"),
    setShopStatus: makeFunctionReference<"mutation">("admin/setShopStatus:setShopStatus"),
    createOwnerUser: makeFunctionReference<"mutation">("admin/createOwnerUser:createOwnerUser"),
    createDeliveryUser: makeFunctionReference<"mutation">("admin/createDeliveryUser:createDeliveryUser"),
    assignDelivery: makeFunctionReference<"mutation">("admin/assignDelivery:assignDelivery"),
  },
  realtime: {
    adminLiveOrdersByStatus: makeFunctionReference<"query">(
      "realtime/adminLiveOrdersByStatus:adminLiveOrdersByStatus",
    ),
  },
} as const;

