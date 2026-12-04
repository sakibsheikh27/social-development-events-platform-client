
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartHandshake,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Users,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Email & Password Login
 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const { error } = await authClient.signIn.email({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      toast.error(error.message || "Invalid email or password");
      return;
    }

    // Get updated session
    await authClient.getSession();

    toast.success("Login successful!");

    router.replace("/");
  } catch (error) {
    toast.error(error.message || "Something went wrong!");
  } finally {
    setLoading(false);
  }
};

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      toast.error(error.message || "Google login failed");
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-between bg-emerald-700 text-white p-12 relative overflow-hidden">

          <div className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-600 rounded-full opacity-50" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-800 rounded-full opacity-50" />

          <div className="relative z-10">
            <Link href="/" className="flex items-center gap-2">
              <HeartHandshake size={35} />
              <span className="text-2xl font-bold">
                SocialConnect
              </span>
            </Link>
          </div>

          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mb-7">
              <Users size={35} />
            </div>

            <h1 className="text-4xl font-bold leading-tight mb-5">
              Together We Can Make a Difference.
            </h1>

            <p className="text-emerald-100 leading-7">
              Join our community, discover meaningful events, and
              become part of something bigger. Every small action
              creates a positive change.
            </p>
          </div>

          <p className="relative z-10 text-emerald-200 text-sm">
            Connecting People. Building Communities.
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-6 sm:p-10 lg:p-14">

          {/* Mobile Logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2 mb-10">
            <HeartHandshake className="text-emerald-600" size={30} />
            <span className="text-xl font-bold text-gray-900">
              SocialConnect
            </span>
          </Link>

          <div className="mb-8">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Welcome Back
            </p>

            <h2 className="text-3xl font-bold text-gray-900">
              Login to Your Account
            </h2>

            <p className="text-gray-500 mt-3">
              Welcome back! Please enter your details.
            </p>
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition font-medium text-gray-700"
          >
            <svg viewBox="0 0 48 48" className="w-5 h-5">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.94 46.98 31.7 46.98 24.55Z"/>
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none placeholder:text-gray-500 text-black focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-12 py-3 outline-none placeholder:text-gray-500 text-black focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-emerald-600 w-4 h-4"
              />
              <label
                htmlFor="remember"
                className="text-sm text-gray-600"
              >
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-3.5 rounded-lg flex items-center justify-center gap-2 transition"
            >
              {loading ? "Logging in..." : "Login to Account"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {/* Register Link */}
          <p className="text-center text-gray-500 text-sm mt-8">
            Don't have an account?{" "}
            <Link
              href="/sign-up"
              className="text-emerald-600 font-semibold hover:text-emerald-700"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
};

export default LoginPage;
