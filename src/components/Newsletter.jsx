
import { Mail, Send } from "lucide-react";

const Newsletter = () => {
  return (
    <section className="px-5 py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden bg-emerald-700 rounded-3xl px-6 py-14 md:py-20 md:px-16">

          {/* Background Decoration */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-600 rounded-full opacity-50" />
          <div className="absolute -bottom-28 -left-20 w-80 h-80 bg-emerald-800 rounded-full opacity-50" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">

            {/* Icon */}
            <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail size={32} className="text-white" />
            </div>

            {/* Heading */}
            <p className="text-emerald-200 font-semibold uppercase tracking-widest text-sm mb-3">
              Stay Connected
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
              Stay Connected. Make an Impact.
            </h2>

            <p className="text-emerald-100 text-base md:text-lg leading-relaxed mb-9 max-w-2xl mx-auto">
              Get the latest community events, volunteering opportunities,
              and inspiring stories delivered straight to your inbox.
            </p>

            {/* Newsletter Form - UI Only */}
            <div className="bg-white p-2 rounded-xl flex flex-col sm:flex-row gap-2 max-w-xl mx-auto shadow-lg">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 outline-none text-gray-800 placeholder:text-gray-400 bg-transparent min-w-0"
              />

              <button
                type="button"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                Subscribe
                <Send size={17} />
              </button>
            </div>

            <p className="text-emerald-200 text-sm mt-5">
              Join our community and be part of something meaningful.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
