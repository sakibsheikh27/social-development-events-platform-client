
import Link from "next/link";
import { ArrowRight, HeartHandshake, Users } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative min-h-[650px] flex items-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2000')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/75 to-gray-900/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 py-24">

        <div className="max-w-3xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-4 py-2 text-emerald-300 mb-7">
            <HeartHandshake size={18} />
            <span className="text-sm font-semibold">
              Together for a Better Tomorrow
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Make a Difference.
            <span className="block text-emerald-400">
              Build a Better Community.
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-200 text-base sm:text-lg leading-8 max-w-2xl mb-9">
            Join hands with passionate people to create meaningful
            change. Discover local volunteering opportunities,
            participate in community events, and help build a
            brighter future for everyone.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <Link
              href="/upcoming-events"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-7 py-4 font-semibold text-white transition"
            >
              Explore Upcoming Events
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/create-event"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 px-7 py-4 font-semibold text-white hover:bg-white hover:text-gray-900 transition"
            >
              <Users size={20} />
              Create an Event
            </Link>

          </div>

          {/* Bottom Highlights */}
          <div className="flex flex-wrap gap-8 sm:gap-12 mt-14 pt-8 border-t border-white/20">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Volunteer
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                Give your time
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                Connect
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                Meet good people
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                Inspire
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                Create real change
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;
