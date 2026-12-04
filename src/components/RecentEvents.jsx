
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

const dummyEvents = [
  {
    _id: "1",
    title: "Community Clean-Up Campaign",
    category: "Environment",
    date: "2026-12-10",
    location: "Dhaka, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
  },
  {
    _id: "2",
    title: "Free Education for Everyone",
    category: "Education",
    date: "2026-12-14",
    location: "Chittagong, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800",
  },
  {
    _id: "3",
    title: "Blood Donation Awareness",
    category: "Healthcare",
    date: "2026-12-18",
    location: "Sylhet, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=800",
  },
  {
    _id: "4",
    title: "Winter Clothes Distribution",
    category: "Charity",
    date: "2026-12-21",
    location: "Rajshahi, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800",
  },
  {
    _id: "5",
    title: "Tree Plantation Program",
    category: "Environment",
    date: "2026-12-25",
    location: "Khulna, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800",
  },
  {
    _id: "6",
    title: "Food for Everyone",
    category: "Community Service",
    date: "2026-12-28",
    location: "Barisal, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800",
  },
];

const RecentEvents = () => {
  return (
    <section className="py-20 px-5 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-12">
          <div>
            <p className="text-emerald-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Don't Miss Out
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Recent Upcoming Events
            </h2>

            <p className="text-gray-600 mt-3">
              Discover meaningful events and become part of something bigger.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            View All Events
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {dummyEvents.map((event) => (
            <div
              key={event._id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Event Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {event.category}
                </span>
              </div>

              {/* Event Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                  {event.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <CalendarDays size={17} className="text-emerald-600" />
                  <span>
                    {new Date(event.date).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-5">
                  <MapPin size={17} className="text-emerald-600" />
                  <span>{event.location}</span>
                </div>

                <Link
                  href={`/upcoming-events/${event._id}`}
                  className="flex items-center justify-center gap-2 w-full border border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white py-2.5 rounded-lg font-semibold transition"
                >
                  View Details
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RecentEvents;
