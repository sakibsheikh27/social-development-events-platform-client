
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/events`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 animate-pulse">Loading events...</p>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 min-h-screen py-16 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-semibold uppercase tracking-widest text-sm mb-3">
            Make A Difference
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Upcoming Community Events
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Discover meaningful events, connect with people, and
            become a part of positive change in your community.
          </p>
        </div>

        {/* Event Cards */}
        {events.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <h2 className="text-xl font-semibold text-gray-700">
              No Upcoming Events Found
            </h2>
            <p className="text-gray-500 mt-2">
              Check back later for new community events.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={event.image}
                    width={50}
                    height={50}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-full">
                    {event.eventType}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">

                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-1">
                    {event.title}
                  </h2>

                  <p className="text-gray-500 text-sm leading-6 mb-5 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                      <CalendarDays size={18} className="text-emerald-600" />
                      <span>{formatDate(event.date)}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                      <MapPin size={18} className="text-emerald-600" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                  </div>

                  {/* Details Button */}
                  <Link
                    href={`/upcoming-events/${event._id}`}
                    className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition"
                  >
                    View Details
                    <ArrowRight size={18} />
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

export default UpcomingEvents;
