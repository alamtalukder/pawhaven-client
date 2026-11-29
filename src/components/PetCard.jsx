import {
  Heart,
  ShieldCheck,
  CalendarDays,
  VenusAndMars,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LuMapPin } from "react-icons/lu";

const PetCard = ({ allPet }) => {
  const {
    _id, 
    petName,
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
  } = allPet;

  return (
    <div>

      <div className=" bg-base-100 w-96 shadow-sm mx-auto">
        {/* Pet Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            width={350}
            height={350}
            src={imageUrl}
            alt={petName}
            className="object-cover transition duration-500 group-hover:scale-105 w-full"
          />


          {/* Species Badge */}
          <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-[#183B56] shadow-sm">
            {species}
          </div>

          {/* Favorite Button */}
          <button
            type="button"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-sm transition hover:bg-[#F68B1F] hover:text-white"
          >
            <Heart size={19} />
          </button>

          {/* Vaccination */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white">
            <ShieldCheck size={14} />
            {vaccinationStatus}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 w-95">

          {/* Name + Breed */}
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-[#183B56]">
              {petName}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {breed}
            </p>
          </div>

          {/* Pet Information */}
          <div className="grid grid-cols-2 gap-3">

            {/* Age */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
              <CalendarDays
                size={18}
                className="text-[#F68B1F]"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Age
                </p>
                <p className="text-sm font-semibold text-slate-700">
                  {age}
                </p>
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
              <VenusAndMars
                size={18}
                className="text-[#F68B1F]"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Gender
                </p>
                <p className="text-sm font-semibold text-slate-700">
                  {gender}
                </p>
              </div>
            </div>

            {/* Health */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
              <Stethoscope
                size={18}
                className="text-[#F68B1F]"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Health
                </p>
                <p className="text-sm font-semibold text-slate-700">
                  {healthStatus}
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
              <LuMapPin
                size={18}
                className="text-[#F68B1F]"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Location
                </p>
                <p className="truncate text-sm font-semibold text-slate-700">
                  {location}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
            {description}
          </p>

          {/* Bottom Section */}
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">

            {/* Adoption Fee */}
            <div>
              <p className="text-xs text-slate-400">
                Adoption Fee
              </p>

              <p className="text-xl font-bold text-[#F68B1F]">
                ৳{Number(adoptionFee).toLocaleString()}
              </p>
            </div>

            {/* Details Button */}
            <Link href={`/all-pets/${_id}`}>
              <button
                type="button"
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#183B56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F68B1F]"
              >
                View Details
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default PetCard;


