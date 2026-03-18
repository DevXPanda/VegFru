"use client";

import { useEffect, useState } from "react";
import { skip, useQuery, useMutation } from "convex/react";
import { fns } from "@/lib/convex";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProfileAddressesPage() {
  const [hasToken, setHasToken] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();
  const { logout } = useCart();
  const me = useQuery(fns.auth.me, token ? { token } : {});

  useEffect(() => {
    try {
      const t = localStorage.getItem("fs_token");
      setToken(t);
      setHasToken(Boolean(t));
    } catch {
      setHasToken(false);
      setToken(null);
    }
  }, []);

  const isCustomer = me?.role === "customer";
  const canQuery = hasToken && isCustomer;
  const addresses = useQuery(fns.profile.listAddresses, canQuery ? { token: token! } : skip);
  const addAddress = useMutation(fns.profile.addAddress);
  const updateAddress = useMutation(fns.profile.updateAddress);
  const deleteAddress = useMutation(fns.profile.deleteAddress);

  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    label: "",
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  });

  const resetForm = () => {
    setForm({
      label: "",
      name: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: "",
      isDefault: false,
    });
    setAdding(false);
    setEditingId(null);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addAddress({
        token: token ?? undefined,
        label: form.label || undefined,
        name: form.name,
        phone: form.phone,
        line1: form.line1,
        line2: form.line2 || undefined,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        isDefault: form.isDefault,
      });
      resetForm();
    } catch (err) {
      alert((err as Error)?.message ?? "Failed to add address");
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await updateAddress({ token: token ?? undefined, addressId: id, isDefault: true });
    } catch (err) {
      alert((err as Error)?.message ?? "Failed to update");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this address?")) return;
    try {
      await deleteAddress({ token: token ?? undefined, addressId: id });
    } catch (err) {
      alert((err as Error)?.message ?? "Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Saved Addresses</h1>
        <button
          onClick={() => setAdding(true)}
          className="rounded-xl bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
        >
          Add address
        </button>
      </div>

      {hasToken && me !== undefined && !isCustomer && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <p className="text-gray-700 font-medium">This account isn’t a customer account.</p>
          <p className="mt-1 text-sm text-gray-500">Please logout and login with your customer phone.</p>
          <button
            onClick={() => {
              logout();
              try { localStorage.removeItem("fs_token"); } catch {}
              router.push("/login");
            }}
            className="mt-4 rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      )}

      {adding && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <h2 className="font-semibold text-gray-900">New address</h2>
          <input
            placeholder="Label (e.g. Home)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Address line 1"
            value={form.line1}
            onChange={(e) => setForm({ ...form, line1: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <input
            placeholder="Address line 2"
            value={form.line2}
            onChange={(e) => setForm({ ...form, line2: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
          </div>
          <input
            required
            placeholder="Pincode"
            value={form.pincode}
            onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
            />
            Default delivery address
          </label>
          <div className="flex gap-2">
            <button type="submit" className="rounded-xl bg-green-500 px-4 py-2 text-sm font-medium text-white">
              Save
            </button>
            <button type="button" onClick={resetForm} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700">
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses === undefined ? (
        <p className="text-gray-500">Loading...</p>
      ) : addresses.length === 0 && !adding ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
          <p className="text-gray-600">No saved addresses. Add one for faster checkout.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses?.map((a) => (
            <div
              key={a.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex flex-wrap items-start justify-between gap-3"
            >
              <div>
                {a.label && <span className="text-xs font-semibold uppercase text-gray-400">{a.label}</span>}
                <p className="font-medium text-gray-900">{a.name}, {a.phone}</p>
                <p className="text-sm text-gray-600">{a.line1}{a.line2 ? `, ${a.line2}` : ""}</p>
                <p className="text-sm text-gray-600">{a.city}, {a.state} - {a.pincode}</p>
                {a.isDefault && (
                  <span className="inline-block mt-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                    Default
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {!a.isDefault && (
                  <button
                    onClick={() => handleSetDefault(a.id)}
                    className="text-sm text-green-600 font-medium hover:underline"
                  >
                    Set default
                  </button>
                )}
                <button
                  onClick={() => handleDelete(a.id)}
                  className="text-sm text-red-600 font-medium hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
