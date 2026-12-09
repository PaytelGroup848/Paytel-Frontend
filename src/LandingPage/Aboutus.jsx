import Navbar from "./LandingPageNavbar";
import Footer from "./Footer";
import {
  ShieldCheck,
  TrendingUp,
  Headphones,
  CheckCircle,
  ArrowUpCircle,
  Server,
  Cpu,
  Zap,
  LayoutDashboard,
  Users,
  Clock,
  Lightbulb,
  HeartHandshake,
  BadgeCheck,
  ChevronRight,
  Phone,
  MapPin,
  Mail,
  Award,
  Eye,
  Target,
  Gem,
} from "lucide-react";
import { Helmet } from "react-helmet-async";


const GlobalStyles = () => (
  <style>{`
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideLeft {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .animate-fade-up {
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      opacity: 0;
    }
    .animate-slide-left {
      animation: slideLeft 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      opacity: 0;
    }
    .animate-slide-right {
      animation: slideRight 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      opacity: 0;
    }
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
  `}</style>
);

const services = [
  {
    icon: Server,
    title: "High-Performance Cloud VPS",
    desc: "Linux & Windows VPS with dedicated resources, fast SSD storage, and low‑latency networks across India.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    icon: LayoutDashboard,
    title: "ERP on Cloud",
    desc: "Access Marg, Tally, and Busy software securely on the cloud – real‑time collaboration and remote accounting.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    icon: Cpu,
    title: "Co‑Location Services",
    desc: "Enterprise‑grade data center hosting for full control and security over your physical servers.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    icon: TrendingUp,
    title: "Scalable Infrastructure",
    desc: "Easily upgrade CPU, RAM, storage, or user access as your business grows – no downtime.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&auto=format&q=80",
  },
  {
    icon: Headphones,
    title: "24/7 IT Support",
    desc: "Dedicated support team to assist with setup, troubleshooting, and server management, day and night.",
    image:
      "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?w=600&h=400&fit=crop&auto=format&q=80",
  },
];

const benefits = [
  "Enterprise‑grade servers with Anti‑DDoS protection and automatic backups",
  "Manage accounting & ERP remotely, in real time",
  "Affordable plans for Linux VPS, Windows VPS, Marg, Tally, and Busy",
  "Resources grow with your business – truly scalable & flexible",
];

const technologyPoints = [
  {
    icon: Zap,
    title: "Advanced Cloud Platforms",
    desc: "Modern infrastructure built on cutting‑edge hardware and software stacks for peak performance.",
  },
  {
    icon: ArrowUpCircle,
    title: "Automation & Efficiency",
    desc: "Streamlined workflows and automated scaling reduce manual overhead and speed up deployments.",
  },
  {
    icon: TrendingUp,
    title: "Scalability & Flexibility",
    desc: "Instantly adjust resources to meet traffic spikes or long‑term growth without disruption.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability & Security",
    desc: "Bank‑grade encryption, DDoS mitigation, and redundant systems keep your data safe and accessible.",
  },
  {
    icon: Lightbulb,
    title: "Innovation for Growth",
    desc: "Continuous technology updates and proactive improvements help your business stay ahead.",
  },
];

const peoplePoints = [
  {
    icon: Users,
    title: "Expert Team",
    desc: "Skilled cloud architects, engineers, and support specialists with years of industry experience.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Real humans, always available – not just bots. Rapid response and resolution guaranteed.",
  },
  {
    icon: HeartHandshake,
    title: "Customer‑Focused",
    desc: "We listen, adapt, and tailor solutions to fit your unique business challenges and goals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation‑Driven",
    desc: "A culture of continuous learning and improvement keeps us – and your business – moving forward.",
  },
];

const teamMembers = [
  {
    name: " Mr. Arjun Vashisht",
    role: "CEO & Founder",
    image: "/ArjunVashist.webp",
  },
  {
    name: "Mr. Umesh yadav ",
    role: "Server administrator",
    image: "/Umesh yadav.avif",
  },
  {
    name: "Mr. Balram Rana  ",
    role: "Head of Server Department",
    image: "/balram",
  },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Cloudedata | Trusted Cloud Hosting & IT Solutions</title>
        <meta
          name="description"
          content="Learn about Cloudedata, a trusted provider of cloud hosting, VPS, Tally on Cloud, ERP hosting, and managed IT solutions with expert support."
        />
        <link rel="canonical" href="https://cloudedata.com/about-us" />
      </Helmet>

      <main className="relative overflow-hidden bg-slate-50 font-sans">
        <GlobalStyles />
        <Navbar />

        {/* HERO */}
        <section className="relative flex items-center min-h-[85vh] pt-20 pb-20 md:pt-28 md:pb-28 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=1080&fit=crop&auto=format&q=80"
              alt="Tech background"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -right-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight animate-fade-up">
              Find your online success with{" "}
              <span className="bg-gradient-to-r from-teal-400 to-indigo-300 bg-clip-text text-transparent">
                Cloudedata
              </span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed animate-fade-up delay-100">
              Cloudedata is on a mission to make cloud technology simple,
              secure, and accessible for businesses of all sizes...
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-up delay-200">
              <a
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-500 text-white px-8 py-3.5 font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl transition-all"
              >
                Get Started <ChevronRight size={18} />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 backdrop-blur-sm px-8 py-3.5 font-semibold text-white hover:bg-white/10 transition-all"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </section>

        {/* TRUSTED PROVIDER */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-left">
                <span className="inline-flex items-center rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1 text-xs font-bold tracking-wide text-indigo-700 uppercase mb-4">
                  A Trusted Cloud Hosting Provider
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                  Simplifying cloud for modern businesses
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Founded with a vision to simplify cloud services...
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Enterprise‑grade security with Acronis backups",
                    "24/7 expert support, not automated bots",
                    "High-performance infrastructure in Indian data centers",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-slate-700"
                    >
                      <CheckCircle
                        size={18}
                        className="text-teal-500 shrink-0"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-slide-right">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&auto=format&q=80"
                  alt="Cloud data center"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 text-sm font-semibold text-slate-800">
                  State-of-the-art data centers
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION & VALUES */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Eye,
                  title: "Our Vision",
                  desc: "To become the most trusted cloud solutions partner in India...",
                },
                {
                  icon: Target,
                  title: "Our Mission",
                  desc: "Make cloud technology simple, secure, and accessible...",
                },
                {
                  icon: Gem,
                  title: "Our Values",
                  desc: "Innovation, reliability, customer‑first approach...",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all animate-fade-up delay-${idx * 100}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-lg mb-5">
                    <item.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE OFFER (Images Lazy Loaded) */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 animate-fade-up">
              <span className="inline-flex items-center rounded-full bg-teal-100 border border-teal-200 px-4 py-1 text-sm font-semibold text-teal-700 uppercase">
                What We Offer
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                Comprehensive cloud solutions
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className={`group relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 animate-fade-up delay-${idx * 100}`}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center mb-4 shadow-md">
                      <service.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE CLOUDEDATA */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 animate-fade-up">
              <span className="inline-flex items-center rounded-full bg-indigo-100 border border-indigo-200 px-4 py-1 text-sm font-semibold text-indigo-700 uppercase">
                Why Choose Cloudedata?
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                Built for your success
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className={`flex gap-4 items-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all animate-fade-up delay-${idx * 100}`}
                >
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                    <BadgeCheck size={22} className="text-teal-600" />
                  </div>
                  <p className="text-slate-700 text-sm font-medium">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl overflow-hidden shadow-lg animate-fade-up delay-300">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=400&fit=crop&auto=format&q=80"
                alt="Secure cloud infrastructure"
                className="w-full h-56 object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* STRENGTHS */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-indigo-600 to-teal-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold animate-fade-up">
              Trusted by Thousands of Businesses
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-indigo-100 text-lg animate-fade-up delay-100">
              Don’t just take our word for it – thousands of businesses rely on
              Cloudedata...
            </p>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-up delay-200">
              {[
                { value: "99.99%", label: "Uptime Guarantee" },
                { value: "12,000+", label: "Active Users" },
                { value: "24/7", label: "Expert Support" },
                { value: "50+", label: "Data Center Locations" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/10 backdrop-blur-md p-8 border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className="text-5xl font-black">{stat.value}</div>
                  <div className="mt-3 text-sm font-medium text-indigo-100">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 animate-fade-up">
              <span className="inline-flex items-center rounded-full bg-teal-100 border border-teal-200 px-4 py-1 text-sm font-semibold text-teal-700 uppercase">
                Technology
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                Innovation that moves your business forward
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {technologyPoints.map((point, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg transition-all animate-fade-up delay-${idx * 100}`}
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-md">
                    <point.icon size={32} className="text-white" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PEOPLE / TEAM */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 animate-fade-up">
              <span className="inline-flex items-center rounded-full bg-indigo-100 border border-indigo-200 px-4 py-1 text-sm font-semibold text-indigo-700 uppercase">
                People
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                Meet the team behind Cloudedata
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center animate-fade-up delay-${idx * 100}`}
                >
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-white ring-2 ring-slate-200">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 text-sm font-medium">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
              {peoplePoints.map((point, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all animate-fade-up delay-${idx * 100}`}
                >
                  <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center">
                    <point.icon size={28} className="text-teal-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-left">
                <h2 className="text-3xl font-bold text-slate-900">
                  Visit Our Office
                </h2>
                <p className="mt-4 text-slate-600">
                  We’re based in the heart of Okhla Phase 3, New Delhi...
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-center gap-3 text-slate-700">
                    <MapPin size={20} className="text-indigo-500" />
                    Okhla Phase 3, New Delhi - 110020
                  </li>
                  <li className="flex items-center gap-3 text-slate-700">
                    <Phone size={20} className="text-teal-500" />
                    +91 9311472357
                  </li>
                  <li className="flex items-center gap-3 text-slate-700">
                    <Mail size={20} className="text-indigo-500" />
                    info@cloudedata.com
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl h-72 md:h-80 animate-slide-right">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&h=600&fit=crop&auto=format&q=80"
                  alt="Okhla Phase 3 location"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-slate-950 to-indigo-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&h=600&fit=crop&auto=format&q=80"
              alt="Cloud technology"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to simplify your cloud journey?
            </h2>
            <p className="mt-4 text-slate-300 text-lg animate-fade-up delay-100">
              Talk to our experts or request a live demo today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-up delay-200">
              <a
                href="tel:9311472357"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-teal-500/30 transition-all"
              >
                <Phone size={18} />
                +91 9311472357
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-8 py-3.5 font-semibold text-white hover:bg-white/20 transition-all"
              >
                Request a Demo <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
