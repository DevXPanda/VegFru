"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useAction, useMutation } from "convex/react";
import { fns } from "@/lib/convex";
import { useCart } from "@/context/CartContext";

type PendingOtp = {
  mode: "login" | "register";
  name?: string;
  email?: string;
  phone: string;
  password?: string;
};

function readPending(): PendingOtp | null {
  try {
    const raw = sessionStorage.getItem("fs_pending_otp");
    if (!raw) return null;
    return JSON.parse(raw) as PendingOtp;
  } catch {
    return null;
  }
}

export default function OtpPage() {
  const router = useRouter();
  const { login } = useCart();
  const requestOtp = useAction(fns.auth.requestOtp);
  const verifyOtp = useMutation(fns.auth.verifyOtp);

  const pending = useMemo(() => readPending(), []);
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!pending?.phone) {
      router.replace("/login");
    }
  }, [pending, router]);

  if (!pending?.phone) return null;

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-6">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-green-200/30 rounded-full blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-orange-200/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold tracking-tight mb-3">
              Verify <span className="text-gradient-green">OTP</span>
            </h1>
            <p className="text-gray-500 text-lg">
              Sent to <span className="font-semibold text-gray-700">{pending.phone}</span>
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-green-500/5 border border-gray-100">
            <form
              className="space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const res = await verifyOtp({
                    phone: pending.phone,
                    code: otp,
                    role: "customer",
                    name: pending.mode === "register" ? pending.name : undefined,
                    email: pending.mode === "register" ? pending.email : undefined,
                    password: pending.mode === "register" ? pending.password : undefined,
                  });
                  localStorage.setItem("fs_token", res.token);
                  login(res.user.name || pending.name || "User", res.user.email || pending.email || "", pending.phone);
                  sessionStorage.removeItem("fs_pending_otp");
                  router.push("/");
                } catch (err: any) {
                  alert(err?.message ?? "OTP verification failed");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">OTP</label>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-[1.02] text-lg disabled:opacity-60 disabled:pointer-events-none"
              >
                Verify OTP 🚀
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await requestOtp({ phone: pending.phone });
                    alert("OTP re-sent (check backend logs in dev)");
                  } finally {
                    setBusy(false);
                  }
                }}
                className="w-full py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all font-semibold text-gray-700"
              >
                Resend OTP
              </button>

              <div className="text-center text-sm text-gray-500">
                <Link
                  href="/login"
                  onClick={() => sessionStorage.removeItem("fs_pending_otp")}
                  className="text-green-600 font-semibold hover:underline"
                >
                  Change phone number
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

