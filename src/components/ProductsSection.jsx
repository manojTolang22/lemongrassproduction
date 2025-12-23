import React from "react";
import ProductFlipCard from "./ProductFlipCard";

const products = [
  {
    title: "Engine Oil",
    shortDesc: "High performance engine lubrication",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    features: ["Heat Resistant", "Improves Mileage", "Long Engine Life"],
  },
  {
    title: "Car Shampoo",
    shortDesc: "Deep clean & glossy finish",
    image: "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab",
    features: ["pH Neutral", "High Foam", "Paint Safe"],
  },
  {
    title: "Dashboard Polish",
    shortDesc: "Interior shine & protection",
    image: "https://rabbitautocare.com/assets/images/kitCat.webp",
    features: ["Anti Dust", "UV Protection", "Non Sticky"],
  },
  {
    title: "Car Wax",
    shortDesc: "Interior shine & protection",
    image: "https://rabbitautocare.com/assets/images/interiorCat.webp",
    features: ["Anti Dust", "UV Protection", "Non Sticky"],
  },
  // 👉 add remaining products up to 14
];

export default function ProductsSection() {
  return (
    <section className="relative bg-slate-950 px-4 sm:px-6 py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-green-500/40 to-transparent" />

      {/* Glow background */}
      <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl z-20">
        
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="rounded-full border border-green-400/20 bg-green-400/10 px-4 py-1 text-xs text-green-300">
            🌿 Our Products
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl font-extrabold text-white">
            Lemongrass Based{" "}
            <span className="bg-linear-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Auto Care Products
            </span>
          </h2>
        </div>

        {/* Grid */}
   <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
  {products.map((product, index) => (
    <ProductFlipCard key={index} product={product} />
  ))}
</div>





      </div>
    </section>
  );
}
