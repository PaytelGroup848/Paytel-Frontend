import {
  useEffect,
  lazy,
  Suspense,
  useRef,
  useState,
  createContext,
  useContext,
} from "react";
import Navbar from "../LandingPageNavbar";
import Banner from "./DemoBanner";
import TrustBadge from "./Trusted";
import { Helmet } from "react-helmet-async";

// Loaders are kept in one place so the same import() can be used both for
// React.lazy and for prefetching (the bundler reuses the same chunk).
const loaders = {
  Review: () => import("./Review"),
  BusinessCard: () => import("./businessCard"),
  Services: () => import("./Services"),
  PlansAndPricing: () => import("./PlansAndPricing"),
  ContactCard: () => import("./ContactCard"),
  ComparisonTable: () => import("./comparePlans"),
  Footer: () => import("../Footer"),
  SuccessBanner: () => import("./successStories"),
  MoneyBack: () => import("../../components/moneyback"),
  ImageOnly: () => import("../../components/dashboardImage"),
  FAQ: () => import("./Faq"),
  SupportSection: () => import("../../components/supportbanner"),
};

// Lazy load below-the-fold sections
const Review = lazy(loaders.Review);
const BusinessCard = lazy(loaders.BusinessCard);
const Services = lazy(loaders.Services);
const PlansAndPricing = lazy(loaders.PlansAndPricing);
const ContactCard = lazy(loaders.ContactCard);
const ComparisonTable = lazy(loaders.ComparisonTable);
const Footer = lazy(loaders.Footer);
const SuccessBanner = lazy(loaders.SuccessBanner);
const MoneyBack = lazy(loaders.MoneyBack);
const ImageOnly = lazy(loaders.ImageOnly);
const FAQ = lazy(loaders.FAQ);
const SupportSection = lazy(loaders.SupportSection);

const GLOBAL_CSS = `
  html { scroll-behavior: smooth; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up {
    animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    opacity: 0;
  }
  .section-divider {
    height: 1px;
    width: 100%;
    max-width: 1024px;
    margin: 0 auto;
    background: linear-gradient(90deg, transparent, rgba(99,102,241,0.15) 20%, rgba(99,102,241,0.25) 50%, rgba(99,102,241,0.15) 80%, transparent);
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .animate-fade-up { animation: none; opacity: 1; }
  }
`;

// ── Scroll gate ─────────────────────────────────────────────────────────────
// Below-the-fold sections (Plans, Reviews, FAQ...) are NOT requested on first
// load, even if they are close to the viewport. They start loading only after
// the user's first scroll / wheel / touch-move / key press.
const ScrolledContext = createContext(false);

// Search-engine bots never scroll, so let them load everything (SEO safety).
const IS_CRAWLER =
  typeof navigator !== "undefined" &&
  /bot|crawl|spider|slurp/i.test(navigator.userAgent);

function useHasScrolled() {
  const [scrolled, setScrolled] = useState(IS_CRAWLER);

  useEffect(() => {
    if (scrolled) return;

    const events = ["scroll", "wheel", "touchmove", "keydown"];
    const onFirst = () => setScrolled(true);

    events.forEach((e) =>
      window.addEventListener(e, onFirst, { passive: true, once: true }),
    );

    return () => events.forEach((e) => window.removeEventListener(e, onFirst));
  }, [scrolled]);

  return scrolled;
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2 px-6 sm:px-12">
      <div className="section-divider" />
    </div>
  );
}

// Loads a section just before it scrolls into view.
// `minHeight` reserves space so content below does not jump (CLS).
function LazySection({ children, minHeight = 400 }) {
  const hasScrolled = useContext(ScrolledContext);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  // Render only when near the viewport AND the user has scrolled
  const isVisible = inView && hasScrolled;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={isVisible ? undefined : { minHeight }}>
      {isVisible && (
        <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>
      )}
    </div>
  );
}


function usePrefetchOnInteraction() {
  useEffect(() => {
    const events = ["scroll", "pointerdown", "keydown", "touchstart"];
    let started = false;

    const cleanup = () =>
      events.forEach((e) => window.removeEventListener(e, start));

    function start() {
      if (started) return;
      started = true;
      cleanup();

      const prefetchAll = () =>
        Object.values(loaders).forEach((load) => load().catch(() => {}));

      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(prefetchAll);
      } else {
        setTimeout(prefetchAll, 200);
      }
    }

    events.forEach((e) => window.addEventListener(e, start, { passive: true }));

    return cleanup;
  }, []);
}

export default function HomePage() {
  usePrefetchOnInteraction();
  const hasScrolled = useHasScrolled();

  return (
    <>
      <Helmet>
        <title>Cloudedata | Secure Cloud Hosting & Business Solutions</title>
        <meta
          name="description"
          content="Cloudedata provides secure cloud hosting, VPS, Tally on Cloud, ERP hosting, business email & 24/7 expert support across India."
        />
        <link rel="canonical" href="https://cloudedata.com/" />

        {/* Organization Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Cloudedata",
            url: "https://cloudedata.com",
            logo: "https://cloudedata.com/Cloudedatalogo.svg",
            description:
              "Cloudedata provides secure cloud hosting, VPS, Tally on Cloud, ERP hosting, business email & 24/7 expert support across India.",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "A-212, First Floor, Okhla Industrial Estate Phase-3",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110020",
              addressCountry: "IN",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91-9311472355",
              contactType: "customer service",
              availableLanguage: ["English", "Hindi"],
            },
            sameAs: [
              "https://www.facebook.com/Cloudedataa/",
              "https://www.linkedin.com/company/cloude-data",
              "https://x.com/CloudeData",
              "https://www.instagram.com/cloudedata/",
              "https://www.youtube.com/@Cloudedata",
            ],
          })}
        </script>

        {/* WebSite Schema (Sitelinks Search Box) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Cloudedata",
            url: "https://cloudedata.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://cloudedata.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          })}
        </script>
      </Helmet>

      {/* overflow-x-clip stops sideways scroll without creating a scroll
          container (no JS needed, and position: sticky keeps working) */}
      <ScrolledContext.Provider value={hasScrolled}>
        <div className="w-full overflow-x-clip">
          <style>{GLOBAL_CSS}</style>
          <Navbar />

          <main className="relative z-0 w-full">
            {/* Above-the-fold content (loads immediately) */}
            <Banner />
            <TrustBadge />
            <SectionDivider />

            {/* Below-the-fold content */}
            <LazySection minHeight={700}>
              <PlansAndPricing />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={300}>
              <MoneyBack />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={500}>
              <Review />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={700}>
              <ComparisonTable />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={400}>
              <ImageOnly />
            </LazySection>

            <LazySection minHeight={600}>
              <Services />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={500}>
              <SuccessBanner />
            </LazySection>
            <SectionDivider />

            <LazySection minHeight={400}>
              <BusinessCard />
            </LazySection>

            <LazySection minHeight={300}>
              <SupportSection />
            </LazySection>
          </main>

          <LazySection minHeight={900}>
            <ContactCard />
            <FAQ />
            <Footer />
          </LazySection>
        </div>
      </ScrolledContext.Provider>
    </>
  );
}
