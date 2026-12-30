import { ArrowLeft, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "@/components/SEO";
import { businessSettings } from "@/data/business";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you requested could not be found."
        canonical={`${businessSettings.domain}/404`}
        noIndex
      />
      <section className="bg-ivory pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow mb-3">Error 404</p>
            <h1 className="font-display text-5xl sm:text-6xl font-normal text-charcoal">
              Page Not Found
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone">
              The page you’re looking for may have been moved or does not exist. Explore our services or return to the homepage.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center justify-center gap-2 border border-charcoal/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal"
              >
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </button>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 bg-charcoal px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
              >
                <Home className="h-4 w-4" />
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
