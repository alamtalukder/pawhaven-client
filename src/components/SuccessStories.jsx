
import Image from "next/image";
import { Heart, MapPin, Quote } from "lucide-react";

const stories = [
    {
        id: 1,
        name: "Sarah & Bruno",
        pet: "Golden Retriever",
        location: "Dhaka, Bangladesh",
        image:
            "https://images.unsplash.com/photo-1552053831-71594a27632d?w=700&q=85",
        story:
            "Bruno has brought so much happiness into our home. Adopting him was one of the best decisions we ever made.",
    },
    {
        id: 2,
        name: "Emily & Luna",
        pet: "Persian Cat",
        location: "Chattogram, Bangladesh",
        image:
            "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700&q=85",
        story:
            "Luna is now a beloved member of our family. She has made every day more joyful and special.",
    },
    {
        id: 3,
        name: "Michael & Charlie",
        pet: "Beagle",
        location: "Sylhet, Bangladesh",
        image:
            "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=700&q=85",
        story:
            "Charlie is our little bundle of energy. We are grateful that PawHaven helped us find our perfect companion.",
    },
];

const SuccessStories = () => {
    return (
        <section className="bg-[#F8FAFC] px-4 py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-2xl text-center">

                    <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#F68B1F]">
                        Happy Tails
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-[#183B56] md:text-4xl">
                        Success <span className="text-[#F68B1F]">Stories</span>
                    </h2>

                    <p className="mt-4 leading-7 text-gray-500">
                        Every adoption creates a new beginning.
                        Discover the beautiful bonds between pets
                        and their forever families.
                    </p>

                </div>

                {/* Story Cards */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {stories.map((story) => (
                        <div
                            key={story.id}
                            className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">

                                <Image
                                    src={story.image}
                                    alt={`${story.name} adoption story`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition duration-500 group-hover:scale-110"
                                />

                                <div className="absolute right-5 top-5 rounded-full bg-white p-3 text-[#F68B1F] shadow">
                                    <Heart size={20} />
                                </div>

                            </div>

                            {/* Content */}
                            <div className="p-6">

                                <Quote
                                    size={30}
                                    className="mb-3 text-[#F68B1F]"
                                />

                                <p className="min-h-24 text-sm leading-7 text-gray-600">
                                    "{story.story}"
                                </p>

                                <div className="mt-5 border-t border-gray-100 pt-5">

                                    <h3 className="text-lg font-bold text-[#183B56]">
                                        {story.name}
                                    </h3>

                                    <p className="mt-1 text-sm font-medium text-[#F68B1F]">
                                        {story.pet}
                                    </p>

                                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-400">
                                        <MapPin size={16} />
                                        {story.location}
                                    </div>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default SuccessStories;
