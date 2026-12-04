"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ManageEventsPage = () => {
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [updating, setUpdating] = useState(false);

  // নিজের events load করা
  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    const fetchMyEvents = async () => {
      try {
        const response = await fetch(
          `${API_URL}/my-events?email=${encodeURIComponent(session.user.email)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvents();
  }, [session, isPending]);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSelectedEvent({
      ...selectedEvent,
      [name]: value,
    });
  };

  // Event update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      const response = await fetch(
        `${API_URL}/events/${selectedEvent._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...selectedEvent,
            creatorEmail: session.user.email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setEvents((previousEvents) =>
        previousEvents.map((event) =>
          event._id === selectedEvent._id ? selectedEvent : event
        )
      );

      setSelectedEvent(null);
      toast.success("Event updated successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdating(false);
    }
  };

  // Event delete
  const handleDelete = async () => {
    try {
      const response = await fetch(
        `${API_URL}/events/${deleteId}?email=${encodeURIComponent(session.user.email)}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== deleteId)
      );

      setDeleteId(null);
      toast.success("Event deleted successfully!");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (isPending || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Loading your events...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Please login first</h2>
        <Link
          href="/login"
          className="rounded-lg bg-emerald-600 px-6 py-3 text-white"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Manage My Events
            </h1>
            <p className="mt-2 text-gray-500">
              View, update and delete your created events.
            </p>
          </div>

          <Link
            href="/create-event"
            className="rounded-lg bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700"
          >
            + Create Event
          </Link>
        </div>

        {events.length === 0 ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              You haven't created any events yet.
            </h2>
            <p className="mt-2 text-gray-500">
              Create your first event and make a difference!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <Image
                width={50}
                height={50}
                  src={event.image}
                  alt={event.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                    {event.eventType}
                  </span>

                  <h2 className="mt-3 text-xl font-bold text-gray-900">
                    {event.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-1 text-sm text-gray-500">
                    <p>📍 {event.location}</p>
                    <p>
                      📅{" "}
                      {new Date(event.date).toLocaleDateString("en-GB")}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() =>
                        setSelectedEvent({
                          ...event,
                          date: new Date(event.date)
                            .toISOString()
                            .split("T")[0],
                        })
                      }
                      className="flex-1 rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700"
                    >
                      Update
                    </button>

                    <button
                      onClick={() => setDeleteId(event._id)}
                      className="flex-1 rounded-lg bg-red-600 py-2.5 font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Update Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form
            onSubmit={handleUpdate}
            className="my-8 w-full max-w-xl space-y-4 rounded-xl bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Update Event
              </h2>

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Event Title
              </label>
              <input
                type="text"
                name="title"
                value={selectedEvent.title}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={selectedEvent.description}
                onChange={handleChange}
                required
                rows={3}
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Event Type
              </label>
              <select
                name="eventType"
                value={selectedEvent.eventType}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              >
                <option value="">Select event type</option>
                <option value="Cleanup">Cleanup</option>
                <option value="Plantation">Plantation</option>
                <option value="Donation">Donation</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="Awareness">Awareness</option>
                <option value="Social Service">Social Service</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                value={selectedEvent.image}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={selectedEvent.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Event Date
              </label>
              <input
                type="date"
                name="date"
                value={selectedEvent.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={updating}
              className="w-full rounded-lg bg-emerald-600 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updating ? "Updating..." : "Save Changes"}
            </button>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 text-center">
            <h2 className="text-xl font-bold text-gray-900">
              Delete this event?
            </h2>

            <p className="mt-2 text-gray-500">
              This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 rounded-lg border border-gray-300 py-2.5 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="flex-1 rounded-lg bg-red-600 py-2.5 font-medium text-white hover:bg-red-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ManageEventsPage;