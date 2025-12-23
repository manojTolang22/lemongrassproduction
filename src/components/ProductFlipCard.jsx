 
// import { useState } from "react";
// import {
//   ArrowRight,
//   Code2,
//   Copy,
//   Rocket,
//   Zap,
// } from "lucide-react";

// export default function ProductFlipCard({
//   title = "Build MVPs Fast",
//   subtitle = "Launch your idea in record time",
//   description =
//     "Copy, paste, customize—and launch your MVP faster than ever with our developer-first component library.",
//   features = [
//     "Copy & Paste Ready",
//     "Developer-First",
//     "MVP Optimized",
//     "Zero Setup Required",
//   ],
// }) {
//   const [isFlipped, setIsFlipped] = useState(false);

//   return (
//     <div
//       className="group relative h-90 w-full max-w-75 perspective-[2000px]"
//       onMouseEnter={() => setIsFlipped(true)}
//       onMouseLeave={() => setIsFlipped(false)}
//     >
//       <div
//         className={`relative h-full w-full transition-all duration-700 [transform-style:preserve-3d]
//         ${isFlipped ? "[transform:rotateY(180deg)]" : "[transform:rotateY(0deg)]"}`}
//       >
//         {/* FRONT */}
//         <div
//           className={`absolute inset-0 rounded-2xl overflow-hidden
//           bg-gradient-to-br from-white via-slate-50 to-slate-100
//           border border-slate-200 shadow-lg
//           transition-all duration-700
//           [backface-visibility:hidden]
//           ${isFlipped ? "opacity-0" : "opacity-100"}`}
//         >
//           {/* glow */}
//           <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5" />

//           {/* animation */}
//           <div className="absolute inset-0 flex items-center justify-center pt-20">
//             <div className="relative h-[100px] w-[200px] space-y-2">
//               {[...Array(6)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="h-3 rounded-sm bg-gradient-to-r from-green-400/30 via-green-500/40 to-green-400/30 animate-slideIn opacity-0"
//                   style={{
//                     width: `${60 + Math.random() * 40}%`,
//                     animationDelay: `${i * 0.2}s`,
//                     marginLeft: `${Math.random() * 20}%`,
//                   }}
//                 />
//               ))}

//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-lg animate-pulse">
//                   <Rocket className="h-6 w-6 text-white" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* bottom */}
//           <div className="absolute bottom-0 left-0 right-0 p-5">
//             <div className="flex justify-between items-center gap-3">
//               <div>
//                 <h3 className="text-lg font-semibold text-slate-900">
//                   {title}
//                 </h3>
//                 <p className="text-sm text-slate-600 line-clamp-2">
//                   {subtitle}
//                 </p>
//               </div>
//               <Zap className="h-5 w-5 text-green-500" />
//             </div>
//           </div>
//         </div>

//         {/* BACK */}
//         <div
//           className={`absolute inset-0 rounded-2xl p-5
//           bg-gradient-to-br from-white via-slate-50 to-slate-100
//           border border-slate-200 shadow-lg
//           flex flex-col transition-all duration-700
//           [transform:rotateY(180deg)]
//           [backface-visibility:hidden]
//           ${isFlipped ? "opacity-100" : "opacity-0"}`}
//         >
//           <div className="flex-1 space-y-5">
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center">
//                   <Code2 className="h-4 w-4 text-white" />
//                 </div>
//                 <h3 className="text-lg font-semibold">{title}</h3>
//               </div>
//               <p className="text-sm text-slate-600">
//                 {description}
//               </p>
//             </div>

//             <div className="space-y-3">
//               {features.map((feature, index) => {
//                 const icons = [Copy, Code2, Rocket, Zap];
//                 const Icon = icons[index % icons.length];

//                 return (
//                   <div
//                     key={feature}
//                     className="flex items-center gap-3 text-sm text-slate-700 transition-all"
//                     style={{
//                       transform: isFlipped
//                         ? "translateX(0)"
//                         : "translateX(-10px)",
//                       opacity: isFlipped ? 1 : 0,
//                       transitionDelay: `${index * 120}ms`,
//                     }}
//                   >
//                     <div className="h-5 w-5 rounded-md bg-green-500/10 flex items-center justify-center">
//                       <Icon className="h-3 w-3 text-green-600" />
//                     </div>
//                     {feature}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="mt-auto pt-4 border-t border-slate-200">
//             <div className="flex items-center justify-between rounded-lg p-2 hover:bg-green-500/10 transition cursor-pointer">
//               <span className="font-semibold text-sm">
//                 View Product
//               </span>
//               <ArrowRight className="h-4 w-4 text-green-600" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* animation */}
//       <style>{`
//         @keyframes slideIn {
//           0% { transform: translateX(-80px); opacity: 0 }
//           50% { opacity: 0.8 }
//           100% { transform: translateX(80px); opacity: 0 }
//         }
//         .animate-slideIn {
//           animation: slideIn 2s ease-in-out infinite;
//         }
//       `}</style>
//     </div>
//   );
// }



import { useState } from "react";
import {
  ArrowRight,
  Code2,
  Copy,
  Rocket,
  Zap,
} from "lucide-react";

export default function ProductFlipCard({ product }) {
  const [isFlipped, setIsFlipped] = useState(false);
  

  const {
  title,
  shortDesc,
  image,
  features = [],
  description,
} = product || {};

const subtitle = shortDesc;
const finalDescription = description || shortDesc;



  return (
    <div
      className="group relative h-80 w-full max-w-70 perspective-[2000px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)} // 📱 mobile tap
    >
      <div
        className={`relative h-full w-full transition-all duration-700 transform-3d
        ${isFlipped ? "transform-[rotateY(180deg)]" : "transform-[rotateY(0deg)]"}`}
      >
        {/* ================= FRONT ================= */}
        <div
          className={`absolute inset-0 rounded-2xl overflow-hidden
          bg-slate-950 border border-white/10 shadow-xl
          transition-all duration-700
          backface-hidden
          ${isFlipped ? "opacity-0" : "opacity-100"}`}
        >
          {/* product image */}
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* dark overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/70 to-transparent" />

          {/* lemongrass glow */}
          <div className="absolute inset-0 bg-linear-to-br from-green-500/10 via-transparent to-emerald-400/10" />

          {/* animation */}
          <div className="absolute inset-0 flex items-center justify-center pt-16">
            <div className="relative h-25 w-50 space-y-2">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-3 rounded-sm bg-linear-to-r from-green-400/30 via-green-500/40 to-green-400/30 animate-slideIn opacity-0"
                  style={{
                    width: `${60 + Math.random() * 40}%`,
                    animationDelay: `${i * 0.2}s`,
                    marginLeft: `${Math.random() * 20}%`,
                  }}
                />
              ))}

              {/* <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-lg animate-pulse">
                  <Rocket className="h-6 w-6 text-slate-950" />
                </div>
              </div> */}


            </div>
          </div>

          {/* bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex justify-between items-center gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="text-sm text-white/70 line-clamp-2">
                  {subtitle}
                </p>
              </div>
              <Zap className="h-5 w-5 text-green-400" />
            </div>
          </div>
        </div>

        {/* ================= BACK ================= */}
        <div
          className={`absolute inset-0 rounded-2xl p-5
          bg-slate-950 border border-white/10 shadow-xl
          flex flex-col transition-all duration-700
          transform-[rotateY(180deg)]
          backface-hidden
          ${isFlipped ? "opacity-100" : "opacity-0"}`}
        >
          {/* glow */}
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-green-500/10 blur-3xl" />

          <div className="relative z-10 flex-1 space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 rounded-lg bg-linear-to-br from-green-500 to-emerald-400 flex items-center justify-center">
                  <Code2 className="h-4 w-4 text-slate-950" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {title}
                </h3>
              </div>
              <p className="text-sm text-white/70">
                {description}
              </p>
            </div>

            <div className="space-y-3">
              {features.map((feature, index) => {
                const icons = [Copy, Code2, Rocket, Zap];
                const Icon = icons[index % icons.length];

                return (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-white/80 transition-all"
                    style={{
                      transform: isFlipped
                        ? "translateX(0)"
                        : "translateX(-10px)",
                      opacity: isFlipped ? 1 : 0,
                      transitionDelay: `${index * 120}ms`,
                    }}
                  >
                    <div className="h-5 w-5 rounded-md bg-green-500/15 flex items-center justify-center">
                      <Icon className="h-3 w-3 text-green-400" />
                    </div>
                    {feature}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-white/10">
            <div className="flex items-center justify-between rounded-lg p-2 hover:bg-green-500/10 transition cursor-pointer">
              <span className="font-semibold text-sm text-green-300">
                View Product
              </span>
              <ArrowRight className="h-4 w-4 text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* animation */}
      <style>{`
        @keyframes slideIn {
          0% { transform: translateX(-80px); opacity: 0 }
          50% { opacity: 0.8 }
          100% { transform: translateX(80px); opacity: 0 }
        }
        .animate-slideIn {
          animation: slideIn 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
