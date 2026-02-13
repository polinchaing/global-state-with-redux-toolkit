"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, setUser } from "@repo/state";
import Link from "next/link";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [name, setName] = useState("Micky");
  const [email, setEmail] = useState("micky@example.com");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(setUser({ id: "u1", name, email }));
      router.push("/profile");
      setLoading(false);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Welcome Back</h1>
          <p className="text-slate-600">Sign in to your WEB Zone account</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 space-y-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-semibold text-slate-900">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-10 transition bg-slate-50 text-slate-900"
              placeholder="Enter your name"
            />
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-slate-900">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-10 transition bg-slate-50 text-slate-900"
              placeholder="Enter your email"
            />
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          {/* Demo Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-xs text-blue-800">
              <span className="font-semibold">Demo Info:</span> Use any name and email to sign in. Your data will be stored in the session.
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            Don't have an account?{" "}
            <Link href="/profile" className="text-blue-600 font-semibold hover:text-blue-700 transition">
              Continue as guest
            </Link>
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <Link href="/" className="text-slate-600 hover:text-slate-900 transition font-medium">
              Home
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/store" className="text-slate-600 hover:text-slate-900 transition font-medium">
              Store
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
