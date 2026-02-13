"use client";

import { useAppSelector } from "@repo/state";

export default function Home() {
  const items = useAppSelector((s) => s.cart.items);
  const profile = useAppSelector((s) => s.user.profile);
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <h1 className="text-4xl font-light tracking-tight text-stone-900">
            WEB Zone
          </h1>
          <p className="mt-2 text-sm text-stone-500">Digital marketplace</p>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Intro Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-light text-stone-900 leading-relaxed">
            Your account and shopping experience
            <br />
            in one seamless place
          </h2>
          <p className="mt-6 text-base text-stone-600 max-w-2xl">
            Manage your profile, browse products, and keep track of your cart with an intuitive interface designed for simplicity.
          </p>
        </div>

        {/* Status Info Grid */}
        <div className="grid grid-cols-1 gap-8 mb-20 md:grid-cols-2">
          {/* User Status */}
          <div className="bg-white border border-stone-200 p-8 rounded-sm">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-stone-500 mb-6">
              Account
            </h3>
            <p className="text-2xl font-light text-stone-900 mb-2">
              {profile ? profile.name : "Guest User"}
            </p>
            <p className="text-sm text-stone-600">
              {profile ? `Logged in • ${profile.email}` : "Sign in to unlock full features"}
            </p>
          </div>

          {/* Cart Status */}
          <div className="bg-white border border-stone-200 p-8 rounded-sm">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-stone-500 mb-6">
              Shopping Cart
            </h3>
            <p className="text-2xl font-light text-stone-900 mb-2">
              {totalQty} <span className="text-sm text-stone-600 font-normal">items</span>
            </p>
            <p className="text-sm text-stone-600">
              {totalQty === 0 ? "Your cart is empty" : "Ready to checkout"}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-stone-500 mb-6">
            Quick navigation
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href="/store"
                className="flex items-center justify-between text-base text-stone-900 hover:text-stone-600 transition-colors border-b border-stone-200 pb-4 group"
              >
                <span>Go Store</span>
                <span className="text-stone-400 group-hover:text-stone-600 transition-colors">→</span>
              </a>
            </li>
            <li>
              <a
                href="/login"
                className="flex items-center justify-between text-base text-stone-900 hover:text-stone-600 transition-colors border-b border-stone-200 pb-4 group"
              >
                <span>Login</span>
                <span className="text-stone-400 group-hover:text-stone-600 transition-colors">→</span>
              </a>
            </li>
            <li>
              <a
                href="/profile"
                className="flex items-center justify-between text-base text-stone-900 hover:text-stone-600 transition-colors group"
              >
                <span>Profile</span>
                <span className="text-stone-400 group-hover:text-stone-600 transition-colors">→</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
