import { Heart, Coffee, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-white py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image Section */}
        <div className="relative flex justify-center">
          {/* Background Blur */}
          <div className="absolute w-80 h-80 bg-pink-200 rounded-full blur-3xl opacity-30"></div>

          {/* Main Image */}
          <div className="relative z-10">
            <img src="/Image/ingredients.png" alt="About" 
              className="rounded-[40px] shadow-2xl w-full max-w-lg object-cover"
            />

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-md border border-pink-100 rounded-3xl shadow-xl px-6 py-5">
              <p className="text-gray-500 text-sm">Made Fresh Everyday</p>
              <h3 className="text-2xl font-bold text-pink-700">
                Premium Quality
              </h3>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div>
          {/* Small Label */}
          <p className="text-pink-500 font-semibold uppercase tracking-widest">
            About Us
          </p>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-pink-700 leading-tight mt-4">
            Crafted with Love,
            <br />
            Served with Bliss
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-lg leading-relaxed mt-6">
            MisuBliss is a homemade tiramisu brand created to bring
            sweet happiness into every moment. We use carefully selected
            premium ingredients, rich coffee flavors, and creamy textures
            to create desserts that feel comforting and unforgettable.
          </p>

          <p className="text-gray-500 text-lg leading-relaxed mt-4">
            Every cup is freshly made with passion, making MisuBliss
            perfect for gifts, celebrations, or simply enjoying your
            favorite dessert anytime.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
            {/* Feature 1 */}
            <div className="bg-pink-50 rounded-3xl p-5 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
                <Heart className="text-pink-500" size={24} />
              </div>

              <h3 className="text-lg font-semibold text-pink-700 mt-4">
                Homemade
              </h3>

              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Made with care and passion in every layer.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-pink-50 rounded-3xl p-5 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
                <Coffee className="text-pink-500" size={24} />
              </div>

              <h3 className="text-lg font-semibold text-pink-700 mt-4">
                Premium Coffee
              </h3>

              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Rich coffee flavor blended perfectly with cream.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-pink-50 rounded-3xl p-5 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
                <Sparkles className="text-pink-500" size={24} />
              </div>

              <h3 className="text-lg font-semibold text-pink-700 mt-4">
                Fresh Daily
              </h3>

              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Freshly prepared to keep the best taste & texture.
              </p>
            </div>
          </div>

          {/* CTA */}
          <button className="mt-10 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full font-medium transition shadow-lg hover:shadow-xl">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}