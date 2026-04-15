export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Course {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  features: string[];
}
