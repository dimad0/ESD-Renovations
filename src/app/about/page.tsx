import { Metadata } from "next";
import Hero from "@/components/Hero";
import ProcessSteps from "@/components/ProcessSteps";
import CTABanner from "@/components/CTABanner";
import { COMPANY } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "About Us | Trusted Home Renovation Contractor in Southeast Michigan",
  description: `${COMPANY.name} is a trusted home renovation contractor serving Southeast Michigan. We specialize in kitchen remodeling, bathroom remodeling, basement finishing, flooring, painting & more. Residential & commercial. Free estimates — call (347) 444-4448.`,
  path: "/about",
  keywords: [
    "home renovation contractor Southeast Michigan",
    "about E.S.D. Home Renovations",
    "trusted home remodeling company Michigan",
    "licensed contractor Southeast Michigan",
    "home improvement company Detroit",
  ],
});

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About E.S.D. Home Renovations"
        subtitle="Your trusted partner for residential and commercial renovations across Southeast Michigan."
        compact
      />

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-brand-gray text-lg leading-relaxed">
              <p>
                E.S.D. Home Renovations is a full-service renovation company
                proudly serving homeowners and businesses across Southeast
                Michigan. We specialize in transforming spaces — from kitchens
                and bathrooms to basements and beyond.
              </p>
              <p>
                Our mission is simple: deliver exceptional craftsmanship with
                transparent communication every step of the way. We believe your
                home should reflect your vision, and our job is to make that
                vision a reality.
              </p>
              <p>
                Whether you need a full kitchen remodel, a bathroom upgrade,
                new flooring, fresh paint, or cosmetic repairs, our experienced
                team handles every project with the same dedication to quality
                and attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black text-center mb-12">
            What Sets Us Apart
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Transparent Pricing",
                desc: "No hidden fees or surprise costs. We provide detailed estimates upfront so you know exactly what to expect.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Quality Materials",
                desc: "We use premium materials and proven techniques to ensure every renovation stands the test of time.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "On-Time Delivery",
                desc: "We respect your time. Projects are completed on schedule with clear timelines and regular updates.",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Customer First",
                desc: "Your satisfaction is our priority. We work closely with you to ensure every detail meets your expectations.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
                    <path d={value.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-brand-black mb-2">{value.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Service Area */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-6">
            Our Service Area
          </h2>
          <p className="text-brand-gray text-lg leading-relaxed">
            We proudly serve homeowners and businesses throughout Southeast
            Michigan, including Detroit, Dearborn, Ann Arbor, Livonia, Sterling
            Heights, Warren, Troy, Southfield, Royal Oak, Canton, and the
            surrounding communities. No matter where you are in the metro area,
            we are ready to help transform your space.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
