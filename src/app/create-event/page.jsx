
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

const CreateEventPage = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventType: "",
    image: "",
    location: "",
    date: "",
  });

  // Tomorrow's date in local YYYY-MM-DD format
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const minDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!session?.user?.email) {
      toast.error("Please login first!");
      return;
    }

    // Extra date validation
    if (!formData.date || formData.date <= minDate) {
      toast.error("Please select a future date!");
      return;
    }

    const eventData = {
      ...formData,
      creatorEmail: session.user.email,
    };

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/create-events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(eventData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create event");
      }

      toast.success("Event created successfully!");

      setTimeout(() => {
        router.push("/upcoming-events");
      }, 1200);

    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (!session?.user) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold mb-3">
          Please Login First
        </h2>
        <button
          onClick={() => router.push("/login")}
          className="bg-emerald-600 text-white px-6 py-3 rounded-lg"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 py-16 px-5">
      <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow-sm">

        <div className="text-center mb-8">
          <p className="text-emerald-600 font-semibold uppercase text-sm tracking-widest">
            Make a Difference
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Create a New Event
          </h1>

          <p className="text-gray-500 mt-2">
            Organize an event and bring your community together.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Event Title */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Event Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter event title"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your event..."
              rows={4}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            />
          </div>

          {/* Event Type */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Event Type
            </label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            >
              <option value="">Select event type</option>
              <option value="Cleanup">Cleanup</option>
              <option value="Plantation">Plantation</option>
              <option value="Donation">Donation</option>
              <option value="Education">Education</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Community Service">Community Service</option>
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Thumbnail Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Event Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter event location"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            />
          </div>

          {/* Event Date */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Event Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={minDate}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 placeholder:text-gray-400 text-black"
            />
            <p className="text-xs text-gray-500 mt-2">
              Only future dates are allowed.
            </p>
          </div>

          {/* Creator Email */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Creator Email
            </label>
            <input
              type="email"
              value={session.user.email}
              readOnly
              className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-4 py-3 outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-3.5 rounded-lg transition"
          >
            {loading ? "Creating Event..." : "Create Event"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default CreateEventPage;
