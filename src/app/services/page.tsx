import { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import { SERVICES } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Home Renovation Services in Southeast Michigan",
  description:
    "Full-service home renovation in Southeast Michigan: kitchen remodeling, bathroom remodeling, basement finishing, flooring installation, tiling, painting & cosmetic repair. Serving Detroit, Dearborn, Ann Arbor, Troy & more. Free estimates — call (347) 444-4448.",
  path: "/services",
  keywords: [
    "home renovation services Southeast Michigan",
    "kitchen remodeling services Detroit",
    "bathroom remodeling contractor Michigan",
    "basement finishing company Southeast Michigan",
    "flooring installation services Michigan",
    "painting contractor Southeast Michigan",
    "home improvement services near me",
    "residential renovation Southeast Michigan",
    "commercial renovation Michigan",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Home Renovation Services"
        subtitle="Comprehensive renovation solutions for residential and commercial properties across Southeast Michigan. From kitchens and bathrooms to basements and beyond."
        compact
      />

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black">
              Expert Renovation Services for Every Room
            </h2>
            <p className="mt-3 text-brand-gray text-lg max-w-2xl mx-auto">
              Whether you need a complete kitchen overhaul, a bathroom upgrade,
              a finished basement, new floors, or a fresh coat of paint — our
              experienced team delivers quality results on time and on budget.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
