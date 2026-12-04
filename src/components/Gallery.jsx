
import Image from "next/image";

const galleryImages = [
  {
    id: 1,
    title: "Community Clean-up",
    category: "Environment",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1000",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    title: "Food Distribution",
    category: "Charity",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800",
    className: "",
  },
  {
    id: 3,
    title: "Tree Plantation",
    category: "Environment",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800",
    className: "",
  },
  {
    id: 4,
    title: "Education for Children",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800",
    className: "",
  },
  {
    id: 5,
    title: "Helping Hands",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=800",
    className: "",
  },
];

const GallerySection = () => {
  return (
    <section className="py-20 px-5 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-emerald-600 font-semibold uppercase tracking-widest text-sm mb-3">
            Our Gallery
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Moments That Make a Difference
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Every picture tells a story of kindness, teamwork, and hope.
            Explore the beautiful moments from our community events.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-5">
          {galleryImages.map((item) => (
            <div
              key={item.id}
              className={`relative group overflow-hidden rounded-2xl ${item.className}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90" />

              {/* Image Text */}
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <span className="text-xs font-semibold bg-emerald-600 px-3 py-1 rounded-full">
                  {item.category}
                </span>

                <h3 className="text-lg md:text-xl font-bold mt-3">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GallerySection;
