"use client";

import { useState } from "react";
import { CalendarDays, Heart, X } from "lucide-react";
import { toast } from "@heroui/react";

const AdoptionModal = ({
  petId,
  petName,
  userName,
  userEmail,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.target);

    const adoptionData = {
      petId,
      pickupDate: formData.get("pickupDate"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("http://localhost:5000/adoption-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(adoptionData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Request failed");
      }

      setMessage("Adoption request submitted successfully!");
      event.target.reset();
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      {/* Open Modal Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F68B1F] px-5 py-3.5 font-bold text-white transition hover:bg-orange-600"
      >
        <Heart size={19} />
        Apply for Adoption
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="adoption-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close adoption form"
              className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-red-50 hover:text-red-500"
            >
              <X size={20} />
            </button>

            <h2
              id="adoption-title"
              className="pr-10 text-2xl font-bold text-[#183B56]"
            >
              Adoption Request
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Complete the form to start your adoption journey.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Pet Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Pet Name
                </label>
                <input
                  value={petName || ""}
                  readOnly
                  className="w-full rounded-xl border bg-slate-50 px-4 py-3"
                />
              </div>

              {/* User Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  User Name
                </label>
                <input
                  value={userName || ""}
                  readOnly
                  className="w-full rounded-xl border bg-slate-50 px-4 py-3"
                />
              </div>

              {/* User Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  User Email
                </label>
                <input
                  type="email"
                  value={userEmail || ""}
                  readOnly
                  className="w-full rounded-xl border bg-slate-50 px-4 py-3"
                />
              </div>

              {/* Pickup Date */}
              <div>
                <label
                  htmlFor="pickupDate"
                  className="mb-2 block text-sm font-semibold"
                >
                  Pickup Date
                </label>
                <div className="relative">
                  <CalendarDays
                    size={19}
                    className="absolute left-4 top-3.5 text-[#F68B1F]"
                  />
                  <input
                    id="pickupDate"
                    name="pickupDate"
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-xl border px-4 py-3 pl-11"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Why would you like to adopt this pet?"
                  className="w-full resize-none rounded-xl border px-4 py-3"
                />
              </div>

              <p className="rounded-xl bg-orange-50 p-3 text-sm text-orange-700">
                Request status: <strong>Pending</strong>
              </p>

              {message && (
                <p role="status" className="text-sm text-slate-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F68B1F] px-5 py-3.5 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Heart size={19} />
                {loading ? "Submitting..." : "Submit Adoption Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdoptionModal;
