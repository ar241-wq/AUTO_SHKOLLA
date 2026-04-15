import Image from "next/image";
import { courses } from "@/data/courses";
import CourseCard from "./CourseCard";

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
            Zgjidhni Kursin Tuaj
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Kurset Tona
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
            Kemi kurse për çdo nevojë dhe buxhet. Zgjidhni kursin që ju
            përshtatet më mirë dhe filloni rrugëtimin tuaj.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}
