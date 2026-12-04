"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";
import {
  CalendarDays,
  MapPin,
  ArrowLeft,
  Users,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const EventDetailsPage = () => {
  const { id } = useParams();
  const { data: session, isPending } = useSession();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [isJoined, setIsJoined] = useState(false);

  // Fetch event details
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`${API_URL}/events/${id}`);

        if (!response.ok) {
          throw new Error("Event not found");
        }

        const data = await response.json();
        setEvent(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEvent();
    }
  }, [id]);

  // Check whether the logged-in user already joined
  useEffect(() => {
    if (isPending || !session?.user?.email || !id) return;

    const checkJoinedEvent = async () => {
      try {
        const response = await fetch(
          `${API_URL}/joined-events?email=${encodeURIComponent(session.user.email)}`
        );

        if (!response.ok) {
          throw new Error("Failed to check joined status");
        }

        const data = await response.json();

        const alreadyJoined = data.some(
          (item) => item.eventId === id
        );

        setIsJoined(alreadyJoined);
      } catch (error) {
        console.error(error);
      }
    };

    checkJoinedEvent();
  }, [session, isPending, id]);

  // Join event
  const handleJoinEvent = async () => {
    if (!session?.user?.email) {
      toast.error("Please login to join this event");
      return;
    }

    setJoining(true);

    try {
      const response = await fetch(`${API_URL}/join-event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId: id,
          userEmail: session.user.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to join event");
      }

      setIsJoined(true);
      toast.success("You joined this event successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setJoining(false);
    }
  };

  if (loading || isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Event not found
        </h2>

        <Link
          href="/upcoming-events"
          className="rounded-lg bg-emerald-600 px-5 py-3 text-white"
        >
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          href="/upcoming-events"
          className="mb-6 inline-flex items-center gap-2 font-medium text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft size={18} />
          Back to Events
        </Link>

        {/* Event Image */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={event.image}
            alt={event.title}
            className="h-[280px] w-full object-cover sm:h-[420px]"
          />

          <div className="p-6 sm:p-8">

            {/* Event Type */}
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              {event.eventType}
            </span>

            {/* Event Title */}
            <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">
              {event.title}
            </h1>

            {/* Event Information */}
            <div className="mt-6 grid gap-4 rounded-xl bg-gray-50 p-5 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <CalendarDays className="text-emerald-600" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Event Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(event.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-emerald-600" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-gray-800">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="text-emerald-600" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Organizer</p>
                  <p className="font-semibold text-gray-800">
                    {event.creatorEmail}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900">
                About This Event
              </h2>

              <p className="mt-3 whitespace-pre-line leading-8 text-gray-600">
                {event.description}
              </p>
            </div>

            {/* Join Button */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              {!session ? (
                <Link
                  href="/login"
                  className="block rounded-lg bg-emerald-600 px-6 py-3 text-center font-semibold text-white hover:bg-emerald-700"
                >
                  Login to Join Event
                </Link>
              ) : (
                <button
                  onClick={handleJoinEvent}
                  disabled={joining || isJoined}
                  className={`w-full rounded-lg px-6 py-3 font-semibold text-white transition sm:w-auto ${
                    isJoined
                      ? "cursor-not-allowed bg-gray-400"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  {joining
                    ? "Joining..."
                    : isJoined
                      ? "Already Joined"
                      : "Join Event"}
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetailsPage;