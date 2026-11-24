import Navbar from "../LandingPageNavbar";
import Footer from "../Footer";
import WordPressBanner from "./banner";
import Plans from "../../pages/plans/Plan";
import MoneyBack from "../../components/moneyback";
import SuccessBanner from "../Home/successStories";
import MarqueeGallery from "../../components/MarqueeGallery";
import Banneroff from "../../components/banneroff";
import WordPressFeatures from "./featurWordpress";
import Reviews from "../Home/Review";
import WordPressFAQ from "./wordpressFaq";
import TrustBadge from "../Home/Trusted";
import ImageOnly from "../../components/dashboardImage";

import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";

export default function LandingWordpress() {
  const location = useLocation();
  const plansRef = useRef(null);

  // Scroll to plans when requested through navigation state
  useEffect(() => {
    if (!location.state?.scrollToPlans || !plansRef.current) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      plansRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.key, location.state?.scrollToPlans]);

  return (
    <>
      {/* SEO Metadata */}
      <Helmet>
        <title>
          WordPress Hosting in India | Fast & Secure Hosting | Cloudedata
        </title>

        <meta
          name="description"
          content="Launch your website with Cloudedata WordPress Hosting—fast performance, free SSL, daily backups, 99.99% uptime & 24/7 support."
        />

        <link rel="canonical" href="https://cloudedata.com/wordpress-hosting" />
      </Helmet>

      <Navbar />

      <main>
        {/* Hero Banner */}
        <WordPressBanner />

        {/* Trust Badges */}
        <div className="mt-5">
          <TrustBadge />
        </div>

        {/* Plans */}
        <div ref={plansRef} className="scroll-mt-20">
          <Plans />
        </div>

        {/* Money Back Guarantee */}
        <MoneyBack />

        {/* Marquee Gallery */}
        <MarqueeGallery />

        {/* Success Stories */}
        <SuccessBanner />

        {/* WordPress Features */}
        <WordPressFeatures />

        {/* Customer Reviews */}
        <Reviews />

        {/* Dashboard Preview */}
        <ImageOnly />

        {/* Offer Banner */}
        <Banneroff />

        {/* FAQ */}
        <WordPressFAQ />
      </main>

      <Footer />
    </>
  );
}
