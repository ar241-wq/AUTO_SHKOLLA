import Image from "next/image";
import { Service } from "@/types";

export default function Card({ title, description, image }: Service) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col sm:flex-row animate-on-scroll">
      {/* Image */}
      <div className="relative w-full sm:w-1/3 h-48 sm:h-auto sm:min-h-[180px] shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-transparent to-black/10" />
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col justify-center flex-1">
        <h3 className="text-base sm:text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-neutral-dark/70 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
