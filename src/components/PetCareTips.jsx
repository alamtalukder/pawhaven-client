
import Link from "next/link";
import {
    Utensils,
    Stethoscope,
    Bath,
    Footprints,
    Heart,
    Syringe,
    ArrowUpRight,
} from "lucide-react";

const tips = [
    {
        icon: Utensils,
        title: "Healthy Nutrition",
        description:
            "Provide balanced and nutritious food according to your pet's age, size, and health needs.",
        color: "bg-orange-100 text-orange-500",
        link: "/pet-care/nutrition",
    },
    {
        icon: Stethoscope,
        title: "Regular Health Checkups",
        description:
            "Visit a veterinarian regularly to monitor your pet's health and detect problems early.",
        color: "bg-blue-100 text-blue-500",
        link: "/pet-care/health",
    },
    {
        icon: Bath,
        title: "Grooming & Hygiene",
        description:
            "Keep your pet clean with regular bathing, brushing, nail trimming, and proper grooming.",
        color: "bg-purple-100 text-purple-500",
        link: "/pet-care/grooming",
    },
    {
        icon: Footprints,
        title: "Daily Exercise",
        description:
            "Give your pets enough physical activity and playtime to keep them healthy and happy.",
        color: "bg-green-100 text-green-500",
        link: "/pet-care/exercise",
    },
    {
        icon: Heart,
        title: "Love & Attention",
        description:
            "Spend quality time with your pet. Affection and companionship help build trust.",
        color: "bg-pink-100 text-pink-500",
        link: "/pet-care/love",
    },
    {
        icon: Syringe,
        title: "Vaccination",
        description:
            "Follow a veterinarian-recommended vaccination and parasite prevention schedule.",
        color: "bg-yellow-100 text-yellow-600",
        link: "/pet-care/vaccination",
    },
];

const PetCareTips = () => {
    return (
        <section className="bg-white px-4 py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div className="max-w-2xl">

                        <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#F68B1F]">
                            Care With Love
                        </span>

                        <h2 className="mt-4 text-3xl font-bold text-[#183B56] md:text-4xl">
                            Pet Care <span className="text-[#F68B1F]">Tips</span>
                        </h2>

                        <p className="mt-4 leading-7 text-gray-500">
                            A happy pet starts with good care.
                            Learn simple ways to keep your furry
                            friends healthy, safe, and comfortable.
                        </p>

                    </div>

                    <Link
                        href="/pet-care"
                        className="inline-flex items-center gap-2 font-semibold text-[#F68B1F] hover:text-[#183B56]"
                    >
                        Explore All Tips
                        <ArrowUpRight size={19} />
                    </Link>

                </div>

                {/* Tips Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {tips.map((tip) => {
                        const Icon = tip.icon;

                        return (
                            <div
                                key={tip.title}
                                className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
                            >

                                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${tip.color}`}>
                                    <Icon size={28} />
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-[#183B56]">
                                    {tip.title}
                                </h3>

                                <p className="mb-6 text-sm leading-7 text-gray-500">
                                    {tip.description}
                                </p>

                                <Link
                                    href={tip.link}
                                    className="inline-flex items-center gap-2 text-sm font-bold text-[#F68B1F] transition group-hover:gap-3"
                                >
                                    Read More
                                    <ArrowUpRight size={17} />
                                </Link>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
};

export default PetCareTips;
