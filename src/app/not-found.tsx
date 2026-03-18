import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-28 md:py-40 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-6xl md:text-8xl font-extrabold text-brand-red">404</h1>
        <h2 className="mt-4 text-2xl md:text-3xl font-bold text-brand-black">
          Page Not Found
        </h2>
        <p className="mt-4 text-brand-gray text-lg max-w-md mx-auto">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-8 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
