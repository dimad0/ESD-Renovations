import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTABanner from "@/components/CTABanner";
import { SERVICES, COMPANY, SERVICE_AREAS } from "@/lib/constants";
import { generatePageMetadata } from "@/lib/metadata";
import {
  generateServiceSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return generatePageMetadata({
    title: `${service.title} in Southeast Michigan | Detroit, Dearborn, Ann Arbor`,
    description: `Professional ${service.title.toLowerCase()} services in Southeast Michigan. ${service.shortDescription} Serving Detroit, Dearborn, Ann Arbor, Troy, Livonia & more. Free estimates — call (347) 444-4448.`,
    path: `/services/${service.slug}`,
    keywords: [
      `${service.title.toLowerCase()} Southeast Michigan`,
      `${service.title.toLowerCase()} Detroit`,
      `${service.title.toLowerCase()} Dearborn`,
      `${service.title.toLowerCase()} Ann Arbor`,
      `${service.title.toLowerCase()} near me`,
      `${service.title.toLowerCase()} contractor Michigan`,
      `best ${service.title.toLowerCase()} company Michigan`,
      `affordable ${service.title.toLowerCase()} Southeast Michigan`,
    ],
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = generateServiceSchema(service);
  const faqJsonLd =
    service.faqs.length > 0 ? generateFAQSchema(service.faqs) : null;
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/services/${service.slug}` },
  ]);

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            serviceJsonLd,
            breadcrumbJsonLd,
            ...(faqJsonLd ? [faqJsonLd] : []),
          ]),
        }}
      />

      <Hero
        title={service.title}
        subtitle={service.shortDescription}
        ctaText="Get a Free Estimate"
        ctaHref="/contact"
        compact
      />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav aria-label="Breadcrumb" className="text-sm text-brand-gray">
            <ol className="flex items-center gap-0">
              <li>
                <Link href="/" className="hover:text-brand-red">
                  Home
                </Link>
              </li>
              <li className="mx-2" aria-hidden="true">
                /
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-red">
                  Services
                </Link>
              </li>
              <li className="mx-2" aria-hidden="true">
                /
              </li>
              <li>
                <span className="text-brand-black font-medium" aria-current="page">
                  {service.title}
                </span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Service Details */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-6">
              Professional {service.title} Services in {COMPANY.region}
            </h2>
            <p className="text-brand-gray text-lg leading-relaxed">
              {service.fullDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-8">
            Our {service.title} Services Include
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 bg-white p-5 rounded-xl border border-gray-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-5 h-5 text-brand-red shrink-0 mt-0.5"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-brand-black text-sm font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas for this service */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-4">
            {service.title} Areas We Serve
          </h2>
          <p className="text-brand-gray text-lg mb-8">
            We provide expert {service.title.toLowerCase()} services to
            homeowners and businesses throughout Southeast Michigan, including:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {SERVICE_AREAS.map((city) => (
              <div
                key={city}
                className="bg-gray-50 px-4 py-3 rounded-lg text-sm font-medium text-brand-black text-center border border-gray-100"
              >
                {city}, MI
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-8">
              {service.title} FAQ
            </h2>
            <div className="space-y-6">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl p-6 border border-gray-100"
                >
                  <h3 className="text-lg font-bold text-brand-black mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-brand-gray leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-black mb-8">
            Other Services You May Need
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group block bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-brand-red/30 hover:shadow-md transition-all"
              >
                <h3 className="font-bold text-brand-black group-hover:text-brand-red transition-colors mb-2">
                  {s.title}
                </h3>
                <p className="text-brand-gray text-sm leading-relaxed">
                  {s.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 mt-3 text-brand-red font-semibold text-sm">
                  Learn More
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready for Your ${service.title} Project?`}
        subtitle="Contact us today for a free, no-obligation estimate."
      />
    </>
  );
}
