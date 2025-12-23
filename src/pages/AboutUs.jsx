// import { motion, useInView } from 'framer-motion';
// import { useRef } from 'react';
// import {
//   Users,
//   Award,
//   Sparkles,
//   Building,
//   LineChart,
//   CheckCircle,
//   Clock,
//   Zap,
// } from 'lucide-react';

// /* simple class merge helper */
// const cn = (...classes) => classes.filter(Boolean).join(' ');

// /* simple badge replacement */
// const Badge = ({ children, className }) => (
//   <span
//     className={cn(
//       'inline-flex items-center gap-1 rounded-full border px-4 py-1 text-sm',
//       className,
//     )}
//   >
//     {children}
//   </span>
// );

// const StatItem = ({
//   value,
//   label,
//   icon,
//   delay = 0,
//   color = 'from-indigo-500 to-indigo-400',
// }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.3 });

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 20 }}
//       animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
//       transition={{ duration: 0.6, delay, ease: 'easeOut' }}
//       className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur"
//     >
//       <div
//         className={cn(
//           'absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-all group-hover:opacity-30 group-hover:blur-3xl',
//           color,
//         )}
//       />

//       <div className="flex items-center gap-4">
//         <div
//           className={cn(
//             'flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br text-white',
//             color,
//           )}
//         >
//           {icon}
//         </div>

//         <div>
//           <h3 className="text-3xl font-bold tabular-nums">
//             {value}
//             <span className="ml-1 text-sm opacity-70">+</span>
//           </h3>
//           <p className="text-sm text-white/70">{label}</p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default function AboutUs2() {
//   const aboutRef = useRef(null);
//   const timelineRef = useRef(null);

//   const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
//   const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });

//   const stats = [
//     {
//       value: 5000,
//       label: 'Happy Clients',
//       icon: <Users className="h-5 w-5" />,
//       color: 'from-rose-500 to-orange-500',
//     },
//     {
//       value: 15,
//       label: 'Years Experience',
//       icon: <Clock className="h-5 w-5" />,
//       color: 'from-blue-500 to-cyan-500',
//     },
//     {
//       value: 100,
//       label: 'Projects Completed',
//       icon: <CheckCircle className="h-5 w-5" />,
//       color: 'from-green-500 to-emerald-500',
//     },
//     {
//       value: 24,
//       label: 'Awards Won',
//       icon: <Award className="h-5 w-5" />,
//       color: 'from-purple-500 to-violet-500',
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden py-20 text-white">
//       <div className="mx-auto max-w-6xl px-6">
//         {/* Header */}
//         <div className="mb-16 text-center">
//           <div className="mb-4 flex justify-center">
//             <Badge className="border-white/20 bg-white/5">
//               <Sparkles className="h-4 w-4" />
//               About Us
//             </Badge>
//           </div>

//           <h1 className="text-4xl font-bold sm:text-5xl">
//             About Our Company
//           </h1>

//           <p className="mt-4 text-lg text-white/70">
//             Delivering excellence for over 15 years
//           </p>
//         </div>

//         {/* Stats */}
//         <div className="mb-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {stats.map((stat, i) => (
//             <StatItem key={i} {...stat} delay={i * 0.1} />
//           ))}
//         </div>

//         {/* About */}
//         <div ref={aboutRef} className="mb-20 grid gap-16 md:grid-cols-2">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={aboutInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.7 }}
//           >
//             <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500">
//               <Zap />
//             </div>
//             <h2 className="mb-3 text-2xl font-bold">Our Mission</h2>
//             <p className="text-white/70">
//               Empowering businesses with innovative digital solutions.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={aboutInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.7, delay: 0.2 }}
//           >
//             <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500">
//               <LineChart />
//             </div>
//             <h2 className="mb-3 text-2xl font-bold">Our Vision</h2>
//             <p className="text-white/70">
//               Building impactful digital experiences worldwide.
//             </p>
//           </motion.div>
//         </div>

//         {/* Timeline */}
//         <div ref={timelineRef} className="mx-auto max-w-3xl">
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             animate={timelineInView ? { opacity: 1, y: 0 } : {}}
//             className="mb-10 text-center text-3xl font-bold"
//           >
//             Our Journey
//           </motion.h2>

//           {[
//             ['2008', 'Founded', 'Company was established'],
//             ['2015', 'Global Expansion', 'Serving 20+ countries'],
//             ['2019', 'Innovation Award', 'Recognized for excellence'],
//             ['2023', 'New Horizons', 'Launched new services'],
//           ].map(([year, title, desc], i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, x: -20 }}
//               animate={timelineInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ delay: i * 0.1 }}
//               className="mb-8 border-l border-white/20 pl-6"
//             >
//               <span className="text-sm font-bold">{year}</span>
//               <h3 className="text-lg font-semibold">{title}</h3>
//               <p className="text-white/70">{desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





// import { useRef, useState } from "react";
// import { motion, useInView } from "framer-motion";
// import {
//   Users,
//   CheckCircle,
//   Clock,
//   Award,
//   Sparkles,
//   LineChart,
//   Zap,
//   ChevronLeft,
//   ChevronRight,
//   Leaf,
//   ShieldCheck,
//   Factory,
//   HelpCircle,
// } from "lucide-react";

// /* utils */
// const cn = (...c) => c.filter(Boolean).join(" ");

// const Badge = ({ children }) => (
//   <span className="inline-flex items-center gap-1 rounded-full bg-lime-500/15 px-4 py-1 text-sm font-medium text-lime-300">
//     {children}
//   </span>
// );

// /* -------------------- STAT CARD -------------------- */
// const StatItem = ({ value, label, icon, delay, color }) => {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true });

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 20 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.6, delay }}
//       className="relative overflow-hidden rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur"
//     >
//       <div className={cn("absolute -top-6 -right-6 h-24 w-24 rounded-full bg-linear-to-br opacity-20 blur-2xl", color)} />
//       <div className="flex items-center gap-4">
//         <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg text-white", color)}>
//           {icon}
//         </div>
//         <div>
//           <h3 className="text-3xl font-bold">{value}+</h3>
//           <p className="text-sm text-white/70">{label}</p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// /* -------------------- FOUNDER CARD -------------------- */
// const FounderCard = ({ image, name, role }) => (
//   <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-4">
//     <img
//       src={image}
//       alt={name}
//       className="h-72 w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
//     />
//     <div className="mt-4 text-center">
//       <h3 className="text-lg font-semibold">{name}</h3>
//       <p className="text-sm text-white/70">{role}</p>
//     </div>
//     <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-linear-to-br from-lime-400/20 to-green-600/20 opacity-0 blur-xl transition group-hover:opacity-100" />
//   </div>
// );

// /* -------------------- PRODUCT CAROUSEL -------------------- */
// const products = [
//   { name: "Clean Bird Car Shampoo", image: "/products/shampoo.jpg" },
//   { name: "Dashboard Cleaner", image: "/products/dashboard.jpg" },
//   { name: "Tyre Polish", image: "/products/tyre.jpg" },
// ];

// const ProductCarousel = () => {
//   const [i, setI] = useState(0);
//   return (
//     <div className="relative mx-auto max-w-3xl">
//       <img
//         src={products[i].image}
//         alt={products[i].name}
//         className="h-80 w-full rounded-2xl object-cover border border-white/15"
//       />
//       <h3 className="mt-4 text-center font-semibold">{products[i].name}</h3>
//       <button onClick={() => setI(i === 0 ? products.length - 1 : i - 1)} className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2">
//         <ChevronLeft />
//       </button>
//       <button onClick={() => setI(i === products.length - 1 ? 0 : i + 1)} className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2">
//         <ChevronRight />
//       </button>
//     </div>
//   );
// };

// /* -------------------- FAQ -------------------- */
// const FAQItem = ({ q, a }) => (
//   <div className="rounded-xl border border-white/15 bg-white/5 p-5">
//     <h4 className="flex items-center gap-2 font-semibold">
//       <HelpCircle className="h-4 w-4" /> {q}
//     </h4>
//     <p className="mt-2 text-white/70">{a}</p>
//   </div>
// );

// /* ==================== MAIN PAGE ==================== */
// export default function AboutUsLemongrass() {
//   return (
//     <section className="py-20 text-white">
//       <div className="container mx-auto px-6">

//         {/* HEADER */}
//         <div className="mb-20 text-center">
//           <Badge><Sparkles className="h-4 w-4" /> About Us</Badge>
//           <h1 className="mt-4 text-4xl font-bold">Lemongrass Production</h1>
//           <p className="mt-2 text-white/70">
//             Shark Tank Nepal backed auto-care manufacturer from Nepal
//           </p>
//         </div>

//         {/* SHARK TANK STRIP */}
//         <div className="mb-20 rounded-2xl border border-white/15 bg-linear-to-r from-lime-500/10 to-green-600/10 p-6 text-center">
//           As seen on <strong>Shark Tank Nepal</strong> — backed by all five sharks 🦈
//         </div>

//         {/* STATS */}
//         <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           <StatItem value={100} label="Auto-care Products" icon={<CheckCircle />} color="from-blue-500 to-cyan-500" />
//           <StatItem value={2023} label="Founded" icon={<Clock />} color="from-green-500 to-emerald-500" delay={0.1} />
//           <StatItem value={1} label="Shark Tank Deal" icon={<Users />} color="from-rose-500 to-orange-500" delay={0.2} />
//           <StatItem value={5} label="Sharks Invested" icon={<Award />} color="from-purple-500 to-violet-500" delay={0.3} />
//         </div>

//         {/* STORY */}
//         <div className="mb-24 grid gap-12 md:grid-cols-2">
//           <div>
//             <Zap className="mb-4 h-8 w-8 text-lime-400" />
//             <h2 className="text-2xl font-bold">Our Story</h2>
//             <p className="mt-2 text-white/70">
//               Lemongrass Production was founded with a mission to elevate Nepal’s
//               automotive care industry by producing high-quality, reliable,
//               locally manufactured products. The company gained national
//               attention after securing investment from all five sharks on Shark
//               Tank Nepal.
//             </p>
//           </div>
//           <div>
//             <LineChart className="mb-4 h-8 w-8 text-lime-400" />
//             <h2 className="text-2xl font-bold">Our Mission</h2>
//             <p className="mt-2 text-white/70">
//               To build Nepal’s most trusted auto-care brand through innovation,
//               quality manufacturing, and customer-first thinking.
//             </p>
//           </div>
//         </div>

//         {/* VALUES */}
//         <div className="mb-24">
//           <h2 className="mb-10 text-center text-3xl font-bold">Our Values</h2>
//           <div className="grid gap-6 md:grid-cols-3">
//             <div className="rounded-xl bg-white/5 p-6"><ShieldCheck /> Quality First</div>
//             <div className="rounded-xl bg-white/5 p-6"><Leaf /> Sustainable Approach</div>
//             <div className="rounded-xl bg-white/5 p-6"><Factory /> Made in Nepal</div>
//           </div>
//         </div>

//         {/* FOUNDERS */}
//         <div className="mb-24">
//           <h2 className="mb-10 text-center text-3xl font-bold">Founders</h2>
//           <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
//             <FounderCard image="/founders/bina.jpg" name="Bina Bastakoti" role="Co-Founder" />
//             <FounderCard image="/founders/neeraj.jpg" name="Neeraj Bastakoti" role="Co-Founder" />
//           </div>
//         </div>

//         {/* PRODUCTS */}
//         <div className="mb-24">
//           <h2 className="mb-10 text-center text-3xl font-bold">Products</h2>
//           <ProductCarousel />
//         </div>

//         {/* FAQ */}
//         <div className="mb-24">
//           <h2 className="mb-10 text-center text-3xl font-bold">FAQs</h2>
//           <div className="grid gap-6 md:grid-cols-2">
//             <FAQItem q="Where are products manufactured?" a="All products are manufactured in Nepal." />
//             <FAQItem q="Where can I buy Clean Bird products?" a="Available through selected retailers and distributors nationwide." />
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }































import React from "react";
import { Leaf, Factory, Truck, ShieldCheck } from "lucide-react";

export default function AboutUsLemongrass() {
  return (
    <section className="relative min-h-screen bg-slate-950 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-28">
        {/* Header */}
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-xs font-semibold text-green-400">
            🌿 About Us
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Rooted in Nature.
            <br />
            <span className="bg-linear-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Engineered for Performance.
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-white/70">
            We are a Nepal-based manufacturer of lemongrass-infused automobile
            care products, blending natural extracts with modern formulation
            science.
          </p>
        </div>

        {/* Story */}
        <div className="grid gap-16 md:grid-cols-2 items-center mb-28">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              Our Story
            </h2>
            <p className="text-white/70 leading-relaxed">
              Lemongrass has long been valued in Nepal for its natural cleansing,
              antimicrobial, and aromatic qualities. We saw an opportunity to
              bring these properties into automobile care.
            </p>
            <p className="text-white/70 leading-relaxed">
              What started as a small formulation effort has grown into a
              dedicated production facility supplying workshops, dealers, and
              distributors across the country.
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-white/10">
            <img
              src="https://rabbitautocare.com/assets/images/EXTERIORcat.webp"
              alt="Lemongrass cultivation"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-slate-950/80 to-transparent" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-28">
          <h2 className="mb-10 text-center text-2xl font-bold text-white">
            What We Stand For
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                title: "Natural Sourcing",
                text: "Lemongrass oil distilled locally and responsibly.",
              },
              {
                icon: Factory,
                title: "In-House Manufacturing",
                text: "Controlled formulation, blending, and quality checks.",
              },
              {
                icon: ShieldCheck,
                title: "Quality First",
                text: "Products tested for safety, stability, and performance.",
              },
              {
                icon: Truck,
                title: "Reliable Supply",
                text: "Consistent delivery for workshops and distributors.",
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
        </div>

        {/* Mission */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white">
            Our Mission
          </h2>
          <p className="mt-4 text-white/70 leading-relaxed">
            To manufacture automobile care products that are effective, safe,
            and environmentally considerate—while supporting local sourcing and
            Nepali production.
          </p>
        </div>
      </div>
    </section>
  );
}
