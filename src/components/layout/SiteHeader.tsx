import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandMark from "@/components/common/BrandMark";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about", end: false },
  { label: "Services", to: "/services", end: false },
  { label: "Projects", to: "/projects", end: false },
  { label: "Contact", to: "/contact", end: false },
];

const SiteHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const useTransparent = isHome && !isScrolled && !isMenuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        useTransparent
          ? "bg-gradient-to-b from-charcoal-deep/65 to-transparent border-b border-ivory/15"
          : "bg-ivory/95 backdrop-blur-sm border-b border-charcoal/10"
      )}
    >
      <div className="container">
        <div className="flex h-[74px] md:h-20 items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Pathibhara Home Decoration and Engineering Workshop — Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          >
            <BrandMark tone={useTransparent ? "light" : "dark"} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    "relative py-1 text-sm font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                    useTransparent
                      ? isActive
                        ? "text-ivory"
                        : "text-ivory/80 hover:text-ivory"
                      : isActive
                        ? "text-charcoal"
                        : "text-stone hover:text-charcoal"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-[1.5px] bg-bronze transition-all duration-300",
                        isActive ? "w-full" : "w-0"
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                useTransparent
                  ? "bg-ivory text-charcoal hover:bg-bronze hover:text-ivory"
                  : "bg-charcoal text-ivory hover:bg-bronze"
              )}
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={cn(
              "inline-flex md:hidden h-11 w-11 items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
              useTransparent
                ? "text-ivory hover:bg-ivory/10"
                : "text-charcoal hover:bg-beige"
            )}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          "md:hidden overflow-hidden border-b border-charcoal/10 bg-ivory transition-all duration-300 ease-out",
          isMenuOpen ? "max-h-[calc(100vh-74px)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="container flex flex-col py-6 gap-1"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-between border-b border-charcoal/10 py-3.5 font-display text-2xl transition-colors",
                  isActive ? "text-bronze" : "text-charcoal hover:text-bronze"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/cost-estimator"
            className="flex items-center justify-between border-b border-charcoal/10 py-3.5 text-sm font-medium text-stone transition-colors hover:text-charcoal"
          >
            SY Panel Cost Estimator
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <Link
            to="/contact"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-4 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
