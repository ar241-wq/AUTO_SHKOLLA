import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import AdvantagesCarousel from "@/components/AdvantagesCarousel";
import PartnersDropdown from "@/components/PartnersDropdown";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Shërbimet Tona"
        subtitle="Zbuloni gamën e plotë të shërbimeve që ofrojmë për ju"
        backgroundImage="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80&fit=crop"
      />

      {/* Services Detail */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
              >
                {/* Image - alternates sides */}
                <div
                  className={`relative ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  } ${index % 2 === 0 ? "animate-on-scroll-left" : "animate-on-scroll-right"}`}
                >
                  <div className="rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={500}
                      className="object-cover w-full h-[350px]"
                    />
                  </div>
                  <div
                    className={`absolute -bottom-4 ${
                      index % 2 === 0 ? "-right-4" : "-left-4"
                    } w-28 h-28 bg-accent/20 rounded-2xl -z-10`}
                  />
                </div>

                {/* Text */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""} ${index % 2 === 0 ? "animate-on-scroll-right" : "animate-on-scroll-left"}`}>
                  <span className="inline-block bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                    Shërbimi {index + 1}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                    {service.title}
                  </h3>
                  <p className="text-neutral-dark/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <DetailList index={index} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Carousel */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80&fit=crop"
          alt="Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Pse Ne
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              Avantazhet e Auto Shkolla Aureli
            </h2>
          </div>

          <AdvantagesCarousel />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Si Funksionon
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-4">
              Rruga Drejt Patentës në 4 Hapa
            </h2>
            <p className="text-neutral-dark/60 max-w-2xl mx-auto leading-relaxed">
              Procesi ynë i thjeshtë dhe i strukturuar ju çon nga fillimi deri
              te patenta me efikasitet maksimal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Regjistrimi",
                desc: "Vizitoni zyrat tona ose regjistrohuni online. Zgjidhni kursin dhe orarin tuaj.",
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80&fit=crop",
              },
              {
                title: "Mësimi Teorik",
                desc: "Përfundoni mësimet teorike me testet simuluese dhe materialet tona digjitale.",
                image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80&fit=crop",
              },
              {
                title: "Praktika në Rrugë",
                desc: "Filloni mësimet praktike me instruktorin tuaj personal në rrugët e qytetit.",
                image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80&fit=crop",
              },
              {
                title: "Provimi & Patenta",
                desc: "Jepni provimin me besim të plotë dhe merrni patentën tuaj të drejtimit!",
                image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=600&q=80&fit=crop",
              },
            ].map((item, i) => (
              <div key={i} className="group animate-on-scroll">
                <div className="relative rounded-2xl overflow-hidden mb-5 shadow-md">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-48 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-neutral-dark/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Trust Section */}
      <section className="py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Bashkëpunimi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-4">
              Partnerët dhe Mbështetësit Tanë
            </h2>
            <p className="text-neutral-dark/60 max-w-2xl mx-auto leading-relaxed">
              Bashkëpunojmë me institucionet kryesore për të garantuar cilësinë
              më të lartë të shërbimeve tona.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Image */}
            <div className="relative animate-on-scroll-left">
              <div className="rounded-2xl overflow-hidden shadow-2xl sticky top-28">
                <Image
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&fit=crop"
                  alt="Firmosje kontrate"
                  width={800}
                  height={600}
                  className="object-cover w-full h-[450px] lg:h-[520px]"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-xl p-5 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-neutral-dark/60">E liçensuar nga</p>
                      <p className="text-base font-bold text-primary">DPSHTRR - Shqipëri</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />
            </div>

            {/* Dropdown Questions */}
            <div className="animate-on-scroll-right">
              <PartnersDropdown />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function DetailList({ index }: { index: number }) {
  const details = [
    [
      "Mësime interaktive me material vizual",
      "Teste simuluese pas çdo mësimi",
      "Grup i vogël për vëmendje individuale",
      "Orari fleksibël - mëngjes dhe mbrëmje",
    ],
    [
      "Instruktor personal i dedikuar",
      "Automjete moderne me siguri të plotë",
      "Praktikë në kushte të ndryshme rrugore",
      "Filloni me pistë private, pastaj në rrugë",
    ],
    [
      "Teste provimi sipas formatit zyrtar",
      "Analiza e pikave të dobëta",
      "Sesione shtesë pa pagesë nëse nuk kaloni",
      "Material dhe aplikacion online 24/7",
    ],
    [
      "Program i ngjeshur deri në 6 javë",
      "Orë çdo ditë me instruktor të dedikuar",
      "Ideal për studentë dhe profesionistë",
      "Përfshirë mësime teorike dhe praktike",
    ],
  ];

  return (
    <ul className="space-y-3">
      {details[index]?.map((detail, i) => (
        <li
          key={i}
          className="flex items-center gap-3 text-neutral-dark/70"
        >
          <svg
            className="w-5 h-5 text-accent shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {detail}
        </li>
      ))}
    </ul>
  );
}
