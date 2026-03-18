"use client";

import { useQuery, useMutation, useAction } from "convex/react";
import { fns } from "@/lib/convex";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    try {
      setToken(localStorage.getItem("fs_token"));
    } catch {
      setToken(null);
    }
  }, []);

  const me = useQuery(fns.auth.me, token ? { token } : {});
  const updateMe = useMutation(fns.profile.updateMe);
  const requestEmailOtp = useAction(fns.auth.requestEmailOtp);
  const verifyEmailOtp = useMutation(fns.auth.verifyEmailOtp);

  const [editName, setEditName] = useState(false);
  const [editEmail, setEditEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const [saving, setSaving] = useState(false);

  const displayName = me?.name ?? "";
  const displayEmail = me?.email ?? "";
  const displayPhone = me?.phone ?? "";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Account overview</h1>

      {/* Badges with details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Full Name</p>
          {editName ? (
            <div className="mt-2 flex gap-2">
              <input
                value={name || displayName}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm"
                placeholder="Your name"
              />
              <button
                onClick={async () => {
                  setSaving(true);
                  try {
                      await updateMe({ token: token ?? undefined, name: name || displayName });
                    setEditName(false);
                  } finally {
                    setSaving(false);
                  }
                }}
                disabled={saving}
                className="rounded-xl bg-green-500 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                Save
              </button>
              <button onClick={() => setEditName(false)} className="text-gray-500 hover:text-gray-700 text-sm">
                Cancel
              </button>
            </div>
          ) : (
            <p className="mt-1 text-base font-semibold text-gray-900">{displayName || "—"}</p>
          )}
          {!editName && (
            <button onClick={() => setEditName(true)} className="mt-2 text-sm text-green-600 font-medium hover:underline">
              Change
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Phone</p>
          <p className="mt-1 text-base font-semibold text-gray-900">{displayPhone || "—"}</p>
          <p className="mt-1 text-xs text-gray-500">Used for login. Contact support to change.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email</p>
          {editEmail ? (
            <div className="mt-2 space-y-2">
              <input
                type="email"
                value={email || displayEmail}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full max-w-md rounded-xl border border-gray-200 px-3 py-2 text-sm"
                placeholder="your@email.com"
              />
              {!emailOtpSent ? (
                <button
                  onClick={async () => {
                    if (!email?.trim()) return;
                    setSaving(true);
                    try {
                      await requestEmailOtp({ email: email.trim() });
                      setEmailOtpSent(true);
                      alert("OTP sent to your email (check backend logs if SMTP not set).");
                    } finally {
                      setSaving(false);
                    }
                  }}
                  disabled={saving}
                  className="rounded-xl bg-green-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                >
                  Send OTP to this email
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={emailOtp}
                    onChange={(e) => setEmailOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="w-32 rounded-xl border border-gray-200 px-3 py-2 text-sm"
                  />
                  <button
                    onClick={async () => {
                      try {
                        await verifyEmailOtp({ email: (email || displayEmail).trim(), code: emailOtp });
                        await updateMe({ token: token ?? undefined, email: (email || displayEmail).trim() });
                        setEditEmail(false);
                        setEmailOtpSent(false);
                        setEmailOtp("");
                      } catch (e: unknown) {
                        alert((e as Error)?.message ?? "Verification failed");
                      }
                    }}
                    className="rounded-xl bg-green-500 px-4 py-2 text-sm font-medium text-white"
                  >
                    Verify & save
                  </button>
                </div>
              )}
              <button onClick={() => { setEditEmail(false); setEmailOtpSent(false); }} className="ml-2 text-sm text-gray-500 hover:underline">
                Cancel
              </button>
            </div>
          ) : (
            <>
              <p className="mt-1 text-base font-semibold text-gray-900">{displayEmail || "—"}</p>
              <button onClick={() => setEditEmail(true)} className="mt-2 text-sm text-green-600 font-medium hover:underline">
                Change email (OTP sent to new address)
              </button>
            </>
          )}
        </div>
      </div>

      {/* Delivery / account info */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">Delivery details</h2>
        <p className="mt-1 text-sm text-gray-600">
          Your saved addresses are used at checkout. Add or edit them in <a href="/profile/addresses" className="text-green-600 font-medium hover:underline">Saved Addresses</a>.
        </p>
      </div>
    </div>
  );
}
