"use client";

import { ConvexReactClient } from "convex/react";
import { makeFunctionReference } from "convex/server";

const url = process.env.NEXT_PUBLIC_CONVEX_URL;
if (!url) {
  throw new Error("Missing NEXT_PUBLIC_CONVEX_URL");
}

export const convex = new ConvexReactClient(url);

// Use our JWT from localStorage for Convex auth.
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
  },
  delivery: {
    myAssignments: makeFunctionReference<"query">("delivery/myAssignments:myAssignments"),
    acceptAssignment: makeFunctionReference<"mutation">("delivery/acceptAssignment:acceptAssignment"),
    rejectAssignment: makeFunctionReference<"mutation">("delivery/rejectAssignment:rejectAssignment"),
    updateOrderStatus: makeFunctionReference<"mutation">("delivery/updateOrderStatus:updateOrderStatus"),
    setAvailability: makeFunctionReference<"mutation">("delivery/setAvailability:setAvailability"),
    updateLocation: makeFunctionReference<"mutation">("delivery/updateLocation:updateLocation"),
  },
  realtime: {
    deliveryLiveMyActiveStops: makeFunctionReference<"query">(
      "realtime/deliveryLiveMyActiveStops:deliveryLiveMyActiveStops",
    ),
  },
} as const;

