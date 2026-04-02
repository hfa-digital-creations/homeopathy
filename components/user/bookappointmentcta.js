"use client";

import { useState } from "react";
import { apiRequest } from "@/utils/apiHelper";

const defaultForm = {
  name: "",
  phoneNumber: "",
  preferredDate: "",
  address: "",
  state: "",
  country: "",
  gender: "Male",
  age: "",
  healthProblem: "",
};

const BookAppointmentCTA = () => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    setError("");

    if (!form.name || !form.phoneNumber || !form.preferredDate || !form.healthProblem) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      await apiRequest("/patients", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          phoneNumber: form.phoneNumber,
          healthProblem: form.healthProblem,
          preferredDate: form.preferredDate,
          address: form.address,
          state: form.state,
          country: form.country,
          gender: form.gender,
          age: Number(form.age) || 0,
        }),
      });

      setForm(defaultForm);
      setSuccess(true);

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="Book-appointment-cta" className="w-full bg-white px-4 py-16 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#2E6B3F0D] p-8 md:p-10">

          {success ? (
            <div className="flex flex-col items-center gap-5 py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Appointment Booked!
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  We&apos;ve received your request. Our team will contact you shortly to confirm.
                </p>
              </div>

              <button
                onClick={() => {
                  setSuccess(false);
                  setForm(defaultForm);
                }}
                className="rounded-xl bg-green-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
                  Book Your Appointment
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Take the first step towards holistic health today.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Row 1 */}
              <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* Preferred Date */}
              <div className="mb-5">
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Preferred Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Row 3 */}
              <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                    Gender
                  </label>

                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                    Age
                  </label>

                  <input
                    type="number"
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    placeholder="e.g. 30"
                    min={0}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* Row 4 */}
              <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />

                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Country"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Health Problem */}
              <div className="mb-7">
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Describe your problem <span className="text-red-500">*</span>
                </label>

                <textarea
                  name="healthProblem"
                  value={form.healthProblem}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Briefly describe your symptoms..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-md hover:bg-orange-600 disabled:opacity-60"
              >
                {loading ? "Booking..." : "Confirm Appointment"}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookAppointmentCTA;