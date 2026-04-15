import Image from "next/image";
import Link from "next/link";
import { Course } from "@/types";

export default function CourseCard({ name, description, image }: Course) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-lg font-bold text-white drop-shadow-lg">
            {name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-neutral-dark/70 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>
        <Link
          href="/kontakt"
          className="block text-center bg-primary hover:bg-primary-light text-white py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg"
        >
          Na Kontaktoni
        </Link>
      </div>
    </div>
  );
}
