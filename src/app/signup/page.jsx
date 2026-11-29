"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PawPrint,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Heart,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button, Separator } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";

const SignupPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const userData = {
      name,
      email,
      password,
    };
    console.log(userData)

    try {
      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/",
      });

      // const res = await fetch("/api/auth/register", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(userData),
      // });

      // const data = await res.json();

      if (error) {
        throw new Error(data.message || "Registration failed!");
      }

      event.target.reset();
      router.push("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignin = async () =>{
    const data = await authClient.signIn.social({
      provider: "google", 
    }); 
  }; 

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#183B56] p-10 text-white md:flex">

          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="rounded-xl bg-[#F68B1F] p-2">
                <PawPrint size={26} />
              </div>

              <span className="text-2xl font-bold">
                PawHaven
              </span>
            </Link>
          </div>

          <div className="relative z-10">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
              <Heart size={16} className="text-[#F68B1F]" />
              Find Your Forever Friend
            </span>

            <h1 className="mb-5 text-4xl font-bold leading-tight">
              Every Pet Deserves a Loving Home.
            </h1>

            <p className="text-lg leading-8 text-gray-300">
              Join PawHaven and help pets find their
              forever families. Your next best friend
              might be waiting for you!
            </p>
          </div>

          <p className="text-sm text-gray-400">
            © 2026 PawHaven. All rights reserved.
          </p>

          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        </div>

        {/* Right Side - Signup Form */}
        <div className="p-6 sm:p-10 lg:p-12">

          <div className="mb-8">
            <Link
              href="/"
              className="mb-8 flex items-center gap-2 text-xl font-bold text-[#183B56] md:hidden"
            >
              <PawPrint className="text-[#F68B1F]" />
              PawHaven
            </Link>

            <h2 className="text-3xl font-bold text-[#183B56]">
              Create Account
            </h2>

            <p className="mt-2 text-gray-500">
              Join our community and start your adoption journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#F68B1F]">
                <User size={19} className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  className="w-full bg-transparent px-3 py-3.5 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#F68B1F]">
                <Mail size={19} className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  required
                  className="w-full bg-transparent px-3 py-3.5 outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#F68B1F]">
                <Lock size={19} className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  minLength={6}
                  required
                  className="w-full bg-transparent px-3 py-3.5 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#F68B1F]">
                <Lock size={19} className="text-gray-400" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  required
                  className="w-full bg-transparent px-3 py-3.5 outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-gray-400"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#F68B1F] py-3.5 font-bold text-white transition hover:bg-[#e7790e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-400">
              Already have an account?
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
           <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-400">
             Or Sign In with
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
         
          <div className="text-center my-5 w-full">
             <Button onClick={handleGoogleSignin}> <FcGoogle/>Sign In with google</Button>
          </div>

          <p className="text-center text-sm text-gray-600">
            Already a member?{" "}
            <Link
              href="/signin"
              className="font-bold text-[#F68B1F] hover:underline"
            >
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default SignupPage;