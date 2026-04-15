import Image from "next/image";
import Link from "next/link";
import { courses } from "@/data/courses";

const featured = courses.filter((c) => ["1", "3", "6", "7", "20", "21"].includes(String(c.id))).slice(0, 6);

export default function CoursesSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=1920&q=80&fit=crop"
        alt="Background"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Kategoritë e Kurseve
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Kurset Tona
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
            Ofrojmë 22+ kategori kursesh - nga patenta e automjetit deri te
            certifikatat speciale për makineri të rënda.
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((course) => (
            <Link
              key={course.id}
              href="/kurset"
              className="group relative rounded-xl overflow-hidden h-48 block"
            >
              <Image
                src={course.image}
                alt={course.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white text-sm font-bold leading-tight">
                  {course.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* See All */}
        <div className="text-center mt-10">
          <Link
            href="/kurset"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-accent/30"
          >
            Shiko Të Gjitha Kurset
          </Link>
        </div>
      </div>
    </section>
  );
}
