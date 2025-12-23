import React from "react";
import { Phone, Mail, MapPin, Truck, Handshake } from "lucide-react";

export default function ContactUs() {
  return (
    <section className="relative min-h-screen bg-slate-950 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-28">
        {/* Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
            🤝 Contact & Distribution
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Partner With
            <br />
            <span className="bg-linear-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Lemongrass Production
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-white/70">
            Interested in becoming a distributor, dealer, or bulk buyer?
            Reach out to us and let’s grow together.
          </p>
        </div>

        {/* Quick contact cards */}
        <div className="mb-10 grid grid-cols-2 gap-4">
          {[
            { icon: "📦", label: "Dealers & Distributors" },
            { icon: "🛠️", label: "Product Support" },
            { icon: "🚗", label: "Customer Care" },
            { icon: "🧾", label: "Bulk Orders" },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-center"
            >
              <span className="text-2xl">{card.icon}</span>
              <p className="mt-2 text-sm text-white/80">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: Contact info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Get in Touch</h2>
              <p className="text-white/70">
                We work closely with workshops, retailers, and distributors
                across Nepal to ensure consistent quality and supply.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Phone, title: "Phone", value: "+977-98XXXXXXXX" },
                { icon: Mail, title: "Email", value: "info@lemongrassproduction.com" },
                { icon: MapPin, title: "Location", value: "Kathmandu, Nepal" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-green-400 to-emerald-400 text-slate-950">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">{item.title}</p>
                    <p className="font-medium text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-center">
                <Truck className="mx-auto mb-2 h-6 w-6 text-green-400" />
                <p className="text-sm text-white/80">Reliable Supply Chain</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-center">
                <Handshake className="mx-auto mb-2 h-6 w-6 text-green-400" />
                <p className="text-sm text-white/80">Long-Term Partnerships</p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur">
            <h3 className="mb-6 text-xl font-semibold text-white">Send an Inquiry</h3>

            <form className="space-y-5">
              {/* Inquiry Type */}
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Inquiry Type
                </label>
                <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-400">
                  <option>Dealer / Distributor Inquiry</option>
                  <option>Customer Inquiry</option>
                  <option>Product Support</option>
                  <option>Bulk Order / OEM</option>
                  <option>General Message</option>
                </select>
              </div>

              <input type="text" placeholder="Full Name" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-green-400" />
              <input type="email" placeholder="Email Address" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-green-400" />
              <input type="text" placeholder="Phone Number" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-green-400" />
              <input type="text" placeholder="Business / Workshop (optional)" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-green-400" />
              <textarea rows="4" placeholder="Write your message..." className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-green-400" />

              <button type="submit" className="w-full rounded-xl bg-linear-to-r from-green-400 to-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
