import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Rreth Nesh"
        subtitle="Njihuni me ekipin dhe historinë e Auto Shkolla Aureli"
        backgroundImage="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80&fit=crop"
      />

      {/* About Content */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div className="animate-on-scroll-left">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Historia Jonë
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-6">
                Mbi 10 Vjet Duke Formuar Shoferë të Sigurt
              </h2>
              <p className="text-neutral-dark/70 leading-relaxed mb-4">
                Auto Shkolla Aureli u themelua në vitin 2014 në Tiranë me
                vizionin për të ndryshuar mënyrën se si mësohet drejtimi i
                automjeteve në Shqipëri. Qëllimi ynë ka qenë gjithmonë i
                thjeshtë: të formojmë shoferë të përgjegjshëm që kontribuojnë
                në sigurinë rrugore.
              </p>
              <p className="text-neutral-dark/70 leading-relaxed mb-4">
                Gjatë këtyre viteve, kemi investuar vazhdimisht në teknologji
                moderne, në trajnimin e instruktorëve tanë dhe në përmirësimin
                e programeve mësimore. Sot, jemi krenarë që kemi një nga
                shkallët më të larta të kalimit në provim në gjithë vendin.
              </p>
              <p className="text-neutral-dark/70 leading-relaxed">
                Çdo student që hyn në dyert tona trajtohet me respekt dhe
                vëmendje individuale. Ne e kuptojmë që mësimi i ngasjes mund
                të jetë stresues, prandaj krijojmë një mjedis të ngrohtë dhe
                inkurajues ku çdokush mund të mësojë me ritmin e vet.
              </p>
            </div>

            {/* Image */}
            <div className="relative animate-on-scroll-right">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80&fit=crop"
                  alt="Ekipi ynë"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[400px] lg:h-[500px]"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "5000+", label: "Studentë të Diplomuar" },
              { number: "98%", label: "Shkalla e Kalimit" },
              { number: "15+", label: "Instruktorë" },
              { number: "10+", label: "Vjet Përvojë" },
            ].map((stat, i) => (
              <div key={i} className="text-center animate-on-scroll-scale">
                <p className="text-4xl lg:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </p>
                <p className="text-white/80 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - replaces old mission stats */}
      <FAQSection />

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Vlerat Tona
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2">
              Çfarë Na Dallon
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Siguria Para Së Gjithash",
                desc: "Siguria rrugore është prioriteti ynë numër një. Çdo mësim fokusohet në teknikat e sigurta të ngasjes.",
                image:
                  "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600&q=80&fit=crop",
              },
              {
                title: "Qasje Individuale",
                desc: "Çdo student ka nevojat e veta. Ne përshtatim mësimet sipas ritmit dhe stilit tuaj të mësimit.",
                image:
                  "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=600&q=80&fit=crop",
              },
              {
                title: "Teknologji Moderne",
                desc: "Përdorim automjete të reja me pajisje sigurie moderne dhe sisteme digjitale mësimore.",
                image:
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80&fit=crop",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 animate-on-scroll"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={value.image}
                    alt={value.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-neutral-dark/70 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
