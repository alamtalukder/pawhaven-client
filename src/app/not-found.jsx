'use client'
import Link from "next/link";
import { PawPrint, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-[80vh] items-center justify-center bg-[#FFF9F2] px-6 py-16">
            <div className="mx-auto w-full max-w-2xl text-center">

                {/* Paw Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
                    <PawPrint size={42} className="text-[#F68B1F]" />
                </div>

                {/* 404 */}
                <h1 className="text-8xl font-extrabold tracking-tight text-[#F68B1F] sm:text-9xl">
                    404
                </h1>

                <h2 className="mt-4 text-3xl font-bold text-[#183B56] sm:text-4xl">
                    Oops! Lost Your Way?
                </h2>

                <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-gray-600">
                    Looks like this page has wandered off! The page you're looking for
                    doesn't exist or may have been moved. Let's get you back to finding
                    your furry friend.
                </p>

                {/* Decorative Paw Prints */}
                <div className="my-8 flex justify-center gap-5 text-orange-200">
                    <PawPrint size={25} />
                    <PawPrint size={35} />
                    <PawPrint size={25} />
                </div>

                {/* Buttons */}
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F68B1F] px-7 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-orange-600"
                    >
                        <Home size={19} />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#183B56] px-7 py-3.5 font-semibold text-[#183B56] transition hover:bg-[#183B56] hover:text-white"
                    >
                        <ArrowLeft size={19} />
                        Go Back
                    </button>
                </div>

                <p className="mt-10 text-sm font-medium text-gray-500">
                    Don't worry, your perfect companion is still waiting for you!
                    <span className="ml-1">🐾</span>
                </p>
            </div>
        </main>
    );
}
