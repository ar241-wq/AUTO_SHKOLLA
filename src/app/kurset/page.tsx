import PageHeader from "@/components/PageHeader";
import CourseCard from "@/components/CourseCard";
import CTASection from "@/components/CTASection";
import { courses } from "@/data/courses";

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Kurset Tona"
        subtitle="Zgjidhni kursin e duhur për ju dhe filloni menjëherë"
        backgroundImage="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&q=80&fit=crop"
      />

      {/* Courses Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Çmimet dhe Planet
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-4">
              Zgjidhni Planin Tuaj
            </h2>
            <p className="text-neutral-dark/60 max-w-2xl mx-auto leading-relaxed">
              Ofrojmë plane të ndryshme për të përmbushur nevojat e çdokujt.
              Të gjitha kurset përfshijnë material mësimor dhe provime
              simuluese.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-neutral-light rounded-2xl p-8 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Keni Pyetje Rreth Kurseve?
                </h3>
                <p className="text-neutral-dark/70 leading-relaxed">
                  Ekipi ynë është gjithmonë i gatshëm t&apos;ju ndihmojë të
                  zgjidhni kursin më të përshtatshëm për ju. Na kontaktoni
                  për një konsultë falas.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+35569123456"
                  className="bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-full font-semibold text-center transition-all duration-300 hover:shadow-lg"
                >
                  Telefononi Tani
                </a>
                <a
                  href="mailto:info@autoshkolla-aureli.al"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3.5 rounded-full font-semibold text-center transition-all duration-300"
                >
                  Dërgo Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
