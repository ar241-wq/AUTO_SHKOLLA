"use client";

import { useState } from "react";
import Image from "next/image";

const faqs = [
  {
    question: "Sa kohë zgjat procesi i marrjes së patentës?",
    answer:
      "Procesi zakonisht zgjat 2-3 muaj për kursin standard, ose 6 javë për kursin intensiv. Kjo varet nga disponueshmëria juaj dhe shpejtësia e mësimit.",
  },
  {
    question: "A mund të zgjedh orarin e mësimeve?",
    answer:
      "Po, ne ofrojmë orar plotësisht fleksibël. Mund të zgjidhni mësimet në mëngjes, pasdite ose mbrëmje, sipas nevojave tuaja.",
  },
  {
    question: "Çfarë ndodh nëse nuk kaloj provimin?",
    answer:
      "Nëse nuk kaloni provimin, ne ofrojmë sesione shtesë praktike falas për t'ju përgatitur për provimin e dytë. Sukesi juaj është prioriteti ynë.",
  },
  {
    question: "A përfshihen materialet mësimore në çmim?",
    answer:
      "Po, të gjitha materialet mësimore, librat, testet simuluese dhe aksesi në platformën tonë online përfshihen në çmimin e kursit.",
  },
  {
    question: "Cilat kategori patentash ofroni?",
    answer:
      "Aktualisht ofrojmë kurse për Kategorinë B (automjete) dhe Kategorinë A (motoçikletë). Kontaktoni për informacion mbi kategori të tjera.",
  },
  {
    question: "A ka mundësi pagese me këste?",
    answer:
      "Po, ofrojmë mundësi pagese me këste pa interes. Mund ta ndani pagesën në 2-3 këste gjatë kohëzgjatjes së kursit.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Pyetje të Shpeshta
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-4">
            Pse Na Zgjedhin Studentët
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* FAQ Dropdowns - Left */}
          <div className="space-y-4 animate-on-scroll-left">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span
                    className={`font-semibold pr-4 transition-colors duration-300 ${
                      openIndex === index ? "text-accent" : "text-primary"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      openIndex === index
                        ? "rotate-180 text-accent"
                        : "text-neutral-dark/40"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-400 ease-in-out ${
                    openIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-neutral-dark/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Image - Right */}
          <div className="relative animate-on-scroll-right">
            <div className="rounded-2xl overflow-hidden shadow-2xl sticky top-28">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80&fit=crop"
                alt="Instruktori me studentin"
                width={800}
                height={700}
                className="object-cover w-full h-[500px] lg:h-[600px]"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-xl p-5 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-dark/60">Keni pyetje? Na telefononi</p>
                    <p className="text-lg font-bold text-primary">+355 69 123 4567</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
