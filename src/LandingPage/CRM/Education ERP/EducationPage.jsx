import Banner from "./Banner";
import Collaboration from "./Collaboration";
import CrmBenefits from "./CrmBenefits";
import FeaturesCRM from "./FeaturesCRM";
import Facts from "./Facts";
import Navbar from "../../LandingPageNavbar";
import Footer from "../../Footer";
import { Helmet } from "react-helmet-async";

export default function EducationPage() {
  return (
    <>
      <Helmet>
        <title>
          Education Management System | School ERP Software | Cloudedata
        </title>
        <meta
          name="description"
          content="Simplify school management with Cloudedata Education Management System. Manage admissions, attendance, fees, exams, and communication efficiently."
        />
        <link
          rel="canonical"
          href="https://cloudedata.com/education-management-system"
        />
      </Helmet>

      <style>{`
        @keyframes eduFadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .edu-animate-up { animation: eduFadeUp 0.6s ease-out forwards; opacity: 0; }
      `}</style>

      <Navbar />
      <div className="mt-5 overflow-x-hidden">
        <div className="edu-animate-up">
          <Banner />
        </div>
        <div className="edu-animate-up" style={{ animationDelay: "0.15s" }}>
          <FeaturesCRM />
        </div>
        <div className="edu-animate-up" style={{ animationDelay: "0.3s" }}>
          <Facts />
        </div>
        <div className="edu-animate-up" style={{ animationDelay: "0.45s" }}>
          <CrmBenefits />
        </div>
        <div className="edu-animate-up" style={{ animationDelay: "0.6s" }}>
          <Collaboration />
        </div>
        <Footer />
      </div>
    </>
  );
}
