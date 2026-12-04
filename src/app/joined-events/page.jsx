
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

const JoinedEventsPage = () => {
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    const fetchJoinedEvents = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined-events?email=${encodeURIComponent(session.user.email)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch joined events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [session, isPending]);

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading joined events...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Please login first
        </h2>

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

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Joined Events
          </h1>

          <p className="mt-2 text-gray-500">
            All the events you have joined.
          </p>
        </div>

        {/* Events */}
        {events.length === 0 ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              You haven't joined any events yet!
            </h2>

            <p className="mt-2 text-gray-500">
              Explore upcoming events and join your community.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-5 inline-block rounded-lg bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
            >
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                    {event.eventType}
                  </span>

                  <h2 className="mt-3 text-xl font-bold text-gray-900">
                    {event.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-gray-500">
                    <p>📍 {event.location}</p>

                    <p>
                      📅{" "}
                      {new Date(event.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <Link
                    href={`/upcoming-events/${event.eventId}`}
                    className="mt-5 block rounded-lg bg-emerald-600 py-3 text-center font-medium text-white hover:bg-emerald-700"
                  >
                    View Event
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default JoinedEventsPage;
