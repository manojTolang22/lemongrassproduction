import React from "react";
import { Leaf, Droplets, ShieldCheck } from "lucide-react";
import ProductFlipCard from "../components/ProductFlipCard";

const products = [
  {
    title: "Dashboard & Interior Polish",
    shortDesc: "Natural shine with dust resistance",
    image: "https://rabbitautocare.com/assets/images/EXTERIORcat.webp",
    description:
      "Protects interiors from UV damage while keeping surfaces smooth, clean, and naturally scented.",
    features: ["Anti Dust", "UV Protection", "Non Sticky"],
  },
  {
    title: "Engine Oil",
    shortDesc: "High performance engine lubrication",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    description: "Enhances engine life with smooth lubrication and heat resistance.",
    features: ["Heat Resistant", "Improves Mileage", "Long Engine Life"],
  },
  {
    title: "Car Shampoo",
    shortDesc: "Deep clean & glossy finish",
    image: "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab",
    description: "Gently cleans your vehicle while leaving a refreshing lemongrass scent.",
    features: ["pH Neutral", "High Foam", "Paint Safe"],
  },
  {
    title: "Exterior Wax",
    shortDesc: "Protect & shine",
    image: "https://rabbitautocare.com/assets/images/interiorCat.webp",
    description: "Creates a hydrophobic layer that protects paint and enhances gloss.",
    features: ["Water Repellent", "UV Protection", "Long Lasting Shine"],
  },
  {
    title: "Tyre Cleaner & Shine",
    shortDesc: "Black, shiny & protected",
    image: "https://images.unsplash.com/photo-1612869820160-77c1f07bdf6e",
    description: "Removes grime and leaves tyres looking deep black with a protective layer.",
    features: ["Non-Greasy", "Glossy Finish", "Protective Coating"],
  },
  {
    title: "Glass Cleaner",
    shortDesc: "Streak-free visibility",
    image: "https://images.unsplash.com/photo-1606312610452-c4702b7f0e4b",
    description: "Cleans windows, mirrors, and screens while leaving a fresh scent.",
    features: ["Streak-Free", "Non-Toxic", "Fresh Scent"],
  },
  {
    title: "Engine Cleaner",
    shortDesc: "Powerful dirt removal",
    image: "https://images.unsplash.com/photo-1622219809260-ce0659c3cfa3",
    description: "Removes grease and grime from engine parts safely.",
    features: ["Degreasing", "Safe on Parts", "Eco-Friendly"],
  },
  {
    title: "Leather Conditioner",
    shortDesc: "Soft & supple interiors",
    image: "https://images.unsplash.com/photo-1612828312001-d9c4b41d3b4f",
    description: "Keeps leather seats nourished, soft, and naturally scented.",
    features: ["UV Protection", "Non-Sticky", "Long Lasting"],
  },
  {
    title: "Wheel Cleaner",
    shortDesc: "Shiny & residue-free",
    image: "https://images.unsplash.com/photo-1612828312102-8a4d1b1c3f2e",
    description: "Cleans rims and wheels efficiently without damaging the finish.",
    features: ["Rust Prevention", "Quick Cleaning", "Glossy Finish"],
  },
  {
    title: "Air Freshener",
    shortDesc: "Natural lemongrass scent",
    image: "https://images.unsplash.com/photo-1606312610452-c4702b7f0e4b",
    description: "Keeps the car interior smelling fresh naturally for days.",
    features: ["Long Lasting", "Non-Toxic", "Eco-Friendly"],
  },
  {
    title: "Fabric Cleaner",
    shortDesc: "Clean & odor-free",
    image: "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab",
    description: "Removes stains and keeps fabric interiors soft and fresh.",
    features: ["Stain Removal", "Fresh Scent", "Gentle on Fabric"],
  },
  {
    title: "All-Purpose Cleaner",
    shortDesc: "Safe cleaning for every surface",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    description: "Cleans any surface inside and outside your vehicle effectively.",
    features: ["Eco-Friendly", "Multi-Surface", "Gentle Formula"],
  },
];


export default function ProductsPage() {
  return (
    <section className="relative bg-slate-950 min-h-screen overflow-hidden">
      {/* background glow */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-28">
        {/* Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
            🌿 Our Products
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Lemongrass Based{" "}
            <span className="bg-linear-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Auto Care Solutions
            </span>
          </h1>

          <p className="mt-6 text-base text-white/70 leading-relaxed">
            Crafted from locally distilled lemongrass oil and engineered for
            workshops, service centers, and distributors across Nepal.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="mb-20 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Leaf,
              title: "Natural Extracts",
              text: "Locally sourced lemongrass essential oil",
            },
            {
              icon: ShieldCheck,
              title: "Workshop Grade",
              text: "Tested for professional daily use",
            },
            {
              icon: Droplets,
              title: "Gentle & Effective",
              text: "Safe on engines, paint & interiors",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-green-400 to-emerald-400 text-slate-950">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/70">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 justify-items-center">
          {products.map((product, i) => (
            <ProductFlipCard key={i} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
