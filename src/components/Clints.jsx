 

import SectionBackground from "./SectionBackground";
 
export default function ClientsSection() {
  const clients = [
 
 
  {
    name: "Toyota",
    logo: "https://icon2.cleanpng.com/20181109/zbg/kisspng-mahindra-mahindra-logo-car-mahindra-truck-and-bu-mahindra-mahindra-opens-new-office-in-egypt-th-1713924497848.webp"
  },
  {
    name: "Hyundai",
    logo: "https://www.freepnglogos.com/uploads/hyundai-logo-png/hyundai-logo-png-transparent-logo-17.png"
  },
  {
    name: "Land Rover",
    logo: "https://freepngimg.com/download/land-rover/3961-4-land-rover-car-logo-transparent-image.png"
  },
  {
    name: "Mahindra",
    logo: "https://www.cleanpng.com/png-mahindra-logo-1374.html" // Some sites require downloading manually
  },
  {
    name: "Honda",
    logo: "https://www.freepnglogos.com/uploads/honda-logo-png/honda-car-logo-png-transparent-logo-18.png"
  }
];

 

  return (
    <SectionBackground>
      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
            Trusted by Professionals
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Our Clients & Partners
          </h2>
        </div>

        <div className="grid grid-cols-2 items-center gap-10 sm:grid-cols-3 md:grid-cols-5">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex items-center justify-center grayscale opacity-70 transition hover:opacity-100 hover:grayscale-0"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="h-10 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
