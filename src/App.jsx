 
import FooterGlow from "./components/Footer" 
import Navbar from "./components/Navbar"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/AboutUs"
import Products from "./pages/Products"
import Contact from "./pages/Contact"
 


function App() {
  return (
    <div className="min-h-screen text-white overflow-hidden bg-slate-950">
 
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <FooterGlow />

      
    </div>
  )
}

export default App
