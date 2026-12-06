
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function BrandPanel() {
  return (
    <section className="relative flex min-h-[330px] flex-col justify-between overflow-hidden bg-[#101b3d] px-7 py-8 text-white sm:px-10 lg:min-h-screen lg:px-14 lg:py-12">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#ff5d73]/10 blur-3xl" />

      {/* Branding */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff5d73] text-xl font-extrabold shadow-lg">
          SD
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            ServiceDesk Pro
          </h1>
          <p className="text-xs text-blue-200">
            IT Service Management
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 mt-10 lg:mt-16">
        <p className="text-xs font-bold tracking-[0.25em] text-[#ff8292]">
          YOUR IT OPERATIONS HUB
        </p>

        <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
          IT operations,
          <span className="block text-[#ff7185]">
            under control.
          </span>
        </h2>

        <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100/75 sm:text-base">
          A unified workspace for incidents, assets, teams and
          service management. Keep every support operation
          connected and organized.
        </p>

        {/* Dashboard illustration */}
        <div className="relative mt-10 max-w-xl">
          <div className="absolute inset-0 rounded-3xl bg-blue-500/20 blur-3xl" />

          <div className="relative rounded-2xl border border-white/15 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-sm sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold text-white">
                  Operations overview
                </p>
                <p className="mt-1 text-[10px] text-blue-200/70">
                  ServiceDesk workspace
                </p>
              </div>

              <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
                ● Systems active
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                <span className="text-lg text-[#ff7185]">▣</span>
                <p className="mt-2 text-xl font-bold">24</p>
                <p className="mt-1 text-[10px] text-blue-200/70">
                  Open tickets
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                <span className="text-lg text-sky-300">◈</span>
                <p className="mt-2 text-xl font-bold">08</p>
                <p className="mt-1 text-[10px] text-blue-200/70">
                  In progress
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                <span className="text-lg text-emerald-300">✓</span>
                <p className="mt-2 text-xl font-bold">96</p>
                <p className="mt-1 text-[10px] text-blue-200/70">
                  Resolved
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1530]/60 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff5d73]/15 text-[#ff8292]">
                ✓
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold">
                  Support operations
                </p>
                <p className="mt-1 text-[10px] text-blue-200/70">
                  Tickets, assets and teams in one place
                </p>
              </div>

              <span className="text-xs text-emerald-300">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-blue-100/80">
          <span>⚡ Incident management</span>
          <span>▦ Asset tracking</span>
          <span>♧ Team collaboration</span>
        </div>
      </div>

      <p className="relative z-10 mt-10 text-xs text-blue-200/50">
        Organized. Connected. Efficient.
      </p>
    </section>
  );
}

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "System Admin") {
        navigate("/admin");
      } else if (user.role === "IT Manager") {
        navigate("/manager");
      } else if (user.role === "Asset Manager") {
        navigate("/asset-manager");
      } else if (user.role === "Technician") {
        navigate("/technician");
      } else {
        navigate("/employee");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] lg:grid lg:grid-cols-[1.1fr_0.9fr]">
      <BrandPanel />

      {/* Login panel */}
      <main className="flex min-h-[650px] items-center justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-12">
        <div className="w-full max-w-md">
          <div className="mb-9">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff0f2] text-xl font-extrabold text-[#ff5d73] lg:hidden">
              SD
            </div>

            <p className="text-xs font-bold tracking-[0.2em] text-[#ff5d73]">
              SECURE WORKSPACE ACCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101b3d] sm:text-4xl">
              Welcome back
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to continue to your ServiceDesk workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#172554]"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
                required
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#172554]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-20 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#ff5d73] hover:text-[#d9435c]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                <span className="mr-2">!</span>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#172554] to-[#ff5d73] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <span>→</span>}
            </button>
          </form>

          {/* Register link */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-slate-200 pt-7 text-sm">
            <span className="text-slate-500">
              Don't have an account?
            </span>

            <button
              type="button"
              onClick={() => navigate("/register")}
              className="font-bold text-[#ff5d73] transition hover:text-[#d9435c]"
            >
              Create account
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>♢</span>
            Secure access to your ServiceDesk workspace
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
