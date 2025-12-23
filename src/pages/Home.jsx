import React from 'react'
import ClientsSection from "../components/Clints"
import FooterGlow from "../components/Footer"
import HeroSection from "../components/Hero"
import Navbar from "../components/Navbar"
import ProductsSection from "../components/ProductsSection" 
const Home = () => {
  return (
    <div className="min-h-screen text-white overflow-hidden bg-slate-950">
         <>
         <HeroSection/>
         <ClientsSection/>
         <ProductsSection/>
         </>
       </div>
  )
}

export default Home
