import Navbar from "../../LandingPageNavbar";
import Footer from "../../Footer";
import Banner from "./banner";
import Features from "./Features";
import VpsPlans from "./VpsPlans";
import VpsMarketing from "./VpsMarketing";
import VpsFaq from "./VpsFaq";
import VpsComparison from "./comparePlans";
import SuccessBanner from "../../Home/successStories";
import Moneyback from "../../../components/moneyback";
import OfferBanner from "../../../components/banneroff";
import TrustBadge from "../../Home/Trusted";
import SupportSection from "../../../components/supportbanner";

import { Helmet } from "react-helmet-async";

export default function VpsLandingpage() {
  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>
          VPS Cloud Hosting in India | High-Performance VPS | Cloudedata
        </title>

        <meta
          name="description"
          content="Power your business with Cloudedata VPS Cloud Hosting. Get high-speed SSD storage, scalable resources, 99.99% uptime, and 24/7 expert support."
        />

        <link rel="canonical" href="https://cloudedata.com/vps-cloud" />
      </Helmet>

      <Navbar />

      <main>
        {/* Hero Banner */}
        <Banner />

        {/* Trust Badge */}
        <section className="mt-5 p-0">
          <TrustBadge />
        </section>

        {/* VPS Plans */}
        <section>
          <VpsPlans />
        </section>

        {/* Money Back Guarantee */}
        <section>
          <Moneyback />
        </section>

        {/* VPS Comparison */}
        <section>
          <VpsComparison />
        </section>

        {/* Support */}
        <section>
          <SupportSection />
        </section>

        {/* VPS Features */}
        <section>
          <Features />
        </section>

        {/* Success Stories */}
        <section>
          <SuccessBanner />
        </section>

        {/* VPS Marketing */}
        <section>
          <VpsMarketing />
        </section>

        {/* Offers */}
        <section>
          <OfferBanner />
        </section>

        {/* FAQ */}
        <section>
          <VpsFaq />
        </section>
      </main>

      <Footer />
    </>
  );
}
