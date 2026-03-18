import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import { COMPANY, SERVICES, SERVICE_AREAS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero
        title="Southeast Michigan's Trusted Home Renovation Experts"
        subtitle={`Professional kitchen remodeling, bathroom remodeling, basement finishing, flooring, tiling & painting across ${COMPANY.region}. Free estimates — call today.`}
        ctaText="Get a Free Estimate"
        ctaHref="/contact"
        secondaryCtaText="View Our Services"
        secondaryCtaHref="/services"
      />

      {/* Services Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-black">
              Home Renovation Services in Southeast Michigan
            </h2>
            <p className="mt-3 text-brand-gray text-lg max-w-2xl mx-auto">
              From complete kitchen and bathroom remodels to basement finishing,
              flooring installation, and professional painting — we deliver
              expert craftsmanship for residential and commercial properties
              across the greater Detroit area.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-brand-red hover:text-brand-red-dark font-semibold transition-colors"
            >
              View All Services
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-black">
              Why Southeast Michigan Homeowners Choose E.S.D.
            </h2>
            <p className="mt-6 text-brand-gray text-lg leading-relaxed">
              {COMPANY.description}
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  label: "Free Estimates",
                  desc: "No-obligation quotes with transparent, upfront pricing",
                  icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                },
                {
                  label: "Licensed & Insured",
                  desc: "Fully licensed contractor with comprehensive insurance coverage",
                  icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                },
                {
                  label: "Quality Guaranteed",
                  desc: "Premium materials and expert workmanship on every project",
                  icon: "M5 13l4 4L19 7",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-3 p-4"
                >
                  <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      className="w-6 h-6"
                    >
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <span className="font-semibold text-brand-black text-sm">
                    {item.label}
                  </span>
                  <span className="text-brand-gray text-xs text-center">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-brand-red hover:text-brand-red-dark font-semibold transition-colors"
            >
              Learn More About Us
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <CTABanner />

      {/* Service Area with city grid */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-black">
              Home Renovation Contractor Serving Southeast Michigan
            </h2>
            <p className="mt-4 text-brand-gray text-lg max-w-2xl mx-auto">
              We proudly serve homeowners and businesses across the greater
              Detroit metropolitan area. No matter where you are in Southeast
              Michigan, our team is ready to help transform your space.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
            {SERVICE_AREAS.map((city) => (
              <div
                key={city}
                className="bg-white px-4 py-3 rounded-lg text-sm font-medium text-brand-black text-center border border-gray-100 shadow-sm"
              >
                {city}, MI
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-brand-gray text-sm">
            Don&apos;t see your city? We likely serve your area too —{" "}
            <Link
              href="/contact"
              className="text-brand-red hover:text-brand-red-dark font-semibold"
            >
              contact us
            </Link>{" "}
            to find out.
          </p>
        </div>
      </section>
    </>
  );
}
