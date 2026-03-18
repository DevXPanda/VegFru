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
    requestOtp: makeFunctionReference<"action">("auth/requestOtp:requestOtp"),
    verifyOtp: makeFunctionReference<"mutation">("auth/verifyOtp:verifyOtp"),
    me: makeFunctionReference<"query">("auth/me:me"),
    requestEmailOtp: makeFunctionReference<"action">("auth/requestEmailOtp:requestEmailOtp"),
    verifyEmailOtp: makeFunctionReference<"mutation">("auth/verifyEmailOtp:verifyEmailOtp"),
  },
  shops: {
    listPublic: makeFunctionReference<"query">("shops/listPublic:listPublic"),
  },
  products: {
    listByShop: makeFunctionReference<"query">("products/listByShop:listByShop"),
    get: makeFunctionReference<"query">("products/get:get"),
  },
  orders: {
    createFromCart: makeFunctionReference<"mutation">("orders/createFromCart:createFromCart"),
    listMine: makeFunctionReference<"query">("orders/listMine:listMine"),
    getMine: makeFunctionReference<"query">("orders/getMine:getMine"),
    cancelMine: makeFunctionReference<"mutation">("orders/cancelMine:cancelMine"),
  },
  realtime: {
    customerLiveOrder: makeFunctionReference<"query">("realtime/customerLiveOrder:customerLiveOrder"),
  },
  profile: {
    listAddresses: makeFunctionReference<"query">("profile/listAddresses:listAddresses"),
    addAddress: makeFunctionReference<"mutation">("profile/addAddress:addAddress"),
    updateAddress: makeFunctionReference<"mutation">("profile/updateAddress:updateAddress"),
    deleteAddress: makeFunctionReference<"mutation">("profile/deleteAddress:deleteAddress"),
    updateMe: makeFunctionReference<"mutation">("profile/updateMe:updateMe"),
  },
} as const;

