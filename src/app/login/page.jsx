"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    PawPrint,
    Eye,
    EyeOff,
    Mail,
    Lock,
    Heart,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";

const SigninPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError("");

        const formData = new FormData(event.target);

        const email = formData.get("email");
        const password = formData.get("password");

        try {
            const { data, error } = await authClient.signIn.email({
                email,
                password,
                callbackURL: "/dashboard",
            });

            if (error) {
                throw new Error(
                    error.message || "Invalid email or password!"
                );
            }

            router.push("/dashboard");
            router.refresh();

        } catch (error) {
            setError(error.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-12">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

                {/* Left Side */}
                <div className="relative hidden flex-col justify-between overflow-hidden bg-[#183B56] p-10 text-white md:flex">

                    {/* Logo */}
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

                    {/* Content */}
                    <div className="relative z-10">

                        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                            <Heart size={16} className="text-[#F68B1F]" />
                            Welcome Back
                        </span>

                        <h1 className="mb-5 text-4xl font-bold leading-tight">
                            Your Next Best Friend Is Waiting for You.
                        </h1>

                        <p className="text-lg leading-8 text-gray-300">
                            Sign in to continue your journey with PawHaven.
                            Discover lovely pets and give them a forever home.
                        </p>

                    </div>

                    {/* Footer */}
                    <p className="text-sm text-gray-400">
                        © 2026 PawHaven. All rights reserved.
                    </p>

                    {/* Decorative Circles */}
                    <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

                    <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

                </div>

                {/* Right Side */}
                <div className="p-6 sm:p-10 lg:p-12">

                    {/* Mobile Logo */}
                    <Link
                        href="/"
                        className="mb-8 flex items-center gap-2 text-xl font-bold text-[#183B56] md:hidden"
                    >
                        <PawPrint className="text-[#F68B1F]" />
                        PawHaven
                    </Link>

                    {/* Heading */}
                    <div className="mb-8">

                        <h2 className="text-3xl font-bold text-[#183B56]">
                            Welcome Back!
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Sign in to your account and continue your adoption journey.
                        </p>

                    </div>

                    {/* Sign In Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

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
                                    autoComplete="email"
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
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="w-full bg-transparent px-3 py-3.5 outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400"
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>

                            </div>
                        </div>

                        {/* Forgot Password */}
                        <div className="flex justify-end">

                            <Link
                                href="/forgot-password"
                                className="text-sm font-semibold text-[#F68B1F] hover:underline"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-[#F68B1F] py-3.5 font-bold text-white transition hover:bg-[#e7790e] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-3">

                        <div className="h-px flex-1 bg-gray-200" />

                        <span className="text-sm text-gray-400">
                            New to PawHaven?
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
                        <Button onClick={handleGoogleSignin}> <FcGoogle />Sign In with google</Button>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600">

                        Don't have an account?{" "}

                        <Link
                            href="/signup"
                            className="font-bold text-[#F68B1F] hover:underline"
                        >
                            Create Account
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
};

export default SigninPage;

