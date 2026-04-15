import Image from "next/image";
import Link from "next/link";
import { Course } from "@/types";

export default function CourseCard({
  name,
  description,
  price,
  duration,
  image,
  features,
}: Course) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      {/* Image Header */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
          {price}
        </div>

        {/* Duration Tag */}
        <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-medium">
          {duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-primary mb-2">{name}</h3>
        <p className="text-neutral-dark/70 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-6 flex-1">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-sm text-neutral-dark/70"
            >
              <svg
                className="w-4 h-4 text-accent shrink-0"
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
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/kurset"
          className="block text-center bg-primary hover:bg-primary-light text-white py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg"
        >
          Regjistrohu Tani
        </Link>
      </div>
    </div>
  );
}
