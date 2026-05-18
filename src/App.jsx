import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import Menu from "./sections/Menu"
import About from "./sections/About"
import Testimonials from "./sections/Testimonials"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"

function App() {
  return (
    <div className="bg-[#FFF8F5] text-gray-800">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App