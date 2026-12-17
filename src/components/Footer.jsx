'use client'
import Link from "next/link";
import {
    PawPrint,
    Facebook,
    Instagram,
    Twitter,
    Mail,
    Phone,
    MapPin,
    Heart,
    ArrowRight,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Pets", href: "/pets" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
];

const supportLinks = [
    { name: "Adoption Process", href: "/adoption-process" },
    { name: "Pet Care Tips", href: "/pet-care" },
    { name: "FAQs", href: "/faq" },
    { name: "Privacy Policy", href: "/privacy-policy" },
];

export default function Footer() {
    return (
        <footer className="bg-[#183B56] text-white">
            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand Information */}
                    <div>
                        <Link href="/" className="mb-5 inline-flex items-center gap-2">
                            <div className="rounded-xl bg-[#F68B1F] p-2.5">
                                <PawPrint size={27} className="text-white" />
                            </div>
                            <span className="text-2xl font-extrabold">
                                Paw<span className="text-[#F68B1F]">Haven</span>
                            </span>
                        </Link>

                        <p className="mb-6 max-w-xs text-sm leading-7 text-gray-300">
                            Every pet deserves a loving home. We connect wonderful animals
                            with caring people to create happy forever families.
                        </p>

                        <div className="flex items-center gap-3">
                            {[
                                { Icon: FaFacebookF, href: "https://facebook.com" },
                                { Icon: FaInstagram, href: "https://instagram.com" },
                                { Icon: FaTwitter, href: "https://twitter.com" },
                            ].map(({ Icon, href }, index) => (
                                <a
                                    key={index}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Social media"
                                    className="rounded-full bg-white/10 p-3 transition hover:bg-[#F68B1F]"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">Quick Links</h3>
                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-2 text-sm text-gray-300 transition hover:translate-x-1 hover:text-[#F68B1F]"
                                    >
                                        <ArrowRight size={15} className="text-[#F68B1F]" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">Support</h3>
                        <ul className="space-y-4">
                            {supportLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-2 text-sm text-gray-300 transition hover:translate-x-1 hover:text-[#F68B1F]"
                                    >
                                        <ArrowRight size={15} className="text-[#F68B1F]" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="mb-6 text-lg font-bold">Get In Touch</h3>

                        <ul className="space-y-5 text-sm text-gray-300">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 shrink-0 text-[#F68B1F]" size={19} />
                                <span>Dhaka, Bangladesh</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone className="shrink-0 text-[#F68B1F]" size={19} />
                                <a href="tel:+8801700000000" className="hover:text-[#F68B1F]">
                                    +880 1700-000000
                                </a>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail className="shrink-0 text-[#F68B1F]" size={19} />
                                <a
                                    href="mailto:hello@pawhaven.com"
                                    className="break-all hover:text-[#F68B1F]"
                                >
                                    hello@pawhaven.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-white/10 p-7 md:flex-row md:items-center">
                    <div>
                        <h3 className="text-xl font-bold">Stay Connected with PawHaven!</h3>
                        <p className="mt-2 text-sm text-gray-300">
                            Get pet adoption updates and helpful pet care tips.
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex w-full max-w-md gap-2"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email"
                            aria-label="Email address"
                            className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#F68B1F]"
                            required
                        />
                        <button
                            type="submit"
                            className="shrink-0 rounded-lg bg-[#F68B1F] px-5 py-3 text-sm font-semibold transition hover:bg-orange-600"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-gray-300 md:flex-row lg:px-8">
                    <p>
                        © {new Date().getFullYear()} PawHaven. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1.5">
                        Made with
                        <Heart size={15} className="fill-[#F68B1F] text-[#F68B1F]" />
                        for every pet
                    </p>
                </div>
            </div>
        </footer>
    );
}
