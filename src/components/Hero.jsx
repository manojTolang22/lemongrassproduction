 

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-slate-950">
//       {/* top accent */}
//       <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

//       {/* background glow */}
//       <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
//       <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-6 py-32">
//         <div className="grid gap-16 md:grid-cols-2 md:items-center">

//           {/* LEFT */}
//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
//               🌿 Automobile Care Manufacturer
//             </span>

//             <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
//               Power of{" "}
//               <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
//                 Lemongrass
//               </span>
//               <br />
//               for Modern Vehicles
//             </h1>

//             <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
//               We manufacture eco-friendly, high-performance automobile care
//               products using natural lemongrass extracts — trusted by workshops,
//               dealers, and distributors across Nepal.
//             </p>

//             {/* CTAs */}
//             <div className="mt-10 flex flex-wrap gap-4">
//               <a
//                 href="#products"
//                 className="rounded-xl bg-green-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 hover:bg-green-400"
//               >
//                 View Products
//               </a>

//               <a
//                 href="#distributor"
//                 className="rounded-xl border border-white/20 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:bg-white/5"
//               >
//                 Become a Distributor
//               </a>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="relative hidden md:block">
//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-500/20 via-transparent to-transparent blur-2xl" />

//             <div className="relative rounded-3xl border border-white/10 bg-slate-900/70 p-10 backdrop-blur">
//               <div className="grid grid-cols-2 gap-6 text-sm text-white/80">
//                 <div>
//                   <p className="text-2xl font-bold text-green-400">100%</p>
//                   <p>Natural Lemongrass</p>
//                 </div>

//                 <div>
//                   <p className="text-2xl font-bold text-green-400">10+</p>
//                   <p>Care Products</p>
//                 </div>

//                 <div>
//                   <p className="text-2xl font-bold text-green-400">B2B</p>
//                   <p>Workshop Grade</p>
//                 </div>

//                 <div>
//                   <p className="text-2xl font-bold text-green-400">NP</p>
//                   <p>Made in Nepal</p>
//                 </div>
//               </div>

//               <div className="mt-8 rounded-xl border border-white/10 bg-slate-950/60 p-4 text-xs text-white/60">
//                 Trusted by dealers & workshops nationwide
//               </div>
//             </div>
//           </div>




//         </div>
//       </div>
//     </section>
//   );
// }




























// import { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// /* ---------------- PRODUCTS DATA ---------------- */
// const products = [
//   {
//     name: "Clean Bird Car Shampoo",
//     image: "/products/shampoo.jpg",
//   },
//   {
//     name: "Dashboard Cleaner",
//     image: "/products/dashboard.jpg",
//   },
//   {
//     name: "Tyre Polish",
//     image: "/products/tyre.jpg",
//   },
// ];

// /* ---------------- PRODUCT CAROUSEL ---------------- */
// const ProductCarousel = () => {
//   const [i, setI] = useState(0);

//   const prev = () =>
//     setI(i === 0 ? products.length - 1 : i - 1);
//   const next = () =>
//     setI(i === products.length - 1 ? 0 : i + 1);

//   return (
//     <div className="relative mx-auto w-full max-w-md">
//       <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-500/20 via-transparent to-transparent blur-2xl" />

//       <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur">
//         <img
//           src={products[i].image}
//           alt={products[i].name}
//           className="h-80 w-full rounded-2xl object-cover"
//         />

//         <h3 className="mt-4 text-center text-lg font-semibold text-white">
//           {products[i].name}
//         </h3>

//         {/* Controls */}
//         <button
//           onClick={prev}
//           className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
//         >
//           <ChevronLeft />
//         </button>

//         <button
//           onClick={next}
//           className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
//         >
//           <ChevronRight />
//         </button>
//       </div>
//     </div>
//   );
// };

// /* ---------------- HERO SECTION ---------------- */
// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-slate-950">
//       {/* top accent */}
//       <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

//       {/* background glow */}
//       <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
//       <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-6 py-32">
//         <div className="grid gap-16 md:grid-cols-2 md:items-center">

//           {/* LEFT CONTENT */}
//           <div>
//             <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
//               🌿 Automobile Care Manufacturer
//             </span>

//             <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
//               Power of{" "}
//               <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
//                 Lemongrass
//               </span>
//               <br />
//               for Modern Vehicles
//             </h1>

//             <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
//               We manufacture eco-friendly, high-performance automobile care
//               products using natural lemongrass extracts — trusted by workshops,
//               dealers, and distributors across Nepal.
//             </p>

//             {/* CTA */}
//             <div className="mt-10 flex flex-wrap gap-4">
//               <a
//                 href="#products"
//                 className="rounded-xl bg-green-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 hover:bg-green-400"
//               >
//                 View Products
//               </a>

//               <a
//                 href="#distributor"
//                 className="rounded-xl border border-white/20 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:bg-white/5"
//               >
//                 Become a Distributor
//               </a>
//             </div>
//           </div>

//           {/* RIGHT: PRODUCT CAROUSEL */}
//           <div className="hidden md:flex items-center justify-center">
//             <ProductCarousel />
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }
   











import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

/* ---------------- PRODUCTS ---------------- */
const products = [
  { name: "Tyre Polish", image: "https://rabbitautocare.com/assets/images/EXTERIORcat.webp" },
  { name: "Dashboard Cleaner", image: "https://rabbitautocare.com/assets/images/kitCat.webp" },
  { name: "Tyre Polish", image: "https://rabbitautocare.com/assets/images/interiorCat.webp" },
];

/* ---------------- PRODUCT CAROUSEL ---------------- */
const ProductCarousel = () => {
  const [i, setI] = useState(0);
  const touchStart = useRef(null);

  // auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setI((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setI(i === 0 ? products.length - 1 : i - 1);
  const next = () => setI(i === products.length - 1 ? 0 : i + 1);

  // swipe support
  const onTouchStart = (e) => (touchStart.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (!touchStart.current) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
    touchStart.current = null;
  };

  return (

    //     <section className="relative overflow-hidden bg-slate-950">
//       {/* top accent */}
//       <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

//       {/* background glow */}
//       <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
//       <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-6 py-32">
//         <div className="grid gap-16 md:grid-cols-2 md:items-center">



    <div
      className="relative mx-auto w-full max-w-3xl"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Shark Tank Badge */}
      <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-linear-to-r from-yellow-400 to-orange-400 px-4 py-1 text-xs font-bold text-black shadow-lg">
        ⭐ As Seen on Shark Tank Nepal
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-5 backdrop-blur">
        <img
          src={products[i].image}
          alt={products[i].name}
          className="h-80 w-full rounded-2xl object-cover"
        />

        <h3 className="mt-4 text-center text-lg font-semibold text-white">
          {products[i].name}
        </h3>

        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

/* ---------------- HERO ---------------- */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="relative mx-auto max-w-7xl px-6 py-32">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">

          {/* LEFT
          <div>
            <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
              🌿 Made in Nepal · Auto Care Manufacturer
            </span>

            <h1 className="mt-6 text-5xl font-extrabold text-white">
              Lemongrass-Powered
              <span className="block bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                Automotive Care
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-white/70">
              Eco-friendly, workshop-grade automobile care products crafted
              using natural lemongrass extracts. Trusted nationwide.
            </p>
          </div> */}


                     <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
              🌿 Automobile Care Manufacturer
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Power of{" "}
              <span className="bg-linear-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                Lemongrass
              </span>
              <br />
              for Modern Vehicles
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              We manufacture eco-friendly, high-performance automobile care
              products using natural lemongrass extracts — trusted by workshops,
              dealers, and distributors across Nepal.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-xl bg-green-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 hover:bg-green-400"
              >
                View Products
              </a>

              <a
                href="#distributor"
                className="rounded-xl border border-white/20 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:bg-white/5"
              >
                Become a Distributor
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden md:flex justify-center">
            <ProductCarousel />
          </div>

        </div>
      </div>

      {/* <FounderSpotlight /> */}
    </section>
  );
}



const founders = [
  {
    name: "Bina Bastakoti",
    role: "Co-Founder",
    image: "/founders/bina.jpg",
  },
  {
    name: "Neeraj Bastakoti",
    role: "Co-Founder",
    image: "/founders/neeraj.jpg",
  },
];

function FounderSpotlight() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-white">
          Founders Behind the Brand
        </h2>

        <div className="grid gap-10 sm:grid-cols-2">
          {founders.map((f, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-center transition"
            >
              {/* glow */}
              <div className="absolute inset-0 opacity-0 blur-3xl transition group-hover:opacity-100 bg-linear-to-br from-green-500/30 to-transparent" />

              <img
                src={f.image}
                alt={f.name}
                className="mx-auto h-40 w-40 rounded-full object-cover border border-white/20"
              />

              <h3 className="mt-6 text-xl font-semibold text-white">
                {f.name}
              </h3>
              <p className="text-white/60">{f.role}</p>

              <div className="mt-4 inline-flex items-center gap-1 text-sm text-yellow-400">
                <Star className="h-4 w-4" />
                Shark Tank Nepal Backed
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



