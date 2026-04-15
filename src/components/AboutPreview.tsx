import Image from "next/image";
import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-on-scroll-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80&fit=crop"
                alt="Instruktori dhe studenti"
                width={800}
                height={600}
                className="object-cover w-full h-[400px] lg:h-[500px]"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />

            {/* Stats badge */}
            <div className="absolute -bottom-6 -right-6 lg:bottom-8 lg:-right-8 bg-white rounded-2xl shadow-xl p-6">
              <p className="text-3xl font-bold text-accent">10+</p>
              <p className="text-sm text-neutral-dark/70">Vjet Përvojë</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="animate-on-scroll-right">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Rreth Nesh
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-6">
              Shkolla e Drejtimit që Kujdeset për Ju
            </h2>
            <p className="text-neutral-dark/70 leading-relaxed mb-4">
              Auto Shkolla Aureli u themelua me misionin për të ofruar
              arsimin më të mirë të drejtimit në Shqipëri. Ne besojmë se çdo
              person meriton të mësojë të ngasë në mënyrë të sigurt dhe me
              besim.
            </p>
            <p className="text-neutral-dark/70 leading-relaxed mb-8">
              Me instruktorë të çertifikuar, automjete moderne dhe një
              qasje individuale ndaj çdo studenti, ne kemi ndihmuar mbi
              5,000 persona të marrin patentën e tyre me sukses.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div>
                <p className="text-2xl font-bold text-primary">5000+</p>
                <p className="text-sm text-neutral-dark/60">Studentë</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">98%</p>
                <p className="text-sm text-neutral-dark/60">Shkalla e Kalimit</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">15+</p>
                <p className="text-sm text-neutral-dark/60">Instruktorë</p>
              </div>
            </div>

            <Link
              href="/rreth-nesh"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Lexo Më Shumë
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
