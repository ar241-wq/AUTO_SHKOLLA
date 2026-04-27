"use client";

import { useState, useEffect, useCallback } from "react";

const advantages = [
  {
    title: "Orar Fleksibël",
    desc: "Zgjidhni orarin që ju përshtatet — mëngjes, pasdite ose mbrëmje. Ne përshtatemi sipas nevojave tuaja.",
  },
  {
    title: "Automjete të Sigurta",
    desc: "Flota jonë përbëhet nga automjete moderne me pajisje të plota sigurie dhe mirëmbajtje të rregullt.",
  },
  {
    title: "Lokacion Qendror",
    desc: "Zyrat tona ndodhen në qendër të Tiranës, lehtësisht të aksesueshme me transport publik.",
  },
  {
    title: "Instruktorë të Çertifikuar",
    desc: "Të gjithë instruktorët tanë janë të liçensuar dhe kanë mbi 5 vjet përvojë në mësimdhënie.",
  },
  {
    title: "Çmime Konkurruese",
    desc: "Ofrojmë çmimet më të mira në treg pa kompromentuar cilësinë. Mundësi pagese me këste.",
  },
  {
    title: "Metodë Inovative",
    desc: "Përdorim teknologji moderne dhe metoda bashkëkohore për një përvojë mësimore efektive.",
  },
];

export default function AdvantagesCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % advantages.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + advantages.length) % advantages.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const item = advantages[current];

  return (
    <div className="max-w-3xl mx-auto text-center">
      {/* Card */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 min-h-[180px] sm:min-h-[220px] flex flex-col items-center justify-center transition-all duration-500">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
          {item.title}
        </h3>
        <p className="text-white/80 leading-relaxed text-base sm:text-lg max-w-xl">
          {item.desc}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
        <button
          onClick={prev}
          className="w-12 h-12 rounded-full border-2 border-white/30 hover:border-white hover:bg-white/10 flex items-center justify-center transition-all duration-300"
          aria-label="Previous"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {advantages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 bg-accent"
                  : "w-2 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-12 h-12 rounded-full border-2 border-white/30 hover:border-white hover:bg-white/10 flex items-center justify-center transition-all duration-300"
          aria-label="Next"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
