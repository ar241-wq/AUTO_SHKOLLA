"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHeader
        title="Na Kontaktoni"
        subtitle="Jemi këtu për t'ju ndihmuar — plotësoni formularin ose na kontaktoni drejtpërdrejt"
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80&fit=crop"
      />

      <section className="py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
            {/* Contact Form */}
            <div className="animate-on-scroll-left">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Formulari i Kontaktit
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mt-2 mb-6 sm:mb-8">
                Dërgoni një Mesazh
              </h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-10 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">
                    Mesazhi u Dërgua!
                  </h3>
                  <p className="text-green-700">
                    Faleminderit për mesazhin tuaj. Do t&apos;ju kontaktojmë sa më shpejt.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-accent font-semibold hover:underline"
                  >
                    Dërgo një mesazh tjetër
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-dark mb-1.5">
                        Emri i Plotë *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="p.sh. Arta Hoxha"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-dark/20 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 text-neutral-dark placeholder:text-neutral-dark/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-neutral-dark mb-1.5">
                        Numri i Telefonit *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="+355 69 xxx xxxx"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-dark/20 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 text-neutral-dark placeholder:text-neutral-dark/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-dark mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="email@shembull.com"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-dark/20 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 text-neutral-dark placeholder:text-neutral-dark/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="course" className="block text-sm font-medium text-neutral-dark mb-1.5">
                      Kursi që ju Intereson
                    </label>
                    <select
                      id="course"
                      name="course"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-dark/20 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 text-neutral-dark bg-white"
                    >
                      <option value="">Zgjidhni një kurs...</option>
                      <option value="b-standard">Kategoria B - Standard</option>
                      <option value="b-intensiv">Kategoria B - Intensiv</option>
                      <option value="a-motociklete">Kategoria A - Motoçikletë</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-dark mb-1.5">
                      Mesazhi *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Shkruani mesazhin tuaj këtu..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-dark/20 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 text-neutral-dark placeholder:text-neutral-dark/40 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
                  >
                    Dërgo Mesazhin
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info + Map */}
            <div className="animate-on-scroll-right">
              {/* Map */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2996.0!2d19.8039722!3d41.3243889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDHCsDE5JzI3LjgiTiAxOcKwNDgnMTQuMyJF!5e0!3m2!1sen!2s!4v1714000000000"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                  title="Vendndodhja e Auto Shkolla Igli"
                />
              </div>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="bg-neutral-light rounded-xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Adresa</h3>
                    <p className="text-neutral-dark/70 text-sm">Rruga e Durrësit, Nr. 45, Tiranë, Shqipëri</p>
                  </div>
                </div>

                <div className="bg-neutral-light rounded-xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Telefon</h3>
                    <p className="text-neutral-dark/70 text-sm">0696171637 - 0682064261</p>
                  </div>
                </div>

                <div className="bg-neutral-light rounded-xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Orari</h3>
                    <p className="text-neutral-dark/70 text-sm">E Hënë - E Shtunë: 08:00 - 20:00</p>
                    <p className="text-neutral-dark/70 text-sm">E Diel: Mbyllur</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
