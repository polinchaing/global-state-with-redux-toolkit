"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector, logout, clearCart } from "@repo/state";
import Link from "next/link";

export default function ProfilePage() {
  const profile = useAppSelector((s) => s.user.profile);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Profile
          </h1>
          <p className="mt-2 text-slate-600">Manage your account information</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-6 py-12">
        {!profile ? (
          <div className="rounded-2xl bg-white border border-slate-200 shadow-lg p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center text-2xl">
              👤
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">No Active Session</h2>
            <p className="text-slate-600 mb-8 max-w-sm mx-auto">
              You're currently not logged in. Please sign in to view your profile and access personalized features.
            </p>
            <Link
              href="/login"
              className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Go to Login
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="rounded-2xl bg-white border border-slate-200 shadow-lg overflow-hidden">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-12 text-white">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-4xl">
                    👤
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{profile.name}</h2>
                    <p className="text-blue-100 mt-1">{profile.email}</p>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Account Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Full Name</span>
                    <span className="text-slate-900 font-semibold">{profile.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-slate-600 font-medium">Email</span>
                    <span className="text-slate-900 font-semibold">{profile.email}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-600 font-medium">User ID</span>
                    <span className="text-slate-900 font-semibold font-mono text-sm">{profile.id}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Card */}
            <div className="rounded-2xl bg-white border border-slate-200 shadow-lg p-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/store"
                  className="block w-full px-6 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 font-semibold rounded-lg hover:from-blue-100 hover:to-indigo-100 transition text-center"
                >
                  Continue Shopping
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-6 py-3 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-lg hover:bg-red-100 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-12 flex justify-center gap-4 text-sm">
          <Link href="/" className="text-slate-600 hover:text-slate-900 transition font-medium">
            Home
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/store" className="text-slate-600 hover:text-slate-900 transition font-medium">
            Store
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/login" className="text-slate-600 hover:text-slate-900 transition font-medium">
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
