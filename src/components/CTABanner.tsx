import Link from "next/link";
import { COMPANY } from "@/lib/constants";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = "Ready to Transform Your Space?",
  subtitle = "Contact us today for a free estimate. No project is too big or too small.",
}: CTABannerProps) {
  return (
    <section className="bg-brand-red py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          {title}
        </h2>
        <p className="mt-4 text-red-100 text-lg max-w-xl mx-auto">{subtitle}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={COMPANY.phoneTel}
            className="inline-flex items-center justify-center gap-2 bg-white text-brand-red hover:bg-gray-100 font-semibold px-8 py-3.5 rounded-lg transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-5 h-5"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            Call {COMPANY.phoneFormatted}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-lg transition-colors"
          >
            Get a Free Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
