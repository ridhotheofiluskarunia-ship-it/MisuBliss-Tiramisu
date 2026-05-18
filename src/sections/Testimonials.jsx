import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Kak Vita",
    role: "Business Owner & Dessert Lover",
    image:
      "Image/vita.jpg",
    review:
      "Kak enakk aku suka coklatnya, Tiramisunya enak ada asinnya ada paitnya tapi aku suka yang coklat.",
  },
  {
    id: 2,
    name: "Kak Adrian",
    role: "Business Owner & Food Enthusiast",
    image:
      "Image/adrian.jpg",
    review:
      "Kakk, ini emang enak kak. Creamcheesenya kerasa kak aku cobain yang classic misu. Ga kemanisan aku sukaa aku sukaa."
  },
  {
    id: 3,
    name: "Kak Erin",
    role: "Food Blogger",
    image:
      "Image/erin.jpg",
    review:
      "Enak kak tiramisunya, dimakan adek ku juga enak katanya.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="w-full bg-white py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-pink-500 font-semibold uppercase tracking-widest">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-pink-700 mt-4">
            Loved by Dessert Lovers
          </h2>

          <p className="text-gray-500 text-lg mt-5 max-w-2xl mx-auto">
            Sweet reviews from customers who enjoyed every creamy layer
            of MisuBliss tiramisu.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="relative bg-pink-50 rounded-[32px] p-8 shadow-md hover:shadow-2xl transition duration-300 border border-pink-100"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
                <Quote className="text-pink-500" size={22} />
              </div>

              {/* User */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />

                <div>
                  <h3 className="text-xl font-semibold text-pink-700">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-6">
                {[...Array(item.rating)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-relaxed mt-5">
                "{item.review}"
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-20 bg-gradient-to-r from-pink-500 to-pink-400 rounded-[40px] p-10 md:p-14 text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Taste Happiness?
          </h3>

          <p className="text-pink-100 text-lg mt-4 max-w-2xl mx-auto">
            Experience the creamy, soft, and premium homemade tiramisu
            from MisuBliss today.
          </p>

          <button className="mt-8 bg-white text-pink-600 hover:bg-pink-100 px-8 py-4 rounded-full font-semibold transition shadow-lg">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}