"use client";

import { useState, useCallback, useEffect } from "react";
import { services } from "@/data/services";
import Card from "./Card";

export default function ServicesSection() {
  const [page, setPage] = useState(0);
  const perPage = 2;
  const totalPages = Math.ceil(services.length / perPage);

  const next = useCallback(() => {
    setPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const prev = useCallback(() => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const visible = services.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 animate-on-scroll">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Çfarë Ofrojmë
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-4">
            Shërbimet Tona
          </h2>
          <p className="text-neutral-dark/60 max-w-2xl mx-auto leading-relaxed">
            Ofrojmë një gamë të plotë shërbimesh për të ju përgatitur që nga
            mësimi i parë deri te marrja e patentës.
          </p>
        </div>

        {/* 2-Card Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[200px]">
            {visible.map((service) => (
              <Card key={service.id} {...service} />
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 lg:-translate-x-6 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-neutral-light hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Previous"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 lg:translate-x-6 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-neutral-light hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Next"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === page
                  ? "w-10 bg-accent"
                  : "w-2.5 bg-neutral-dark/20 hover:bg-neutral-dark/40"
              }`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
