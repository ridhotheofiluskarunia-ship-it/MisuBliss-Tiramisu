import { motion } from "framer-motion";

export default function Hero() {
  const openWhatsApp = () => {
    window.open("https://wa.me/6287884717585", "_blank")
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-pink-50 to-white">

      <motion.div
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>

        <h1 className="text-5xl md:text-6xl font-bold text-pink-700 leading-tight">
          Soft & Creamy <br />
          <span className="text-pink-500">MisuBliss Tiramisu</span>
        </h1>

        <p className="text-gray-500 mt-6 text-lg">
          Homemade premium dessert made with love, perfect balance of coffee, cream, and sweetness.
        </p>

        <button
          onClick={openWhatsApp}
          className="mt-10 bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full shadow-lg transition"
        >
          Order Now via WhatsApp
        </button>

      </motion.div>

    </section>
  )
}