"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartHandshake,
  Mail,
  Lock,
  User,
  Camera,
  Eye,
  EyeOff,
  ArrowRight,
  Users,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Password Validation
  const validatePassword = (password) => {
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      return false;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter!");
      return false;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter!");
      return false;
    }

    return true;
  };

  // Register with Email and Password
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validatePassword(formData.password)) {
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        image: formData.photoURL,
        callbackURL: "/sign-in",
      });

      if (error) {
        toast.error(error.message || "Registration failed!");
        return;
      }

      toast.success("Registration successful!");

      router.push("/");
      router.refresh();

    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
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
              Be the Change You Want to See.
            </h1>

            <p className="text-emerald-100 leading-7">
              Join our community, discover meaningful events,
              connect with people, and make a positive impact together.
            </p>
          </div>

          <p className="relative z-10 text-emerald-200 text-sm">
            Connecting People. Building Communities.
          </p>
        </div>

        {/* Right Side */}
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
              Join Our Community
            </p>

            <h2 className="text-3xl font-bold text-gray-900">
              Create Your Account
            </h2>

            <p className="text-gray-500 mt-3">
              Sign up today and start making a difference.
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleRegister} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none text-black placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
            </div>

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
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none text-black placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
            </div>

            {/* Photo URL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Photo URL
              </label>

              <div className="relative">
                <Camera
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="url"
                  name="photoURL"
                  value={formData.photoURL}
                  onChange={handleChange}
                  placeholder="https://example.com/photo.jpg"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none text-black placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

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
                  placeholder="Create a password"
                  required
                  minLength={6}
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-12 py-3 outline-none text-black placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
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

              <p className="text-xs text-gray-500 mt-2">
                At least 6 characters, including one uppercase and one lowercase letter.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-3.5 rounded-lg flex items-center justify-center gap-2 transition"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-gray-500 text-sm mt-8">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="text-emerald-600 font-semibold hover:text-emerald-700"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
};

export default RegisterPage;