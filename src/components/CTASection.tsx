import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&q=80&fit=crop"
        alt="Rrugë e bukur"
        fill
        className="object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/90 to-primary/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-on-scroll-scale">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Gati për të Filluar Udhëtimin Tuaj?
        </h2>
        <p className="text-white/90 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Mos prisni më! Regjistrohuni sot dhe bëhuni pjesë e mijëra
          studentëve që kanë marrë patentën me sukses në Auto Shkolla Aureli.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/kurset"
            className="bg-white text-primary hover:bg-neutral-light px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Shiko Kurset
          </Link>
          <a
            href="tel:+35569123456"
            className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
          >
            Na Kontaktoni
          </a>
        </div>
      </div>
    </section>
  );
}
