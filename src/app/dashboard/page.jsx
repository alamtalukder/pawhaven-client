import Link from "next/link";
import {
    ClipboardList,
    PlusCircle,
    Heart,
    ArrowRight,
} from "lucide-react";

const dashboardCards = [
    {
        title: "My Requests",
        description: "Track your pet adoption requests and their status.",
        href: "/dashboard/my-requests",
        icon: ClipboardList,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Add Pet",
        description: "Create a new pet listing for adoption.",
        href: "/dashboard/add-pet",
        icon: PlusCircle,
        color: "bg-orange-100 text-orange-600",
    },
    {
        title: "My Listings",
        description: "Manage the pets you have listed for adoption.",
        href: "/dashboard/my-listings",
        icon: Heart,
        color: "bg-pink-100 text-pink-600",
    },
];

export default function DashboardPage() {
    return (
        <div>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#183B56]">
                    Welcome to PawHaven!
                </h2>
                <p className="mt-2 text-gray-500">
                    Manage your adoption activities from one place.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {dashboardCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${card.color}`}>
                                <Icon size={27} />
                            </div>

                            <h3 className="text-xl font-bold text-[#183B56]">
                                {card.title}
                            </h3>

                            <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                                {card.description}
                            </p>

                            <Link
                                href={card.href}
                                className="mt-5 inline-flex items-center gap-2 font-semibold text-[#F68B1F] hover:gap-3"
                            >
                                Explore
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
