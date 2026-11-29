import AdoptionModal from "@/components/AdoptionModal";
import { auth } from "@/lib/auth";
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle,
    Heart,
    MapPin,
    PawPrint,
    ShieldCheck,
    Stethoscope,
    VenusAndMars,
} from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";

const PetDetails = async ({ params }) => {
    const { id } = await params;
    const res = await fetch(`http://localhost:5000/allpets/${id}`)
    const pet = await res.json()

    const session = await auth.api.getSession({
        headers: await headers()
    });

    const user = session?.user;


    const {
        petName,
        userName,
        userEmail,
        species,
        breed,
        age,
        gender,
        imageUrl,
        healthStatus,
        vaccinationStatus,
        location,
        adoptionFee,
        description,
    } = pet;

    return (
        <main className="min-h-screen bg-[#FFF8F2]">
            {/* Header */}
            <div className="border-b border-orange-100 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">

                    <Link
                        href="/pets"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#F68B1F]"
                    >
                        <ArrowLeft size={18} />
                        Back to Pets
                    </Link>

                </div>
            </div>

            {/* Main Content */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

                <div className="grid gap-8 lg:grid-cols-2">

                    {/* ================= IMAGE SECTION ================= */}
                    <div className="relative">

                        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
                            <Image
                                width={550}
                                height={450}
                                src={imageUrl}
                                alt={petName}
                                className="h-100 w-full object-cover sm:h-[550px]"
                            />
                        </div>

                        {/* Favorite */}
                        <button
                            type="button"
                            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-600 shadow-lg transition hover:bg-[#F68B1F] hover:text-white"
                        >
                            <Heart size={22} />
                        </button>

                        {/* Species */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-[#183B56] px-4 py-2 text-sm font-semibold text-white shadow-lg">
                            <PawPrint size={16} />
                            {species}
                        </div>

                    </div>

                    {/* ================= DETAILS SECTION ================= */}
                    <div className="flex flex-col justify-center">

                        {/* Title */}
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#F68B1F]">
                                    {species}
                                </span>

                                <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                    <CheckCircle size={13} />
                                    Available for Adoption
                                </span>
                            </div>

                            <h1 className="text-4xl font-extrabold text-[#183B56] sm:text-5xl">
                                {petName}
                            </h1>

                            <p className="mt-2 text-lg text-slate-500">
                                {breed}
                            </p>
                        </div>

                        {/* Basic Information */}
                        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">

                            {/* Age */}
                            <div className="rounded-2xl bg-white p-4 shadow-sm">
                                <CalendarDays
                                    size={22}
                                    className="mb-2 text-[#F68B1F]"
                                />

                                <p className="text-xs text-slate-400">
                                    Age
                                </p>

                                <p className="mt-1 font-bold text-[#183B56]">
                                    {age}
                                </p>
                            </div>

                            {/* Gender */}
                            <div className="rounded-2xl bg-white p-4 shadow-sm">
                                <VenusAndMars
                                    size={22}
                                    className="mb-2 text-[#F68B1F]"
                                />

                                <p className="text-xs text-slate-400">
                                    Gender
                                </p>

                                <p className="mt-1 font-bold text-[#183B56]">
                                    {gender}
                                </p>
                            </div>

                            {/* Location */}
                            <div className="rounded-2xl bg-white p-4 shadow-sm">
                                <MapPin
                                    size={22}
                                    className="mb-2 text-[#F68B1F]"
                                />

                                <p className="text-xs text-slate-400">
                                    Location
                                </p>

                                <p className="mt-1 truncate font-bold text-[#183B56]">
                                    {location}
                                </p>
                            </div>

                        </div>

                        {/* Health Information */}
                        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm">

                            <h2 className="mb-4 text-lg font-bold text-[#183B56]">
                                Health Information
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">

                                {/* Health */}
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                                        <Stethoscope
                                            size={20}
                                            className="text-[#F68B1F]"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Health Status
                                        </p>

                                        <p className="font-semibold text-slate-700">
                                            {healthStatus}
                                        </p>
                                    </div>
                                </div>

                                {/* Vaccination */}
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                                        <ShieldCheck
                                            size={20}
                                            className="text-green-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Vaccination
                                        </p>

                                        <p className="font-semibold text-slate-700">
                                            {vaccinationStatus}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Adoption Fee */}
                        <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#183B56] p-5 text-white">

                            <div>
                                <p className="text-sm text-slate-300">
                                    Adoption Fee
                                </p>

                                <p className="mt-1 text-3xl font-extrabold">
                                    ৳{Number(adoptionFee).toLocaleString()}
                                </p>
                            </div>

                            <PawPrint
                                size={42}
                                className="text-orange-400"
                            />

                        </div>

                    </div>
                </div>

                {/* ================= DESCRIPTION ================= */}
                <div className="mt-10 grid gap-8 lg:grid-cols-3">

                    {/* About Pet */}
                    <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">

                        <h2 className="text-2xl font-bold text-[#183B56]">
                            About {petName}
                        </h2>

                        <p className="mt-4 leading-8 text-slate-600">
                            {description}
                        </p>

                    </div>

                    {/* Adoption Card */}
                    <div className="rounded-3xl bg-white p-6 shadow-lg">

                        <h2 className="text-xl font-bold text-[#183B56]">
                            Ready to Adopt?
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Give {petName} a loving forever home. Submit an adoption
                            request and our team will get in touch with you.
                        </p>
                        <AdoptionModal
                            petId={id}
                            petName={petName}
                            userName={user?.name}
                            userEmail={user?.email}
                        />

                        <p className="mt-3 text-center text-xs text-slate-400">
                            Your request will be reviewed before approval.
                        </p>

                    </div>

                </div>

                {/* ================= LOCATION ================= */}
                <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
                            <MapPin
                                size={24}
                                className="text-[#F68B1F]"
                            />
                        </div>

                        <div>
                            <h2 className="font-bold text-[#183B56]">
                                Pet Location
                            </h2>

                            <p className="text-sm text-slate-500">
                                {location}
                            </p>
                        </div>

                    </div>

                </div>

            </section>
        </main>
    );
};

export default PetDetails;

