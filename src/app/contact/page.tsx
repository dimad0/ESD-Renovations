import { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import { COMPANY } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact Us | Free Home Renovation Estimate Southeast Michigan",
  description: `Contact ${COMPANY.name} for a free home renovation estimate in Southeast Michigan. Kitchen remodeling, bathroom remodeling, basement finishing, flooring, painting & more. Call ${COMPANY.phoneFormatted} or fill out our online form. Serving Detroit, Dearborn, Ann Arbor, Troy & beyond.`,
  path: "/contact",
  keywords: [
    "free home renovation estimate Southeast Michigan",
    "contact home remodeling contractor Michigan",
    "home renovation quote Detroit",
    "kitchen remodel estimate Michigan",
    "bathroom remodel quote Southeast Michigan",
  ],
});

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in touch for a free estimate. We would love to hear about your project."
        compact
      />

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-2">
                Send Us a Message
              </h2>
              <p className="text-brand-gray mb-8">
                Fill out the form below and we will get back to you as soon as
                possible.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-6">
                Get In Touch
              </h2>

              <div className="space-y-6 mb-10">
                <a
                  href={COMPANY.phoneTel}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Phone</p>
                    <p className="text-brand-gray">{COMPANY.phoneFormatted}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Email</p>
                    <p className="text-brand-gray">{COMPANY.email}</p>
                  </div>
                </a>

                <a
                  href={COMPANY.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Instagram</p>
                    <p className="text-brand-gray">{COMPANY.social.handle}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-black">Service Area</p>
                    <p className="text-brand-gray">{COMPANY.region}</p>
                  </div>
                </div>
              </div>

              <GoogleMap />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
