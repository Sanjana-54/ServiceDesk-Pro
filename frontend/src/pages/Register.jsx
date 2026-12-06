
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function BrandPanel() {
  return (
    <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#101b3d] px-7 py-8 text-white sm:px-10 lg:min-h-screen lg:px-14 lg:py-12">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#ff5d73]/10 blur-3xl" />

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

      <div className="relative z-10 mt-10 lg:mt-16">
        <p className="text-xs font-bold tracking-[0.25em] text-[#ff8292]">
          BUILT FOR BETTER IT SUPPORT
        </p>

        <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
          One workspace.
          <span className="block text-[#ff7185]">
            Every solution.
          </span>
        </h2>

        <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100/75 sm:text-base">
          Bring your support operations together. Create your
          account and get started with a more organized way to
          manage IT services.
        </p>

        <div className="relative mt-10 max-w-xl rounded-2xl border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm">
          <p className="text-xs font-semibold text-white">
            Everything connected
          </p>

          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff5d73]/15 text-lg text-[#ff8292]">
                ▣
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Incident management
                </p>
                <p className="mt-1 text-xs text-blue-200/70">
                  Track and manage support requests
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-lg text-sky-300">
                ◈
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Asset management
                </p>
                <p className="mt-1 text-xs text-blue-200/70">
                  Keep IT resources organized
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-lg text-emerald-300">
                ♧
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Team collaboration
                </p>
                <p className="mt-1 text-xs text-blue-200/70">
                  Keep everyone on the same page
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="relative z-10 mt-10 text-xs text-blue-200/50">
        Organized. Connected. Efficient.
      </p>
    </section>
  );
}

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Employee",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", formData);

      alert("Account created successfully.");

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] lg:grid lg:grid-cols-[1.1fr_0.9fr]">
      <BrandPanel />

      {/* Registration panel */}
      <main className="flex min-h-[700px] items-center justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff0f2] text-xl font-extrabold text-[#ff5d73] lg:hidden">
              SD
            </div>

            <p className="text-xs font-bold tracking-[0.2em] text-[#ff5d73]">
              GET STARTED
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101b3d] sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Register to access your ServiceDesk workspace.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#172554]"
              >
                Full name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
                required
                autoComplete="name"
              />
            </div>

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
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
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
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-20 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
                  required
                  minLength={6}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#ff5d73] hover:text-[#d9435c]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Use at least 6 characters.
              </p>
            </div>

            {/* Account type */}
            <div>
              <label
                htmlFor="role"
                className="mb-2 block text-sm font-semibold text-[#172554]"
              >
                Account type
              </label>

              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#ff7185] focus:ring-4 focus:ring-[#ff7185]/10"
                required
              >
                <option value="Employee">Employee</option>
                <option value="Technician">Technician</option>
                <option value="IT Manager">IT Manager</option>
                <option value="Asset Manager">Asset Manager</option>
              </select>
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
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          {/* Login link */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t border-slate-200 pt-6 text-sm">
            <span className="text-slate-500">
              Already have an account?
            </span>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="font-bold text-[#ff5d73] transition hover:text-[#d9435c]"
            >
              Sign in
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>♢</span>
            Secure access to your ServiceDesk workspace
          </div>
        </div>
      </main>
    </div>
  );
}

export default Register;
