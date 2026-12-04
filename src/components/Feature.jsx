
import {
  CalendarDays,
  Users,
  HeartHandshake,
  HandHeart,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Discover Events",
    description:
      "Explore upcoming social development events, volunteering opportunities, and community activities.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Users,
    title: "Join Community",
    description:
      "Connect with like-minded people and become part of a community that creates positive change.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: HeartHandshake,
    title: "Create Events",
    description:
      "Organize meaningful events, share your ideas, and invite people to participate.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: HandHeart,
    title: "Make an Impact",
    description:
      "Volunteer your time, support social causes, and help build a better tomorrow.",
    color: "bg-purple-100 text-purple-600",
  },
];

const FeatureSection = () => {
  return (
    <section className="py-20 px-5 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-emerald-600 font-semibold uppercase tracking-widest text-sm mb-3">
            Our Features
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Make an Impact
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Discover opportunities, connect with people, and take action
            together to create a stronger and better community.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7 mb-5">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
                  Learn More
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeatureSection;
