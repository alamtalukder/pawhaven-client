"use client"
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarImage } from "@heroui/react";
import { Heart, Menu, PawPrint, UserRoundKey, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
    const { data: session, isPending } = authClient.useSession();
    const [user, setUser] = useState(null);

    const handleLogout = async () => {
        await authClient.signOut();
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <a href="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                        <PawPrint size={24} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-slate-800">
                            Paw<span className="text-orange-500">Haven</span>
                        </h1>
                        <p className="text-[10px] font-medium tracking-wide text-gray-400">
                            FIND • LOVE • ADOPT
                        </p>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    <Link href={'/'} className="font-medium text-slate-700 transition hover:text-orange-500">
                        Home
                    </Link>

                    <Link className="font-medium text-slate-700 transition hover:text-orange-500" href={'/all-pets'}>
                        Pets
                    </Link>

                    <Link href={'/how-it-works'} className="font-medium text-slate-700 transition hover:text-orange-500">
                        How It Works
                    </Link>

                    <Link href={'/about'} className="font-medium text-slate-700 transition hover:text-orange-500">
                        About
                    </Link>
                    <Link href={'/contact'} className="font-medium text-slate-700 transition hover:text-orange-500">
                        Contact
                    </Link>

                </div>

                {/* Right Side */}
                {session?.user ? (
                    <div className="flex items-center gap-4">
                        <span>
                            <Avatar>
                                <AvatarImage referrerPolicy="no-referrer" src={user?.image} />
                                <Avatar.Fallback>{session.user.name}</Avatar.Fallback>
                            </Avatar>
                        </span>

                        <button onClick={handleLogout} className="flex items-center gap-2 cursor-pointer rounded-xl bg-[#183B56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F68B1F]">
                            Logout
                        </button>

                    </div>
                ) : (

                    <div className="hidden items-center gap-3 md:flex">
                        <Link href={"/login"} className="flex items-center gap-2 rounded-xl bg-[#183B56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F68B1F]">  <UserRoundKey size={18} />
                            Login
                        </Link>

                        <Link href={"/signup"} className="flex items-center gap-2 rounded-xl bg-[#183B56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F68B1F]"> <UsersRound size={18} />
                            Sign Up
                        </Link>

                        <Link href={'/add-pets'} className="flex items-center gap-2 rounded-xl bg-[#183B56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F68B1F]"> <Heart size={18} />
                            Adopt a Pet
                        </Link>
                    </div>
                )}

                {/* Mobile Menu */}
                <button className="rounded-lg p-2 text-slate-700 hover:bg-gray-100 md:hidden">
                    <Menu size={25} />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
