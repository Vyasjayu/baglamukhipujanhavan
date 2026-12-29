
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Flower2,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  X,
  RefreshCw,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showErrorPopup, setShowErrorPopup] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setShowErrorPopup(false);

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          response.status === 401
            ? "Wrong email or password. Please check your credentials."
            : data.message || "Unable to login. Please try again."
        );
        setShowErrorPopup(true);
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to connect to server. Please try again.");
      setShowErrorPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const closeErrorPopup = () => {
    setShowErrorPopup(false);
    setError("");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#100904] px-4 py-10 text-[#f3e4ca]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#d6ad62]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#d6ad62]/10 blur-3xl" />

      <div className="relative w-full max-w-[460px]">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d6ad62]/40 bg-[#21170f] shadow-xl shadow-black/30">
            <div className="relative">
              <Flower2
                size={42}
                strokeWidth={1.4}
                className="text-[#d6ad62]"
              />
              <Sparkles
                size={17}
                className="absolute -right-3 -top-2 text-[#e6c27d]"
              />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
            Baglamukhi Pujan Havan
          </h1>

          <p className="mt-2 text-sm text-[#c0a77c]">
            Divine Services & Spiritual Guidance
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#21170f] p-7 shadow-[0_20px_70px_rgba(0,0,0,0.45)] sm:p-9">

          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#d6ad62]" />

              <span className="text-xs font-bold uppercase tracking-[2px] text-[#d6ad62]">
                Secure Administration
              </span>
            </div>

            <h2 className="text-2xl font-bold text-[#f3e4ca]">
              Admin Login
            </h2>

            <p className="mt-2 text-sm text-[#b8a58a]">
              Welcome back! Sign in to manage your website.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-semibold text-[#f3e4ca]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d6ad62]"
                />

                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  autoComplete="username"
                  required
                  className="h-13 w-full rounded-xl border border-[#d6ad62]/25 bg-[#17100a] pl-12 pr-4 text-sm text-[#f3e4ca] outline-none transition placeholder:text-[#8e7c63] focus:border-[#d6ad62] focus:ring-2 focus:ring-[#d6ad62]/15"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-semibold text-[#f3e4ca]"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d6ad62]"
                />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="h-13 w-full rounded-xl border border-[#d6ad62]/25 bg-[#17100a] pl-12 pr-12 text-sm text-[#f3e4ca] outline-none transition placeholder:text-[#8e7c63] focus:border-[#d6ad62] focus:ring-2 focus:ring-[#d6ad62]/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b8a58a] transition hover:text-[#d6ad62]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#d6ad62] text-sm font-bold text-[#21170f] shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#e6c27d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-7 border-t border-[#d6ad62]/15 pt-6">
            <div className="flex items-center justify-center gap-2 text-xs text-[#b8a58a]">
              <LockKeyhole size={14} className="text-[#d6ad62]" />
              Protected Admin Access
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs leading-6 text-[#8e7c63]">
          © {new Date().getFullYear()} Baglamukhi Pujan Havan.
          <br />
          All Rights Reserved.
        </p>
      </div>

      {/* Wrong Password Popup */}
      {showErrorPopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeErrorPopup();
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="login-error-title"
            aria-describedby="login-error-description"
            className="relative w-full max-w-[390px] rounded-3xl border border-[#d6ad62]/30 bg-[#21170f] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.6)] sm:p-8 animate-[popupIn_0.3s_ease-out]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeErrorPopup}
              aria-label="Close error popup"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#17100a] text-[#b8a58a] transition hover:bg-red-950 hover:text-red-300"
            >
              <X size={18} />
            </button>

            {/* Error Icon */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[6px] border-red-900/40 bg-red-950/30">
              <AlertCircle
                size={40}
                strokeWidth={1.8}
                className="text-red-400"
              />
            </div>

            {/* Popup Text */}
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-950/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-red-300">
                <ShieldCheck size={13} />
                Authentication Failed
              </span>

              <h3
                id="login-error-title"
                className="mt-4 text-2xl font-bold text-[#f3e4ca]"
              >
                Wrong Password!
              </h3>

              <p
                id="login-error-description"
                className="mt-3 text-sm leading-6 text-[#b8a58a]"
              >
                {error}
              </p>

              <div className="mt-5 rounded-xl border border-[#d6ad62]/15 bg-[#17100a] p-3">
                <p className="text-xs text-[#b8a58a]">
                  Please check your login details and try again.
                </p>
              </div>

              {/* Try Again */}
              <button
                type="button"
                onClick={closeErrorPopup}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d6ad62] px-5 py-3.5 text-sm font-bold text-[#21170f] shadow-lg transition-all duration-300 hover:bg-[#e6c27d]"
              >
                <RefreshCw size={17} />
                Try Again
              </button>

              <p className="mt-4 text-[11px] text-[#8e7c63]">
                Secure Admin Access · Baglamukhi Pujan Havan
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Popup Animation */}
      <style jsx>{`
        @keyframes popupIn {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </main>
  );
}
