"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAppDispatch, useAppSelector, addToCart, removeFromCart, clearCart } from "@repo/state";

const PRODUCTS = [
  { id: "p1", name: "iPhone 15", price: 999 },
  { id: "p2", name: "AirPods Pro", price: 249 },
  { id: "p3", name: "MacBook Air", price: 1299 },
];

export default function StorePage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);
  const profile = useAppSelector((s) => s.user.profile);

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">STORE Zone</h1>
            <p className="text-sm text-slate-600 mt-1">Test cart + persistence (refresh to verify)</p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-600">
              User:{" "}
              <span className="font-semibold text-slate-900">
                {profile ? profile.name : "Guest"}
              </span>
            </p>
            <p className="text-xs text-slate-500">{profile ? profile.email : "Not logged in"}</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Products */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="text-xl font-bold text-slate-900">Products</h2>
            <span className="text-sm text-slate-600">{PRODUCTS.length} items</span>
          </div>

          <div className="space-y-4">
            {PRODUCTS.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition p-6 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                    🛍️
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{p.name}</p>
                    <p className="text-sm text-slate-600 mt-1">Premium product</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-indigo-600">${p.price}</p>
                    <p className="text-xs text-slate-500">per unit</p>
                  </div>
                  <button
                    onClick={() => dispatch(addToCart(p))}
                    className="px-5 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cart */}
        <aside className="h-fit">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
            <div className="px-6 py-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
              <p className="text-lg font-bold">Cart</p>
              <p className="text-sm text-indigo-100 mt-1">{totalQty} items</p>
            </div>

            <div className="p-6">
              {items.length === 0 ? (
                <div className="text-center py-10">
                  <div className="text-4xl">🛒</div>
                  <p className="mt-3 font-medium text-slate-700">Your cart is empty</p>
                  <p className="text-sm text-slate-500 mt-1">Add items, then refresh (F5) to test persistence</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((i) => (
                    <div key={i.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{i.name}</p>
                        <p className="text-sm text-slate-600 mt-1">
                          {i.qty} × ${i.price}
                        </p>
                        <p className="mt-2 font-bold text-indigo-600">${i.qty * i.price}</p>
                      </div>

                      <button
                        onClick={() => dispatch(removeFromCart(i.id))}
                        className="text-sm font-semibold text-red-600 hover:text-red-700 transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-700 font-medium">Total</span>
                      <span className="text-2xl font-bold text-indigo-600">${totalPrice}</span>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => dispatch(clearCart())}
                        className="w-full py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 font-semibold hover:bg-red-100 transition"
                      >
                        Clear Cart
                      </button>
                      <button
                        className="w-full py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition"
                      >
                        Checkout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-xs text-blue-800">
              <span className="font-semibold">Tip:</span> Add items → refresh page → cart should stay.
            </p>
          </div>
        </aside>
      </div>

      {/* Footer Nav */}
      <footer className="border-t border-slate-200 bg-white/80 backdrop-blur py-6">
        <div className="mx-auto max-w-6xl px-6 flex justify-center gap-4 text-sm">
          <Link href="/" className="text-slate-600 hover:text-slate-900 font-medium transition">Home</Link>
          <span className="text-slate-300">•</span>
          <Link href="/login" className="text-slate-600 hover:text-slate-900 font-medium transition">Login</Link>
          <span className="text-slate-300">•</span>
          <Link href="/profile" className="text-slate-600 hover:text-slate-900 font-medium transition">Profile</Link>
        </div>
      </footer>
    </main>
  );
}
