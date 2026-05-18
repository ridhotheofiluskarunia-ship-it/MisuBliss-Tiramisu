import { Star } from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  {
    id: 1,
    name: "Classic MisuBliss",
    price: "Rp24.000",
    image: "Image/classic.png",
    description: "Creamy classic tiramisu with a perfect balance of coffee and cream.",
  },
  {
    id: 2,
    name: "Matcha MisuBliss",
    price: "Rp25.000",
    image: "Image/matcha.png",

    description: "Soft tiramisu with macha taste, super smooth and delicious.",
  },
  {
    id: 3,
    name: "Choco MisuBliss",
    price: "Rp25.000",
    image: "Image/choco.png",
    description: "Rich chocolate flavor tiramisu with silky cream texture.",
  },
];

export default function Menu() {
  return (
    <section
      id="menu"
      className="w-full min-h-screen bg-gradient-to-b from-pink-50 to-white py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-pink-500 font-semibold tracking-widest uppercase">
            Our Menu
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-pink-700 mt-3">
            Sweet Picks from MisuBliss
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Homemade tiramisu crafted with love, premium ingredients,
            and a creamy texture that melts in your mouth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-pink-700">
                    {item.name}
                  </h3>

                  <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {item.price}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-3">
                  <Star
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="text-gray-600 font-medium">
                    {item.rating}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-500 mt-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Button */}
                <button className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-2xl font-medium transition shadow-md hover:shadow-lg">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}