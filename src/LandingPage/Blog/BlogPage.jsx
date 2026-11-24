import React from "react";
import Banner from "./Banner";
import BlogListing from "./BlogListing";
import Navbar from "../LandingPageNavbar";
import Footer from "../Footer";
import { Helmet } from "react-helmet-async";

export default function BlogPage() {
  return (
    <>
      <Helmet>
        <title>
          Cloud Hosting Blog | VPS, Cloud & IT Insights | Cloudedata
        </title>
        <meta
          name="description"
          content="Read the Cloudedata Blog for expert insights on cloud hosting, VPS, Tally on Cloud, WordPress hosting, cybersecurity, and business IT solutions."
        />
        <link
          rel="canonical"
          href="https://cloudedata.com/cloud-hosting-blog"
        />
      </Helmet>

      <style>{`
        @keyframes blogFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .blog-animate-in {
          animation: blogFadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 font-sans flex flex-col selection:bg-indigo-200/50">
        <Navbar />
        <main className="flex-grow blog-animate-in">
          <Banner />
          <div className="blog-animate-in" style={{ animationDelay: "0.2s" }}>
            <BlogListing />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
