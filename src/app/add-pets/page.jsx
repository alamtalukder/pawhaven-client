"use client";

import { useState } from "react";
import { Image, PawPrint, Upload } from "lucide-react";

const AddPet = () => {
  const [imagePreview, setImagePreview] = useState("");

  const handleImagePreview = (event) => {
    const url = event.target.value;
    setImagePreview(url);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const petData = Object.fromEntries(formData.entries());

    console.log("Pet Data:", petData);

    // Send petData to your backend API here

    const res = await fetch('http://localhost:5000/addpet', {
      method: 'POST', 
      headers:{
        'Content-type': 'application/json'
      }, 
      body: JSON.stringify(petData)
    })
    const data = await res.json()
    console.log("Success: ", data)

}

  return (
    <section className="min-h-screen bg-[#FFF8F2] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F68B1F] text-white shadow-lg shadow-orange-200">
            <PawPrint size={28} />
          </div>

          <h1 className="text-3xl font-extrabold text-[#183B56] sm:text-4xl">
            Add a Pet for Adoption
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-slate-500">
            Help a loving pet find their forever home by providing accurate
            information about them.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Basic Information */}
            <div>
              <h2 className="mb-5 text-xl font-bold text-[#183B56]">
                Basic Information
              </h2>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Pet Name */}
                <div>
                  <label
                    htmlFor="petName"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Pet Name *
                  </label>

                  <input
                    id="petName"
                    name="petName"
                    type="text"
                    placeholder="e.g. Bruno"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                {/* Species */}
                <div>
                  <label
                    htmlFor="species"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Species *
                  </label>

                  <select
                    id="species"
                    name="species"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select species</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Hamster">Hamster</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Breed */}
                <div>
                  <label
                    htmlFor="breed"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Breed *
                  </label>

                  <input
                    id="breed"
                    name="breed"
                    type="text"
                    placeholder="e.g. Golden Retriever"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                {/* Age */}
                <div>
                  <label
                    htmlFor="age"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Age *
                  </label>

                  <input
                    id="age"
                    name="age"
                    type="text"
                    placeholder="e.g. 2 years"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label
                    htmlFor="gender"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Gender *
                  </label>

                  <select
                    id="gender"
                    name="gender"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="location"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Location *
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="e.g. Dhaka, Bangladesh"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="border-t border-slate-100 pt-8">
              <h2 className="mb-5 text-xl font-bold text-[#183B56]">
                Pet Image
              </h2>

              <label
                htmlFor="imageUrl"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Image URL *
              </label>

              <div className="relative">
                <Image
                  size={20}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  id="imageUrl"
                  name="imageUrl"
                  type="url"
                  placeholder="Paste your ImgBB/Postimages URL"
                  required
                  onChange={handleImagePreview}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Upload your image to ImgBB or Postimages and paste the direct
                image URL here.
              </p>

              {/* Preview */}
              {imagePreview && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100">
                  <img
                    src={imagePreview}
                    alt="Pet preview"
                    className="h-56 w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            {/* Health Information */}
            <div className="border-t border-slate-100 pt-8">
              <h2 className="mb-5 text-xl font-bold text-[#183B56]">
                Health Information
              </h2>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Health Status */}
                <div>
                  <label
                    htmlFor="healthStatus"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Health Status *
                  </label>

                  <select
                    id="healthStatus"
                    name="healthStatus"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select health status</option>
                    <option value="Healthy">Healthy</option>
                    <option value="Good">Good</option>
                    <option value="Under Treatment">Under Treatment</option>
                    <option value="Special Care Required">
                      Special Care Required
                    </option>
                  </select>
                </div>

                {/* Vaccination */}
                <div>
                  <label
                    htmlFor="vaccinationStatus"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Vaccination Status *
                  </label>

                  <select
                    id="vaccinationStatus"
                    name="vaccinationStatus"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select vaccination status</option>
                    <option value="Fully Vaccinated">
                      Fully Vaccinated
                    </option>
                    <option value="Partially Vaccinated">
                      Partially Vaccinated
                    </option>
                    <option value="Not Vaccinated">
                      Not Vaccinated
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Adoption Details */}
            <div className="border-t border-slate-100 pt-8">
              <h2 className="mb-5 text-xl font-bold text-[#183B56]">
                Adoption Details
              </h2>

              <div className="space-y-5">

                {/* Adoption Fee */}
                <div>
                  <label
                    htmlFor="adoptionFee"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Adoption Fee *
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-3 text-slate-500">
                      ৳
                    </span>

                    <input
                      id="adoptionFee"
                      name="adoptionFee"
                      type="number"
                      min="0"
                      placeholder="e.g. 5000"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-9 pr-4 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Description *
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    rows="5"
                    placeholder="Tell potential adopters about this pet, their personality, habits, and special needs..."
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>
            </div>

            {/* Owner Information */}
            <div className="border-t border-slate-100 pt-8">
              <h2 className="mb-5 text-xl font-bold text-[#183B56]">
                Owner Information
              </h2>

              <div>
                <label
                  htmlFor="ownerEmail"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Owner Email *
                </label>

                <input
                  id="ownerEmail"
                  name="ownerEmail"
                  type="email"
                  placeholder="owner@example.com"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#F68B1F] focus:ring-2 focus:ring-orange-100"
                />

                <p className="mt-2 text-xs text-slate-400">
                  This email will be used to contact the pet owner regarding
                  adoption requests.
                </p>
              </div>
            </div>

            {/* Submit */}
            <div className="border-t border-slate-100 pt-8">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F68B1F] px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 active:scale-[0.99]"
              >
                <Upload size={19} />
                Add Pet for Adoption
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
};

export default AddPet;
