import { Globe, Server, Users, ShieldCheck, MapPin } from "lucide-react";

const dataCenters = [
  {
    city: "Delhi",
    region: "North India",
    desc: "Primary hub for low‑latency access across NCR.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    city: "Mumbai",
    region: "West India",
    desc: "Financial capital – ideal for high‑frequency trading & enterprise.",
    color: "from-blue-600 to-cyan-500",
  },
  {
    city: "Hyderabad",
    region: "South India",
    desc: "Fast‑growing tech corridor with redundant fibre connections.",
    color: "from-violet-500 to-purple-600",
  },
];

const stats = [
  {
    label: "Data Centers",
    value: "3+",
    icon: Server,
    color: "from-indigo-500 to-blue-600",
  },
  {
    label: "Customer Locations",
    value: "10+",
    icon: Globe,
    color: "from-cyan-500 to-teal-600",
  },
  {
    label: "Clients Using",
    value: "11k+",
    icon: Users,
    color: "from-purple-500 to-pink-600",
  },
  {
    label: "Uptime SLA",
    value: "99.99%",
    icon: ShieldCheck,
    color: "from-emerald-500 to-green-600",
  },
];

export default function BusinessCard() {
  return (
    <section className="relative w-full bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <style>{`
        @keyframes cardFadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .card-animate-up { animation: cardFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="card-animate-up text-center mb-14">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Our Data Centers
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mt-4">
            Three strategically located facilities across India, delivering
            low‑latency, high‑availability cloud services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {dataCenters.map((dc, idx) => (
            <div
              key={dc.city}
              className="card-animate-up relative group bg-white/90 rounded-3xl border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-center hover:-translate-y-2"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div
                className={`relative z-10 w-16 h-16 mx-auto bg-gradient-to-br ${dc.color} rounded-2xl flex items-center justify-center text-white shadow-xl mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <MapPin size={32} />
              </div>
              <h3 className="relative z-10 text-2xl font-extrabold text-slate-800 mb-1">
                {dc.city}
              </h3>
              <p className="relative z-10 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                {dc.region}
              </p>
              <div className="relative z-10 w-10 h-1 mx-auto rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 mb-4" />
              <p className="relative z-10 text-sm text-slate-600 leading-relaxed">
                {dc.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="card-animate-up relative group bg-white/90 rounded-3xl border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col items-center text-center overflow-hidden"
              style={{ animationDelay: `${idx * 0.1 + 0.2}s` }}
            >
              <div
                className={`relative z-10 w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg mb-4`}
              >
                <stat.icon size={28} />
              </div>
              <p className="relative z-10 text-4xl font-black bg-gradient-to-br from-slate-800 to-slate-900 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="relative z-10 text-sm text-slate-500 mt-2 font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
