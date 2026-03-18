"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart, placeOrder, user } = useCart();
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingThreshold = 500;
  const shippingFixed = 50;
  const shipping = cartTotal >= shippingThreshold ? 0 : (cart.length > 0 ? shippingFixed : 0);
  const tax = cartTotal * 0.05;
  const grandTotal = cartTotal + shipping + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    placeOrder(address);
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      router.push("/orders");
    }, 2500);
  };

  if (orderPlaced) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center animate-slide-up">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Order Placed! 🎉
            </h2>
            <p className="text-xl text-gray-500">Your fresh produce is on its way!</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-28 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <Link href="/" className="text-sm text-green-600 font-medium hover:underline mb-3 inline-block">← Back to shop</Link>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your <span className="text-gradient-green italic">Cart</span> 🛒
            </h1>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-7xl mb-6">🛒</div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your cart is empty</h2>
              <p className="text-gray-500 text-lg mb-8">Looks like you haven&apos;t added anything yet!</p>
              <Link href="/#products" className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105 inline-block text-lg">
                Browse Products 🥬
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-5 border border-gray-100 flex items-center gap-5 group hover:shadow-lg transition-all">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 text-lg">{item.emoji} {item.name}</h3>
                      <p className="text-green-600 font-bold text-lg">₹{item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 transition-all font-bold"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-bold text-lg">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 transition-all font-bold"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-gray-900 text-lg w-24 text-right">₹{(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-gray-400 hover:text-red-500 transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))}
                <button onClick={clearCart} className="text-sm text-red-500 hover:underline font-medium mt-2">Clear Cart</button>
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-green-500/5 sticky top-28">
                  <h3 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Order Summary</h3>
                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between text-gray-500"><span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span><span className="font-semibold text-gray-900">₹{cartTotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-500"><span>Shipping</span><span className="font-semibold text-gray-900">{shipping === 0 ? <span className="text-green-600">FREE</span> : `₹${shipping.toFixed(2)}`}</span></div>
                    <div className="flex justify-between text-gray-500"><span>Tax (5%)</span><span className="font-semibold text-gray-900">₹{tax.toFixed(2)}</span></div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between"><span className="font-bold text-lg">Total</span><span className="font-bold text-2xl text-green-600">₹{grandTotal.toFixed(2)}</span></div>
                  </div>

                  {shipping === 0 && cart.length > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-700 font-medium mb-6 flex items-center gap-2">
                      🚚 Free shipping on orders over ₹{shippingThreshold}!
                    </div>
                  )}

                  {!showCheckout ? (
                    <button
                      onClick={() => setShowCheckout(true)}
                      className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-[1.02] text-lg"
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-600 mb-2 block">Delivery Address</label>
                        <textarea
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Enter your full delivery address..."
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all text-sm font-medium text-gray-900 resize-none"
                          required
                        />
                      </div>
                      <button type="submit" className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-[1.02] text-lg">
                        Place Order 🚀
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
