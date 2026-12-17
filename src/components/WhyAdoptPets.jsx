
import {
    Heart,
    Home,
    ShieldCheck,
    Smile,
    HandHeart,
    PawPrint,
} from "lucide-react";

const reasons = [
    {
        icon: Heart,
        title: "Save a Life",
        description:
            "Adopting a pet gives an abandoned animal a second chance at a happy and loving life.",
    },
    {
        icon: Home,
        title: "Give Them a Home",
        description:
            "Provide a safe, caring, and comfortable home to a pet that needs a family.",
    },
    {
        icon: HandHeart,
        title: "Support Animal Welfare",
        description:
            "Your adoption helps reduce the number of homeless pets and supports animal welfare.",
    },
    {
        icon: Smile,
        title: "Unconditional Love",
        description:
            "Pets bring happiness, companionship, and endless love into your everyday life.",
    },
    {
        icon: ShieldCheck,
        title: "A Responsible Choice",
        description:
            "Adoption encourages responsible pet ownership and compassionate communities.",
    },
    {
        icon: PawPrint,
        title: "Find Your Best Friend",
        description:
            "Discover a loyal companion who can become a special part of your family.",
    },
];

const WhyAdoptPets = () => {
    return (
        <section className="bg-white px-4 py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-2xl text-center">

                    <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#F68B1F]">
                        Make a Difference
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-[#183B56] md:text-4xl">
                        Why Adopt a <span className="text-[#F68B1F]">Pet?</span>
                    </h2>

                    <p className="mt-4 leading-7 text-gray-500">
                        Adoption is more than bringing a pet home.
                        It is about changing a life and creating a
                        beautiful bond that lasts forever.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {reasons.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group rounded-2xl border border-gray-100 bg-[#F8FAFC] p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:bg-white hover:shadow-xl"
                            >

                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-[#F68B1F] transition group-hover:bg-[#F68B1F] group-hover:text-white">
                                    <Icon size={28} />
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-[#183B56]">
                                    {item.title}
                                </h3>

                                <p className="text-sm leading-7 text-gray-500">
                                    {item.description}
                                </p>

                                <span className="mt-5 block text-sm font-bold text-[#F68B1F]">
                                    0{index + 1}
                                </span>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
};

export default WhyAdoptPets;
