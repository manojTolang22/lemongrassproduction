import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, easeInOut } from "framer-motion";
import { Menu, X, ArrowRight, Zap, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";


const navItems = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];


export default function Header2() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.3, ease: easeInOut },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: easeInOut, staggerChildren: 0.1 },
    },
  };

  const mobileItemVariants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "border-border/50 bg-background/80 border-b shadow-sm backdrop-blur-md"
            : "bg-transparent"
        }`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <a href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-green-400 to-emerald-500 shadow-lg">

                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 h-3 w-3 animate-pulse rounded-full bg-green-400" />
                </div>
                <div>
                  <div className="text-foreground text-lg font-bold">
                   Lemon Grass Production.
                  </div>
                  <div className="text-muted-foreground -mt-1 text-xs">
                    Manufacturer of Autocare Products
                  </div>
                </div>
              </a>
            </motion.div>

            {/* Desktop Nav */}
            {/* <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <a
                    href={item.href}
                    className="relative rounded-lg px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground"
                  >
                    {hoveredItem === item.name && (
                      <motion.div
                        className="bg-muted absolute inset-0 rounded-lg"
                        layoutId="navbar-hover"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </a>
                </motion.div>
              ))}
            </nav> */}

            {/* Desktop Nav */}
{/* Desktop Nav */}
<nav className="hidden lg:flex items-center space-x-1">
  {navItems.map((item) => (
    <motion.div
      key={item.name}
      variants={itemVariants}
      className="relative"
      onMouseEnter={() => setHoveredItem(item.name)}
      onMouseLeave={() => setHoveredItem(null)}
    >
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `relative rounded-lg px-4 py-2 text-sm font-medium transition
          ${
            isActive
              ? "text-green-400"
              : "text-foreground/80 hover:text-foreground"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {/* hover highlight */}
            {(hoveredItem === item.name || isActive) && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-muted"
                layoutId="navbar-hover"
              />
            )}

            {/* text */}
            <span className="relative z-10">{item.name}</span>

            {/* active underline */}
            {isActive && (
              <motion.span
                layoutId="active-underline"
                className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-linear-to-r from-green-400 to-emerald-400"
              />
            )}
          </>
        )}
      </NavLink>
    </motion.div>
  ))}
</nav>



            {/* Desktop Actions */}
            <motion.div
              className="hidden lg:flex items-center space-x-3"
              variants={itemVariants}
            >
              <button className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
                <Search className="h-5 w-5" />
              </button>

              <a href="/login" className="px-4 py-2 text-sm text-foreground/80">
                Sign In
              </a>

              <a
                href="/signup"
                className="inline-flex items-center space-x-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Mobile Button */}
            <button
              className="lg:hidden rounded-lg p-2 text-foreground hover:bg-muted"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="fixed right-4 top-16 z-50 w-80 rounded-2xl border border-border bg-background shadow-2xl"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="p-6 space-y-6">
                {navItems.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    variants={mobileItemVariants}
                    className="block rounded-lg px-4 py-3 font-medium text-foreground hover:bg-muted"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </motion.a>
                ))}

                <div className="border-t border-border pt-4 space-y-3">
                  <a
                    href="/login"
                    className="block rounded-lg py-3 text-center hover:bg-muted"
                  >
                    Sign In
                  </a>
                  <a
                    href="/signup"
                    className="block rounded-lg bg-foreground py-3 text-center text-background"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
