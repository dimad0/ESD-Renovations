export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  faqs: { question: string; answer: string }[];
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface NavLink {
  label: string;
  href: string;
}
