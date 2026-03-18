import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    role: v.union(
      v.literal("customer"),
      v.literal("owner"),
      v.literal("admin"),
      v.literal("delivery"),
    ),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    shopId: v.optional(v.id("shops")),
    passwordHash: v.optional(v.string()),
    passwordSalt: v.optional(v.string()),
    active: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_phone", ["phone"])
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  sessions: defineTable({
    userId: v.id("users"),
    tokenHash: v.string(),
    expiresAt: v.number(),
    createdAt: v.number(),
  }).index("by_tokenHash", ["tokenHash"]),

  otpRequests: defineTable({
    phone: v.string(),
    codeHash: v.string(),
    expiresAt: v.number(),
    attempts: v.number(),
    sentAt: v.number(),
  }).index("by_phone_latest", ["phone", "sentAt"]),

  shops: defineTable({
    name: v.string(),
    ownerUserId: v.id("users"),
    address: v.string(),
    geo: v.optional(
      v.object({
        lat: v.number(),
        lng: v.number(),
      }),
    ),
    status: v.union(v.literal("pending"), v.literal("active"), v.literal("suspended")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_ownerUserId", ["ownerUserId"])
    .index("by_status", ["status"]),

  products: defineTable({
    shopId: v.id("shops"),
    title: v.string(),
    description: v.optional(v.string()),
    images: v.array(v.string()),
    price: v.number(),
    unit: v.string(),
    inStock: v.boolean(),
    category: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_shopId", ["shopId"])
    .index("by_category", ["category"])
    .index("search_title", ["title"]),

  orders: defineTable({
    customerUserId: v.id("users"),
    shopId: v.id("shops"),
    status: v.union(
      v.literal("created"),
      v.literal("confirmed"),
      v.literal("packed"),
      v.literal("picked_up"),
      v.literal("out_for_delivery"),
      v.literal("delivered"),
      v.literal("cancelled"),
      v.literal("failed"),
    ),
    paymentMode: v.union(v.literal("cod"), v.literal("online")),
    totals: v.object({
      subtotal: v.number(),
      deliveryFee: v.number(),
      total: v.number(),
    }),
    deliveryAddress: v.object({
      line1: v.string(),
      line2: v.optional(v.string()),
      city: v.string(),
      state: v.string(),
      pincode: v.string(),
      phone: v.string(),
      name: v.string(),
    }),
    notes: v.optional(v.string()),
    assignedDeliveryUserId: v.optional(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_customerUserId", ["customerUserId"])
    .index("by_shopId", ["shopId"])
    .index("by_status", ["status"])
    .index("by_assignedDeliveryUserId", ["assignedDeliveryUserId"]),

  orderItems: defineTable({
    orderId: v.id("orders"),
    productId: v.id("products"),
    titleSnapshot: v.string(),
    priceSnapshot: v.number(),
    qty: v.number(),
    lineTotal: v.number(),
  }).index("by_orderId", ["orderId"]),

  orderEvents: defineTable({
    orderId: v.id("orders"),
    type: v.string(),
    fromStatus: v.optional(v.string()),
    toStatus: v.optional(v.string()),
    actorUserId: v.optional(v.id("users")),
    message: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_orderId_time", ["orderId", "createdAt"]),

  deliveryProfiles: defineTable({
    userId: v.id("users"),
    vehicleNumber: v.optional(v.string()),
    city: v.optional(v.string()),
    kycStatus: v.union(v.literal("pending"), v.literal("verified"), v.literal("rejected")),
    available: v.boolean(),
    currentLatLng: v.optional(
      v.object({
        lat: v.number(),
        lng: v.number(),
      }),
    ),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_available", ["available"]),

  userAddresses: defineTable({
    userId: v.id("users"),
    label: v.optional(v.string()),
    name: v.string(),
    phone: v.string(),
    line1: v.string(),
    line2: v.optional(v.string()),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
    isDefault: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_userId", ["userId"]),

  emailOtps: defineTable({
    email: v.string(),
    codeHash: v.string(),
    expiresAt: v.number(),
    attempts: v.number(),
    sentAt: v.number(),
  }).index("by_email_latest", ["email", "sentAt"]),

  deliveryAssignments: defineTable({
    orderId: v.id("orders"),
    deliveryUserId: v.id("users"),
    assignedByUserId: v.id("users"),
    status: v.union(
      v.literal("assigned"),
      v.literal("accepted"),
      v.literal("rejected"),
      v.literal("completed"),
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_deliveryUserId", ["deliveryUserId"])
    .index("by_orderId", ["orderId"]),
});

