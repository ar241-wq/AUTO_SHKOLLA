import Image from "next/image";
import { Service } from "@/types";

export default function Card({ title, description, image }: Service) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-row animate-on-scroll">
      {/* Image - Left Side */}
      <div className="relative w-1/3 min-h-[180px] shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
      </div>

      {/* Content - Right Side */}
      <div className="p-6 flex flex-col justify-center flex-1">
        <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-neutral-dark/70 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
