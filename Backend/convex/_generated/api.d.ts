/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as admin_assignDelivery from "../admin/assignDelivery.js";
import type * as admin_createDeliveryUser from "../admin/createDeliveryUser.js";
import type * as admin_createOwnerUser from "../admin/createOwnerUser.js";
import type * as admin_listShops from "../admin/listShops.js";
import type * as admin_metrics from "../admin/metrics.js";
import type * as admin_setShopStatus from "../admin/setShopStatus.js";
import type * as auth_adminLogin from "../auth/adminLogin.js";
import type * as auth_me from "../auth/me.js";
import type * as auth_requestEmailOtp from "../auth/requestEmailOtp.js";
import type * as auth_requestOtp from "../auth/requestOtp.js";
import type * as auth_storeEmailOtp from "../auth/storeEmailOtp.js";
import type * as auth_storeOtpRequest from "../auth/storeOtpRequest.js";
import type * as auth_verifyEmailOtp from "../auth/verifyEmailOtp.js";
import type * as auth_verifyOtp from "../auth/verifyOtp.js";
import type * as delivery_acceptAssignment from "../delivery/acceptAssignment.js";
import type * as delivery_myAssignments from "../delivery/myAssignments.js";
import type * as delivery_rejectAssignment from "../delivery/rejectAssignment.js";
import type * as delivery_setAvailability from "../delivery/setAvailability.js";
import type * as delivery_updateLocation from "../delivery/updateLocation.js";
import type * as delivery_updateOrderStatus from "../delivery/updateOrderStatus.js";
import type * as lib_auth from "../lib/auth.js";
import type * as lib_authToken from "../lib/authToken.js";
import type * as lib_crypto from "../lib/crypto.js";
import type * as lib_emailTemplate from "../lib/emailTemplate.js";
import type * as lib_jwt from "../lib/jwt.js";
import type * as lib_password from "../lib/password.js";
import type * as orders_cancelMine from "../orders/cancelMine.js";
import type * as orders_createFromCart from "../orders/createFromCart.js";
import type * as orders_getMine from "../orders/getMine.js";
import type * as orders_listMine from "../orders/listMine.js";
import type * as orders_state from "../orders/state.js";
import type * as owner_createShop from "../owner/createShop.js";
import type * as owner_setProductStock from "../owner/setProductStock.js";
import type * as owner_updateShop from "../owner/updateShop.js";
import type * as owner_upsertProduct from "../owner/upsertProduct.js";
import type * as products_get from "../products/get.js";
import type * as products_listByShop from "../products/listByShop.js";
import type * as profile_addAddress from "../profile/addAddress.js";
import type * as profile_deleteAddress from "../profile/deleteAddress.js";
import type * as profile_listAddresses from "../profile/listAddresses.js";
import type * as profile_updateAddress from "../profile/updateAddress.js";
import type * as profile_updateMe from "../profile/updateMe.js";
import type * as realtime_adminLiveOrdersByStatus from "../realtime/adminLiveOrdersByStatus.js";
import type * as realtime_customerLiveOrder from "../realtime/customerLiveOrder.js";
import type * as realtime_deliveryLiveMyActiveStops from "../realtime/deliveryLiveMyActiveStops.js";
import type * as realtime_ownerLiveOrdersForShop from "../realtime/ownerLiveOrdersForShop.js";
import type * as seed_seedDemo from "../seed/seedDemo.js";
import type * as shops_listPublic from "../shops/listPublic.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "admin/assignDelivery": typeof admin_assignDelivery;
  "admin/createDeliveryUser": typeof admin_createDeliveryUser;
  "admin/createOwnerUser": typeof admin_createOwnerUser;
  "admin/listShops": typeof admin_listShops;
  "admin/metrics": typeof admin_metrics;
  "admin/setShopStatus": typeof admin_setShopStatus;
  "auth/adminLogin": typeof auth_adminLogin;
  "auth/me": typeof auth_me;
  "auth/requestEmailOtp": typeof auth_requestEmailOtp;
  "auth/requestOtp": typeof auth_requestOtp;
  "auth/storeEmailOtp": typeof auth_storeEmailOtp;
  "auth/storeOtpRequest": typeof auth_storeOtpRequest;
  "auth/verifyEmailOtp": typeof auth_verifyEmailOtp;
  "auth/verifyOtp": typeof auth_verifyOtp;
  "delivery/acceptAssignment": typeof delivery_acceptAssignment;
  "delivery/myAssignments": typeof delivery_myAssignments;
  "delivery/rejectAssignment": typeof delivery_rejectAssignment;
  "delivery/setAvailability": typeof delivery_setAvailability;
  "delivery/updateLocation": typeof delivery_updateLocation;
  "delivery/updateOrderStatus": typeof delivery_updateOrderStatus;
  "lib/auth": typeof lib_auth;
  "lib/authToken": typeof lib_authToken;
  "lib/crypto": typeof lib_crypto;
  "lib/emailTemplate": typeof lib_emailTemplate;
  "lib/jwt": typeof lib_jwt;
  "lib/password": typeof lib_password;
  "orders/cancelMine": typeof orders_cancelMine;
  "orders/createFromCart": typeof orders_createFromCart;
  "orders/getMine": typeof orders_getMine;
  "orders/listMine": typeof orders_listMine;
  "orders/state": typeof orders_state;
  "owner/createShop": typeof owner_createShop;
  "owner/setProductStock": typeof owner_setProductStock;
  "owner/updateShop": typeof owner_updateShop;
  "owner/upsertProduct": typeof owner_upsertProduct;
  "products/get": typeof products_get;
  "products/listByShop": typeof products_listByShop;
  "profile/addAddress": typeof profile_addAddress;
  "profile/deleteAddress": typeof profile_deleteAddress;
  "profile/listAddresses": typeof profile_listAddresses;
  "profile/updateAddress": typeof profile_updateAddress;
  "profile/updateMe": typeof profile_updateMe;
  "realtime/adminLiveOrdersByStatus": typeof realtime_adminLiveOrdersByStatus;
  "realtime/customerLiveOrder": typeof realtime_customerLiveOrder;
  "realtime/deliveryLiveMyActiveStops": typeof realtime_deliveryLiveMyActiveStops;
  "realtime/ownerLiveOrdersForShop": typeof realtime_ownerLiveOrdersForShop;
  "seed/seedDemo": typeof seed_seedDemo;
  "shops/listPublic": typeof shops_listPublic;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
