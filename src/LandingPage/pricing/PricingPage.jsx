import Navbar from "../LandingPageNavbar";
import Footer from "../Footer";

import PricingService from "./PricingService";
import BenefitsPlan from "./BenefitsPlan";
import CloudePlans from "./CloudePlans";
import Plans from "../../pages/plans/Plan";
import PricingCards from "../C-panel/CpanelCards";
import BusyPlans from "../Services/busy on cloud/BusyPlans";
import TallyPlans from "../Services/tally on cloud/TallyPlans";
import { Helmet } from "react-helmet-async";
import EmailPlanPage from "../../pages/Emails/EmailPlan";

export default function PricingPage() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "WordPress Hosting",
            description:
              "Fully managed, speed-optimized WordPress hosting with daily backups.",
            brand: {
              "@type": "Brand",
              name: "Cloudedata",
            },
            offers: {
              "@type": "Offer",
              price: "61",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: "https://cloudedata.com/wordpress-hosting",
            },
          })}
        </script>
      </Helmet>
      <Navbar />
      <PricingService />
      <Plans />
      <CloudePlans />
      {/* <PricingCards /> */}

      <EmailPlanPage />
      <BusyPlans />
      <TallyPlans />
      <BenefitsPlan />

      <Footer />
    </>
  );
}
