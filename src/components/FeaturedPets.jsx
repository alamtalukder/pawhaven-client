import Link from "next/link";
import {
    PawPrint,
    MapPin,
    CalendarDays,
    VenusAndMars,
    ArrowRight,
    Heart,
} from "lucide-react";

const FeaturedPets = async () => {
    let pets = [];
    let error = false;

    try {
        const res = await fetch(process.env.PETS_API_URL, {
            next: { revalidate: 60 },
        });

        if (!res.ok) {
            throw new Error("Failed to fetch pets");
        }

        const data = await res.json();

        // API may return an array or an object containing pets
        pets = Array.isArray(data)
            ? data
            : data.pets || data.data || [];

    } catch (err) {
        console.error("Featured Pets Error:", err);
        error = true;
    }

    // Show at least 6 pets when the API has them
    const featuredPets = pets.slice(0, 6);

    return (
        <section className="bg-[#F8FAFC] px-4 py-20">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-12 text-center">

                    <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#F68B1F]">
                        Meet Your New Best Friend
                    </span>

                    <h2 className="text-3xl font-bold text-[#183B56] md:text-4xl">
                        Featured <span className="text-[#F68B1F]">Pets</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-500">
                        Find your perfect companion from our lovely pets.
                        Give them a loving home and make a lifelong friend.
                    </p>

                </div>

                {/* Error State */}
                {error ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <PawPrint
                            size={45}
                            className="mx-auto mb-4 text-[#F68B1F]"
                        />

                        <h3 className="text-xl font-bold text-[#183B56]">
                            Unable to Load Pets
                        </h3>

                        <p className="mt-2 text-gray-500">
                            Please try again later.
                        </p>
                    </div>
                ) : featuredPets.length === 0 ? (
                    /* Empty State */
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <PawPrint
                            size={45}
                            className="mx-auto mb-4 text-[#F68B1F]"
                        />

                        <h3 className="text-xl font-bold text-[#183B56]">
                            No Pets Available Yet
                        </h3>

                        <p className="mt-2 text-gray-500">
                            New lovely pets will appear here soon.
                        </p>
                    </div>
                ) : (

                    /* Pets Grid */
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                        {featuredPets.map((pet) => (
                            <div
                                key={pet._id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >

                                {/* Pet Image */}
                                <div className="relative h-60 overflow-hidden bg-orange-50">

                                    {pet.imageUrl ? (
                                        <img
                                            src={pet.imageUrl}
                                            alt={pet.petName}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            <PawPrint
                                                size={65}
                                                className="text-[#F68B1F]"
                                            />
                                        </div>
                                    )}

                                    {/* Featured Badge */}
                                    <span className="absolute left-4 top-4 rounded-full bg-[#F68B1F] px-4 py-1.5 text-xs font-bold text-white">
                                        Featured Pet
                                    </span>

                                    {/* Favorite Icon */}
                                    <div className="absolute right-4 top-4 rounded-full bg-white p-2 text-[#F68B1F] shadow">
                                        <Heart size={19} />
                                    </div>

                                </div>

                                {/* Pet Information */}
                                <div className="p-5">

                                    <div className="mb-3 flex items-center justify-between gap-2">

                                        <h3 className="text-xl font-bold text-[#183B56]">
                                            {pet.petName}
                                        </h3>

                                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#F68B1F]">
                                            {pet.species}
                                        </span>

                                    </div>

                                    <p className="mb-4 text-sm text-gray-500">
                                        {pet.breed || "Mixed Breed"}
                                    </p>

                                    {/* Pet Details */}
                                    <div className="grid grid-cols-2 gap-3 border-y border-gray-100 py-4">

                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <CalendarDays
                                                size={17}
                                                className="text-[#F68B1F]"
                                            />
                                            {pet.age || "Not specified"}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <VenusAndMars
                                                size={17}
                                                className="text-[#F68B1F]"
                                            />
                                            {pet.gender || "Not specified"}
                                        </div>

                                        <div className="col-span-2 flex items-center gap-2 text-sm text-gray-600">
                                            <MapPin
                                                size={17}
                                                className="text-[#F68B1F]"
                                            />
                                            {pet.location || "Location not specified"}
                                        </div>

                                    </div>

                                    {/* Price and Button */}
                                    <div className="mt-5 flex items-center justify-between gap-3">

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Adoption Fee
                                            </p>

                                            <p className="text-lg font-bold text-[#183B56]">
                                                ৳{Number(pet.adoptionFee || 0).toLocaleString("en-BD")}
                                            </p>
                                        </div>

                                        <Link
                                            href={`/pets/${pet._id}`}
                                            className="inline-flex items-center gap-2 rounded-xl bg-[#183B56] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F68B1F]"
                                        >
                                            View Details
                                            <ArrowRight size={16} />
                                        </Link>

                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* View All Pets */}
                <div className="mt-12 text-center">

                    <Link
                        href="/pets"
                        className="inline-flex items-center gap-2 rounded-xl border-2 border-[#183B56] px-7 py-3 font-semibold text-[#183B56] transition hover:border-[#F68B1F] hover:bg-[#F68B1F] hover:text-white"
                    >
                        Explore All Pets
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </div>
        </section>
    );
};

export default FeaturedPets;
