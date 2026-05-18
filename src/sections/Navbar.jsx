import logo from "../assets/Logo.png";
import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.7 }}
  className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50"
>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="MisuBliss Logo" className="h-12 w-auto" />

            <div>
              <h1 className="text-2xl font-bold text-pink-700 tracking-tight">
                MisuBliss
              </h1>
              <p className="text-xs text-pink-400 -mt-1">
                Delicious and Creamy Homemade Tiramisu
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Home
            </a>

            <a
              href="#menu"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Menu
            </a>

            <a
              href="#about"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              About
            </a>

            <a
              href="#reviews"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Reviews
            </a>

            <a
              href="#contact"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Contact
            </a>

            {/* CTA Button */}
            <button className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2.5 rounded-full transition shadow-md hover:shadow-lg">
              <ShoppingBag size={18} />
              Order Now
            </button>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-pink-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
            <a
              href="#home"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Home
            </a>

            <a
              href="#menu"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Menu
            </a>

            <a
              href="#about"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              About
            </a>

            <a
              href="#reviews"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Reviews
            </a>

            <a
              href="#contact"
              className="text-pink-700 font-medium hover:text-pink-500 transition"
            >
              Contact
            </a>

            <button className="mt-2 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-full transition shadow-md">
              <ShoppingBag size={18} />
              Order Now
            </button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}