import { ArrowRight, Heart, PawPrint } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFF8F2]">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

                {/* Left Content */}
                <div className="max-w-xl">
                    {/* Small Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
                        <PawPrint size={16} />
                        Give a Pet a Second Chance
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl font-extrabold leading-tight text-[#183B56] sm:text-5xl lg:text-6xl">
                        Find Your New
                        <span className="block text-[#F68B1F]">
                            Best Friend
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg">
                        Every pet deserves a loving home. Explore adorable pets waiting
                        for their forever family and make a difference today.
                    </p>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                        <Link href={'/pets'} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F68B1F] px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600" >
                            Find a Pet
                            <ArrowRight size={19} />
                        </Link>

                        <Link href={'/about'} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-[#183B56] transition hover:bg-slate-50">
                            <Heart size={18} />
                            How It Works
                        </Link>

                    </div>

                    {/* Stats */}
                    <div className="mt-10 flex gap-8 border-t border-orange-100 pt-7">
                        <div>
                            <h3 className="text-2xl font-bold text-[#183B56]">500+</h3>
                            <p className="text-sm text-slate-500">Pets Adopted</p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-[#183B56]">200+</h3>
                            <p className="text-sm text-slate-500">Happy Families</p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-[#183B56]">100%</h3>
                            <p className="text-sm text-slate-500">Love & Care</p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative">
                    {/* Decorative Circle */}
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-200/50 blur-2xl" />
                    <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-200/40 blur-2xl" />

                    {/* Image Container */}
                    <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80"
                            alt="Happy dog waiting for adoption"
                            className="h-[420px] w-full object-cover sm:h-[500px]"
                        />

                        {/* Floating Card */}
                        <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                                <Heart
                                    size={23}
                                    className="fill-orange-500 text-orange-500"
                                />
                            </div>

                            <div>
                                <p className="font-bold text-[#183B56]">
                                    Every Paw Deserves a Home
                                </p>
                                <p className="text-sm text-slate-500">
                                    Start your adoption journey today.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;